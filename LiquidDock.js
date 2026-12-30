// @param: switch | fxLiquidDockoff | Выключить эффект | false
// @param: slider | fxLiquidDockspeed | Скорость (%) | 100 | 40-200
// @param: slider | fxLiquidDockalpha | Непрозрачность (%) | 60 | 20-100
// @param: slider | fxLiquidDockfill | Уровень воды (%) | 56 | 20-95

// LiquidDock for Cyanide · standalone JavaScriptCore script
(() => {
    "use strict";
    const name="LiquidDock",dock=true;
    const art={
    "wave0": "iVBORw0KGgoAAAANSUhEUgAAAgAAAACIBAMAAABjKk5VAAAAMFBMVEV9bvZ8ZvR7XvF6Vu5+d/l5T+xMaXF5Set4Q+l/f/uCiP2zv/fA5f/R///N+v/R//9pHFt8AAAAEHRSTlPJuKeY2YoAfnTo9rrtKpddTgpWcQAAAAlwSFlzAAALEwAACxMBAJqcGAAAAoBJREFUeNrt2C9zE0EcxvH1YNA4LBKJrWEGi8LjbioRvAFmsJhj+ga6RPBnOjBQgcBwvUldXXJv4EgcqknZSwttmKPc7f52d5jf93GJeXY/+yeTNU+UxwAAAAAAAAAAAAAAAAAAAFxJ0Zwt2voi08XZ6iTtuJL19wI0602v/Z3Nx+Uq1exT9pv+dtuTRAaJ+/8EcO2V/Wsmbgxxp5+8fwugWPfbb6/DMtp1kKPfbOvbAYm2C7L0XwI0w+rPhxDhLsjU/wugaAfXb4YwFT4H2fovAObXXT3919F3yfnn6zce/OKbIGe/8eEXXoSs/Q7gtLaeqY8l5p+33xRtZb0zCd+GuftNXZUBmdQ/wvp3c/ebb2VQbNhBnNf7mftDAcpXIQfxNHT+wf2TYAC3DX0Pojv+pUCC+vcEAErP36N5LTL/sH4RALcNxy9CIbD9BfplALpFWI3961OVgvHulwLoFmHED9JuK7f8Yf1iAN0iHJ8M3n1VKR6/fkGAbghDHmvcs0+E6fv2iwJ0Q5j+4yw2bazp+/ULA3RDuGYZuje/iNP36RcH6K6j/ufrzXP3fhk94/r3zNcd8Tywh65rsVzNZl3zbNasF+6LI/tyJ0nG9D+MAXA+iNf1lXxKNfmx/dEA/pcAAAAAAAAAAAAAAKAX4ItRnZvmjW6AG+wA9TsAAAAAAAAAAAAAAACtAG9vqc5tAAAAAAAAAAAAAAAAAAAAnQDv7qjOXQAAAAAAAAAAAAAAAAAAAJ0A7++pzn0AAAAAAAAAAAAAAADQCnDwSHUeAwAAAAAAAAAAAACgFuDDU9V5BgAAAAAAAAAAKAb4+Fx1XgAAAAAAAAAAAIoBjj6rzuFPAQoPo1ObnkgAAAAASUVORK5CYII=",
    "wave1": "iVBORw0KGgoAAAANSUhEUgAAAgAAAACIBAMAAABjKk5VAAAAMFBMVEUjmOIcjN4rouUVgtpMaXExq+hM0/U8u+1T3fhCw/A2s+tHy/Jc6fyY2vS2+P7R//8dSidYAAAAEHRSTlOPgZx1AKfZvOXGsc/0s+xPgiU0hQAAAAlwSFlzAAALEwAACxMBAJqcGAAAAnlJREFUeNrt2btO40AUxvF5AQoegIZ+K2o6WuSKkhZRbUu1lGgKRL/NPgAST7DS1imsaGFZISEldFyEY5q0xOsJhNtysWfOeITO/+vS5Dvzm4lj2WZFeQwAAAAAAAAAAAAAAAAAAMDTVNWgfMigqroerKv+VwGq22lt/pDpx7POELrs/x8gu33W/WyKs3H81Xfc/xKgbi/yN+NmiLv8zvvNy/r8g0QlSNBv2tVHJUjS/wiQNau/GyHCtSBR/wwgGzaun44wEiZI1m9mp6/IW6Uv+ztI1288+MUPQcp+B7Daln+2Cccy60/aXwNMytwz5Y3E+tP2m4D+ehNGKdcv0m/8jt/jMRyH/vkl7jdB/e4YHodd/fPE/cEAQT/ESfD6Q/v75tKGpu/7f5QNCyuQoP49AQDreVNS3/xYkYT0iwDY3XLkc/x6VigB/TIAbhNaPq6ppLY/sF8KwG3CuNW9b8+KxrdfDKD+qvKm4QjZpLy04vHrFwRw57DJCHV9YaPEp18UwI3w0UGsD1+k5fv1CwO4Ed55dOse+EZcvk+/OIC7HL3+CH/6sL9no6ddfwSA+xnc25xq9pLn7i1PB6tv3b9nzjeiZHO3Xz5J0dvZ6DRN+7/GAvgsAQAAAAAAAAAANANc/1SdXwAAAAAAAACgGeDqu+r8AAAAAAAAAADNABdbqrMNwIlugG8AAAAAALoBTvdV5wAAAAAAAAAAAFAM8HdNddYBAAAAAAAAAADFAEeLqvMFAAAAAAAAAAAAQC/Ab6M6cwAAAAAAAAAAAAAAAKAV4HBedRYAAAAAAAAAAAAAAFAL8GdJdZYBAAAAAAAAAAAA9AKMBqoz/AegxMV5Bw+VKQAAAABJRU5ErkJggg=="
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
        off:setting("fxLiquidDockoff",typeof fxLiquidDockoff==="undefined"?undefined:fxLiquidDockoff,false),
        speed:setting("fxLiquidDockspeed",typeof fxLiquidDockspeed==="undefined"?undefined:fxLiquidDockspeed,100,40,200),
        alpha:setting("fxLiquidDockalpha",typeof fxLiquidDockalpha==="undefined"?undefined:fxLiquidDockalpha,60,20,100),
        fill:setting("fxLiquidDockfill",typeof fxLiquidDockfill==="undefined"?undefined:fxLiquidDockfill,56,20,95)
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
    function dockView(){
        const icons=get(r_class("SBIconController"),"sharedInstance");
        const manager=get(icons,"iconManager");
        let folder=get(manager,"rootFolderController");
        if(!valid(folder))folder=get(icons,"rootFolderController");
        let view=get(folder,"rootFolderViewIfLoaded");
        if(!valid(view))view=get(folder,"viewIfLoaded");
        return get(view,"dockView");
    }
    function sense(){
        return {key:1};
    }
    function paint(root,w,h){
    const host=get(dockView(),"layer");
    const width=readInt(host,"bounds.size.width",w-32),height=readInt(host,"bounds.size.height",96);
    const tank=clip(box(root,"tank",width/2,height/2,width,height),Math.min(37,height*.4));
    for(let i=0;i<2;i++){
        const wave=sprite(tank,"wave"+i,width,height*(1-opt.fill/100)+height*.42+i*6,width*2,height*1.25);
        animate(wave,"position.x",i?[0,width]:[width,0],i?4.6:6.8);
        animate(wave,"position.y",[height*(1.4-opt.fill/100)+i*4,height*(1.32-opt.fill/100)+i*4,height*(1.4-opt.fill/100)+i*4],4+i*1.5);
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
        let installed=false;
        if(dock){
            const icons=get(get(dockView(),"dockListView"),"layer");
            if(valid(icons)&&main(icons,"superlayer")===host){
                main(host,"insertSublayer:below:",root,icons);installed=true;
            }
        }
        if(!installed)main(host,"addSublayer:",root);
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
            const target=(!off&&onHome)?(dock?get(dockView(),"layer"):home):null;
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
