// @param: switch | fxVinyloff | Выключить эффект | false
// @param: switch | fxVinylnoHome | Скрыть на домашнем экране | false
// @param: switch | fxVinyllock | Экран блокировки | true
// @param: slider | fxVinylspeed | Скорость (%) | 100 | 40-200
// @param: slider | fxVinylalpha | Непрозрачность (%) | 100 | 20-100
// @param: slider | fxVinylsize | Размер (%) | 100 | 55-155
// @param: slider | fxVinylhorizontal | По горизонтали (%) | 73 | 15-85
// @param: slider | fxVinylheight | По вертикали (%) | 78 | 13-87
// @param: switch | fxVinylpreview | Предпросмотр | false

// Vinyl for Cyanide · standalone JavaScriptCore script
(() => {
    "use strict";
    const name="Vinyl",dock=false;
    const art={
    "pin": "iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAMFBMVEVMaXHm5uaQkZTw8PDj4+O1tbjs7Ozv7+/t7e1jZWrs7Ozt7e23uLljZGkVFx8jJSxXbRj6AAAADnRSTlMA8foSofFxUSv+U3Px/lVNMm4AAAAJcEhZcwAACxMAAAsTAQCanBgAAABbSURBVHjaY2BgYF6WZcAABMyOQaoiIFaj/rt3nySAArLvgGCiAQOLHojxyIHB8B+I8V6YYek7MDjOsAnC0IYx1BhKYVJwxXDtzJJQA+FWgCzVEYFYX5ZuwMAAAIcZRUrvl4zgAAAAAElFTkSuQmCC",
    "disc": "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"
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
        off:setting("fxVinyloff",typeof fxVinyloff==="undefined"?undefined:fxVinyloff,false),
        noHome:setting("fxVinylnoHome",typeof fxVinylnoHome==="undefined"?undefined:fxVinylnoHome,false),
        lock:setting("fxVinyllock",typeof fxVinyllock==="undefined"?undefined:fxVinyllock,true),
        speed:setting("fxVinylspeed",typeof fxVinylspeed==="undefined"?undefined:fxVinylspeed,100,40,200),
        alpha:setting("fxVinylalpha",typeof fxVinylalpha==="undefined"?undefined:fxVinylalpha,100,20,100),
        size:setting("fxVinylsize",typeof fxVinylsize==="undefined"?undefined:fxVinylsize,100,55,155),
        horizontal:setting("fxVinylhorizontal",typeof fxVinylhorizontal==="undefined"?undefined:fxVinylhorizontal,73,15,85),
        height:setting("fxVinylheight",typeof fxVinylheight==="undefined"?undefined:fxVinylheight,78,13,87),
        preview:setting("fxVinylpreview",typeof fxVinylpreview==="undefined"?undefined:fxVinylpreview,false)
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
    const mc=get(r_class("SBMediaController"),"sharedInstance");
    const playing=yes(get(mc,"isPlaying"));
    const info=get(mc,"_nowPlayingInfo");
    let data=null;
    if(valid(info)&&yes(r_responds(info,"objectForKey:"))){
        for(const k of ["kMRMediaRemoteNowPlayingInfoArtworkData","artworkData"]){
            const raw=main(info,"objectForKey:",str(k));
            if(valid(raw)&&yes(main(raw,"isKindOfClass:",r_class("NSData")))){
                data=raw;break;
            }
        }
    }
    if(!playing&&!valid(data)&&!opt.preview)return {hide:true,delay:4500,message:"Ожидание проигрывателя"};
    const key=String(data)+"-"+playing+"-"+opt.preview;
    if(saved.Home===key||saved.Lock===key){
        const ready=!onLock&&saved.Home===key;
        if(ready)return {key,delay:4500,message:lastMessage};
    }
    let cover=null;
    if(valid(data)&&Number(main(data,"length"))<12000000){
        // Keep only a decoded image while constructing the layers, no files or network.
        const img=msg(alloc("UIImage"),"initWithData:",data);
        if(valid(img)){own(img,"UIImage");cover=msg(img,"CGImage");}
    }
    return {key,cover,spin:playing||opt.preview,delay:4500,message:valid(cover)?"Обложка загружена":opt.preview?"Предпросмотр пластинки":"Нет обложки · стандартная этикетка"};
}
    function paint(root,w,h,state){
    const size=opt.size*1.17,x=w*opt.horizontal/100,y=h*opt.height/100;
    const record=sprite(root,"disc",clamp(x,size/2+6,w-size/2-6),clamp(y,size/2+55,h-size/2-35),size,size);
    if(valid(state.cover)){
        const label=clip(box(record,"cover",size/2,size/2,size*.4,size*.4),size*.2);
        msg(label,"setContents:",state.cover);
        msg(label,"setContentsGravity:",str("resizeAspectFill"));
    }
    sprite(record,"pin",size/2,size/2,size*.056,size*.056);
    if(state.spin) animate(record,"transform.rotation.z",[0,Math.PI,2*Math.PI],4.6);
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
