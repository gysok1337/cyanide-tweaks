// @param: switch | cubeOff | Выключить поворот | false
// @param: slider | cubeAngle | Угол поворота (°) | 80 | 35-90
// @param: slider | cubeDepth | Перспектива (%) | 100 | 25-160
// @param: switch | cubeReverse | Поворот внутрь | false

// Cylinder · independent cube effect for the Home Screen, Cyanide JS.
// Uses transient Core Animation transforms only. No icon layout changes.
(() => {
    "use strict";
    const main = r_msg2_main, msg = r_msg2;
    const registry = "cyanidePageCubeSession1";
    const animationKey = "cyanidePageCube1";
    const temp = [];
    let bag, icons, host, scroll, pages, width, distance, radians, inside, type;
    let timer, last = NaN, lastDraw = 0, lastMove = 0, running = false;
    const cache = Object.create(null);
    const strings = Object.create(null);
    function ok(p) { return !!p && !/^(?:0x)?0+$/i.test(String(p)); }
    function yes(v) { return v === true || v === "true" || Number(v) === 1; }
    function need(p, what) { if (!ok(p)) throw new Error(what); return p; }
    function make(cls) { return need(msg(need(r_class(cls), cls), "alloc"), cls); }
    function own(p) { temp.push(need(p, "init")); return p; }
    function free() { while (temp.length) msg(temp.pop(), "release"); }
    function keep(p) { msg(bag, "addObject:", need(p, "nil")); return p; }
    function str(s) {
        if (!strings[s]) strings[s] = keep(own(r_nsstr(s)));
        return strings[s];
    }
    function get(o, s) {
        return ok(o) && yes(r_responds(o, s)) ? main(o, s) : null;
    }
    // Keep fractional NSNumber results inside one Cocoa call. Only a signed
    // comparison crosses the JS bridge, even during subpixel scrolling.
    const probes = Object.create(null);
    const orders = Object.create(null);
    function less(layer, key, threshold) {
        if (!orders[key]) orders[key] = keep(own(msg(make("NSSortDescriptor"), "initWithKey:ascending:", str(key), 1)));
        const id = key + ":" + threshold;
        if (!probes[id]) {
            const probe = keep(own(msg(make("CALayer"), "init")));
            msg(probe, "setValue:forKeyPath:", own(r_nsstr(String(threshold))), str(key));
            probes[id] = probe;
        }
        const sign = main(orders[key], "compareObject:toObject:", layer, probes[id]);
        return Number(sign) < 0 || /^0xf+$/i.test(String(sign)) || Number(sign) > 2147483647;
    }
    function px(layer, key) {
        let lo = 0, hi = key === "position.x" ? 32768 : 1600;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (less(layer, key, mid + 0.5)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
    function offset() {
        const unit = width / 40;
        const key = "bounds.origin.x";
        let a = Math.round(pages[0].center / unit) - 20;
        let b = Math.round(pages[pages.length-1].center / unit) - 20;
        if (isFinite(last)) {
            const prev = Math.round(last / unit);
            if (less(scroll, key, (prev - 0.5) * unit)) b = prev - 1;
            else if (!less(scroll, key, (prev + 0.5) * unit)) a = prev + 1;
            else return last;
        }
        while (a < b) {
            const m = (a + b) >> 1;
            if (less(scroll, key, (m + 0.5) * unit)) b = m;
            else a = m + 1;
        }
        const low = Math.round(pages[0].center / unit) - 20;
        const high = Math.round(pages[pages.length-1].center / unit) - 20;
        return Math.max(low, Math.min(high, a)) * unit;
    }
    function flag(name, val) {
        return typeof val !== "undefined" ? yes(val) :
            typeof r_pref_bool === "function" && yes(r_pref_bool(name));
    }
    function slider(name, val, def, lo, hi) {
        if (!Number(val) && typeof r_pref_num === "function") val = r_pref_num(name);
        return Math.max(lo, Math.min(hi, Number(val) || def));
    }
    function children(view) {
        const list = get(view, "subviews");
        if (!ok(list)) return [];
        const all = [], n = Math.min(64, Number(main(list, "count")));
        for (let i = 0; i < n; ++i) {
            const v = main(list, "objectAtIndex:", i);
            if (ok(v)) all.push(v);
        }
        return all;
    }
    function is(o, cls) { return ok(o) && ok(cls) && yes(main(o, "isKindOfClass:", cls)); }
    function findPages(icons, root) {
        const listClass = need(r_class("SBIconListView"), "Нет SBIconListView");
        const scrollClass = r_class("UIScrollView");
        const folder = get(icons, "rootFolderController");
        const folderView = get(folder, "viewIfLoaded");
        const candidates = [get(folder, "scrollView"), get(folderView, "scrollView"),
            get(get(folder, "rootFolderView"), "scrollView"), folderView, root];
        const seen = new Set();
        while (candidates.length && seen.size < 36) {
            const view = candidates.shift();
            if (!ok(view) || seen.has(view) || is(view, listClass)) continue;
            seen.add(view);
            const items = children(view);
            if (is(view, scrollClass)) {
                const lists = items.filter(v => is(v, listClass));
                if (lists.length >= 2 && yes(main(view, "isPagingEnabled"))) {
                    const layer = main(view, "layer");
                    const w = px(layer, "bounds.size.width");
                    if (w < 200 || w > 1500) continue;
                    const rows = lists.map(v => {
                        const l = main(v, "layer");
                        return {layer:l, center:px(l, "position.x")};
                    }).sort((a,b) => a.center - b.center);
                    if (rows[1].center - rows[0].center < w * 0.7) continue;
                    width = w;
                    scroll = keep(layer);
                    pages = rows;
                    pages.forEach(p => keep(p.layer));
                    return;
                }
            }
            if (!is(view, scrollClass)) candidates.push.apply(candidates, items);
        }
        throw new Error("Не нашёл две страницы иконок. Открой домашний экран и повтори запуск.");
    }

    // Pack the 16 CGFloat components of a CATransform3D for NSValue on arm64.
    function encode(matrix) {
        const bytes = new Uint8Array(new Float64Array(matrix).buffer);
        const abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        let out = "";
        for (let i = 0; i < bytes.length; i += 3) {
            const n = (bytes[i] << 16) | (bytes[i+1] << 8) | bytes[i+2];
            out += abc[n >>> 18] + abc[(n >>> 12) & 63] + abc[(n >>> 6) & 63] +
                (i+2 < bytes.length ? abc[n & 63] : "=");
        }
        return out;
    }
    function frame(step) {
        if (cache[step]) return cache[step];
        const d = step / 40;
        const theta = d * radians * (inside ? -1 : 1);
        const c = Math.cos(theta), s = Math.sin(theta);
        // Hinge at the shared edge. Perspective is centred on the display.
        const pivot = (d < 0 ? 1 : -1) * width / 2;
        const k = d * width / distance;
        const z = pivot * s;
        const matrix = [
            c-k*s, 0, -s, s/distance,
            0, 1, 0, 0,
            s+k*c, 0, c, -c/distance,
            pivot*(1-c)+k*z, 0, z, 1-z/distance
        ];
        const data = own(msg(make("NSData"), "initWithBase64EncodedString:options:", own(r_nsstr(encode(matrix))), 0));
        if (Number(msg(data,"length")) !== 128) throw new Error("CATransform3D");
        const transform = own(msg(make("NSValue"), "initWithBytes:objCType:",
            need(msg(data, "bytes"), "NSData"), need(msg(type, "UTF8String"), "type")));
        const anim = own(msg(make("CABasicAnimation"), "init"));
        msg(anim, "setKeyPath:", str("transform"));
        msg(anim, "setAdditive:", 1);
        msg(anim, "setFromValue:", transform);
        msg(anim, "setToValue:", transform);
        msg(anim, "setValue:forKey:", str("0.24"), str("duration"));
        cache[step] = keep(anim);
        return anim;
    }
    function stop() {
        running = false;
        if (typeof timer !== "undefined") clearTimeout(timer);
    }
    function tick() {
        if (!running) return;
        try {
            // A second launch replaces the session, invalidating the old timer.
            const root = main(icons, "viewIfLoaded");
            if (!ok(root) || main(root, "layer") !== host) { stop(); return; }
            const current = main(host, "valueForKey:", own(r_nsstr(registry)));
            if (current !== bag) { stop(); return; }
            own(main(current, "retain"));
            const now = Date.now();
            const x = offset();
            if (x !== last) lastMove = now;
            // Never keep a stationary or misaligned page folded indefinitely.
            const idle = now - lastMove > 1250;
            if (x !== last || (!idle && now - lastDraw > 125)) {
                for (const p of pages) {
                    const d = (p.center - x - width / 2) / width;
                    const step = Math.round(d * 40);
                    if (Math.abs(step) >= 40 || !step) {
                        if (p.active) main(p.layer, "removeAnimationForKey:", str(animationKey));
                        p.active = false;
                    } else {
                        main(p.layer, "addAnimation:forKey:", frame(step), str(animationKey));
                        p.active = true;
                    }
                }
                lastDraw = now;
                last = x;
            }
            timer = setTimeout(tick, now - lastMove < 260 ? 24 : 96);
        } catch (e) {
            stop();
            log("[Cylinder] " + String(e));
        } finally { free(); }
    }
    try {
        bag = own(msg(make("NSMutableArray"), "init"));
        icons = need(get(r_class("SBIconController"), "sharedInstance"), "Нет SBIconController");
        const root = need(get(icons, "viewIfLoaded"), "Домашний экран не загружен");
        host = need(main(root, "layer"), "Нет слоя иконок");
        if (flag("cubeOff", typeof cubeOff === "undefined" ? undefined : cubeOff)) {
            main(host, "setValue:forKey:", "0x0", str(registry));
            log("[Cylinder] Поворот выключен");
            return;
        }
        findPages(icons, root);
        radians = slider("cubeAngle", typeof cubeAngle === "undefined" ? 0 : cubeAngle, 80, 35, 90) * Math.PI / 180;
        distance = width * 300 / slider("cubeDepth", typeof cubeDepth === "undefined" ? 0 : cubeDepth, 100, 25, 160);
        inside = flag("cubeReverse", typeof cubeReverse === "undefined" ? undefined : cubeReverse);
        type = str("{CATransform3D=dddddddddddddddd}");
        str(animationKey);
        str("bounds.origin.x");
        main(host, "setValue:forKey:", bag, str(registry));
        running = true;
        timer = setTimeout(tick, 30);
        log("[Cylinder] Страниц: " + pages.length + " · " + width + " pt");
    } catch (e) { stop(); log("[Cylinder] " + String(e)); }
    finally { free(); }
})();
