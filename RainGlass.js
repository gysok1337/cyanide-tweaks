// @param: switch | fxRainGlassoff | Выключить эффект | false
// @param: switch | fxRainGlassnoHome | Скрыть на домашнем экране | false
// @param: switch | fxRainGlasslock | Экран блокировки | false
// @param: slider | fxRainGlassspeed | Скорость (%) | 100 | 40-200
// @param: slider | fxRainGlassalpha | Непрозрачность (%) | 74 | 20-100
// @param: slider | fxRainGlassamount | Густота (%) | 100 | 20-180
// @param: slider | fxRainGlasstilt | Наклон | 58 | 1-100
// @param: switch | fxRainGlassnoGlass | Без капель на стекле | false

// RainGlass for Cyanide · standalone JavaScriptCore script
(() => {
    "use strict";
    const name="RainGlass",dock=false;
    const art={
    "streak": "iVBORw0KGgoAAAANSUhEUgAAAAUAAABVBAMAAABzzzMhAAAAMFBMVEVMaXHb8v/b8v/b8//c8f/b8f/b8//b8v/Y8v/a8v/b8//b8v/b8v/b8f/b8v/b8/+5I/e3AAAAEHRSTlMAj0USHCcxTwg7WX9jdYhs0L2QUwAAAAlwSFlzAAALEwAACxMBAJqcGAAAAIJJREFUeNpN0A0RglAQRtEPRUVBRRQV/CMCEYhABCIQgQhEIAIRiEAEIhCBWXDf7p05BS5AVYDDUiUD1iwXdqHUSgJsWKk0wJZ1ygjsSa+0wIoNf/5i96zENTUOt0yEueHdCxHVxjlIxKOcHUnciHcHl/3GxaefncirFd8BFrn4tHMChdkvpLJ4L00AAAAASUVORK5CYII=",
    "drop": "iVBORw0KGgoAAAANSUhEUgAAABgAAABABAMAAADyhKpRAAAAMFBMVEVMaXGZzO2RxOmp1fGdzO2q1PCv2/K63vS14PTM6vn////B4/e04vPb8vz3/P/v+f1dwan9AAAAEHRSTlMASVg5a4Asjhyv/p0Ov+/gKAF70QAAAAlwSFlzAAALEwAACxMBAJqcGAAAASFJREFUeNpjYKABOICLw4Ob04CLw9FDHKcDiXMCmXMsDYWDZGsbKgfJ1rS0BIRr0Dg5CDuNjS3gHDZkDrOxsRmcc9jY2BjOaQZy4LYmAzlwW4FsY5hFPIJAYACzBsSRgZkM4ohBOYwgjjCU0wjiCEI5hmAO1GwwWzABYZigoADEzUpgoAAxDMLRAHMOQThqYE4ShKMI5ghBOEpgjgsUgHzEAeOAbGV2KYdwQJ5gDF9VGgoCIItYYldtBXMcgBzW+FVgdmgAiFO/rhwMQBx2GKcAxNm/ajcYgDl7V82Gc1hmrpoJBiDT2GbeBbLmrroJ9mrlzLk3Z95bdR3s0M67t9a9W7V+BsTbd2+tWrXqLTSwu+//W/V+BywWzO/eLSYhrQMAhAJt2kQiAxYAAAAASUVORK5CYII="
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
        off:setting("fxRainGlassoff",typeof fxRainGlassoff==="undefined"?undefined:fxRainGlassoff,false),
        noHome:setting("fxRainGlassnoHome",typeof fxRainGlassnoHome==="undefined"?undefined:fxRainGlassnoHome,false),
        lock:setting("fxRainGlasslock",typeof fxRainGlasslock==="undefined"?undefined:fxRainGlasslock,false),
        speed:setting("fxRainGlassspeed",typeof fxRainGlassspeed==="undefined"?undefined:fxRainGlassspeed,100,40,200),
        alpha:setting("fxRainGlassalpha",typeof fxRainGlassalpha==="undefined"?undefined:fxRainGlassalpha,74,20,100),
        amount:setting("fxRainGlassamount",typeof fxRainGlassamount==="undefined"?undefined:fxRainGlassamount,100,20,180),
        tilt:setting("fxRainGlasstilt",typeof fxRainGlasstilt==="undefined"?undefined:fxRainGlasstilt,58,1,100),
        noGlass:setting("fxRainGlassnoGlass",typeof fxRainGlassnoGlass==="undefined"?undefined:fxRainGlassnoGlass,false)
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
    function emit(parent,x,y,span,cells) {
        const e=box(parent,"particles",0,0,0,0,"CAEmitterLayer");
        msg(e,"setEmitterShape:",str(span?"line":"point"));
        set(e,"emitterPosition.x",x);set(e,"emitterPosition.y",y);
        if(span)set(e,"emitterSize.width",span);
        const all=cells.map(([id,options])=>{
            const c=make("CAEmitterCell");
            msg(c,"setContents:",img(id));
            for(const k of Object.keys(options))set(c,k,options[k]);
            return c;
        });
        msg(e,"setEmitterCells:",list(all));
        return e;
    }
    function sense(){
        return {key:1};
    }
    function paint(root,w,h){
    const tilt=(opt.tilt-50)/270;
    emit(root,w/2+tilt*h*.5,-25,w+190,[
        ["streak",{birthRate:45*opt.amount/100*speed,lifetime:3.8/speed,velocity:540*speed,velocityRange:140*speed,emissionLongitude:Math.PI+tilt,emissionRange:.035,scale:.66,scaleRange:.38,alphaRange:.56,spin:0}],
        ["drop",{birthRate:9*opt.amount/100*speed,lifetime:11/speed,velocity:94*speed,velocityRange:56*speed,yAcceleration:27*speed*speed,emissionLongitude:Math.PI+tilt,emissionRange:.07,scale:.34,scaleRange:.18,alphaRange:.58}]
    ]);
    if(!opt.noGlass)for(let i=0;i<14;i++){
        const x=(i*.618+.13)%1*w,y=70+(.41+i*.382)%1*(h-140),d=4+i*.52;
        const l=sprite(root,"drop",x,y,4+i%4,10+i%6);
        animate(l,"position.y",[y,y+2,y+4,y+73,y+81,y],d,[0,.42,.68,.86,.93,1]);
        animate(l,"opacity",[0,.68,.56,.58,0,0],d);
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
