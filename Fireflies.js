// @param: switch | fxFirefliesoff | Выключить эффект | false
// @param: switch | fxFirefliesnoHome | Скрыть на домашнем экране | false
// @param: switch | fxFireflieslock | Экран блокировки | false
// @param: slider | fxFirefliesspeed | Скорость (%) | 100 | 40-200
// @param: slider | fxFirefliesalpha | Непрозрачность (%) | 100 | 20-100
// @param: slider | fxFirefliesamount | Количество | 9 | 2-18
// @param: slider | fxFirefliessize | Размер (%) | 100 | 55-155
// @param: slider | fxFirefliestone | 1 Золото  2 Мята  3 Лайм  4 Микс | 4 | 1-4

// Fireflies for Cyanide · standalone JavaScriptCore script
(() => {
    "use strict";
    const name="Fireflies",dock=false;
    const art={
    "light2": "iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAMFBMVEVMaXGk/2mj/2ml/2qk/2mj/2ij/2mj/2uk/2qj/2mk/2mk/2qj/2mk/2mr/3XV/7mipf95AAAAD3RSTlMAMyYRQBtOCFtqeZi73vzetapjAAAACXBIWXMAAAsTAAALEwEAmpwYAAAB0UlEQVR42pVVy23CQBTk5jOIBkCiAivijIQoIFE6QIijJR/cQRQ6wOkgpgPsDmw6wHSA00GcmfcW8zN6ZC4cZpiZXe/u63T+g8jhMR/6wPiBwlNaJUEb7/sv74I3379XkAf3OhyO8NOiiPj3oQNNbnp4oS/8oNvticIfB7c83LsOzLlWMED5/kQV1yFeqHx/Kpio4sIiYkDDqwIhZwsaDMjPFsCcih4tmgQxAL9woIIWwTkBBuSXn8AHFbQ4ZaCiGDheFbQ41fTUYEZ+FcdrKuZqETQJNAAfC6igxSkDCWJw4qkQi5GuwwuRIAZx/JUA31DQAhlSwpMEGKyUp2INC8loBNMZDZJkk6bbJKEFMpwgkgqLJQ1SAS2QwRKR64gKSMD/CwAezEAJaYlt0go0yCjIaaEluFVchFZINlmxK8t9kcPClbgQICHNwEMBC5RoBLIIVEBCUR6q6lgWyGAJXcaFICvKCiiL/Fogq0THTbY7VHVdHff5li25zjvBT13/tgj67YLJ8wIzwihpLtPaKHOr7Y9lfG7zwNhHzjy09rG3Lo559ezLa15/8wExnyD7ETOfQfshNZ9i8zG3x4E5UOyRZA81cyzag9UezU8M91b8ARimYKvREN77AAAAAElFTkSuQmCC",
    "light0": "iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAMFBMVEX6xkP8zUH9zkH7zkH7zEH7zUH7zUH7zUH7zUH7zUH7zkH7zUH7zUH70VD94pH+8clHphjaAAAADnRSTlMBFwwkMDxJVmV2lrjd/OattfEAAAAJcEhZcwAACxMAAAsTAQCanBgAAAGwSURBVHjalZX9cYJQEMQdOyA2oHbgmA5MOoh2IOlA6YDYQZ4dSDoIdiB2IOkgpoOY3XsHohBO9y9n7sfugu+j07lL3SHUbx+3IJgEIvxong8C1UMTIY+PRWJSzw+C3lg1AtGvzzF5fIImYnJFIF/HiqDHlUGP8+cp9EJidGmh86lKiYoBA/j4LITmNGFI/8KAz4cqelQt0AABMl9CnpiMzy26gx4DwvB1KVqAQMiozPAGM5lHsRBzb3GuSAPM30QkaFHUlAQYFHMStCgzmCAGGDmIBC3KjCETYBD5OYkYFswYnhPEwLmCoEWRAYAJMFg5l0DOvdMCGRUACTRIEk/AAhkK+ApIWLl1kkLJBhbLRVmCACpENEhFtIilRAVABbf+SDMo/dw4KaGAfwkmJOmWwA4WyPCvUelIINvn+SFTQFt6AB2RsM1yKNsxgy3rwD4/HvNDG/D18/vdDEQKnE4KxPcCZsSNJf9/zZYPZX5q+8+66e9uXTDmkrtl0bYve3Pj2FvP3Lzm9jcPEPsIMg8x8xi0D1LzKLYPc/M6sC8U80qyLzX7WrQvVvtqti/3Rv0BsZAnj8scP8kAAAAASUVORK5CYII=",
    "light1": "iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAMFBMVEWb/+SU/9+V/+CV/+CV/+CV/+GV/+CW/+CV/+CV/+GV/+CV/+CV/+CV/+Cu/+jU//LJL+2PAAAADnRSTlMBLR88TBNcCmx7l7XT9CqIdGEAAAAJcEhZcwAACxMAAAsTAQCanBgAAAHLSURBVHjalZXNbcJAEIW5cYZUQCQKQE4HWCkgkkUDkcWRC9oO0KYDTAeYDjAdYDqI00FMBzhvZtdggskLc+Hwvn3zxuxPp/NQGa2/5HkUTe4ixkS+WomurI6eUZG4zG7Xz53skIlp0d8gDXq9Pn6GN0RX9Z4vJa6bmKbuCPPLQPVAS4lrC6P6U+BrpIRpGrx5PUR5YtiwgMFA9JdQayxEv2HhDNxyV5KjYeENsP41Rr2Lx5UFRmjoZwKDnDuIgdOnC0eIRd1DO8AAutUSYhxcehjtEIa1LoRa1IDMoAZTaz+SZGntwllgjnMEAGKQaKmF9HAhuoiADmKQJKs0XYMQi2CEELM6gnSAf6qFLtKjDiGAdIDBKs1Q8ICFhlCgjiAGWZbnIMTCh6gB7bDaQAexXWsPD8gQkhEd0myXF0W+h4VdaEoZwwOxAtBBKBBfAEzpMm52h6Isi8/91qXEnAK4KeMpIuwOX8fTN4D1UoGefIgmkBdlVZVF3gpYBY5VdVLAPg7QFvdD0jH5hyKfmv5Z/O+mG4ZuObpp6banB4cfPXp46fGnFwi/guglRq9BfpHSq5hf5vQ54A8KfZL4o8afRfqw/uNp5o97a/0A2PsbeeVBriAAAAAASUVORK5CYII="
};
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
        return v > 40 && v < 2000 ? v : fallback;
    }
    function yes(v) {
        return v === true || v === "true" || Number(v) === 1;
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
        const data = own(msg(alloc("NSData"), "initWithBase64EncodedString:options:", textBuffer(png), 0), "PNG");
        const img = own(msg(alloc("UIImage"), "initWithData:", data), "UIImage");
        return required(msg(img, "CGImage"), "CGImage");
    }
    // Keep each NSString modest in size, including on bridges with short transfers.
    function textBuffer(s) {
        if (s.length < 950) return str(s);
        const t = own(msg(alloc("NSMutableString"), "init"), "NSMutableString");
        for (let i=0; i<s.length; i+=920) msg(t, "appendString:", str(s.slice(i,i+920)));
        return t;
    }

    function setting(key,value,fallback,min,max) {
        if(typeof fallback==="boolean"){
            if(value==null&&typeof r_pref_bool==="function")value=r_pref_bool(key);
            return value==null?fallback:yes(value);
        }
        if(!Number(value)&&typeof r_pref_num==="function")value=r_pref_num(key);
        return Math.max(min,Math.min(max,Math.round(Number(value)||fallback)));
    }
    const opt={
        off:setting("fxFirefliesoff",typeof fxFirefliesoff==="undefined"?undefined:fxFirefliesoff,false),
        noHome:setting("fxFirefliesnoHome",typeof fxFirefliesnoHome==="undefined"?undefined:fxFirefliesnoHome,false),
        lock:setting("fxFireflieslock",typeof fxFireflieslock==="undefined"?undefined:fxFireflieslock,false),
        speed:setting("fxFirefliesspeed",typeof fxFirefliesspeed==="undefined"?undefined:fxFirefliesspeed,100,40,200),
        alpha:setting("fxFirefliesalpha",typeof fxFirefliesalpha==="undefined"?undefined:fxFirefliesalpha,100,20,100),
        amount:setting("fxFirefliesamount",typeof fxFirefliesamount==="undefined"?undefined:fxFirefliesamount,9,2,18),
        size:setting("fxFirefliessize",typeof fxFirefliessize==="undefined"?undefined:fxFirefliessize,100,55,155),
        tone:setting("fxFirefliestone",typeof fxFirefliestone==="undefined"?undefined:fxFirefliestone,4,1,4)
    };
    const off=opt.off,onHome=!opt.noHome,onLock=!!opt.lock;
    const speed=(opt.speed||100)/100,alpha=opt.alpha/100;
    const tag="cyd"+name+"V1";
    const orderKey=tag+"Run";
    const contents=Object.create(null);
    const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
    function releaseAll(){
        while(owned.length)msg(owned.pop(),"release");
        for(const cache of [strings,numbers,contents]) for(const k of Object.keys(cache)) delete cache[k];
    }
    function img(id){
        if(!contents[id])contents[id]=texture(art[id]);
        return contents[id];
    }
    function make(kind){return own(msg(alloc(kind),"init"),kind);}
    function list(items){
        const a=make("NSMutableArray");
        for(const it of items)msg(a,"addObject:",it);
        return a;
    }
    function box(parent,id,x,y,w,h,kind){
        const l=make(kind||"CALayer");
        if(id)msg(l,"setName:",str(id));
        if(w)set(l,"bounds.size.width",w);
        if(h)set(l,"bounds.size.height",h);
        if(x)set(l,"position.x",x);
        if(y)set(l,"position.y",y);
        if(parent)msg(parent,"addSublayer:",l);
        return l;
    }
    function sprite(parent,id,x,y,w,h){
        const l=box(parent,id,x,y,w,h);
        msg(l,"setContents:",img(id));
        return l;
    }
    function clip(l,radius){
        msg(l,"setMasksToBounds:",1);
        if(radius)set(l,"cornerRadius",radius);
        return l;
    }
    function animate(l,key,values,duration,times,once){
        const anim=make("CAKeyframeAnimation"), isImage=key==="contents";
        msg(anim,"setKeyPath:",str(key));
        msg(anim,"setValues:",list(values.map(isImage?img:number)));
        if(isImage)msg(anim,"setCalculationMode:",str("discrete"));
        if(times)msg(anim,"setKeyTimes:",list(times.map(number)));
        set(anim,"duration",duration/speed);
        if(!once)set(anim,"repeatCount",1000000);
        msg(l,"addAnimation:forKey:",anim,str(key));
    }
    function sense(){
        return {key:1};
    }
    function paint(root,w,h){
    for(let i=0;i<opt.amount;i++){
        const id="light"+(opt.tone===4?i%3:opt.tone-1),s=(16+16*Math.random())*opt.size/100;
        const x=w*(.12+Math.random()*.76),y=h*(.18+Math.random()*.67),d=8+Math.random()*12;
        const l=sprite(root,id,x,y,s,s);
        animate(l,"position.x",[x,x-31,x+13,x+41,x+7,x],d);
        animate(l,"position.y",[y,y+45,y+22,y-45,y-12,y],d);
        animate(l,"opacity",[.18,.97,.5,1,.29,.18],2+Math.random()*4);
    }
}
    const saved={};
    const token=1+Math.floor(Math.random()*1000000000);
    let anchor=null,first=true,lastMessage="";
    function say(s){
        if(s!==lastMessage)log("["+name+"] "+s);
        lastMessage=s;
    }
    function apply(home,host,slot,state){
        // Keep only our sublayer in the registry, never a cached view pointer.
        const key=str(tag+slot),old=main(home,"valueForKey:",key);
        if(!valid(host)||!state||state.hide){
            if(valid(old)){
                main(old,"removeFromSuperlayer");
                main(home,"setValue:forKey:","0x0",key);
            }
            delete saved[slot];return;
        }
        if(!first&&valid(old)&&main(old,"superlayer")===host&&saved[slot]===state.key)return;
        const w=readInt(home,"bounds.size.width",402),h=readInt(home,"bounds.size.height",874);
        const root=box(null,tag+slot,0,0,0,0);
        set(root,"zPosition",dock?0:8);
        set(root,"opacity",alpha);
        paint(root,w,h,state,slot);
        main(host,"addSublayer:",root);
        if(main(root,"superlayer")!==host)throw new Error("Слой не установлен");
        if(valid(old))main(old,"removeFromSuperlayer");
        main(home,"setValue:forKey:",root,key);
        saved[slot]=state.key;
    }
    function tick(){
        try{
            const home=required(homeLayer(),"Домашний экран не загружен. Повтори запуск со SpringBoard.");
            if(first){
                anchor=home;
                main(home,"setValue:forKey:",off?"0x0":number(token),str(orderKey));
            }else{
                if(home!==anchor)return;
                const current=main(home,"valueForKey:",str(orderKey));
                if(!valid(current)||Number(main(current,"integerValue"))!==token)return;
            }
            const state=off?null:sense();
            const lock=(!off&&onLock)?lockLayer():null;
            const target=(!off&&onHome)?home:null;
            apply(home,target,"Home",state);
            apply(home,lock,"Lock",state);
            if(off){say("Выключено");return;}
            if(!onHome&&!onLock){say("Оба экрана отключены");return;}
            if(dock&&!valid(target))say("Жду появления дока");
            else if(state.message)say(state.message);
            else if(onLock&&!valid(lock))say("Жду экрана блокировки");
            else say("Включено");
            first=false;
            const delay=state.delay||(onLock||dock?5000:0);
            if(delay&&typeof setTimeout==="function")setTimeout(tick,delay);
        }catch(e){say(String(e));}
        finally{releaseAll();}
    }
    tick();
})();
