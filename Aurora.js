// @param: switch | fxAuroraoff | Выключить эффект | false
// @param: switch | fxAuroranoHome | Скрыть на домашнем экране | true
// @param: switch | fxAuroralock | Экран блокировки | true
// @param: slider | fxAuroraspeed | Скорость (%) | 100 | 40-200
// @param: slider | fxAuroraalpha | Непрозрачность (%) | 78 | 20-100
// @param: slider | fxAuroraheight | Высота центра (%) | 45 | 20-77
// @param: slider | fxAuroratone | Палитра | 1 | 1-3

// Aurora for Cyanide · standalone JavaScriptCore script
(() => {
    "use strict";
    const name="Aurora",dock=false;
    const art={
    "veil1": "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",
    "veil0": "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",
    "veil2": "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"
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
        off:setting("fxAuroraoff",typeof fxAuroraoff==="undefined"?undefined:fxAuroraoff,false),
        noHome:setting("fxAuroranoHome",typeof fxAuroranoHome==="undefined"?undefined:fxAuroranoHome,true),
        lock:setting("fxAuroralock",typeof fxAuroralock==="undefined"?undefined:fxAuroralock,true),
        speed:setting("fxAuroraspeed",typeof fxAuroraspeed==="undefined"?undefined:fxAuroraspeed,100,40,200),
        alpha:setting("fxAuroraalpha",typeof fxAuroraalpha==="undefined"?undefined:fxAuroraalpha,78,20,100),
        height:setting("fxAuroraheight",typeof fxAuroraheight==="undefined"?undefined:fxAuroraheight,45,20,77),
        tone:setting("fxAuroratone",typeof fxAuroratone==="undefined"?undefined:fxAuroratone,1,1,3)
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
    for(let i=0;i<3;i++){
        const y=h*opt.height/100+i*54;
        const l=sprite(root,"veil"+((i+opt.tone-1)%3),w/2,y,w*1.68,h*.62);
        animate(l,"position.x",[w*.5,w*(i%2?.28:.74),w*.48,w*(i%2?.68:.27),w*.5],15+i*4);
        animate(l,"position.y",[y,y-42,y+32,y-23,y],18+i*5);
        animate(l,"transform.rotation.z",[-.22,-.13,.14,-.22],13+i*5);
        animate(l,"transform.scale.y",[1,.7,1.14,1],12+i);
        animate(l,"opacity",[.65,.96,.59,.9,.65],8+i*3);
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
