// @param: switch | snowOff | Выключить снег | false
// @param: switch | snowHome | Домашний экран | true
// @param: switch | snowLock | Экран блокировки | true
// @param: slider | snowDensity | Густота (%) | 100 | 25-200
// @param: slider | snowSpeed | Скорость (%) | 100 | 50-180
// @param: slider | snowSize | Размер (%) | 100 | 60-180
// @param: slider | snowOpacity | Непрозрачность (%) | 90 | 20-100
// @param: slider | snowWind | Сила ветра | 18 | 1-100
// @param: switch | snowLeft | Ветер влево | false
// @param: switch | snowPlain | Только мягкие хлопья | false
// @param: switch | snowNoGlow | Без свечения | false
// @param: switch | snowNoSpin | Без вращения | false

// Snow for Cyanide · Home & Lock Screens · iPhone 16 Pro
// Run again to apply changes. Enable snowOff and run once to remove.
(() => {
    "use strict";
    const homeTag = "cyanideSnowHomeV1"; // Also replaces the original home-only version.
    const lockTag = "cyanideSnowLockV1";
    const runTag = "cyanideSnowRunV1";
    const pendingTag = "cyanideSnowLockSessionV1";
    const dot = "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAQAAAAngNWGAAAA7ElEQVR4nJWTIQ6DQBREIRsMggvUYDBojoDCoGo4AIoLoNb1BJwA2SMgK1EI0utMH6FNoW1SNmNmZ4b9+/8unrwdfBkFwMB2znZhFOmkRClIYBHKj2CoWJlylTqDEpahhJ/BiF1yVWrUyoIWVqGkOJtgiFCoJtCp1xX0MItS4ISvoKFEjnjBHjRqAiOsR6lx4uWsa9mMMhbjpln3J2ZWPWqFGy1Bn/5yTtSxxzu2RgfUBvckfymc0GPL1+MutmBEbXETGY/hpozD0sD0FZxQLW6qwCF4uPThZg6Px2Hgh6/Q4VE4PDOHh/vnV3gAp/cUr/dxrhUAAAAASUVORK5CYII=";
    const crystal = "iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAQAAABLCVATAAAB9ElEQVR4nK1Wu0oDURBNXGNQERaCnUZMZRFBFGyMVQoLLWxESOFXJKil+QE7bYKCYGdhxN6YQu18goUgkiCBuPsNx3Nnr4uoa0IYDuydx5nZnZm7dzeGmA6U0kQl6kciMiRBb1eJ+rCAExSslkRc1jilwFKgd4GsjomW0ISPS6RFW0ZG1gwls6bp8clY6pxoAnVSP7ANBwM4ww5L6ef1jJpD6we9dbI6JopjAy2SHzGDLBq4xyhxTylLyyM9LTLi3TTbZRd8Yp/391HDIFGjtE2LsZ+Q0aHZjm1pHq8MeMMNryWxlCjd0OLTk7djcKITJRlwiCJWUZF7e1KQ8ZgiPbFV6C2SVQrn+Gdps3gSegNtWc8tPUnJ6G16zPpE5r89crCGKm5lCxhcheO/spYmvVWynKhEwxjnLnElmYsprEiDvXD8njR+hR5XkrhkjzPqV6Ih7OIOF5gLLet4Z/Az5olnSu+0fPnmyLxjxNBfpY3JM1xj0uojOJZiDgizHtMSeCbJMs83FtWjaTyQUEXK6ot4kcabBr9QC6wpMnwyp3/2KIfNEHtSzpHVtnBqh+5R2rLWIylz71tULkhUtvPoHWXlRGqlqTVbefxqG1LtFVF7aQMoHSNqB5vaURtA4fA3UPscqX0g1T7Zaj8RBiq/NT1CLdEnXUR3s8UqE/QAAAAASUVORK5CYII=";
    const glow = "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAQAAADZc7J/AAABnUlEQVR4nK2VQYrCQBBFnRmN0RhFQ9AoCmZACC5EEAS3WXkGL+AZvIU3mRvWvCTdps1EZ5HmLyyr6v+q6u50t6RVi48a1Gb+R/0Eb2Ve0T8VvoC2ayVekTNi24AW+iNSpRfkjNIRx0BHyZQiFQFNLyo70hVXeqAPsl8Xj/PoxJAwBYraWWUXmicD8WUIfCwPj6s60RKGgEnvUs+DNJKxBApj/vl4e0QrEs/tF/QB6RMJZSqRzEGEFeIZESkkjDGe6zuKHkBZyErWEoM11gJPoCQcs4dSoJ3P7uX0mSwhbiSRLUiwYjyzXMLL16JdCpT1uyyUT6tTkr+h7eQgR3DASvAsiUzI6JP56KFlzF/UD2k3hrCXk6RyBinWHk9MJFQ9dKoCev4xVVa0vIN0lotcwQXrhGdDZEqGXocaAZ8pIxYtoe0U4k3u4IaV4kmIRGT4VQG9A30OTcC2xSzckapXyD/gjnXGsyUyJ2NI5mMnrAg0HsHKIjbexgYHqfFRtvQxNfqcG18oFq40C5dq42vdwsNi4Wmz8rjWy7x53n8B7NA1aRYW9jwAAAAASUVORK5CYII=";
    const owned = [];
    const strings = Object.create(null);
    const numbers = Object.create(null);
    const main = r_msg2_main;
    const msg = r_msg2;

    function valid(p) {
        return !!p && !/^(?:0x)?0+$/i.test(String(p));
    }
    function required(p, what) {
        if (!valid(p)) throw new Error(what);
        return p;
    }
    function own(p, what) {
        owned.push(required(p, what));
        return p;
    }
    function str(s) {
        if (!strings[s]) strings[s] = own(r_nsstr(s), "NSString");
        return strings[s];
    }
    function alloc(name) {
        return required(msg(required(r_class(name), name), "alloc"), name);
    }
    // KVC boxes floats and structure components without passing FP registers.
    function number(x) {
        const s = String(Math.round(x * 10000) / 10000);
        if (!numbers[s]) numbers[s] = own(msg(alloc("NSDecimalNumber"), "initWithString:", str(s)), s);
        return numbers[s];
    }
    function set(obj, key, value) {
        msg(obj, key.indexOf(".") < 0 ? "setValue:forKey:" : "setValue:forKeyPath:", number(value), str(key));
    }
    function readInt(obj, key, fallback) {
        const n = main(obj, "valueForKeyPath:", str(key));
        const v = valid(n) ? Number(main(n, "integerValue")) : 0;
        return v > 100 && v < 2000 ? v : fallback;
    }
    function yes(v) {
        return v === true || v === "true" || Number(v) === 1;
    }
    function flag(key, injected) {
        if (typeof injected !== "undefined") return yes(injected);
        return typeof r_pref_bool === "function" && yes(r_pref_bool(key));
    }
    function pref(key, injected, min, max, initial) {
        let v = Number(injected);
        if (!(v > 0) && typeof r_pref_num === "function") v = Number(r_pref_num(key));
        return Math.max(min, Math.min(max, v > 0 ? v : (initial || 100))) / 100;
    }
    function chosen(key, value) {
        if (typeof value !== "undefined") return yes(value);
        const saved = typeof r_pref_bool === "function" ? r_pref_bool(key) : undefined;
        return saved == null ? true : yes(saved);
    }
    function get(o, selector) {
        return valid(o) && yes(r_responds(o, selector)) ? main(o, selector) : null;
    }
    function lockLayer() {
        // Only use a loaded Cover Sheet view. Do not load or present a screen.
        for (const name of ["SBCoverSheetPresentationManager", "SBLockScreenManager"]) {
            const manager = get(r_class(name), "sharedInstance");
            const controller = get(manager, "coverSheetViewController");
            const view = get(controller, "viewIfLoaded");
            const layer = get(view, "layer");
            if (valid(layer)) return layer;
        }
        return null;
    }
    function homeLayer() {
        const controller = r_class("SBIconController");
        if (valid(controller) && yes(r_responds(controller, "sharedInstance"))) {
            const icons = main(controller, "sharedInstance");
            if (valid(icons) && yes(r_responds(icons, "viewIfLoaded"))) {
                const view = main(icons, "viewIfLoaded");
                if (valid(view)) return main(view, "layer");
            }
        }
        // Never attach to a keyboard, alert, or another arbitrary key window.
        const home = r_class("SBHomeScreenWindow");
        if (!valid(home)) return null;
        const app = main(r_class("UIApplication"), "sharedApplication");
        if (!valid(app)) return null;
        const win = main(app, "keyWindow");
        if (valid(win) && yes(main(win, "isKindOfClass:", home))) return main(win, "layer");
        const list = main(app, "windows");
        if (!valid(list)) return null;
        const count = Math.min(64, Number(main(list, "count")));
        for (let i = 0; i < count; ++i) {
            const w = main(list, "objectAtIndex:", i);
            if (valid(w) && yes(main(w, "isKindOfClass:", home))) return main(w, "layer");
        }
        return null;
    }
    function texture(png) {
        const data = own(msg(alloc("NSData"), "initWithBase64EncodedString:options:", str(png), 0), "PNG");
        const img = own(msg(alloc("UIImage"), "initWithData:", data), "UIImage");
        return required(msg(img, "CGImage"), "CGImage");
    }
    function build(host, tag) {
        const density = pref("snowDensity", typeof snowDensity === "undefined" ? 0 : snowDensity, 25, 200);
        const speed = pref("snowSpeed", typeof snowSpeed === "undefined" ? 0 : snowSpeed, 50, 180);
        const size = pref("snowSize", typeof snowSize === "undefined" ? 0 : snowSize, 60, 180);
        const opacity = pref("snowOpacity", typeof snowOpacity === "undefined" ? 0 : snowOpacity, 20, 100, 90);
        const wind = pref("snowWind", typeof snowWind === "undefined" ? 0 : snowWind, 1, 100, 18);
        const left = flag("snowLeft", typeof snowLeft === "undefined" ? undefined : snowLeft);
        const plain = flag("snowPlain", typeof snowPlain === "undefined" ? undefined : snowPlain);
        const noGlow = flag("snowNoGlow", typeof snowNoGlow === "undefined" ? undefined : snowNoGlow);
        const noSpin = flag("snowNoSpin", typeof snowNoSpin === "undefined" ? undefined : snowNoSpin);
        const angle = (left ? 1 : -1) * (wind - 0.01) * 0.285;
        const w = valid(host) ? readInt(host, "bounds.size.width", 402) : 402;
        const h = valid(host) ? readInt(host, "bounds.size.height", 874) : 874;
        const snow = own(msg(alloc("CAEmitterLayer"), "init"), "CAEmitterLayer");
        msg(snow, "setName:", str(tag));
        set(snow, "bounds.size.width", w);
        set(snow, "bounds.size.height", h);
        set(snow, "position.x", w / 2);
        set(snow, "position.y", h / 2);
        set(snow, "zPosition", 10);
        set(snow, "opacity", opacity);
        msg(snow, "setEmitterShape:", str("line"));
        set(snow, "emitterPosition.x", w / 2 + h * Math.tan(angle) / 2);
        set(snow, "emitterPosition.y", -10);
        const span = w + 110 + h * Math.abs(Math.tan(angle));
        set(snow, "emitterSize.width", span);

        // For a line emitter, π points down in UIKit coordinates.
        const cells = own(msg(alloc("NSMutableArray"), "init"), "NSMutableArray");
        function stream(png, rate, velocity, scale, drift) {
            const c = own(msg(alloc("CAEmitterCell"), "init"), "CAEmitterCell");
            msg(c, "setContents:", texture(png));
            const v = velocity * speed;
            // Keep the average number of visible particles stable across speeds.
            set(c, "birthRate", rate * density * speed * span / 512);
            set(c, "lifetime", (h + 36) / (v * 0.74));
            set(c, "velocity", v);
            set(c, "velocityRange", v * 0.18);
            set(c, "emissionLongitude", Math.PI + angle + drift);
            set(c, "emissionRange", 0.23);
            set(c, "scale", scale * size);
            set(c, "scaleRange", scale * size * 0.38);
            set(c, "alphaRange", 0.48);
            if (png === crystal && !noSpin) set(c, "spinRange", 1.4);
            msg(cells, "addObject:", c);
        }
        stream(dot, 9.5, 68, 0.17, 0.035);
        if (!noGlow) stream(glow, 2.4, 97, 0.57, -0.061);
        if (plain) stream(dot, 4.5, 117, 0.33, -0.026);
        else stream(crystal, 3.8, 111, 0.32, -0.026);
        msg(snow, "setEmitterCells:", cells);
        return snow;
    }
    function releaseAll() {
        while (owned.length) msg(owned.pop(), "release");
        for (const key of Object.keys(strings)) delete strings[key];
        for (const key of Object.keys(numbers)) delete numbers[key];
    }
    function replace(host, key, snow) {
        if (!valid(host)) return;
        const old = main(host, "valueForKey:", str(key));
        if (valid(snow) && main(snow, "superlayer") !== host) {
            main(host, "addSublayer:", snow);
            if (main(snow, "superlayer") !== host) throw new Error("Слой не добавлен");
        }
        if (valid(old) && old !== snow) main(old, "removeFromSuperlayer");
        main(host, "setValue:forKey:", valid(snow) ? snow : "0x0", str(key));
    }
    // A newly created Cover Sheet can replace the old view after unlocking.
    // Reacquire both views on each check. Only the current session may attach.
    function followLock(anchor) {
        if (typeof setTimeout !== "function") return;
        // A numeric token also distinguishes a reallocated layer at the same address.
        const token = 1 + Math.floor(Math.random() * 1000000000);
        main(anchor, "setValue:forKey:", number(token), str(runTag));
        function check() {
            try {
                const current = homeLayer();
                if (!valid(current) || current !== anchor) return;
                const saved = main(current, "valueForKey:", str(runTag));
                if (!valid(saved) || Number(main(saved, "integerValue")) !== token) return;
                const snow = main(current, "valueForKey:", str(pendingTag));
                if (!valid(snow)) return;
                const target = lockLayer();
                if (valid(target) && main(snow, "superlayer") !== target) {
                    const previous = main(snow, "superlayer");
                    if (valid(previous)) replace(previous, lockTag, null);
                    replace(target, lockTag, snow);
                    log("[Snow] Снег добавлен на экран блокировки");
                }
                setTimeout(check, 4000);
            } catch (e) {
                log("[Snow] Обновление блокировки: " + String(e));
            } finally { releaseAll(); }
        }
        setTimeout(check, 2000);
    }
    try {
        const off = flag("snowOff", typeof snowOff === "undefined" ? undefined : snowOff);
        const showHome = !off && chosen("snowHome", typeof snowHome === "undefined" ? undefined : snowHome);
        const showLock = !off && chosen("snowLock", typeof snowLock === "undefined" ? undefined : snowLock);
        const home = homeLayer();
        if (valid(home)) {
            main(home, "setValue:forKey:", "0x0", str(runTag));
            const prior = main(home, "valueForKey:", str(pendingTag));
            if (valid(prior)) {
                const parent = main(prior, "superlayer");
                if (valid(parent)) replace(parent, lockTag, null);
                main(home, "setValue:forKey:", "0x0", str(pendingTag));
            }
            replace(home, homeTag, showHome ? build(home, homeTag) : null);
            if (showHome) log("[Snow] Домашний экран включён");
        } else if (showHome) log("[Snow] Домашний экран не найден");
        const lock = lockLayer();
        if (showLock) {
            const snow = build(home, lockTag);
            if (valid(lock)) {
                replace(lock, lockTag, snow);
                log("[Snow] Экран блокировки включён");
            } else {
                log("[Snow] Экран блокировки пока не загружен. Заблокируй и разбуди iPhone.");
            }
            if (valid(home)) {
                main(home, "setValue:forKey:", snow, str(pendingTag));
                followLock(home);
            }
        } else {
            replace(lock, lockTag, null);
            if (!showHome) log("[Snow] Снег выключен");
        }
    } catch (e) {
        log("[Snow] " + String(e));
    } finally { releaseAll(); }
})();
