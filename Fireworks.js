// @param: switch | fxFireworksoff | Выключить эффект | false
// @param: switch | fxFireworksnoHome | Скрыть на домашнем экране | false
// @param: switch | fxFireworkslock | Экран блокировки | false
// @param: slider | fxFireworksspeed | Скорость (%) | 100 | 40-200
// @param: slider | fxFireworksalpha | Непрозрачность (%) | 100 | 20-100
// @param: slider | fxFireworksamount | Количество | 3 | 1-5

// Fireworks for Cyanide · standalone JavaScriptCore script
(() => {
    "use strict";
    const name="Fireworks",dock=false;
    const art={
    "flare0": "iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAMFBMVEX/g2D/hl//hF7/hF7/hF7/hV7/hF7/hF7/hF7/hV7/hV//hV//hV7/jmv/uKL/3NI47tPGAAAADnRSTlMCDUYiORgtVWV2lrjd/GA0ib0AAAAJcEhZcwAACxMAAAsTAQCanBgAAAG9SURBVHjalZXdbcJAEIShA3hwAxYSBSBSALJ4R1YqwKIAXqADSAcxHeB0ENMBpgOcDkI6CJndvTOG4AyZBwtpPmb2/HPXav1PXajZbXedOo3/Dp6hSUOKsx1yz4czUOHHb6INPx44DUF0bv0Af3+aqaYImdwQ6ouZjOWqxE1BDD+JVGDQchXRDcQXc9STqxD1CASgH26oAoM56hEakHhfiPFVhASY319Ac0dcItpBjAL4CychZtPhxAMyQRKZv14bEY1liloDAvpii6QFEVWHNCCg8o1AhO/QEUeh+imkRNjTMStAApbmC7GSCA9UDd4Xot6hABqW65c0zaA0fUUEOi4A1mABWWaERGAdBvgRELDJcijbIqI2hAFoQECukgh0XAA3Qrp5ywsof9+mbggDbEY0ZPlOgD0i0KFTCqCL6BtQHMryWBgw12X4VQJAw64ooWIvHQ7oXAOH8nQqj3eBpQEfX9+fBqzqAG6DB87nCgijxwFa8ciQzcukN4rfav6w+OMmLwx95R55af9+7emHwz89+vHSz59uIHwLopsY3Qb5Rkq3Yr6Z0+OAHyj0SOKHGj8W+cHKj2Z+uN/VD6fhLlXW+1KTAAAAAElFTkSuQmCC",
    "flare3": "iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAMFBMVEW4jf+3jf+1jP+2jf+1jf+2jf+1jf+2jP+2jP+2jf+1jf+2jf+2jP+2jf/Krf/n2f95doMxAAAADnRSTlMCDztYG0kvJWh4lrXT9L3ifEUAAAAJcEhZcwAACxMAAAsTAQCanBgAAAHGSURBVHjavZXBbcJAFERxB7ZEBUjQAELiimSJO8gNcIAGLFxALk4HgQ4wHZB0EKeDOB3ELZD5s2sLgskkl/wLh3nMzK7t3V7vjxNFP6tu7sgBpH4UzfAT3tH7MWfWSUCHlmHw00EE9vfMj5mEN/3ieZatOVmWxt+bUt+u/WxuCARQH3BIXIegAPTVwM8IBGpcGsRz6sMEsyCBkPDKwPTEjxFXFjSgvhyPJyRocZFgBpRtgNCizcAStivke92IxWC0SdsMbwB9mmMejHAWTYI1GCZeJwELtPAZARNgYPpuR8IskBG2CTTI88cd5inPnUWTQYAG1I2gRQNYBSTAAHqBMQIWlsESrICEae50I2CRLJoSAFBhaQb74hlTHMxighIOiPquAgDoZQmCgJXgVrmOlrA/QgdxOjCjaRnF7AiggF5VIAoHjDYtgI5MgA7CZVhLB8w9sD++vFV1Xb2/ng4eSA3gKpce+KjrTw9MuE6/TwagY1nV53NdldbSAdipfwBkSb1MvVF6q9XDUo9bvjD6lVMvrXzt9YcjPz358crPXx8g8giSh5g+BuVBKo9ifZjL60BfKPpKkpeavhb1xaqv5l9c7l3zBadDGml1wTHVAAAAAElFTkSuQmCC",
    "flare2": "iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAMFBMVEWE2v+E1/+C1v+C1v+D1/+D1/+D1/+D1v+C1v+D1/+D1/+C1/+D1/+E1/+l4v/W8v9XFfthAAAADnRSTlMCD1YvRyQaO2d4lrXT9NmYXrkAAAAJcEhZcwAACxMAAAsTAQCanBgAAAGnSURBVHjavZW/bcJgFMTxBnbDACgFPYrSR5YYIDI9BV4gSPSpYIPYG2A2ADbA2SDOBvEK5N77nj/jyHCkyTUU9+Pu2f7+DAZ/VBTddp2u2AGsYZrO8RNe8VNTLxHIv9MESiUl7PUTUx8Bf5EkE1WSzED8nh/+y8T0CKL7LIH5K5URYbcA/tPK9AqiUyIB6scqJToREgB/GZumIDoRGiD+8wh6EEIjfIMLiOORCS0aEfoGCWh9JRDhOyIJWEr+eA29SctUIqKmoQlYm3xE6AENkP9nmWZIhAekAY8g/iaD3oWQB2k6FECA+UogwgPWgAD4BSSERDQdDpAJnC+ETHEJuIZNlhcHqNgiQjsc4EbQBvhlCcJ1NEN4IMt38EHst1kXsBkRcCyrqjwhwqZsAR2hOMAHoR06pQMWBuS740dV19Xnab81YCbA8BL4quvvS2DevgaZsazq87muSpnSv4h/AOiQ/DH5i+Kvmn4s8rnpgrlnyd1etHTZ841Dtx7dvHT78wOEHkH0EOPHID1I6VHMD3N6HfALhV9J9FLj1yK/WPnVfMfl3qcfbZgiYUgk6SMAAAAASUVORK5CYII=",
    "flare1": "iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAMFBMVEX34HLz4Xf14Hb04Hf04Hbz33b04Hf04Hf04Hb04Hf04Hf04Hb04Hf04Xr46qL89dIFOIlLAAAADnRSTlMBFwwjTDA9XG19mLXU9ZInoqUAAAAJcEhZcwAACxMAAAsTAQCanBgAAAG6SURBVHjapZXhcYJAFIQdOlAbUDpwmHTgaAEZrUCtwBnSQbCDQAdiB2IHkg6CHUgLZPfeeUgkvGTcX87s5749OO56vX/J86FRt92BwOkb4Ue733dqI4wfGLUS9AOnR8ITf2EkRLOpP4b/srB6BTHwfwQM6S830JrEpBlh/Y2VJe4CMED81XQ6s0R/MGoE0IdNzUjcR6ABApwvBCJcC3+MgCX9eQhtSawR4RYiAfBDKxImoq6IAPt/m8GIW01vPDQB8N8i6J0EIyYW4AQGWN8QjHAzfE5gAP04NgQiOMO3EwJOCMMo2sXQRxQhAjMCmSEVTMAuTtJ0D4IRroQnFeYIoE8CEVspMaorMCBJMyjdM6IuQWCz4oQYfp6DiDmDJWqAE3bJAT6IIyJMCQFuHQFkp7wo8nN2A9BSFoGOMgE+CJnBllzGHXA4fRaXa/F1Pj4AZhEJgEtZXgHsZRlNAB3z4lJV1yJHy9+AsqrK54CuEZ0l1WV2PSj1Uesv60+vu3PDqFtO37Tatlc/HP3TUz9e9fNXDxD9CFIPMfUY1A9S9SjWD3P1OtAvFPVK0i81/VrUL1b9atYv91Z9A4URHVWb5Hp+AAAAAElFTkSuQmCC"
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
        off:setting("fxFireworksoff",typeof fxFireworksoff==="undefined"?undefined:fxFireworksoff,false),
        noHome:setting("fxFireworksnoHome",typeof fxFireworksnoHome==="undefined"?undefined:fxFireworksnoHome,false),
        lock:setting("fxFireworkslock",typeof fxFireworkslock==="undefined"?undefined:fxFireworkslock,false),
        speed:setting("fxFireworksspeed",typeof fxFireworksspeed==="undefined"?undefined:fxFireworksspeed,100,40,200),
        alpha:setting("fxFireworksalpha",typeof fxFireworksalpha==="undefined"?undefined:fxFireworksalpha,100,20,100),
        amount:setting("fxFireworksamount",typeof fxFireworksamount==="undefined"?undefined:fxFireworksamount,3,1,5)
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
    for(let i=0;i<opt.amount;i++){
        const x=w*(.19+((i*3+1)%7)/10),y=h*(.18+.1*(i*2%5)),d=(4.8+i*1.24)/speed;
        const e=emit(root,x,y,0,[["flare"+i%4,{birthRate:560*speed,lifetime:1.55/speed,velocity:80*speed,velocityRange:53*speed,yAcceleration:74*speed*speed,emissionRange:Math.PI*2,scale:.15,scaleRange:.065,alphaSpeed:-.65*speed,scaleSpeed:-.055*speed}]]);
        const t=.14+i*.114;
        set(e,"birthRate",0);
        animate(e,"birthRate",[0,0,1,1,0,0],d*speed,[0,t-.003,t,t+.018,t+.021,1]);
        const rocket=sprite(root,"flare"+i%4,x,h+40,19,24);
        animate(rocket,"position.y",[h+40,h+40,y,y,h+40],d*speed,[0,t-.13,t,t+.06,1]);
        animate(rocket,"opacity",[0,0,1,1,0,0],d*speed,[0,t-.13,t-.1,t,t+.034,1]);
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
