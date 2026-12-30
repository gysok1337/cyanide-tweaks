// @param: switch | fxMobileCatoff | Выключить эффект | false
// @param: switch | fxMobileCatnoHome | Скрыть на домашнем экране | false
// @param: switch | fxMobileCatlock | Экран блокировки | false
// @param: slider | fxMobileCatspeed | Скорость (%) | 100 | 40-200
// @param: slider | fxMobileCatalpha | Непрозрачность (%) | 100 | 20-100
// @param: slider | fxMobileCatsize | Размер (%) | 100 | 55-155

// MobileCat for Cyanide · standalone JavaScriptCore script
(() => {
    "use strict";
    const name="MobileCat",dock=false;
    const art={
    "cat0": "iVBORw0KGgoAAAANSUhEUgAAAJwAAABuBAMAAAAgzGdsAAAAMFBMVEWvdTgXESH2pEX6rkz3pER7SzLVfjP9sE3/ulLriTP/8tK2ZTAkIDNeOiX7iHm6l3Q38WPBAAAAB3RSTlMCO0zKkvN6WWPx9wAAAAlwSFlzAAALEwAACxMBAJqcGAAABNBJREFUeNrtmE9oHFUcx2f/kBK8ZBF78bJEMQYvaxLc9BZMId1bPcxFLUY9hV6KUd6G1RK6lh0Uak1DliEHr8teEg+2hgn06KED9ZKLMOfmNLeA1EJ8f+bN+7s7v9lORUq/EPJ2dt5nfv/eb98bx3mlV8qjcqGwlu+vFEe75GOtF4WbJzR/tyjjfKb1Io3z/bvF4BLa83gr5bHCcf7EtMq2GG+kuHWwCZqWt01fM0uvWx/xxbvetsXXrFx439uvVz0JNy9wOxk4b8F6/YqMEzR/Lwvn2cJR8STcVC5c17IIlmXcdC6cd8uSBxm3kQ9nuFv1FJyfE6dXy7KCK8u4HQBOqxaSh7bATeXCnRJew3HeXm173aUPsTX4c+/JhLheTO2bvcLs9LorJA934gmd7cWnnqk4NlJxCYiL2watp+Booey1QLg7cfzEwN0kz0hxVdpKwDjTvFjBEfP2HDhON49cO5VwzjtfODlwunmxjiNqwcvYKituryjcxovA7f5PcfMvAnevKNw0ZBvw/LjZy6uLCGtx6fIsx336SAbdDn8fiVMbd3mVkFBAhQds/o8hBXAdh49MXMXcpBDYPsF1CO0oxX0bhn9I7SkMw7aBqxqblC8R2qI2kX8y7lkYPha4nzDub+P3MunxjdS0JkI+gzBvH6S44zCUgoddJ753rftZvuep4sn7AceRUX88zrPuQHcErcNtYt5iXFtxdkiUOuvVbbjdlCZcZEOU4mgqhlwDlgod1xKFV0apiw/SocBh954OhZ4x11dsPYAWXpMxOgLXoUHkbfj4sUQbHrAqbFjrGD9kjiF4xJi3IrE8bEIDhiu9cdWo47vcVeYix+3LuKEucvFnN4r+NApv11lLcR1WxXSIud98ckTd/YExzlzX/Swxrxdci6KTz2fMg9RsSuOLgg7x33dRFBEijxnGsZQcnOFv3JoaPLat8JsChwSOefxbRIjnQ25eYhy52N+2H8zk+Z0jBYfXOyX+xc1L6sU9N1tKktq+PH9Lx5EO8svZx4l553Jubzi2JqDgkAXHM6GXSsN6blTmIxXeHodbsZ5q0RhR3NZDV4eduP8c9Y3jWiULh3AmcH1FOi6icj+qzeje9keztvZdOuvhU8PXg4A+Jor0LjAGh+8+oevCEjtcJ6XaRfeantsxOBd3lRG5GNiPfq1xOJFbi3Fd6zE3C2fneZaqY9HLwtncHYwwjrQVlJs3GHFoFj86efwlHxZGbpKa2Twk9WRvPC39oYAAPev5Vl1pCCjGWsTbtLFCYIHeJs1BaV/B3uVBccCXfWsw2tfQV40wXB2IqxYYOawLENom+EXhWpGRgxaeU2joEPQV+BwqNBWspWyWm4Xkopw+/C07Z2ktT90lHYX0/mlLp1+qy3eAQ0eeXQ4CrdfTI1s5T/CaUmToQZHvM3x8pArUhr0AXrDUlfcCrvvJ/0M19w1g6Jh5U4EhtWFvgldYPfVW0bracurQFUb9uG7gDtVV3YCuMLrVfc2Ou6DeBWlON+zBO7Q8FNKcGo41eIeWkED6OgvydVsq9IQBQkdLoFR7U8fVqF6HFYoo0PfZvIsa7dfkMr8LssKwPqglUmn3+eWmdNdoXKk2kWbstNrE+i9wBTs7mYWZTa9UgFl5sPkwL63+BeUyCxRXS2NEAAAAAElFTkSuQmCC",
    "cat1": "iVBORw0KGgoAAAANSUhEUgAAAJwAAABuBAMAAAAgzGdsAAAAMFBMVEXMiD0XESGybjloPingjj32pETtmkEeFiP9r03/uVHriTP/89S6WygkIDPzi3r526gHzHkQAAAACHRSTlMBPf76R7J3JAOB5yIAAAAJcEhZcwAACxMAAAsTAQCanBgAAASpSURBVHja7ZhNaNxGGIZVsysX30Qp7bHIbUhMTIr30EMh+LCkbk57sMvGJ1GcdLOn9KRraLxhZNxiSh12KMSpic0iQg65BUEMPZmQk0+56JRLTEE9L4a486sZaUarkSsCLX7BZna88/j99H3zo7Gsc53rXO9F19YWa6SthuFefbx+iLRXF60ZEnXqCxVr/18gJCt2yHT2p9fcEu3rHNcxt5BVI5BwnBY+LsENi+x/C7fyiTDILdzW99tQwqWxhmEZDi5r+2/IOEErywWE0NPlAUo4W8J5pbhtXR5k3IyE65Ti4G+aPMi4voR7VI6DHTUPMi6siMtXy40MriHjHhvg4AMlD4HAyZkom7UQHrNwr60gmytryA32+/aMuGFC/LVpgCjPa7fR74dJQbDluGOoKkmUVKwa4hKVNszgSKHsm+EeJslbBfdLkgQCR1aAzqpRZhEuCdRYZRy2t2+Z4/L2cN+xhEObolUBl7eX5HFiuzAqY63OcTXj9uvC9f8DOHWjbd9a6QKkwcqtNsfNH8mgX+NLKu66Dte4iUng8iss1ODjCYBrPj4qwmX2bRvZ2sW4TUx7meJ+juPX0vIUx3Gg4GYUHHK2cRl7AhtZ3HwcH8mxErMPtLhF2VpIIQBg3OFk3Lb2AMpxTTT4ySuOw63RZBzU4jxB+4l7otEiXCDjdk6jKDodp7js7mvLp4pmJkTaBCkOp2LnJGIa01TkzkIN6RhggzTEQ978U+CQnyuREC2U/NFKOgZ0KQPXx0XeFInFZSzRome0Cjs6HK7jJYrgT4xGeyjhdqKsxrjzrvXBR18qLwNpqDRajnsi405yuAPc+Uer1fpKmRae1UtxmyQBtIm49xbmAsncGzT+KrM3dNGHlnNHqeNHwhyONm2in3toBCYycy/Qx79I65TCdIW3tyRwQOCIdmfxsIW/T7g9au4Adbqj3KTlRx95/ObLDA7Nd0L8mtuj5qKFK2NlDWCpHcnjN/I4vII8nWW4KEmT8VzF9VUc0ODg75Gq5+qReUaJFYAsPKiCszU4oOI23Nk8rLXgzo2UN5xSHBjukpJQcFSO4+fX91ExC9kio9zTPO7gHftTKx/tBFyLVbEyx8gs25p2nCwOT9tJOHcOaFcAsgZ42huG0cRnx3KrWQK29VcMJTgQFCxQd/UXIGU4XbhjWPQW3g9BZd5Y8xbJNL1aimPxnsi05cIbDGAgapBtjJNoYqMwAPLXvElv/E1gJrZJDr5bm3wkBMYyumJaMqWtG11O2aY4z+yyq2dGu294d2bXas7w6a1bdeIG5jeF3TpDNas8c5pdayLMplmnYiYG3ZoS22Pfv1lHEfNMDBatqZFus73Im8tGtEYaju26ubU+dF33i2rpaIr1x8Xi54wwJB/dz6sF/KFI3vcU4F6wLDeV161UfD2RvClG+MxqpLQL0orjVZli5OExc1PCnLBvgmvIpdUmwr1tpkW5zL0qc2K99B96FTJRPI+qpEIsdt/4RE5Ovt+rUChpJu47RfqUfeMH379TQptOl9tCmvMxm2TMbTHSd84kX0/70TmjPnkfuJqDxamoTCzPrm/ILC+ULFVfxlgVOP9f/QNAgDA58PfGDwAAAABJRU5ErkJggg==",
    "cat2": "iVBORw0KGgoAAAANSUhEUgAAAJwAAABuBAMAAAAgzGdsAAAAMFBMVEVMaXEVESG0Yi9oPimaZzXynD/3pUVcOCT+uFH/rkzriTL/89QkIDP7iHn526i7kGP/zlWNAAAACHRSTlMAPP7+IGaxl39limAAAAAJcEhZcwAACxMAAAsTAQCanBgAAAR1SURBVHja7dlPSBtZGADwLCSh9BbIYY8lIqwiuDiFHnpohBhYTy6k0njKgg3V29KD10U0vNCtBctKnrC0hMbWXLwWBix42sNAr/Yw94Dggr0sbbH7/szMe/P+zHuTDvSSD9Txxffj++a9efNmzOUmMYlJKGOp3a5mp9WHKFay0gpYGw6y4tYIN2x9A9ESk/um9Op/sOPlgBuaRmNd90EeMC4fasbBALo/eMBxxYh7aeI6mqEEHLcWcaaTB4C63Ec8txlxR0ZOWW4dcFxhyMLMdaqKceC5mxxXNXJgVzEOPLfGcStmDrTkceA5TjNdF6QjqErjwHGF1NyuNA49DffSxJ1jbx0vaOhnuxGU+kHDvTJwXZ/k16AFonFu4HF46mu4gZE7B3L4vjQUm5acL2vdGEcmymDNinvq+x8k7m/f7zGOrACtTVsOdZVq5Tmc3iBnz4np4bZzjsvdv59LwYnp+SLHlpWBzTRWxoSbcFlyS6vtDYjioP2wEXJzZzy07f0kc8olYGkVS7BCAh2E/QkQxpx3puNiN9ollFYfc/tYm424Pz3vH47zPA993zFweZTZIckJ/+C5L573nmnPEPefdL9cFu7bBZTakCK02pmIm/O8M/7Ukdo7iVwdde5XQg4fHSdzIM7djG0D6uEZm4FhtYjr8cXuXbquezkKixXuvkV+G1CMlUgPYcThodi7cIMY0aEQ9kJF7r5dgFGJM9Eh41B51y6LL7T0lmLzTu7b+Q1q7DNunxtYdPLec5r7js7COJdn9+0mJcIzRqud4bg9Nx4jepX9sPUz86INY1AqLTHk+jx3IXCnuPH1Y8e5LV60Q5YcqTY6RO7zhfkel9xHx3HuBel1r9Avd36vSo8qKyy58KIgh+jrOeqCxSC5d+jXz+TokmKqefyKJYfnB+TjZMrB4vVFmB5N7hQ1Vt4Ia0AwU474/vuzMQ5tR/pYvBumR5NzF65H0pISzJRjvv+hyOENzsnHgHO/RoPxVuJyCg4qOPDEleOtvGWmYxHrD+N4Lw23rOCgzL2YnxIxZ+Hq6/GK8hk5iYPdkwoeW4kjcWerVBZP3rHeOrwi88SZvxS503+Djxyx2gSOzLnZnnyNkatsJ1/a2nLEapO4yieoXAHIGqB4XtpM5NjYKpYA1YNu0cjBnmaB2lG/sTBxqnJHysdSevZgam+keIqM3vZAS++C17RvMOoQ2oLBjRHFQ/2eq2njxR4FOo2ELVwR2kUgdtqNxB1hHlpHNW/xNqlpq/1l9/LNlrN83dfMMjnr9KzfRTazTI5teZLiIMWL10KGpVp56+leZf6SrPVvpeNudBO1ynRKDiRoeFealgNaEGyPxYGuZrEbkwPbs8LivEFWznE5APvTsQdQ1jwWB7q3bJqtOeEWpWm253Ztmu25jk2zPQdsmr8bl3GxGQ/FbyU+fgyb12v2Vq22GPbrlJRc0FyumdTaIt/v4FclF2su68nF0lhRzlTTeRlzGReLb9mpxXLVPFEspVqq6adxy/iTyb+0c7n/Afw6Asw3ULj/AAAAAElFTkSuQmCC",
    "cat4": "iVBORw0KGgoAAAANSUhEUgAAAJwAAABuBAMAAAAgzGdsAAAAMFBMVEWkbDUWESFoPinxnD/okj35qkikXS/+uFH/rkzriTK1ZTH/89QkIDP7iHn526i7kGMHBhuNAAAAB3RSTlMCO/2ASMO0o+kBqAAAAAlwSFlzAAALEwAACxMBAJqcGAAABN1JREFUeNrtmE1oG0cUxyVWSolPFgVTegp7yME9VJAURzkJbEjSk4oibN+aUHLoSdCKFW3jQtKisaA0RWmr1cVtCKm9GHzMYcE5FsxCjs5lzzoYXMil1A1O52Nnd3ZmdvetspRS/MB4tJr56f3fezM7M6XSmZ1ZHqsUClu37XqhtAJ5NwjNHhXlnM2sXqRztv2wGFxAexO1grAqx9kz06rdqN0IcRnBayUGf7WrJAJbKx1nNRO+uGZ1NVrtBxm4z/TPDUvA3YhwGam1rJva56siLqJlpdayLF10q5aAM3Lhepo8WCLufC6c9bkmDyKukQ9ntdQ8iDiBlp0KIrep5EHAVfLipGoheRhEOCMX7jCQu9zBbrYvB3l4MSOu71P/VpaYn1bvMmnd9WcU2/cPLdV8X0nFOhDnq7R+DEcLZQTD3fX9FwruO98fSLOiDsbhoYpWEUfcG5XgONk98uxQwJWWccLhONk9X8ZFUw1UxlrT4kZnuBlw7IXx438Udx6yDXhz3MqlTgdh63QurXDc7oEI+sL7LREXX7grHxAScqjhBh9PAdx2vQMVV1VxBDYhuCGh7YS4rzzvdwHneZ6KM5Q9D4ZtUp/IPxH3yvOeR7SvMe5P+QXCceFbr7KGkM0gTO12iNv1vAMxdFR7T7uf5XseAw+eOBxHWuN0nKXdgT6MaEPuE1OLcQNR7Max67rHUy5W3qutC7PMiElkTRTiSCo2jtzApiwVMq4RFR6jUYnbYTPCYXmnbmSvmPS6Fkd+ZI0xhhFuKCQWB++5QHOfsSpsaesY/8h1huARY2q3BdyGG7cpw5UXLih1/IBLZRI5biLijiTcPnn4w23TvKAU3qh0JcQNWRXTJubeW9wbCM69NE3z/cC9/gn+YN6aVw9SyyGNTwraxH/38AhCDJx7hj/+TVvHBHaxpqsUey3CoQhHbesR8WHx9Ii7x5zbxw+dn7v6g5k4frgTw+HtyIQQ3+PuMefcxdOpsgYEqR2L4zdlHNngbL0McO7rMBlPVZyh4pAGZ33pqvZU3TKXFK0IxeGDNFxde6pFKUZx3+89kmHm4snrsXJcq2bhUH/LIblVcNQu3qnNy2rHyazNE1on5t6xjNv/I/jKlNWm4GjN7QzUOUZnWbdcW7htyrlNwzl/Ie0KQNcA3dGvkYaLcqtZAnraY24WDg0SFij9Mb2RhdPJnSY4R5YVlJs3TTg0C6+JbN6RSLuZuElaQ1Bg8GJMpYUvCkCC+TEv7fKlimAWEHvtlfQtIQJbE3KbdB1K+wZ0OWVAccDLvisw2n3g3ZlRqHMlY7u4yGGbc8bZtG/BF4WfOjvZuJ/AuHALm2ITB0o752Tz8NbqYyDuQyeTR7alj8Gho1ZJXFo2Cc15ArzgZrTH9Jiis/ZV1qMJDx0LjW5xaTfFHtDQ0d+uWNqpEPkPD1140dcXV+Ge2MVxPoGGjkm5Fq647eB/SxAAETwXdHzCLw7j1hPCC0nvVd6zyW9w4yYED5LeuI4lBdeKBS9LbaTjF/LxLf0Nwly8V3bogo6GHncOipNl6MWWoGLlIC/pUiElDBI6WgLl2jtyodSovQsrlKhAf2Xj3pZwH7HHC0GvW8DQ3akFthq70W3zx2KvZFy5NpPN62m1me3fwBUsdjYPMxe9cgFu5cHmw/xv7R8QmSPIXGtVZwAAAABJRU5ErkJggg==",
    "cat3": "iVBORw0KGgoAAAANSUhEUgAAAJwAAABuBAMAAAAgzGdsAAAAMFBMVEXCgDoWESHnlkBoPihZOyv3pkasf0/DczL+uFH/rkzriTP/89S2ZDAkIDP4iXn426gz4rNyAAAACHRSTlMBPVP8IK76hix7od4AAAAJcEhZcwAACxMAAAsTAQCanBgAAAUqSURBVHja7ZlPaCNVHMfHITG6eBms6FHDLm6WPQgj9eAe0jILInsIxWDbkyAGqS3t7h66BA9LaXSCuAWXYl4JorJtN0POsjBgBTVrS87FS05eupc5B3qI78+8P/PmzcxLDOqhP9jty3Tm0+/vz/zenxjGhV3YGDZ/pzw9WG7Z8/Zfnxqu7kHbnxYt72GrTAm3THCH/wAhSCl4oU0evfx9Pr5GcRV9CVIqXQFHad6PGTg3Sf5VAZdnuKzcug31ddMVcMxXz8vCuR8ory+KOE7LyoXrKt296Qo4U8BtZOIaZZWrAu6SgKtk4twtRR5EXF3AfZ+Nc+U/mXcjOIHmPdLAyeFbjODE0GUVHsFFq+U9eKXFcQURd5iFO0M8WC3FKvxZLYZ5eDYhrhlgfUXiIBR6GeXhQZDgbDbuzI1bEMRSsawVu2YQxGnNCA4XyqEe7kEQPIvhvguCFsfhDlDRxsFHY76KOCTv0NDHyfLQtTOx3715xxgDJ8sLZByfLrTKWGkXuP8rrq7XUf4j3LWEibZ4pboEoO1WF4oUt3Yqgr4YfKqJm68iEuhjgwP6PAZQWxucJuEi8/Y8lNVFuDainTDc14PBnwJuMBjA/7ejuPdlXO4KAHtYE/oh4tYGg1PRVyxWmi/D2ZZNyiaU5hEI8fY4HddQ4uikdxM+3O1THBp10nGucj27wWltqol4C3EtEbcz8n1/NGS46GKjIK4q8hEXyRAwHErFzrkf2pCkQprMTWFVYQLm4jEbchzUs+5zI4UirzWEZcASYbQ5ri0kFpWxQPN/IlWoxKE6LhEEjRjx9ljA7fhRG5K37LmX34ptBsrUVeIixXVF3LmEO0IXf7hr22/HXosN6irxlg0h9+GNlZYg7i/btmdDec1V+MG+XY4V3iMujr4UeAj/PYRPIGIo7mf48TM8GtXg8B1LVXj7JY4DHIft4Fek4cb6OZVHxB3Bi73HUg+gSx/x+fZJBAeXI5j4LpVHxPmz68NYSwlT2xGf35NxaIFzUAtxfo0l40kcV4/jgALnfuXH7Ul8yXwp5isAUXhrHFxBgQNx3F7tYxlmz9ZWOrH9SyYONA/6KLcxHLFNy5H7eyeZtbeK68TujWTc0Sj8lS17m4KzwyqOvWP4LdvOWa/eteWVQBquvwKUHQD3gIryhKGTGrswt4oW0FAfMWTgQCuhQd1XH4Bk4VTuDt2kXXjdA2Pzhq4ycuTwCGjyzkXaQtIayQRAFxhOjGk0PlFoJJhu89IOEPJAz0Jio3o5/egNaFs5p3GaVNKlfaN1OGXq4jTPv0rTFKctT/twrjRNcYZxq5NN29U/x/38ZIquGjm6hE2xrr64Qj+T1+1vaONe6mfx4ELtF/3Q4T1ObylxRkOL3N7mpmb4yJap/0kCbblPrawbOuyu21TRKs8z3G/aoUMGW5BiHWCYDNfTwV2ndz/GDW2LbkCXcBdusGBA04neKr35j+jZHzlj26KpQqZRLdyXY9q9F8STxTKPhg6OR/p3NhtU6GkullcYB3edJ47httj5K957jVMpq/xvLzIevP4il0qD91Tr/Wc3X3W5Iv5h27gV3vGRfhGjwLwgBm/RlYP3VKezF0MrC+GCOFMIZI7cMe4XLqbgLEdvT/wFjpCKiOMTfRPnOPdCwpeWdY/h3phxkOm3Y8eZs7C9FhJuWxbLxLcWNwjOQs0Jt79CNmEfwiGl7VqyzSQjHWsiSwDOWRPazL+Bm7Kzcir0lGVm19FU6WQWSpTqqMSSMr74+t4w/gaKkPaS7X0ZmQAAAABJRU5ErkJggg==",
    "cat6": "iVBORw0KGgoAAAANSUhEUgAAAJwAAABuBAMAAAAgzGdsAAAAMFBMVEXGgzoXESG1ZDBoPinwmj8dFSP1nT/6qUf+r03/uVHriTL/89QkIDP7iHn526i7kGNMe+7IAAAACHRSTlMBPf76fSNFvQRlUrEAAAAJcEhZcwAACxMAAAsTAQCanBgAAARXSURBVHja7djPSxRRHADwKdZd2dsU3Ws1MBEMl04d2iDMPK2HvXsQMU97CN08bpKzUrREtDuEZovkMhfPMqDgqcNA1zzMH7AIBnrqB9b7MT/ezHsz8x17WVBfkGZfvA/f73zfvPmhKP9iZGdmZWqGYbyXpy0hzijJ4uaxZmxKLBXHtBwu73Abcrglh5NTbcaQys3L5QypXEYCVxLUenYu1+T7mshVI9ft4ya3hpOvWj1qmT/Um9waBnCvIk6+znCTcE5fEI4/ZjkjBaeLNp2cznCZVFxL0Aed5fKpOP21oA8sN5mO06t8H1jOSMm1prk+MFw2LRdaLbgPDZ/LpOIOnHJnFlGai+O0D+1PZ+TaNslv9gHNU2+N46M1O6LYzUTuQOfDtrlWTAI5m9faAY5AmzBuzbY/cdxz2274XA47VTCHpnK1shxOb1OBc+H08NgBwykz4+6OvAXgwunZYc7f4Lcgy1gYQs6QxeV/C1eWxOUgj1B/jHN2gpJcriqJy0Y8L87eW6xpKFYW78263Mg+C720bvCcIuKy97GkFUigA3c+AdwYsfYjOXb/zKK0OpirY23Y455Z1gdme7Isq8FzS+E9AGW2SnLC/7Dcd8v66HNvEfdF5x43JoMXLU7NoAitdsjjRixrnz11pPaWEnfRZtDkTsHl8FE3ntPF7wLTnlZ3c6LVIq7BFrt+ZJrmUc8tNvyslmMWXiZQIj3UPA63Yv3QdKJHWxHmMv5KoRopccg79DlU3qnpx3daekm4jnFra9So+1ydaSw6eR8Zzdyjq7AqfhtQlDlKuGeMVjvEcOtmMHqUu3D5JrdSjJJTKi3R5TosdxjidvHgu2KxeItfKRsTHlenq5gcIvfJ2GiDSe4Ezb/jpNc+Rj+KaplfKVue5l4U5BD9PUEzsOgkt4d+fiNHRxQTtrbrc5rPkdgewNPGTg/d9Ghyu2iw0G2K38zY+fXhAIeu9w4Wb7vp0eTMsdMevwfQXrDJaathDu8g2ycOZ/7wmrEj4PIcpwk4/Y3Jxw6/7ujJC8zXgngjjisJX2u1mCDci9GBMFYcO/7RnRa+dMdxWnu7gHvLcTRUtRKuthttrR6TdVIcPQpzu5+d/yqGN/gYjqy54QZ/jZGrrNmnqmEuH8sVvmrCHYDsAaL7fV8c5/dWsAW0xK/0CZzWiNigIp4eagmcqNxeVHIoPS2114t4aSZbfCLn1HvIaguRD0m1ZM9J0LkxxmrejQIAuq95cc+EOQ0Wzk2y9SjhA6wGDtCnyDmo9hT2uQzKAT/jTsC0ZehXWqnJAc/eUwUcgKW8kubjpcRSQV413afM/vPlluVyK3I57W/kar9a7HLgBbT/V1tRhQzDuauQYTDXGYQMJ8bFghuQ4f+ccN4gZBjOXZtSmbjkDl8vw62+SsWbp6pCjv6sVMqJVGDeXTHHDseQFfVMURFrU+oZ48p5cJKL9VuRxkruLtBMXihBFQdv4Cgr/0P5CUPM1AIfx3nLAAAAAElFTkSuQmCC",
    "cat7": "iVBORw0KGgoAAAANSUhEUgAAAJwAAABuBAMAAAAgzGdsAAAAMFBMVEWdajYVESFoPinvnkL0n0H7rEm7kGGPUiz+r03/uVHriTK1ZTH/89QkIDP7iHn526jNaiq/AAAACHRSTlMCO/1Mg8L+k+VXTs0AAAAJcEhZcwAACxMAAAsTAQCanBgAAATySURBVHja7dk/aNxWGABwmbsjwV1Oc5egoRnc4eAyuOkisAvuTYb6iuMxQ6B1g+t08JClJLmg85FiaK+caIkDubqHbglxsV0Lr4GAwFsoGO3xorFwYHDfHz29p/eepPeuSim0H4ToLtbP3/fepyc9xTD+i7HYXihRa3me91lp2k0PRqMkrYo073mpyXleOVol1jy7FG6WcM9K4dYI97zUWr3h1IYtqXV6rraTbmElbjmzvls7klqLODerzz9yKVdT537IuApchqO1Fs2s68ov61ss52lwrqzRay7DVbW4vmQeXJab1eLc7yXzwHItPc5dFueB5TxNrt8Q5oHhKroc1y1wHrqUq2px53G5N9ogzZUFPA+Dt1Nygwjl1/wU5+n2F+DR02jKYgfRuStGFAlTsabIRaI2SHGoUYYtJe5pFL0VuO+iqMtdFXZLaQkAHDhVqJXlYHpDQ53j04PfnTOccWPB0OD49CKeo3faoUobS0PK/fKv5ryyuNl3wjVK4mrvhLNL4qoZXHOx3XZAtNuLTcKdnLHQT+HvIhevU+kbQeUTKDk+CnBAzkcAiZPwLJN7xmFjyPWgdpxwT8LwD2Z5CsOwK3CGsH4CbBvlBP9iubth+IZyPwLuC1d43OAeUiqrjuNhBFd7lHAnYXjGDh2qvS/ZWNCrrApOHvuEg0ejfM6Vch7VeiQnXC3gumyxu5dBEFxOSLH8s9pNpo+rqRLxoZNwcCp2L4I4JngqeG6WdgrWUIlHySHlQHkbAY27uHRb2sewU1ax0aNcj5lYMHhvGC14hbtwWdp4YGrnMUFGDFd7xHC7QTommJvZuiZ0imdUHBJjyo1Z7oLjTuGXv96zrGviXsVeSrge7mJ0CNwHcwddJrnblmV9EKc3WAcfrM26OLXDRCMXBToEfx6AM6AYJ/cKfPwKHV1C7PqmdGpHlHMoh2LvJcxhbuOCpIeTOwVf+qMd+Z6WPb93nOLA9T6G4ockPZxcMLcxEdcAQ0jO2eY5uILs3Y654E4yGa8lXEvgHAnn/hyI8Vp8ZMaDlzrfSePdPM6W7kOdnEDc44OXPGbNrd8ZNaS75DzOGez5cG4FDsX1LbPOVzvKtrbXUZ9YB5c8d/pn/E8WX20Oh3ruuCteY+gq25kxt+5Z/Nzmcf6XjnQFQGuALX07M8odu3huJUtAX/4mqoBzuhkLlHxbXyniZOVOspIDjyqOtjfJ2DSj9Aq5uN4LVst+U7da7MUJxjfGXC25USiAZJuX9xBXc9Qivkn2V5r5z7+Ocii9TZpX1R6qvbdU5RRfHS6paY9U3+apccpvcefLGzkYVxW0jvqbwqUyS1XrPI033CV2ieLQOd/qDl3+0tJprzS0hu7zjFtu8ms6Da2h848lK/22XdNrvRrzKOtzGYJtEHPRdLSuCbRN8X8jG9A1D348ZPtIpdrVNHdIvr+PPu6zXW7rLACP/Ti+Qf/gE/2qDkdH+hHh/K/hr4mP95k2t3WWk4cJBwu+Qj40DJ2xo91r30888P175PhFMngdnaHrGB/7NCMjsfeTwVvWGTqbJgQHz/f5wVNZ3SvNOBrMcAGuwnAG/gnt/wJiir3CclMGMxW08BdTc2T4D02TzrIJoq7FzJg43o+FTdOkPWgyUcyyPx1zWyblUhqO4rQ0o16cmV78E1zJxU6XoXKj/J20dNi68X8YhvEXSRDj1djUT+4AAAAASUVORK5CYII=",
    "cat5": "iVBORw0KGgoAAAANSUhEUgAAAJwAAABuBAMAAAAgzGdsAAAAMFBMVEWnbzcXESFoPinxn0P1oUK8bC/7rUr/uVH/rkzriTK1ZTH/89MkIDP7iHn31Zu7j2E7dzXKAAAAB3RSTlMCO/xQlYfGF5Kt8wAAAAlwSFlzAAALEwAACxMBAJqcGAAABMpJREFUeNrt2D9o3FYYAHAddz7qTL6hS6Yg6OIOPbgkjTMd1Di+zXbIYE+GBMfZDC2noyVpSUzv+WhJSp32dIvzBye2MHj0IHDWYgQZnUWzB4OHLCVuSPr+6j299yQ9HSKBkA9CdHfSz+9733tPT7Ksz/E58sT5ye8K1Fqu614vTJtwUdQL0spYc/8stHGuW2jjXLdZCDfKuAeFlbW4zotyddeHNpqaXIfnqiuaXN2H6RctJv5yc0WTaxbnJI3zbx3OVTmXUQrnh4TOdwRuwpxz9NP6isi5OThtulVH4EZycW1tqgI3motzvtfUQeRa+ThHntcVJ8a5Obm21H03Y1w5LyeNFlSHLudGcnGHyIOT4/wUbOaNBqlD59WQXCfE7WtcIe102k1Uh9vhkMl2wkNHjTBUSnHLkAtVrRPj5vHcbxlxt8PwlcL9HoZdzlXwTaJltKJADl6q5CpyqHkP6WBeN+Dk5qHvDgXOunCVpmzEyc0LZY6vUusmw1gbH4L7qyhu1GRX8bG5ekFctViuQriZYjllR9aYnFoCMJZuTDYYt3MgQj8Gz1WOrlPxbUN5CknAwwEP2PUYYLETHCRyDyRsgLge0rYj7rcg+EdYnoIg6CqcpayfFwFYw21C/4nc2yB4ybmfIfever+U9jzlZQBcgpBstyJuJwgOxK7Dube1O1A2yyrw4oHHOHTUT+cciZsXp0WF9dgWYNlCrisme3Ls+/7+CUtW3rxMCOO4EkuRHIKIQ6W447M4IqWQuVE+8MogSnErOuQcTO8/n8dbknpTO47RSFkmRo9zPaGwsPNeCpr/gozCRe3Ag6W9RAjWYyTbLYG748fjiHCluXPKSHFZqiRFxg1E7lji9tGXf8zZ9jn1WaU5HXE9MorxIXTvju92hca9tm37G9q8zin8YM+OqaVdjzQ2KfAh/HcXXoFE2rgX8CMpyT7CvqppS9vnHOAcjo0nqA3j745Z82jj4Jfe3/KkpaUVr+9txzg43wdI/Jo1j46X8XdH6hpgKY0DazKHVpCN15Tz30fF2NNwLYUDGs75yVdjTxl3tPNi14M43k3jmtrnUJASmLu/+0TG7PHT9331pnUrgwOdDQ/VVuFIXKuNydn2k621UzxO7N0Tmds/oT/ZcrYpHB5z2111juFZtlKqfTlny0toGue9AdoVAK8BuncclTSO11azBLS1t/n5DA50ExYo/WN9OYsDmqG3l9Q4uPMBRt6xtNolvR0qZ3JyvmgpTn5Tt5ztkQayG2OqFt0oDED2mJe2J6wCs6A3ySW4TUsNYBxGb5MumWr3zF6XmXKGL0qnzbRV07d5hTbOsPfumWrW5X629qv5m8KF7QJTtSy2hU2Jgbk24mV6A2/GmDvjZXlwo/YoH+c9S1xa1tAm97F5JTD3FD2maDX882aOStDzv9By9z0aV80mBT37KX0cUCYX48zKMcLOruvXql8ibtO8Eh4q3jSfArwwzYXIM68ELh7rvEVhWVi1LufKNjo56rxVccmv8+abcGWBsxo40LcNGnWhc004fvLjzD84k6MSyfMoTyl4R49ZpZo2FnIMlKiwm7WkOEvPmJU2r5ooZWuMm6UfU7DaUJHQyNrQ8SG4gpMdroWZg6VUQLPysPmYTzb+BzFP48WgeSOaAAAAAElFTkSuQmCC",
    "cat8": "iVBORw0KGgoAAAANSUhEUgAAAJwAAABuBAMAAAAgzGdsAAAAMFBMVEWtdDYWESFoPin1pEUYEiPzmz7znkH+r03/uVHriTL/89S0ZTIkIDPyi3r85bn2zY0GGM9AAAAAB3RSTlMBPfqvI282S6+ueAAAAAlwSFlzAAALEwAACxMBAJqcGAAABGBJREFUeNrtmE1rE0EYx1e2Wekx4geQxZNFCYTa5qbQD1AoRHMLSFO9hQaZlCgIRTMo9QWpYSneJWKEXmpJ8eqhe/LSoixeSw72WjxY52V3Z3Zmdnc2bkWlfyidTDO/Ps8+/3lbwzgZNeo5wgoVx6nmRrMQzXHm88LVMM1ZzytVhyqn8O74uFf54Hya83J8RIk1zQDnjG0W84FYCI2HV4p1BmQ4K6Q5pWQcjIv+NodjuTrPU3CrMc6AHI7lmlZaCK8q+2d5HKOlGRlCqHq6JuRwhUy4VVUdeNxkJhx8JPXejOBq2XCwJNeBxzkZcaJbZiM4KzPuYaRvCfW0GY6vRLpR9jEPuWWxDGG3XKV16O6Niet6JL4qTRDVuYrrsObFJJuO24eyPE8qRUUT58m0bgRHjLKuh1vzvD0Jd9/z2gxHVoCSNg4NlXLlcTi8dUMfJ4aH+/Y5nLGICl7R8h0eKobniTisir6NlTpZXO0fwL38S3H+ueIvxU3G4BYXyjMAqVWerga4nV0e9MT9EIuLLtyNBUwCQyLUCMYTQKAdd1fGmfIhpYDC2sC4DqZth7h7rvuJW55c121LG5wpHlIsFNkKiQn/4nE7rrvL50qCfag8gJb40BwKodluJeOE7dyKnnluocEbwwCHW71kHFSeQF8xWieIiWaLcG0ed/x91B98Pw5xdRWOTlozkiJtghCHS/Fs1KcaHNFSiGehCjNeAYQpboVNhkPxfOwzUaOIZ40aM94MZXQYrsMVFtuYo/XfUheWlD5GvUsUETwxmu0Wh3vWj+oIdzaNM+cuSMZ7HqRKUwxwGzxuJOAGuPOFbdsXJeOtGzdCXIe6mDQRd3lqmzy9pxTyGY2/TJsH3SH6YBevScZzFkNaMClIE/0soxGY+IMy3qGPX0jr8CuBKUvbYzjAcDTjTTxs6tsoCI8GN0Cdw94D5a3R4cd3tiM4NN8J8UoQHg2uP/XtSFpS/NLywYEVEYdXkNebl/wSeGExDmRcQcYBBQ4+7st6Ix+ZDSlXAKLwdiZcTcYBGbcy3BRh9tRwuydd18w0HOhuEH+JNrapisU5ccnrxbNWqE/s4U8xusHxkP7JFrNNwNm+iwMbc3qP9oqJYlHAFZJxaFWB3CTjdKC++lWScKy2iiVAedE103CUp1igmurXM2k4mm60GIcw7hZuOSAz71BxiwzTTcX5+bKtB8Zd6Q22T6QHGGyMibRwo9AABte8pJcvJtCTv0muTqe89QPaqlsa7960aXd1XjP2QI48awZkUCsNl4lGlfQWrJcdB+q5Rgeav2ti7Sd4dgwciMdN+t8o54MLphg5HMfqqqmJs8JvFGKr0poX5k7qjG351xSVpokxCj0tM89wtVcF2JqX5k8zFVePXvFYZA3FfEx6db0kzpsGu4A2lP+6ZJzqVKc61Z/WxBzW9aKg86T7WiZOUUvp1AlNEseMR2Zm+UQ17XpxTJ3/E7ick827FLkbRbLxnMzIaOP/V78A17xIoD6Obd8AAAAASUVORK5CYII=",
    "cat9": "iVBORw0KGgoAAAANSUhEUgAAAJwAAABuBAMAAAAgzGdsAAAAMFBMVEVMaXEbFCFoQCvzoEKmbzjvm0DznD//rkz/uVHriTL/89S2Yi77iHksKjX426mulX/38HnrAAAAB3RSTlMAPfq4G4BOjVZo7wAAAAlwSFlzAAALEwAACxMBAJqcGAAABAtJREFUeNrt2T9IG1EYAPADL6FuPZt0rrcUKlKLDWk2pWdoNyGtfzYHxWZV6Es4h4LVvKKUgn/Ckc0xg4EuUY7WUYdMriUUOolDCl2ESmnfu/fu/3uXenk45RvkTr0f33vfu3vfJZLUj370ox/96Mf/RX5mQhwmzxvGzoIwDmmGsSdKGzCsGBPE5QgnKL2EQUPM7BVtTshoZVsz9gUWAsWO0LEahsC6CqpFwtWM6d65QQ83JugGo/Gpd86jGbs9a0kvty+0EgLuWsFcUixHS5ETxZEncU7UM8B6AowJ43B6e5I4TlqakURy7mOlz906l+Bw8e4K+RnnIRrFDXBbrBcwBndnk/cQgTwuvNHmX49nAYrV8TnI2ZjmGFyRxeULWAKmFSUIM4usSYBczrdv51FaNczpWDtGXAWsLobrwOJeBjkZZVY2TcyVbQ55IBOoyBvI4uhu6/xvEqVmIMQZbRNzEM/iQqAOLG7A31VMoetqps3ho6rFYQ+88tchgpt2NWvGmsAeLeUq+Pyprw4sLuHtKqbcIQL7EBDO7+E6VFhc0tNVJIAzxKZziLhte7hYXs8skDqslRic7LYBcpYYusvpaBJLcO3MSo+miZbhFP7ZOmNwktt/LhOCzBg9Ri7iWjAc22xu3l4pSWBHzeVqhDsLc2tsrmiXdtbhdLKKrcMq4lqtVimoVVqtUxZH1/FuwtHsm8I6BIQ7DY+VzdGFt7PscsDlAOVC6eHfsTi79fEAQD8Ocaeh5NgcLW3Vy5X9HD+4PbKPAz1wg6GxAlCNzyUYHIjPSYK5YmjqeuISYjncCYjknovl5JxQDt23MbkJXtcdj+O0G3IuHsd7D07G497x2q5lLue7vnNZrx92nNP33KYwmtt6COHKUadOo2GdQrjJbUyjuS/tpt7+bmv1P+0rvf0Nwg3ppqMlUzfaRuHlUJyjPZzfhUdyW/j63w7XwKdHeB3Lisr2ZiMLq4+euxryRs+v0G8/DKmqOnGTtaKaVcu7JAy6XCXuIdQ/o5Ph1I1mD1+PxI80rV+q+phoPy3sLv+tI8viyiYG1RO6SBp2cj9UdeQYRn7awJk7ItrpkeTqBycd7iPF08qyS1H+a3MNtyLdOJZHK1tnRNS643pR3EbXT2uyLK5Su34UsA7UE9N42/2tshAcbdnESyLMWTGsKJEf2sta3pugQdbJyNfL4FA71+RP6gM2pGkKjbST4Qpdxc4y9sQF2ismlSEWp00q/kgXrBfQlREzM+u5yTxxyK1E0AoEfjcMp3fB2yq6aEqalR5KrpKKxSn3wh7S4JOUJMjD2nqKuzy0LmLamr+OT+vyUbi7UFhRCGyM3TRnGWts937Bu+Fmev8CS14qWGOG4+K+DdO0W/j67h8a6jJRuXseAAAAAABJRU5ErkJggg=="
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
        off:setting("fxMobileCatoff",typeof fxMobileCatoff==="undefined"?undefined:fxMobileCatoff,false),
        noHome:setting("fxMobileCatnoHome",typeof fxMobileCatnoHome==="undefined"?undefined:fxMobileCatnoHome,false),
        lock:setting("fxMobileCatlock",typeof fxMobileCatlock==="undefined"?undefined:fxMobileCatlock,false),
        speed:setting("fxMobileCatspeed",typeof fxMobileCatspeed==="undefined"?undefined:fxMobileCatspeed,100,40,200),
        alpha:setting("fxMobileCatalpha",typeof fxMobileCatalpha==="undefined"?undefined:fxMobileCatalpha,100,20,100),
        size:setting("fxMobileCatsize",typeof fxMobileCatsize==="undefined"?undefined:fxMobileCatsize,100,55,155)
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
    const s=opt.size*.92,y=h-63-s*.35,ledge=h-127-s*.34;
    const cat=box(root,"path",s/2,y,0,0);
    // Keep the 3D turn on a parent so squashing the jump never flips the sprite.
    const picture=sprite(cat,"cat0",0,0,s,s*110/156);
    const left=s*.57,right=w-s*.57;
    const path=[0,.28,.32,.38,.43,.48,.64,.68,.72,.76,.96,1];
    animate(cat,"position.x",[left,right,right,w*.68,w*.59,w*.59,w*.59,w*.56,w*.49,w*.48,left,left],17,path);
    animate(cat,"position.y",[y,y,y,ledge-35,ledge,ledge,ledge,ledge,ledge-28,y,y,y],17,path);
    animate(cat,"transform.rotation.y",[0,0,Math.PI,Math.PI,0],17,[0,.28,.31,.98,1]);
    animate(picture,"transform.scale.y",[1,1,.77,1.05,1,.97,1,.98,1,.92,1,1],17,path);
    const frames=[];
    for(let i=0;i<136;i++){
        const t=i/136;
        frames.push("cat"+(t>.43&&t<.68?9:(t>.32&&t<.43||t>.68&&t<.76)?8:i%8));
    }
    animate(picture,"contents",frames,17);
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
