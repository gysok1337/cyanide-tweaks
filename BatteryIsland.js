// @param: switch | fxBatteryIslandoff | Выключить эффект | false
// @param: switch | fxBatteryIslandnoHome | Скрыть на домашнем экране | false
// @param: switch | fxBatteryIslandlock | Экран блокировки | true
// @param: slider | fxBatteryIslandalpha | Непрозрачность (%) | 100 | 20-100
// @param: slider | fxBatteryIslandwidth | Ширина (пт) | 132 | 118-180
// @param: slider | fxBatteryIslandtop | Отступ сверху (пт) | 9 | 2-26

// BatteryIsland for Cyanide · standalone JavaScriptCore script
(() => {
    "use strict";
    const name="BatteryIsland",dock=false;
    const art={
    "bar0": "iVBORw0KGgoAAAANSUhEUgAAAYwAAACEBAMAAABxMwGgAAAAMFBMVEVMaXFE7alD7KpE76tD7apD7apD7apD7apD7apD7apD7apD7apD7apD7apD7apE7aodpDImAAAAD3RSTlMAd4gLIdvI7KNlT68zlX5oCtXuAAAACXBIWXMAAAsTAAALEwEAmpwYAAAEFUlEQVR42uVdS2gTURR9OrFqmpYKgrqqBBV3nY0VQTEIotZF0LgQEVp0IX4ggkVQkNbfUqrgZ+EiWVRdKCgogiKmIIq4seBCd+3ehaj5tEYdO+/Nm5lMppNJV/dcz6KUl1m8k7x77n2/M0JEYeuHGytIYM2jN2KBGFh9zCKEsxfHF0Biz1WLHA7ebJNEar1FEvsn2mGxY9Aiisq6+CzuW4RxIi6LWxZp7DPjkDCIs4jJ445FHudas3jXEFAnL6VJYOPzBtE51YrFNu/Z2utxQQgDX0e8vn2Kfna5+2jtRUYQQ+Ku17vrkeE9pp+7UBQEkfys+zcTFeZvXXE2BUkYbko7HDGk9DOvBFm8133saTmkrgjC2N1qWPUjsPB4HJ1HCPLq40OCOJwIroRL6U716V+TOg2xSvX0QOgUQ4lyNUOehR43tbDJx65Y+ZEGnFpjOESmVNFyXkDgwXzR0R8VNvSG1WC4WBn5KBGjB/WtV4NytEw2100UGkZJdng00FwIbSUM9b3PBtRW5XcBBFU5NWruJtn2BIlGp+xyrpla1USioURpprlCzwkoqBHknwZulrk9g0UjIaunM76WKbvhlwDDY7vXf4I6NYlGoyugVR14Ae4F+VBj7hsWcMg2ZEBjJHKKThfdUplMv9xWTDwaanKhJXcJpE65WpXzh8YoIo1Of3DInyaDSCMhw0H9n4QrbgO1YNHLGmVMGlmvMM/ChoYTHOon6GuefsBAllHf3QivClDkdedTsFnDTRb2UFocrNqhsN3u/VqdwydRaXTqIjfrSS8gklqq7NFVE7AYccqRMdwcbqPkdH+wefENTaoqTnVVxqWRVXWtjJHTuDSWKoVaBLfqGaK4PWplehqXRrcqbDug04aTOIbU2Mrg0kio2JZFCS4LYdj9/yk+erNZTNh577ekUUWmkZc07KWeOjKNkpwuFRoX1zEXR2ZF79zfH8g0puRsHJ5Gn6TxzT57hExDEWBCg8mg6kVXKhXiBew5rBZcJumPSTHCpDRkUqgzmTYxmcQyWVJgssDDZLmNyeInk6VoWZPU8TcGmGzTMNk0Y7KFyWRDmcn2PpPDFlyOvjA5iMTkWBiTQ3pMjkxyOcDK5Dgxk8Pd6qj9NPpRexUcZfSLD1yuoTC5FMTkihaXC3NMri8yuUzqMHuKfrWXyUVrvGvvXWHX3rmYEDjN6JYQTAw6uNilaPOaywLavIaLlRATYyccm617kTZbrunZM9os9kabnnGxoPM8JqENAX32jMep2jPejmHP6DPLrBcpskiWYpllMrEuDRrJEhpaRjtGsk22vtfSFEzt01/atPXlYrLMxfKaiQH5HB5SZvEyvixsyZM151/ZjrylNtBkcWRC/IcvrhBcXiMi9EtdKJjat3ypyz+UKRcyv/QEywAAAABJRU5ErkJggg==",
    "bar1": "iVBORw0KGgoAAAANSUhEUgAAAYwAAACEBAMAAABxMwGgAAAAMFBMVEVMaXH/xEn/xUv/xEn/xEn/xUn/xUn/xUn/xUn/xUn/xUn/xUn/xUn/xUn/xUn/xUosBPasAAAAD3RSTlMAiHcLINvIrk3soGMwbn7Ja7SMAAAACXBIWXMAAAsTAAALEwEAmpwYAAAEHUlEQVR42uVdP2gTURz+6aU1xloUdHFpKU46GAcLasE4iFWHKHUQUVJxUFFIqSKCYjNUrVOFFhFF6t9BECLin0ksiA5d6ioOdnMUtU2btHp67927ay7XS9Lp9/36LS2XG96X/P5879173xFFoWPgZRsLbB74QItE56YzNiPc7u1fBIkDT212OPqqThJN622WODRaD4vdGZspptbVzuK6zRina2Xx2maN48laSFjMWdTI44vNHvers/hUllCnHq5lgQ0Xy4rOuWosdvj3Fq/2EyN0fh/xx/Y4+t5V3q3Fyylihthbf3QvItO7z9x3N0cMEX9mxjcdleYfveKcJJaw3pgRHosIKXPPFWKLMTPGz1VD6gkxxn53kKWFAqYdgQXRXneYJxcoBFn98RFijmtuUwsvpXv0p3+T3GkYoXE4dIqhi3IhxZ6FiZti2ORjX039kQe26rEOhzDUouUOQeDmQtnRHpU2/MIqE16srGxUEeMH/a0XguVoRXWlwkuV6Fb9IHD5W+hVxkioAc8Gqq3u7wSEvBpyec3dpq71INHQadBVSa2QRKKhi9J0pULvIijoCJo/DdyuensKi0ZMqaehYEzNEBgGA2VJ16k1aDSWBWpVI16C+0neXd77hgkOaWfcfzxWKlda8Wg0q8pkomi10rZJPBpWZv4SSQNknfJqlWl378FUYUCQGHmofpoUIo2YSgf9fxxO3Ab6ds7vGpOYNNK+ME/DafRAcuifoKVy+gGDJr8BOhleIFBkzeCbYLuG1yxGjU4cQqWxy2jzBtjm5+X4QVOocqg04qZUOdFVJFiMuHIkH1xfwEKfK0EylYtvaKVqylVXk7g00lrXqhy5hUtjpa5Qy4EVlVdxW/WfCVwazbrtNUK3DbdxdOvYSuHSiOncVqIElwVZzvh/07g/m8WE0/fm1BpJAZlGVs0zBrG1iFYjM6qZl5Bp5JWYcpahfyLTaFGz8S0SaPyiH87eI2QamoAQGkKCSkiKCym4QtqfEDEiRBoKEepCpk1CJrEJGUsKQhZ4hCy3CVn8FLIULeXBgJDHNEIemgl4hNlNYh4oC3m8L2SzhZStL0I2IimpPodJY9z/CYRs0hOyZVIXrR74DaxCthML2dytt9pPoG+11wcfJkFnfrPSjqGAHgpKBA8w5m3ECXnwiJaUA3NCji8KOUzqMjuPfrRXyEFrIcfe3avwJgTuZXRLCCEGHa7ohbdLEWJeI8VKSIixkxSbLc/07AIhm56RlXdveM6ZxVg1CzrfYxLaEHCePeNZZHtGP6zs6RxHFnHPzLOUlG9dGjSSZRRaVj1GsiG2vhxM7eu29YUwWb63dCyvhRiQ/8cNziwu1V4WdmbZmvNvJAGvSjgxSkvwxRXE8DUijxZt694x8K6Ng6l929cqL3X5B7HdGga02G6cAAAAAElFTkSuQmCC",
    "bar2": "iVBORw0KGgoAAAANSUhEUgAAAYwAAACEBAMAAABxMwGgAAAAMFBMVEVMaXH/UEf/UUj/UEf/UEf/UEf/UEf/UEf/UEf/UEf/UEf/UEj/UEj/UEf/UEf/UUhFWCbhAAAAD3RSTlMAiHcMINrH602toGMwbn4o8eysAAAACXBIWXMAAAsTAAALEwEAmpwYAAAEGUlEQVR42uVdPWhTURQ+mrTGWouCLi4txUUdfA4qaME4iFWHVOogoqTgoKIQoSKiSDNUjVOLiAiK9RcXISIqOIgF0cGlbg4OdnUStU3atPps7n33veTl9eUl0/mO39Lm5Q3nI/ec89377v0eURh6ci+6WWBT7j01id4NJ2xGOH9juAkSB57Y7HDkZYMk2tfaLHFwvBEWu9M2U0yvic7iqs0YJ6OyeGWzxjErCokYcxYReXyx2eNyfRYfqxLq1IPVLLDuVlXROVOPxQ7v3uK9YWKE3u9DXmyPwu9d4d5avJMkZoi/8aJ7HpreY+a+i1liiMRTE99sWJp/cIuzRSwRe20iPBoypMw9d4ktPpkYP9cdUo+JMfbXG1bbnBtuEmvsc8I8vkghyOivDxNzXHGaWnAp3aO//Wtxp2GExqHAKYYuyoUkexZm3BSDJh97I/VHHtiiYz0XwFCLlgsEgWuLZcfWsLThN6zSwcUqlgkrYvygm0PBX46W11cqvFSJbtX3fZe/BV5ljDYV8Jyv2qqLJQJCXoU8HpDgo0g0dBr011IrWEg0dFGarVXo/QQFPYIqp4HbVW9PYtGIK/U06B9TMwSGEV9Z0nVqFRqNJb5a1YqX4F6SD1T3vimCQ6oc9x+XlcqVLjwaHaoymVG0UmlbC48GpSuXSFog65Rbq/qcD+/AVKFPkMxV/jRJRBpxlQ76/wScuPX17azXNaYwaaQ8YZ6C0+i+5NA/QWft9AMG7V4DLGd4gUCRMcG3w3YNt1mMG504iEpjl9HmLbDNz83xPlOosqg0EqZUlUdXkWAx5MiRvH99AQtjjgRJ1y6+oZWqaUddTeHSSGldq3LkLC6NZbpCLQVWVG7F7dJ/JnFpdOi21wrdNpzGMaDHVhKXRlznthIlBIxy/L9pwpvN4rbxebVGUkCmkVHzjBFsLaLVyIxq5iVkGnklpsrL0D+RaXSq2fhmCTR+0Y/y3iNkGpqAEBpCBpWQFBdScIW0PyFiRIg0RBfqMS3UhUybhExi22QsKQhZ4BGy3CZk8VPIUrSUBwNCHtMIeWgm5BGmkAfKQh7vC9lsIWXri5CNSEqqz2PSmPB+AiGb9IRsmdRFaxR+A6uQ7cSwm7tjVZu79Vb7SfSt9tgHH+aqj6FMwx9DAT0U1OY/wJi3ESfk/iNaUg7MCTm+KOQwqcNsAP1or5CD1kKOvUsxIaAxEZYQznV0gw5H9MLbpQgxr5FiJSTE2EmKzZYQ0zPPgu4ZZxbGSq9kyTYErLBnPI1sz1hhljmb5cgi4cZXsuRbl0oxkvXZ+hYXbH05mNov2PoONWTrC2GyfInwjbujWnfLMCBfwHXOLG5Hrwo7M2zN+dfTf/eqBBLy4grVbzbyeo3Iw6a7cU/ubTcHU/vur3Ve6vIPiwoaO3Z6K98AAAAASUVORK5CYII=",
    "bar3": "iVBORw0KGgoAAAANSUhEUgAAAYwAAACEBAMAAABxMwGgAAAAMFBMVEVMaXFLyP9Lyf9Kyf9Fzf9Kyf9Kyf9Kyf9Kyf9Kyf9Lyf9Lyf9Kyf9Kyf9KyP9Lyf8wgUP0AAAAD3RSTlMAiHfbBiHHreyfYEsRMG3UVsX6AAAACXBIWXMAAAsTAAALEwEAmpwYAAAEEElEQVR42u1dO2gUURR9xtloNBFFLKwS0gRFUEELMbojFiI2KxZ+UiSFoIiyIUQLRWJhBEWMX7BQIoqmcwMaEFJkQRAVggFBEIRYio3EkN1sYhzd95mZnZ2d/WBxzzWn2dnZV7zDvnvufW/eOyNEFMZHH7eSwMbRL6JGdLSddAjhSs9IDSSO3XHIYcfTKkk0rXVIYutENSwOxh2imF5XOYtnDmGcqpCE9cQhjd02BxaV8bC+OeRxozyNTwUBdeLWGhJYf65AdM6UY/HOazvbM2ILMrA62ga8vj2IbrzCbTp7PiGIITbk9e5RVMPGPtPu6ktBEAfum/5l0xHNPrribAuSsNyUtitiSJk2FwVZfDZ9/FqSqhlS9wRhHDXDqtSAeaMbnBWkcVh383SJ+E6qn3cK4nihk1q4lB5Sv07Z1GmYQmN76BRDiXImIcgjpsbNbNjk44iieFcAYI/qa39IZKii5ZqAwKtS0fE6KmzoDat4uFhZySgRoweVHDJBOVoWnVLoqZVK1TcDt3/gxLfCftnh3wG1lTdzAgiDsssTIQHei0Rjn+xyezG1jI1EQ4lStrhCbxdQUCPIPw18K3N7AotGTFZP14Njal6AYSwgS0qnVqPRaAhoVT1egHtB3lWY+/oFHDoLMqAlY6UFj0adVCYzilbJ2tbGo2HF/UskeyF1ytWqbfpLKqxWhICsy+f0F/nXJBBpxGQ4+CqRnICEzNvDXtaYwaQhJbc7eIkZHL/kZXPx9AMGTV4CzEd4RoAiaTrf5BctOKTMUFqSv7iMSuODqc2XwiY/N8a3GKEaRqWx0mSLlL9KxKsOB3RkDwbXF7DQp0uQOLJQqcE0raurGVwanaqulTFyCZfGcqVQdcAVlau4LeYDFnUq7dVDpw2dOLrU2Erg0oip2JZFiY1Lw1IzjklvNouJfN5bkGskGWQaSbk6lcKuRVQ1Mi/Xb3PINAZlMZWnMYVMo1nOxjdzoPFzkcYijX9Pg0mIMxHcMR7pj0kxwqQ0ZFKoM5k2MZnENvBYUmCywMNkuY3J4ieTpWguDwaYPKZh8tCMySNMJg+UmTzeZ7LZgsvWFyYbkWSpvoBJY9L7C5hs0mOyZVKJVjf8BlYm24mZbO5mstVeHXyYQT/4oDLHNPwxFCaHglQWmUM/osXlwByT44v6MGka/DCpZnZcgB/tZXLQmsmxdy4mBPo2uiWEvo9u0IFpl5Lmal7DxUqIibETF5stJqZnngXdQ8osjJVezi7rMQltCOi3ZyRaszdWYs/oM8vM0jTLdPuXS/O3LuViJBti60vB1L5qW18heJgsM7G85mJA/hdDlFlcqFwW3ifJmvNvEv/dqxIEkxdX5NGxgdZrRG6P1Jo6x0eft1IwtW/9XualLn8AYkcnAKHfDCIAAAAASUVORK5CYII=",
    "bar4": "iVBORw0KGgoAAAANSUhEUgAAAYwAAACEBAMAAABxMwGgAAAAMFBMVEVMaXGhqrWiqbShq7WiqrWiqrWiqrWiqrWiqrWhqrWiqrWiqrWiqrWiqrWiqrWiqrU5MW8iAAAAD3RSTlMAiHcLINvIrk3soGMwbn7Ja7SMAAAACXBIWXMAAAsTAAALEwEAmpwYAAAEHUlEQVR42uVdP2gTURz+6aU1xloUdHFpKU46GAcLasE4iFWHKHUQUVJxUFFIqSKCYjNUrVOFFhFF6t9BECLin0ksiA5d6ioOdnMUtU2btHp67927ay7XS9Lp9/36LS2XG96X/P5879173xFFoWPgZRsLbB74QItE56YzNiPc7u1fBIkDT212OPqqThJN622WODRaD4vdGZspptbVzuK6zRina2Xx2maN48laSFjMWdTI44vNHvers/hUllCnHq5lgQ0Xy4rOuWosdvj3Fq/2EyN0fh/xx/Y4+t5V3q3Fyylihthbf3QvItO7z9x3N0cMEX9mxjcdleYfveKcJJaw3pgRHosIKXPPFWKLMTPGz1VD6gkxxn53kKWFAqYdgQXRXneYJxcoBFn98RFijmtuUwsvpXv0p3+T3GkYoXE4dIqhi3IhxZ6FiZti2ORjX039kQe26rEOhzDUouUOQeDmQtnRHpU2/MIqE16srGxUEeMH/a0XguVoRXWlwkuV6Fb9IHD5W+hVxkioAc8Gqq3u7wSEvBpyec3dpq71INHQadBVSa2QRKKhi9J0pULvIijoCJo/DdyuensKi0ZMqaehYEzNEBgGA2VJ16k1aDSWBWpVI16C+0neXd77hgkOaWfcfzxWKlda8Wg0q8pkomi10rZJPBpWZv4SSQNknfJqlWl378FUYUCQGHmofpoUIo2YSgf9fxxO3Ab6ds7vGpOYNNK+ME/DafRAcuifoKVy+gGDJr8BOhleIFBkzeCbYLuG1yxGjU4cQqWxy2jzBtjm5+X4QVOocqg04qZUOdFVJFiMuHIkH1xfwEKfK0EylYtvaKVqylVXk7g00lrXqhy5hUtjpa5Qy4EVlVdxW/WfCVwazbrtNUK3DbdxdOvYSuHSiOncVqIElwVZzvh/07g/m8WE0/fm1BpJAZlGVs0zBrG1iFYjM6qZl5Bp5JWYcpahfyLTaFGz8S0SaPyiH87eI2QamoAQGkKCSkiKCym4QtqfEDEiRBoKEepCpk1CJrEJGUsKQhZ4hCy3CVn8FLIULeXBgJDHNEIemgl4hNlNYh4oC3m8L2SzhZStL0I2IimpPodJY9z/CYRs0hOyZVIXrR74DaxCthML2dytt9pPoG+11wcfJkFnfrPSjqGAHgpKBA8w5m3ECXnwiJaUA3NCji8KOUzqMjuPfrRXyEFrIcfe3avwJgTuZXRLCCEGHa7ohbdLEWJeI8VKSIixkxSbLc/07AIhm56RlXdveM6ZxVg1CzrfYxLaEHCePeNZZHtGP6zs6RxHFnHPzLOUlG9dGjSSZRRaVj1GsiG2vhxM7eu29YUwWb63dCyvhRiQ/8cNziwu1V4WdmbZmvNvJAGvSjgxSkvwxRXE8DUijxZt694x8K6Ng6l929cqL3X5B7HdGga02G6cAAAAAElFTkSuQmCC"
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
        off:setting("fxBatteryIslandoff",typeof fxBatteryIslandoff==="undefined"?undefined:fxBatteryIslandoff,false),
        noHome:setting("fxBatteryIslandnoHome",typeof fxBatteryIslandnoHome==="undefined"?undefined:fxBatteryIslandnoHome,false),
        lock:setting("fxBatteryIslandlock",typeof fxBatteryIslandlock==="undefined"?undefined:fxBatteryIslandlock,true),
        alpha:setting("fxBatteryIslandalpha",typeof fxBatteryIslandalpha==="undefined"?undefined:fxBatteryIslandalpha,100,20,100),
        width:setting("fxBatteryIslandwidth",typeof fxBatteryIslandwidth==="undefined"?undefined:fxBatteryIslandwidth,132,118,180),
        top:setting("fxBatteryIslandtop",typeof fxBatteryIslandtop==="undefined"?undefined:fxBatteryIslandtop,9,2,26)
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
    if(!valid(ui)||!yes(r_responds(ui,"batteryCapacityAsPercentage")))return {hide:true,message:"Уровень заряда недоступен",delay:15000};
    const value=main(ui,"valueForKey:",str("batteryCapacityAsPercentage"));
    const level=valid(value)?Number(main(value,"integerValue")):NaN;
    if(!(level>=0&&level<=100))return {hide:true,message:"Ожидание данных аккумулятора",delay:15000};
    const plug=yes(get(ui,"isOnAC"));
    return {key:level+(plug?101:0),level,plug,delay:12000};
}
    function paint(root,w,h,state){
    const width=opt.width,height=43,y=opt.top+height/2,x=w/2;
    const track=sprite(root,"bar4",x,y,width,height);
    set(track,"opacity",.3);
    if(state.level===0)return;
    const length=width*state.level/100;
    const fill=clip(box(root,"battery",x-width/2+length/2,y,length,height),0);
    const id=state.plug?3:state.level<=20?2:state.level<=40?1:0;
    sprite(fill,"bar"+id,width/2,height/2,width,height);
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
