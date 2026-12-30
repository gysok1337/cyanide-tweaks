// @param: switch | fxButterfliesoff | Выключить эффект | false
// @param: switch | fxButterfliesnoHome | Скрыть на домашнем экране | false
// @param: switch | fxButterflieslock | Экран блокировки | false
// @param: slider | fxButterfliesspeed | Скорость (%) | 100 | 40-200
// @param: slider | fxButterfliesalpha | Непрозрачность (%) | 100 | 20-100
// @param: slider | fxButterfliesamount | Количество | 3 | 1-6
// @param: slider | fxButterfliessize | Размер (%) | 100 | 55-155

// Butterflies for Cyanide · standalone JavaScriptCore script
(() => {
    "use strict";
    const name="Butterflies",dock=false;
    const art={
    "wing0": "iVBORw0KGgoAAAANSUhEUgAAAFAAAAB4BAMAAACXwGjFAAAAMFBMVEVMaXEWGzEWGzEWGzEWGzEXHDJjz/8XI0IkP181W3zw9fc9eJ5Jlb5cv+1TrNiTlZ8lccIEAAAABXRSTlMAyS6UXfsKroAAAAAJcEhZcwAACxMAAAsTAQCanBgAAASNSURBVHja7Zg9TBxXEMcNBtFaka4niSK3WMr1xJb7nOOnPYxNugeEuxOKdHmL+OiOs2XsDp9tbHeJxDapuAsiSWewZZsul0NJm8MRUjo3rjIz7+3bjze7d2UieQsQ2p/e7Pxn3nxw7tz//xn9ZChs7JIQpcuDuSuCnqlB3BeaE6UhOSEu5HIfW058lcedF7FnMkeWgka+Dt7l275qznof/Ag/rw0wXP75dRAEeR+pDW9JKTXoZYEXkXsmNbid7c0YcveRk98EP8xnBwc9WZXhs5jpNnpS7ltwCf5cZsEivHlgOVmBP7/MOvAmIWf0s5Z1IhzokeGKauOvasY34oH36Kgjv58HwoHlLjmhNC8f73JgdGBrpatBCM5UzoGLynheZUEMyia9boaS18D0NBcUfWBPu2x0dGI9Gn5hrbkWjwyXNh4deKoOY7F20wzycENrvWFDOM9c2BGwQid1/Cgp/mIyvGiibLXGZ0+I64w27YTWmLq7bvJ8JsQMvjtRsSwLgroTwYIWO9I6BKecMJM2kdbw/PF4t57W27hSU2sxTilHxlHjyqnqJ7m0OiPalYq6b7kTpTpuRSnqMHf8boz7ZdvJbxSxn9D6b6XamDqpJIN8mCWtI85vy9/dylOgy9yzWhMnG44vYyRipLXmsJykAgjhm5PybZiGmpPbbvsooIhWa+AOTXKnPhEsl+HKG60NhxmWzrGLmNpLRuuQW2K6TBFT22j91nD6C5MZMYbhW1RP8fWLkOsJ1/KEEOtGa8vVGhmWdRpaTh4xHRMybEZrHXHaE/FtOsPWSWvgTDJWG1wbhIpzjFq/UCth0mrD6YtaEDNYXmPciemF0+mwrEIaxrhKnT1wXIiW/09H+QcH+48e3b5NF4Vr1EXhqboXvbbPR871U4rjSk4NA4rhnII8LixXvnMA39lkDYcgfOXOsXH6rMG2fQSJvfvGNsqGKE1yoPCevHoI6J1jW+GZOWICnLkFL//8CdCVX7umzrptDVLCXKraPqD+kz71ghIHer4xWX3ZBHQHULfOEhjVzuorQNXO4R7fNOLFU561lFr/zZ1NsPN6sepJfm0uuF2D5qt4ZwmvgsfNQy0/BVbcuYjArXhvCcFrbpUX33VWXTAdHQTnFqPGa8F0n8YLMitbGy447VRlKD091U157XiDw5gHVTShEFXlZWagPZRHK3FwwS3fWL+xJSwlFML5Mq3POOkDTSuu0HOmAIyQPjg8RQpV6wxIwZ7Fjr6R9CUNUmg8LMZRwyTLzqQutNug0GbCsgMWhRlrrUILugYsc5vBLRp42nbY4TaZCeMNdOG1KNBM9SG3aUJZ0FfiNGORIbdp8qg270WuMFe7YCSHs1ChnmArcxjtsh4IH8Am8S5rKxuxtjHgAa1FjC/hR97U0/Ibve3wCyFJrif/lgpBbtXSttf0ePvemObWHW1bbHXly3DHy1hFzX7n1cWATfS822UyNjJyR8wE2xltK3XkjeD7gcvy1SQ4lb/XWtPXh9yUS5N5O/WnETc94L8IheE4+M5LiH0+3H8whvsXxofnv/L8C8T5vdw5f0/6AAAAAElFTkSuQmCC",
    "wing1": "iVBORw0KGgoAAAANSUhEUgAAAFAAAAB4BAMAAACXwGjFAAAAMFBMVEUWGzIWGzEWGzEWGzEWGzEXHDL/i0MYIkE/Mjz28vBjR0SLVT+wZkDogELMc0GTlZ+N/XgmAAAABXRSTlMBNM+ha3fNpPIAAAAJcEhZcwAACxMAAAsTAQCanBgAAASJSURBVHja7Zg9bFNXFMdxPsRqWqGudMgeVWS3kLIXh1ubhKQTV8GxrXawrmVCNseIFjaQXhamxHyEbiQIA1sMKiJb3Cjt2hgRqRsDW8/Hu+/rnmd7RIg3WLL807nv/M+558OnTn0Bz5mRqIkflMrnhnPfKnqGkheYU/kROaXODeS+CTg1N9APFXmy6VxmipGfvY+Dz571bX3y7sPnxVRunKjii33P8wa9JB/8u9aawcJAj//QDG6me5NB7g5y+pp3bzk9OOjJFW2fEnybTpWweByAK/D1FxGcgV92Ak6X4euPadLwwSf0WU2ziAbp4LIhu5WU0KDB22TqdZ1fNAUEg8UeOWGY1w83JK9Dg+16j0EIzvQAgyWzxVwFwJyo4Tr93Lruy1OFo13wrDV4aHYiOmalKNMbVlur0cg4Br+zBvumG4m1m2aQh0us9VoQwqvChR2zQdm10sDzr1KXBG2uxLTG56l7ZyZs2rQbocFrG27ygDbzMa05LjUn1FMsdqi1BXNumHsxreH5++FGLan3LLtSNasRzphaUsaM70rfHMe55P0fY1fK5k7AHRnzzK0oMxzmiNbAvdx08nuCo1IKtf5gzE7Zrc2QDwukdZTTB27lARG3UJqtgKuDa02nlk1QgoVaM4flJBHAs5Rg720aMocJkXzFKRQx0Bq4rp/ciVfEk+HK+1r7HBuMJ+NppRaDNHzvcytClwG1u1Zry+lNt3dkMHwl8wR/fmO5I+WePIYns9YBV2kSOO2czGkYcHpP6Jh4MmsdcuyJ+tU5ma48cH4y+gcnkhtyex+v/BvTsEnLBydv9JSaR60j3JGSuj+EZQG0jnDlpmhwUql2/b9dU+90Oo8ePbh5M61Rz6iCqRWMUcnne+f6GSNxc059B0rgnII8qQKueKvTefu8KR4MIBk0pvh43977phKKIlkk9rd39gZWm2ouK4G14vbJA0Bv7QcVXpgjToMzi/DjP88Abbzq+SF0+x+khH+pqs8BrW8fUy/IS2Ch7h9Z+bMF6ONjvPrnJDCsnZW3LfSr+9Q1iZU2Wjz1SduYGwfuyIFgIVI9ya/1ZVdJmq+incVehYI0AbbrCbDsjjsEbkd7iwUvChPWT7vX42BVyDMEl0ph4w0sJvs0dAgoy601F8w5VRlKz6HpJbx2vMHZSelKXKEVYbCmgbar+40ouOyWb6zfWJhXYgpdVa4+k4qnnZhCewI4Rvpg1woVqkiVgkKzgB19LTawyqGBpqD/ChvmngRSaMBt6DPrsZOdqYOERJdfN6LiuCMr6bNIA89OMOwIkcF2xE1Yt1fDQAvVh3cIdGSZr8RByiJDbtPkUWndiFT6vDhS00vqPip0qMTKbL0p8kC4BZvEx7StbDw4GwPu0VokLh38kks8wb3jbUdeCOklechs1yworVqUQDxl9s0n/+hc2lJEa9YHu+OlrKL+fldsqiGb6LjTPPIpGxm7M+9tprSthMnL3t2hy/JsHJwevNcGR18acVPOZ0fY+YdyYNPfqueyw/4fyODinz8/yl8TmTOj/YXx9flcnv8BpQO8RQHj1e4AAAAASUVORK5CYII=",
    "body": "iVBORw0KGgoAAAANSUhEUgAAABYAAABkBAMAAABwcN3CAAAAMFBMVEVMaXEiITshITsiITsiIjskITwiITsiITsiITsjIjsjITwiIjsjIzsjIjwhIjsnIz5oh1+xAAAADnRSTlMA3PScyjF3t0XrHlwLjb2obFMAAAAJcEhZcwAACxMAAAsTAQCanBgAAAGASURBVHjapdTdTQJBEADg5f/fYAPKi29ErQCsAIwNcBUoFcBVoHQAFSgVqKECOlAj8TdZo4CIRsfZ2eEcF+/JfZh8IXd7MzuzKBWyErs/qO+w4xO1NWU3XlT7k30xU0fP7PU3lQGfmIaOKsA2OQZDlYAyeQC4ef2DfDbBcDAjt18xnEAPYxbeMabAw5iEJsYcFDFGoI8x352mV/3G/Ny8VR3v6Y3q2CY1r+lR16YYAa01vYRbfKGfPHKW3LPZrqGvOPMaeqSWfs9qs+zzOXLfVkS21cXJ9pii5BL5mPxAPiTfkffJN+QK+ZrcIt8GKSyS2CTfG+a1Xab2BNv0Ks32gzRtokm257jAHgal2GJS7KbjONsUGWEXHWf+cMdxlF1yvMK+dBz2fNj+mZDcpGUtYfXKM5FnFXae8sxlLxY96jm9kz3lXo+WZkDOhpwZOUtyxuTsyZmUsypnWM72r7tQCT6r1Cn6kT1Al9mxYEtbsb/472hx9mbh3QyMd1b9c30DEW3zrg25aSkAAAAASUVORK5CYII=",
    "wing2": "iVBORw0KGgoAAAANSUhEUgAAAFAAAAB4BAMAAACXwGjFAAAAMFBMVEUWGzIWGzEWGzEWGzEWGzEXHDLCpP8YI0I1N19ST3yKe7ptYp6xl+2eiNb+/v/m5O0/g/ldAAAABXRSTlMBNaZu0wGvwwcAAAAJcEhZcwAACxMAAAsTAQCanBgAAASLSURBVHja7Zi7U9NBEMcJj7GNjo4tM0qfQnot0ivm5hdAxu4kIfFRxAsgJcRniVHRsSL4ws6gRktj1FrQYfwHLEKlMzTg3t7j99j7JSkdxytgMvnM7e1393b30tf3D6yDPVEDxxnLpLpzhxiuruQJxbGxLtxhZtbJXux23XKABVYynkukFTKxv9rZ9qje62X7J/w9E8v1I5V9+6zd3ul0SGX4JudcgV5HZR4Bx/faO8vx3iQkd0dy/FL794X44EhP5rlZOfg0HCthdtOCM/DxshMcgW/uWo7n4ePpOGkmENnGv8W4HWFDDw3nRV3+K8SERm54G7daK292AmHDbBOdEIrnj3ddXvsbVmebCtzbcYGjZsOc0J4XAEw5NVzCrytG8iKYpuARs2FLuax1TLqijCcsVuaCkSEbHgUNccMtUQvEOkNAyMMFpfWCDeEFR+JKbVDkjXLTgl8ZO+sQeyKktVyv6J2R2tRDWsO6uEuTB7QZD2ktV3unREKdVmL7WhswRVxBbXytYX15vFuK6j2qXCmKuQAnBLmtCe3KltgMc1EZB5UreXHHcp+E2KAVZUSFOaA1cO+WSX4PqKgEtP4uRD1PazPkwyRq7XPlOv9IK08aL3PLao0cX2TRSA+giL7WipPlJBJACN8U599MGiqOL9MjpqWIVmvgajq5I0cEy1m48lprzckMix7xAGPXrDSGm3F0GVC7ZrT+pjl1wnBGJGT4cuKh/PqJ4VqMWh6UlpXWlissIjhMLKs0tBxfQy4TzbBxpbXPKU/YFWIZrzxwOhm14UhyQ26vS62fiFmTtMpw9Ean2bgsrwHuE3N1fwjLPGgd4PIl54ZDjFXLPzZEudFo3L9//XpFxDTqEeaJkicEi65T5PoJ4eLGSA0DysGRgjzELJe90Wg8f1NxGjYgnHJlXTu9Ta+KAZG99cI2ykU2lnSBLPtg+x6gN9ZthXfMEQfAmXPw5efXgM6+b+o6S7sVpIS+VMU3gJYfbGIvyLhAr6xNFp5WAF0BlNZZCTK/dhaeAypWaq/olrJpBIsn364Kce0DHTkk6AWqJ/q1NE2VxMEu2FnMVfBcYLUcAfN03EHwZrC3GPCMY8K6ujFPwWh0JDiV8xuvBaN9Wl6QSV5doGCKVGUoPS3RjHhNvJHDmAdVNKRQzjFY40Bb42uzQXCalm9Zv2VLmAkpJOfLqD5DqA80raBCqw5wEPWRDd1XqFBygBiaSdnRF8K+OEPjwbcf/Ya56gIxNOA2KLQUskymjhGmx1qr0LSqAZf7HPqcw4GnbocdR2RkO1JNmFfn/EA7qg++IXBCmVZXYivmIYNu4+RRqNwOVPqMc0bHQ/ItqVCLOSuz8SarBsK7/NL+atyrrN/algHfw2eR89GhDjmlJrgXe/jacR1RH1JN/lVhQNdTCxOIzanx9qU2nYp7FMHtbvLv5o0X8yTT7zuvxLq8RPtJ88jEvMjQHTa+vxzTtiJbnm//YixWm8ApfXC487vWmj7b40t5LNnb2zuT7PIrQrqX/fCc8geCzLFefppIHOztJ4z/629ZfwAwCb5Ruqkl9gAAAABJRU5ErkJggg=="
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
        off:setting("fxButterfliesoff",typeof fxButterfliesoff==="undefined"?undefined:fxButterfliesoff,false),
        noHome:setting("fxButterfliesnoHome",typeof fxButterfliesnoHome==="undefined"?undefined:fxButterfliesnoHome,false),
        lock:setting("fxButterflieslock",typeof fxButterflieslock==="undefined"?undefined:fxButterflieslock,false),
        speed:setting("fxButterfliesspeed",typeof fxButterfliesspeed==="undefined"?undefined:fxButterfliesspeed,100,40,200),
        alpha:setting("fxButterfliesalpha",typeof fxButterfliesalpha==="undefined"?undefined:fxButterfliesalpha,100,20,100),
        amount:setting("fxButterfliesamount",typeof fxButterfliesamount==="undefined"?undefined:fxButterfliesamount,3,1,6),
        size:setting("fxButterfliessize",typeof fxButterfliessize==="undefined"?undefined:fxButterfliessize,100,55,155)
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
        const s=(34+i%3*6)*opt.size/100,wrap=box(root,"butterfly",0,0,0,0);
        const x=w*(.16+.68*((i*3+1)%7)/6),y=h*(.2+.63*((i*5+2)%8)/7),d=11+i*2.7;
        // End the glide along the top edge of an icon row on a 4-column layout.
        const bx=w*(.153+.231*((i+2)%4)),by=h*(.176+.128*((i+2)%4));
        animate(wrap,"position.x",[x,x+.09*w,bx-.08*w,bx,bx,bx+.08*w,x-.09*w,x,x],d);
        animate(wrap,"position.y",[y,y-66,by-65,by,by,by-29,y-60,y,y],d);
        animate(wrap,"transform.rotation.z",[.18,.66,-.1,-.28,0,-.5,-.4,.15,.18],d);
        for(const dir of [-1,1]){
            const wing=sprite(wrap,"wing"+i%3,dir*1.2,0,s*.53,s*.76);
            set(wing,"anchorPoint.x",0);
            animate(wing,"transform.scale.x",[dir,dir*.14,dir],.246+i*.031);
        }
        sprite(wrap,"body",0,0,s*.14,s*.68);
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
