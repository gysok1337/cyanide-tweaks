// @param: switch | fxSeasonsoff | Выключить эффект | false
// @param: switch | fxSeasonsnoHome | Скрыть на домашнем экране | false
// @param: switch | fxSeasonslock | Экран блокировки | false
// @param: slider | fxSeasonsspeed | Скорость (%) | 100 | 40-200
// @param: slider | fxSeasonsalpha | Непрозрачность (%) | 100 | 20-100
// @param: slider | fxSeasonskind | 1 Листья  2 Сакура  3 Снег  4 Звёзды | 1 | 1-4
// @param: slider | fxSeasonsamount | Густота (%) | 100 | 20-180
// @param: slider | fxSeasonssize | Размер (%) | 100 | 55-155

// Seasons for Cyanide · standalone JavaScriptCore script
(() => {
    "use strict";
    const name="Seasons",dock=false;
    const art={
    "sakura": "iVBORw0KGgoAAAANSUhEUgAAACwAAAAwBAMAAACYvoXSAAAAMFBMVEVMaXH/zNf/ydX/zNf/zNf/zNf9vs/+w9L/y9b/zNf2ibL/zNf2f635mLv8r8f+wNFBuduZAAAAC3RSTlMAfl2WsxZEL9Hl4mMcJiMAAAAJcEhZcwAACxMAAAsTAQCanBgAAAFkSURBVHjanZOxToRAEIbxFPU6G2Nxja2xuf4aY3uNvQ29jb3N2Xql5T2FFz0lA1xpIgM8AMQXgDcAE5fdmWXZIzFxGphvf2bnZ2cd5+/YOxnEk/WgGMDTydHjDYsB3g3NxymLwWeJMxbZNYkBrhjftdmzJ8UAL4xnMvXPpBjgnvASerFQ1O1TrjKyMPWyb2GYSnxs4zeJb2Gw+IONfYkvbax+1wQG95zt4EWHt3Yrc/kaGXhj4JphDWujSM64NDFkRCNSU4PfhH9AYbJTgF7eGOarUtWIqcGxwk0sH0FOdg4UDlJVqyTzdDphIvtEPmQ6ywhrWnw1B2KLraEqo0Z0K5jRGs0VnXEhvg9R7EhT6K4UFrs1SNY7n5VQYsLzoKs0GEeYch/6lweYipVukMloiEmBuSF23Ln0I6KcWndJ9CzCumkXrR/ExOvjtkyB+GlfycOlwF/ezlUdraoBKvjTufPf+AVKIbZ/VecP2QAAAABJRU5ErkJggg==",
    "star": "iVBORw0KGgoAAAANSUhEUgAAACoAAAAqBAMAAAA37dRoAAAAMFBMVEVMaXH/7ZP/7JP/7JP/7JP/65L/7JP/7JP/7JL/7JP/7ZP/7JL/7JP///7/76D/+dzVSMYrAAAADHRSTlMAImXdmQ6Aw/CrO1LJjm54AAAACXBIWXMAAAsTAAALEwEAmpwYAAABDElEQVR42mNggAFGAQYsgFsBmyibAzZRTgNsoswHsYnGHMImuuYINlGdw9hEfc5gc3DNGWwO7jmDxcGMZ85gcTD3mTNYHMx25gwWB7OfOYPFwRxnzmA6eJnNmTNnTDagiEV7nDn39/6bMycmIXzCmA5U9/bu3XtA6nAWRIx1C0jzmb93794H0Wc6VYGCQnPA7DN3gQDCOlMmwCDtji562AlkeFR6D5IJx70DoNZxafZAbWvPCkAOGxU7oMsstYjyGygcTmKKsmANMyas4ct15kwDpijrmTMTsMSmzZkELKJzzizAIppzJgCL6J7j2FKUzDFsohynsYmyH8UmyoI1BzBhzS1cG7CJsiIlagBb7YMHIl6eFwAAAABJRU5ErkJggg==",
    "leaf": "iVBORw0KGgoAAAANSUhEUgAAADgAAAA8BAMAAADBOWQ7AAAAMFBMVEX9hi38gSr7gCn/hSv+gyv/hCvyeCf/hSv/hCu0PRj/hSytNxbXXyHrcia4QRjHTxwZRDcEAAAACnRSTlMB+CWaX9lBfb+KI+7sjAAAAAlwSFlzAAALEwAACxMBAJqcGAAAAjZJREFUeNq1lLFOG0EQhp2zAZdEgsag4NAgUVkCJOQKh1RXIRrQKYWrRHKaNISWxB0Fcpci1SYE0OC1azQnEA2FjXgArBClzREpVEi4yczunm9PcFcgMcWObr/df2dm9yaTidl0JsWW0+CnNFhYSmbDsJUMR+BbMhyC/WQ4Cz8ekDPeBajeg9lV7csQRjQSwZzQKRTAROSsRdCB79qBiaiyZ+l68FllAjqiLKxYsAyCIskT5IgcD0oWdJXeM4Y0XYkHPQscZ43hKImCiJeGTquWBbldEtXxDRLlPWOe5DUVXmHDHChrgrFRGzp6rh3C+M15aq4VQnPni/NFU1WyiRDy3EyJ4hT1VypRsp5hB3TQBuXqULFh/aNKEboG7mdmPJWOC5H11ShhdwP0/WR/RjDgQdzoD1XeNzchE8jj1aX+UIG+7J0aKBk2/fBcVR153DEFYtj/EytSuWdom+AUalX4YK5EBsdqpoUgA6UqL8M36hSu8ITpBEIXWXXyOroXVwR4QsXoISCrTmInekQuvEAkuS4Kdr94WBrIAm3Fa+ijxDu4QNp4YL+RNiL+DQg+v1Aie9G75PSQTfrsO9E7yZkc2Zo8+IPiUfl00t0B7FgPxQtrZ6BvlTY7vl6f23z9dvorARb/slgwv4XdLTQ8otzeLUDsVyJ7r2BDr1yux2EuwBZvfNh2CDaSYK1/6Cd2mnz78Cylu52XkpvU9u9iMqzdpnTU/L8UONxIa8ZPBKuPhsVHw7j9BzTGohLYVWNTAAAAAElFTkSuQmCC",
    "snow": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAwBAMAAAClLOS0AAAAMFBMVEVMaXH////////////////////////////////////////////////////////////6w4mEAAAAD3RSTlMAgZxc7XcFMWjYshpKx6agLbl7AAAACXBIWXMAAAsTAAALEwEAmpwYAAABZElEQVR42p2UsU7DQAyGrVY0FXkAxssDILVSJhaYQGxhoAwsZCh7eADUDrwBa6WyMDG0MyNbJ0bGDjxBQqoqFdVf+9KW0NaR4Ibkzt/Z5/PZJvoZ1SbtHidfCjDxn4CfA39TXoUnoILmFkgENDbAbZdFnokrjOtXBXDzzUYSEzOl90kRJMQqQQr5F0EnI1bh4RH1p0thzQ+pjUhURMHBmRUR1dGjfXStiifLJxrJkmd4kRXRYMYf3vMKC2qXwAHrL0PSxh1wKqbIbSDFdAU6CJAM8+OdMTBZAQPMo3U8AmTDHLh9pOuoONeBNctADkyflxrHgVwNjwKO7DT9pNxdZIcj4MPE90DvrY/c3T3eMKTaAzCeA+chuWziQu7RsiZdI0Zi66jTCguBdAbALNrx6FtANaUerrqrXlAPSUkQlbBrD6U+rZoMavqoCaemaGlSq2WgFo5aaiXFqZbzPzpDWZP51ZYWV6ZKIiLzaCcAAAAASUVORK5CYII="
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
        off:setting("fxSeasonsoff",typeof fxSeasonsoff==="undefined"?undefined:fxSeasonsoff,false),
        noHome:setting("fxSeasonsnoHome",typeof fxSeasonsnoHome==="undefined"?undefined:fxSeasonsnoHome,false),
        lock:setting("fxSeasonslock",typeof fxSeasonslock==="undefined"?undefined:fxSeasonslock,false),
        speed:setting("fxSeasonsspeed",typeof fxSeasonsspeed==="undefined"?undefined:fxSeasonsspeed,100,40,200),
        alpha:setting("fxSeasonsalpha",typeof fxSeasonsalpha==="undefined"?undefined:fxSeasonsalpha,100,20,100),
        kind:setting("fxSeasonskind",typeof fxSeasonskind==="undefined"?undefined:fxSeasonskind,1,1,4),
        amount:setting("fxSeasonsamount",typeof fxSeasonsamount==="undefined"?undefined:fxSeasonsamount,100,20,180),
        size:setting("fxSeasonssize",typeof fxSeasonssize==="undefined"?undefined:fxSeasonssize,100,55,155)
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
    const kind=opt.kind-1,id=["leaf","sakura","snow","star"][kind];
    const v=[89,71,79,240][kind]*speed,angle=kind===3?.34:.105;
    emit(root,w/2+angle*h/2,-22,w+230,[[id,{
        birthRate:[3.8,7.2,12,8][kind]*opt.amount/100*speed,
        lifetime:(h+140)/(v*.7),velocity:v,velocityRange:v*.2,
        emissionLongitude:Math.PI+angle,emissionRange:.24,
        scale:[.37,.35,.21,.23][kind]*opt.size/100,scaleRange:.109,
        alphaRange:.39,spinRange:kind===3?.15:2.5
    }]]);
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
