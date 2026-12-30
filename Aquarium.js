// @param: switch | fxAquariumoff | Выключить эффект | false
// @param: switch | fxAquariumnoHome | Скрыть на домашнем экране | false
// @param: switch | fxAquariumlock | Экран блокировки | false
// @param: slider | fxAquariumspeed | Скорость (%) | 100 | 40-200
// @param: slider | fxAquariumalpha | Непрозрачность (%) | 100 | 20-100
// @param: slider | fxAquariumamount | Количество | 3 | 1-6
// @param: slider | fxAquariumsize | Размер (%) | 100 | 55-155
// @param: switch | fxAquariumnoBubbles | Без пузырьков | false

// Aquarium for Cyanide · standalone JavaScriptCore script
(() => {
    "use strict";
    const name="Aquarium",dock=false;
    const art={
    "fish0": "iVBORw0KGgoAAAANSUhEUgAAAIQAAABYBAMAAADGlkLAAAAAMFBMVEVMaXHtd0L/unHsZCThSyL/iyThSyK8u7f/+dz/iyHiSyP/z5b/okzxbyYMFylXXWUsNKRwAAAACHRSTlMAMv5mpLLe6upGW4UAAAAJcEhZcwAACxMAAAsTAQCanBgAAAQhSURBVHja7Zg/SBtRHMcvJFpxirRCccyUkAxqoWCmllqHTi3SwaFgqVOgcwWhUBevXGhrS6BP42ANAY/eEihELlMmr83UqYo363SuTtK7d+/d+71/V2uhU35LLvfn835/vr93751hDG1oQ5u4M5P/J8Ctmm3b7QfXB2QW7NhWrk14ZFPb0980vzJ9FYJtP9fdFd10P+0iM81QOXzxnvri3fCS76PI/IE2lCmMaOfVeOcIUTMPdo6n01xtqRLxkgHQtmmWUGNGhaiROJdlwjME7NA0rfBnMSVhUijZJUhAXdM06+FvQw65StO9y5+f5ADooxnZgZIxpS6ZQECfE4TMGFeqbzK+m1kRI+JjkZFTKScb+u1xCExYJ38+CVmzZTeykd+Wp0wFtid86WQBZ5Zw/telVDAorzFbcmMONflBsSpiXRBrKLUVGc7TCJYij4i8wrJQhgKbMdJGRuE3AsgfptkLf/IqbRE35mgJLTGbHukVDNtUagvPKiPJoHWux6gqupQO3BiFiLaxJJeQBLZOYBuX56u8GzluYnooDAq0WSeluQxOX9U5N7Icgg1qCW0ae9U1N4JgdWMNQTegtux9YVCIKMVZeh8hLnhtSE6AQWFNvfjoXRCcvj6Ljh+rhOGAJ0qM0GS5wYggOOO7DQjjSHwCICyUBBIEF/hPXhaGA4RkiX1qoSSdQbCGuEjGBSfimkLENpsscFGD8zo/b4wKyYRPSCeYtGAkOb6iRBZ1EVFHvMBhJFkhjhjxNj72I4OIbVjwTVFb+xLCJ1d+AbdIs3MzT0ZMZ4I4pheKQmQiAjRJk0PsJOfF/MY2QB/kVnUGELGVnFYhmuVSUhE4YTgVUJEE8UUUSkRwXaYLbtr6WmEySBA/ZUTfdQ+YOrnJ0z7peFSdFOHITVN2XddraNZT7Vm3QHp7Jyk2P6E3CyHA7YFmr9n8BDzr0qkzaT6u+/suNo81Kjdr4dfALJ3Aj6la2BzUJIDQiU3N3IkXKqsk9i2qtyIp86DgUvPAEiEnOmEYYxjRGXhUsfF8XCgnALcEMsG/R+LV0g2MCG/87g+wHdIT1Drci3lKcsIw8KDgCVdEeNzyoCo5gZNhlSWEBcLQvtlphsJk5LNlLaKnX18k68aM+SbMc58hujCSnrBgA7IAq9fb0aF9UlYhOuI6Kavfb1Rtpy9HUkGNad2isS2uaqNy+32ACN3oePLSlclC2pPEMfpYknEknYpqIZ/IoqVd4vtHg36RNNqiYuNSTdk1MQ+dpyHh2+JM6u5LtWkC1VpejeqstpqdsrNiyt0dM7W7SF0uhYrvZbRbbnLTiz9tMlv63XAu/YacVjRC0lv67wJVsQPVgaQQjEwtfaeMPy3Mp39WyKXm+4qfL3T72L+wmwvRF5B/+4xiZCaGH6OG9t/tN0FrTmFFbh/0AAAAAElFTkSuQmCC",
    "bubble": "iVBORw0KGgoAAAANSUhEUgAAACgAAAAoBAMAAAB+0KVeAAAAMFBMVEWU1f+o6/9MaXGo6v+n5/+o6/+o6P/v+P+l4f+n6v+n6f/Y8v/9//+u9//5/P/////+lXO5AAAAD3RSTlMXzQC1PaNcbCeLcwLiB6X6h9HxAAAACXBIWXMAAAsTAAALEwEAmpwYAAABQElEQVR42mNQwgIY8AmyTTUUjkxAEdR2FQSDkE1Igs6CkikNHG4TBU0QgrcEzRjAIFlwLUxQIVCKAQoWijJBBZmFHRjcC8CCLIYGEEHdQAuOmv/fIUqbRS+BBbWEG3L+wwQ5DBeBBR1F2P//P1cANdVRBCSobbig/v9xmE0MXKKbgIIqwhzn/zTABRkMnYCCqmJ8/08gxBgSg4CCjAL9/wuQBBkFgIKJE+r/IIkxcIoBBScm1H9HFmSTBAoGOrAj62ZgEQUKGjYwoAAOYaCgIAMaEMQliFV7oAOqINiiiQmogmAnJU5AFQQ7nlEAVRDsTVUxZKFySICoCCOJ8f0vAAcdMJARgu//V4EDGRgdSAr/QaIDFHEwwfr/L6ARB4xiuOA/WBSDEwMEsJfAEgP2ZIM1gSElxRBCiRZr8iYmdwAAAzxs/OnMEIAAAAAASUVORK5CYII=",
    "fish1": "iVBORw0KGgoAAAANSUhEUgAAAIQAAABYBAMAAADGlkLAAAAAMFBMVEU6mbc1mLeX4MkRZq/e8dgQZq8xy7y3u7kvzbz/+t0RZq/A4sNj08AmnrcMFylXXWUfSV9jAAAACHRSTlMCS/6T/dSw6ydhlygAAAAJcEhZcwAACxMAAAsTAQCanBgAAAQXSURBVHja7Vg/aBNRGM8RE2mmtIqUjMUh0gwWceno1KBDpeBQEOxSurh0kSxii4RXTQdDoH0kWGMJlKNZgkjLdQoOUTI5xdKbS5fr0rl49+7uve979941mjXfkvv7u9/7fb/vve8lkRjHOMZhTE6OBnBn2TTN1twIDOZNP/b/G2HZNG/EMB4vPRwGwTSf657yiM7F3RSRVT+UZDc1PHLuLdsmXth97VByDKKl/EDKbA9IGMWj7VP1l5b1WhkvBQD5SGmelLMxEOZi9NZrAuInpXX3ZyVGsMhQjDWIQIqU0mfur4II17yJr6cRANmkXhwpMXLqlN3DCOQ9h4hiZEwVjXQxjyEeMAj/uBxJHA+RsvQmrfUiUtBqcLKhshamYZAtX39JioXwFOfFUBh4jfGuRqQQxLAcZoTGNKngjzJXIF5lpbc4jTSzIoY49s4bgNYrXTE2mRDEkwLxJgCyW6wVpKHkpHKeDlNYl9Xs8cM8zkoGQiz6rmQp3EU1RmlNZLeGaaQgRCvhVYavJjDXFneFS2Ln+rKEaSTRxPRCpJBICdkNjq6d8zcNRANDiI/WZXsv+Ec7jlPaWXcP3ym9ZR6INxqyvfP+0Z4HcYW9ESHhuwC4goiEUPrZcc7fXmBvAG+1wRtAzYrQhkE4zgWuNuCtgfwGgAhzuudBXLEThbfawEg1uU7rhMvpOOvY5RmJhG+kqgxRJTypzmUDzxspSUzfFjAhAFNYC44kiTOqg2gQbHA4EkMah++soEJsLyDEJszWhmyMgwiEHdz5A2gFxY5nHllODnEa3ihJI5MhgMPPEMQ2v15UQvR5mYA6a/chxAd+Wc4y89tsnhcrnDDaBZARDvFVAVGxLKEmmrYOC8IGHOK3XPyuqJZ1ItyJJk/zsNMLDR5CtKNFM2tZVq+s6adaU9ZMUNvbPNl4Qq+4FBAJtJB468CUFa7ivPiK0E8MwCVB1FMOWwamaKDnaeiWY94ZVAIAl4Rm4vPXxBIUYxDOhG6a+zNWGEAJafplmZ5gNJ70e6Fj/UWga4nIwyUxFSGRuM0g3Ad/2X0WP8ILYXTQwpxR9LfeC0/BG9+odKWnXVPDJsUVoz4LIPwc1cEwNnQrewh9i9KsATGKCOJE31+Iho1+cnXuShBUIOi6HNC93mV3zjiRYyBGR+6TDNgZyF1tu4v0ZCMpRBrPJGgMFP2k3QV61lwKvWjrmlK0nYigzSzpT9ydgqqRz8RsvYJk2YN+935QaKtZ3ZZGvTESDNurLsL3lcnY3VdTtacBUpe8PCfidkWtmF2XF18matptpH4YKF1NI6vdiMZvQedv3ucG39mPv60dqBC9pSUpaMSz2M8OsWePeSb5KP5vhWSs3kP+faHdxw4fSXcsraXsiP/EjPr+OMbx7/EX2mIfZlJ08dYAAAAASUVORK5CYII=",
    "fish2": "iVBORw0KGgoAAAANSUhEUgAAAIQAAABYBAMAAADGlkLAAAAAMFBMVEUYKFdthMouRIYYKFfi5OMXJ1dSbshpjf+ZrvJnjP//+d3Pzdmaru4LFSg1S46gpbCAXkG+AAAACXRSTlP+AS2r/WP9sGMoHoieAAAACXBIWXMAAAsTAAALEwEAmpwYAAAEQ0lEQVR42u2Yv2/TQBTHjwQ6QVqnRKmY6lbsQFXxNzQwtEjsTEUVFRJM7RgWxI8BKpRgUiGGDOQS1AUJJc7I4sYDM5IFU6QyBOYCAt/5frz7ZSEqISH1LbHPuY/fvfe9d3dG3pENHSOOEf87YuH6Nf9IiMULKLXlv0eUKSC1ov+XCEFA6JQTUV5auvYnBIQuuRAXXA899lDamh0xSx9etBNWESpN1jeCIGis//psHUqKmHe/wFtEE9I9M7zSmKxZEczVooVQAYCghXEUNO/ZEO5YldcDYPsYd9OfLbcXCOlpn9uGhKCGMe6lv03fQKw60l5VAMEuJtYnjLojnHpE76uE4IVAaH6kiBmr+qq1vorYp4jsumnVheZGdRe3IwVBCT1281xFVJDpxhzxu2uGYoXf3lUQZYuAt4MBeCexZxQhHasrcwQZbjxgfq9ooWjL+6YxzRQ3qlSKKmKANbfuuBAFIkqRwkiLZoZs1dokWz5ArMLp7NNhZH539WhGbK5QfewAxDxS3KiKl3a0aLaF0OmlLxEzEFH0thU1Q232mBN7Zz4cSjcIYlYpTJdlCnVtdhjsZzL9qyPcIIiKgtgQL4XSGohoDvBekhzufU8vn8ryCwlT8qU9baZn0azhVwRxUmiDLgKGE1mPFX2GRNnVmySZ/vZRaANpVXpK7wFzGghEknwUsw15qjA29B4AwXP6iiBO0hufI6QwSkYP0NANRDiT5LtQOUVIYRyIYq0mpCXDS5OafOqIukERUhhQiz07QkqLmIGYgoiOHSEFzkZCERU1mExZDLFO7BZAtKD2dxhCaGtsIG6zJ1/AyNhk55VHRfBwCsQN/uBQC46OqOi64IiGaK9ZETGZJlpGUCmCiJeiGVsQu6M+0ZamizQpMUjqE956WhcKIYSh1IVStqaHFsSmLtcgGIVhX6pTKZ7o6zBqsR58ICVz0oSpRU3bTCX2OIxZj4ZIlIrYHRHCEEx2lVDwHoe8dIrJV4OzPw6pRYG9atFl4BFfg2/wTMvCxwGpE08dtZMsRt4ABuMAlN9sCNT4mmhWcFqWz1E3rsYNrtisHsehtD5fEo11pJBtDigi/eO38Y+Y2HveEIphNF2rGVui6EtBj7cUcUU2RGJ7oK+pBdb+UCWEWY66YBg7rpWdL9dnMa7PjXRE2xyGsUUpiAf4dRrnTYmowWAM4aZP2yjJBw+pYMbCkQEIxhDuk7TtWsE4B5Q2lXh2mQ9116bR2MmTdI9jLRhR3tbVOJNkYxzHIx6MdhgbG3m4gS46z0STDSaudKJt+Z57G285rkgPJzdTwrute3lHGuuhCWTrxIDk2X6wyj2FSuUWzrVdR92yK5aeuj6cmqu7EJW8YyxQf9F9Zp/N/4NUjRsxk3McV6Lhe3kDySHIaKy5vxycX1r28879s7nx/rPvF4tMGEf5BHKepGXZP9qHmPLC8UepY8Q/R/wGUMg55XdrzUEAAAAASUVORK5CYII="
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
        off:setting("fxAquariumoff",typeof fxAquariumoff==="undefined"?undefined:fxAquariumoff,false),
        noHome:setting("fxAquariumnoHome",typeof fxAquariumnoHome==="undefined"?undefined:fxAquariumnoHome,false),
        lock:setting("fxAquariumlock",typeof fxAquariumlock==="undefined"?undefined:fxAquariumlock,false),
        speed:setting("fxAquariumspeed",typeof fxAquariumspeed==="undefined"?undefined:fxAquariumspeed,100,40,200),
        alpha:setting("fxAquariumalpha",typeof fxAquariumalpha==="undefined"?undefined:fxAquariumalpha,100,20,100),
        amount:setting("fxAquariumamount",typeof fxAquariumamount==="undefined"?undefined:fxAquariumamount,3,1,6),
        size:setting("fxAquariumsize",typeof fxAquariumsize==="undefined"?undefined:fxAquariumsize,100,55,155),
        noBubbles:setting("fxAquariumnoBubbles",typeof fxAquariumnoBubbles==="undefined"?undefined:fxAquariumnoBubbles,false)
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
    const count=Math.round(opt.amount);
    for(let i=0;i<count;i++){
        const s=(50+i*13%27)*opt.size/100;
        const fish=box(root,"swim",0,0,0,0);
        const y=h*(.22+.60*(i+.48)/count),d=14.5+i*1.73;
        const left=i%2?1:-1,sign=-left,x0=w/2+left*w*.39,x1=w-x0;
        const body=sprite(fish,"fish"+(i%3),0,0,s,s*.66);
        animate(fish,"position.x",[x0,w*.5,x1,x1,w*.5,x0,x0],d,[0,.23,.46,.51,.73,.96,1]);
        animate(fish,"position.y",[y,y-26,y+16,y-8,y+28,y],d);
        animate(fish,"transform.scale.x",[sign,sign,-sign,-sign,sign,sign],d,[0,.46,.51,.96,.998,1]);
        animate(body,"transform.rotation.z",[0,-.07,0,.07,0],.84+.04*i);
        animate(body,"transform.scale.y",[1,.93,1],.71);
    }
    if(!opt.noBubbles)emit(root,w/2,h+15,w,[["bubble",{birthRate:3.1*speed,lifetime:19/speed,velocity:66*speed,velocityRange:14*speed,emissionLongitude:0,emissionRange:.15,scale:.23,scaleRange:.14,alphaRange:.4}]]);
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
