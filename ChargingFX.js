// @param: switch | fxChargingFXoff | Выключить эффект | false
// @param: switch | fxChargingFXnoHome | Скрыть на домашнем экране | false
// @param: switch | fxChargingFXlock | Экран блокировки | true
// @param: slider | fxChargingFXalpha | Непрозрачность (%) | 100 | 20-100
// @param: slider | fxChargingFXsize | Размер (%) | 100 | 55-155
// @param: slider | fxChargingFXseconds | Длительность (сек) | 4 | 2-9
// @param: switch | fxChargingFXpreview | Предпросмотр | false

// ChargingFX for Cyanide · standalone JavaScriptCore script
(() => {
    "use strict";
    const name="ChargingFX",dock=false;
    const art={
    "halo": "iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAMFBMVEUi96Ag+Zkg+5og+Jkg95kg+Jgg+Jkg+Jkg+Jgg+Jkg+Jkg+Jkg+Jkt+J5++8TA/uJsJ4TLAAAADnRSTlMBFgssOVUhR2V2sZPT9zu+nn8AAAAJcEhZcwAACxMAAAsTAQCanBgAAAHFSURBVHjanZXBbcJAEEURHZgDZ9gWHLkBVqICC67IUirAcgWRoINYdGBoALaDyOkgpoOQDkL+zKyNrVgeJf/C4T/9P7usd0ejP2lsoNmwPYAYMw9YE2P6/aBRH0H+9Jm16SPIh5eEYYSf38SY/dCLie6kmI/9J2sXQkw6EWPxYZMWQrQjDOYLQ9sIxCYw3YCE/IxFRNSJQECC/GXmtUVL1IqgAPHTGFoJ0Yow8ykVZFnsRS2IaBZiOED83c4TFGHqBiwBBSnZJGrZWizEdwBIEND4QthFVAPcsMzYzyEmsu2jgwC7TOO1+ES8xCvqEKBpqH0i2h0MoGG92+e5g/L8FRHoqAHfQAHOXY5EUAR3zOoRqGGfH1wBuTMiqMMPYQJsIzUgoCjKEgQi0IHNZEBmJOBwgQ/ieBaAhvAAZkSDg19VIBx1yJT1IlIPVJAHVn4ZDYCG0zsBH2/U0QZklQLcbg/Ahi2AZyyr69f3Z1XylD0ARrje7wCK/wKDFYNDqssc3ih1q/U/S/271QOjHjn90GrHXv1w9E9P/XjVz1+9QPQrSL3E1GtQv0jVq1i/zNXnQH9Q1CdJf9T0Z1F/WPWnWX/ce/UD83Ewl5/o1owAAAAASUVORK5CYII=",
    "bolt": "iVBORw0KGgoAAAANSUhEUgAAAHgAAAB4BAMAAADLSivhAAAAMFBMVEVMaXHQ/+HQ/+HU/97Q/+HQ/+HQ/+HQ/+HQ/+HQ/+HQ/+DQ/+LQ/+HQ/+HQ/+HQ/+GJslP0AAAAD3RSTlMA1uwIUr35fj6nEyCUai3Kh3x/AAAACXBIWXMAAAsTAAALEwEAmpwYAAACRklEQVR42u2ZPU4CURSFB4GIgMSEShvsSRAb69kBJCyAwsZK2IFUtrADkA1IXAE7YHYgIdGWgAKi4JVhhmFG5ue9c2NMjKf/EnLIO+feO4ryLzdFOPATg40fM+DojAH3Xhl20ScOD+gFZsMZOoXhA6IiDN8QdVE2ViGqovADEam4XUR93C6iPAg/rtgRwy6agHBb/9UL0K6yDi8xOKmzBD6qwhr+gNhUZQ1fQvDdmqUjCC4bMPSo9g0We1QFE9YANnFmwjUAPjdZ6gBw02SnDLugR3W7gecMu2jGsAt5VD0LfpNmDy2W3qXh5y0sXTbxzBaWflTRLUsN3C75sonYWOmyGdjhGlBQllpAQXmrG9TnPprkAwvKWyeBfe6taV/crh29cuyqBva5t+bKj9nV9mXHneA+99SVQJ97ShMqKMSulL9dJZE+99CoJdLnHroWKyh3qQy7ZoIF5aqiYEEBdjV94SzDrqkq1ueuWnLsajDs8g9NR0HJ2vVd90675FqnLhGaAUFYxTtaesMpi4fmruz/+lhyI0ww7HKOFho69SKzq73v0rJwSLRj3HQh2jFuGuJ22YN0AZ04CN7omoKh6SprrMkBSzs8uOqjCWO52S4ZDQU9F6zsQi4sUSg0Te1BoekMXuxGUmes/GbwTrCDVA8KTXvwyoamI3jBq1ACWubswTvHWCN40wp+OBx3QDgEhaYteDUUHsJ3QyN4S4zbMhKaVvDmYHYVvCrMhonx+SEGheYmeEd5HE5mFcYXl5rySx+Z/ra+AA27TpN6Rt/KAAAAAElFTkSuQmCC",
    "ring": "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"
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
        off:setting("fxChargingFXoff",typeof fxChargingFXoff==="undefined"?undefined:fxChargingFXoff,false),
        noHome:setting("fxChargingFXnoHome",typeof fxChargingFXnoHome==="undefined"?undefined:fxChargingFXnoHome,false),
        lock:setting("fxChargingFXlock",typeof fxChargingFXlock==="undefined"?undefined:fxChargingFXlock,true),
        alpha:setting("fxChargingFXalpha",typeof fxChargingFXalpha==="undefined"?undefined:fxChargingFXalpha,100,20,100),
        size:setting("fxChargingFXsize",typeof fxChargingFXsize==="undefined"?undefined:fxChargingFXsize,100,55,155),
        seconds:setting("fxChargingFXseconds",typeof fxChargingFXseconds==="undefined"?undefined:fxChargingFXseconds,4,2,9),
        preview:setting("fxChargingFXpreview",typeof fxChargingFXpreview==="undefined"?undefined:fxChargingFXpreview,false)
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
    const ui=get(r_class("SBUIController"),"sharedInstance");
    const device=get(r_class("UIDevice"),"currentDevice");
    let plugged=null;
    if(valid(ui)&&yes(r_responds(ui,"isOnAC")))plugged=yes(main(ui,"isOnAC"));
    else if(yes(get(device,"isBatteryMonitoringEnabled"))){
        const v=Number(get(device,"batteryState"));
        if(v>0)plugged=v===2||v===3;
    }
    const show=plugged===true||opt.preview;
    return {hide:!show,key:plugged===true?2:1,delay:1800,message:plugged===null?"Нет данных о питании"+(opt.preview?" · предпросмотр":""):show?"Эффект зарядки":"Ожидание подключения"};
}
    function paint(root,w,h){
    const x=w*.5,y=h*.44,s=opt.size*1.4,d=opt.seconds;
    const hub=box(root,"pulse",x,y,0,0);
    set(hub,"opacity",0);
    animate(hub,"opacity",[0,1,1,0],d,[0,.08,.72,1],true);
    animate(hub,"transform.scale",[.42,1.09,1,1,1.17],d,[0,.12,.19,.81,1],true);
    sprite(hub,"halo",0,0,s*2.35,s*2.35);
    sprite(hub,"ring",0,0,s,s);
    const bolt=sprite(hub,"bolt",0,0,s*.48,s*.48);
    animate(bolt,"transform.scale",[1,1.18,1,1.15,1],d,null,true);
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
