var _STRINGS = {
    Ad: {
        Mobile: {
            Preroll: {
                ReadyIn: "The game is ready in ",
                Loading: "Your game is loading...",
                Close: "Close"
            },
            Header: {
                ReadyIn: "The game is ready in ",
                Loading: "Your game is loading...",
                Close: "Close"
            },
            End: {
                ReadyIn: "Advertisement ends in ",
                Loading: "Please wait ...",
                Close: "Close"
            }
        }
    },
    Loading: {
        Loading: "LOADING"
    },
    Tutorial: {
        WouldYou1: "Would you like to",
        WouldYou2: "learn how to play?",
        YES: "YES",
        NO: "NO",
        NEXT: "NEXT",
        HOWTOPLAY: "HOW TO PLAY",
        MOVE: "MOVE",
        ATTACK: "ATTACK"
    },
    Shop: {
        "Welcome-0": "Welcome to my shop!",
        "Welcome-1": "Which items are you interested in?",
        "Upgrade-00-0": "Brass Knuckles. Increases",
        "Upgrade-00-1": "damage done to enemies.",
        "Upgrade-01-0": "Power Pill. Enter a powerful state",
        "Upgrade-01-1": "temporarily as you fight.",
        "Upgrade-02-0": "Speed Up. Increases movement",
        "Upgrade-02-1": "speed.",
        "Upgrade-03-0": "Health Up. Increases maximum",
        "Upgrade-03-1": "Health.",
        "Upgrade-04-0": "Armor Up. Decreases damage",
        "Upgrade-04-1": "taken from enemies."
    },
    UI: {
        PAUSED: "PAUSED",
        OPTIONS: "OPTIONS",
        SOUND: "SOUND",
        MUSIC: "MUSIC",
        START: "START",
        MOREGAMES: "MORE GAMES",
        HOME: "HOME",
        ON: "ON",
        OFF: "OFF",
        MENU: "MENU",
        SHOP: "$HOP",
        SELECT: "SELECT",
        LOCATION: "LOCATION",
        BUY: "BUY",
        BUYFOR: "BUY FOR",
        GAME: "GAME",
        OVER: "OVER",
        YOU: "YOU",
        WIN: "WIN",
        ENEMIESDEFEATED: "ENEMIES DEFEATED",
        MONEYCOLLECTED: "MONEY COLLECTED"
    },
    LOCATIONS: {
        "0": "SUNSET AVENUE",
        1 : "FROZEN OVERPASS",
        2 : "MEAN STREET"
    }
};
var _SETTINGS = {
    API: {
        Enabled: !0,
        Log: {
            Events: {
                InitializeGame: !0,
                EndGame: !0,
                Level: {
                    Begin: !0,
                    End: !0,
                    Win: !0,
                    Lose: !0,
                    Draw: !0
                }
            }
        }
    },
    Ad: {
        Mobile: {
            Preroll: {
                Enabled: !0,
                Duration: 5,
                Width: 300,
                Height: 250,
                Rotation: {
                    Enabled: !1,
                    Weight: {
                       
                    }
                }
            },
            Header: {
                Enabled: !1,
                Duration: 5,
                Width: 320,
                Height: 50,
                Rotation: {
                    Enabled: !1,
                    Weight: {
                      
                    }
                }
            },
            Footer: {
                Enabled: !1,
                Duration: 5,
                Width: 320,
                Height: 50,
                Rotation: {
                    Enabled: !1,
                    Weight: {
                      
                    }
                }
            },
            End: {
                Enabled: !1,
                Duration: 1,
                Width: 300,
                Height: 250,
                Rotation: {
                    Enabled: !1,
                    Weight: {
                       
                    }
                }
            }
        }
    },
    Language: {
        Default: "en"
    },
    DeveloperBranding: {
        Splash: {
            Enabled: !0
        },
        Logo: {
            Enabled: !1,
            Link: "http://google.com",
            LinkEnabled: !0,
            Width: 166,
            Height: 61
        }
    },
    Branding: {
        Splash: {
            Enabled: !1
        },
        Logo: {
            Enabled: !0,
            Link: "http://google.com",
            LinkEnabled: !0,
            Width: 280,
            Height: 34
        }
    },
    MoreGames: {
        Enabled: !1,
        Link: "http://www.marketjs.com/game/links/mobile"
    },
    Gamecenter: {
        Enabled: !0
    }
};
var MobileAdInGamePreroll = {
   
};
var MobileAdInGameHeader = {
   
};
var MobileAdInGameFooter = {
   
};
var MobileAdInGameEnd = {
   
}; (function(b, c) {
    function d(b, d, e) {
        if (e === c && 1 === b.nodeType) if (e = "data-" + d.replace(sc, "-$1").toLowerCase(), e = b.getAttribute(e), "string" == typeof e) {
            try {
                e = "true" === e ? !0 : "false" === e ? !1 : "null" === e ? null: +e + "" === e ? +e: tc.test(e) ? j.parseJSON(e) : e
            } catch(f) {}
            j.data(b, d, e)
        } else e = c;
        return e
    }
    function e(b) {
        for (var c in b) if (! ("data" === c && j.isEmptyObject(b[c])) && "toJSON" !== c) return ! 1;
        return ! 0
    }
    function f() {
        return ! 1
    }
    function g() {
        return ! 0
    }
    function m(b) {
        return ! b || !b.parentNode || 11 === b.parentNode.nodeType
    }
    function t(b, c) {
        do b = b[c];
        while (b && 1 !== b.nodeType);
        return b
    }
    function p(b, c, d) {
        c = c || 0;
        if (j.isFunction(c)) return j.grep(b,
        function(b, C) {
            return !! c.call(b, C, b) === d
        });
        if (c.nodeType) return j.grep(b,
        function(b) {
            return b === c === d
        });
        if ("string" == typeof c) {
            var e = j.grep(b,
            function(b) {
                return 1 === b.nodeType
            });
            if (vc.test(c)) return j.filter(c, e, !d);
            c = j.filter(c, e)
        }
        return j.grep(b,
        function(b) {
            return 0 <= j.inArray(b, c) === d
        })
    }
    function r(b) {
        var c = wb.split("|");
        b = b.createDocumentFragment();
        if (b.createElement) for (; c.length;) b.createElement(c.pop());
        return b
    }
    function q(b, c) {
        if (1 === c.nodeType && j.hasData(b)) {
            var d, e, f;
            e = j._data(b);
            var g = j._data(c, e),
            v = e.events;
            if (v) for (d in delete g.handle, g.events = {},
            v) {
                e = 0;
                for (f = v[d].length; e < f; e++) j.event.add(c, d, v[d][e])
            }
            g.data && (g.data = j.extend({},
            g.data))
        }
    }
    function n(b, c) {
        var d;
        1 === c.nodeType && (c.clearAttributes && c.clearAttributes(), c.mergeAttributes && c.mergeAttributes(b), d = c.nodeName.toLowerCase(), "object" === d ? (c.parentNode && (c.outerHTML = b.outerHTML), j.support.html5Clone && b.innerHTML && !j.trim(c.innerHTML) && (c.innerHTML = b.innerHTML)) : "input" === d && xb.test(b.type) ? (c.defaultChecked = c.checked = b.checked, c.value !== b.value && (c.value = b.value)) : "option" === d ? c.selected = b.defaultSelected: "input" === d || "textarea" === d ? c.defaultValue = b.defaultValue: "script" === d && c.text !== b.text && (c.text = b.text), c.removeAttribute(j.expando))
    }
    function s(b) {
        return "undefined" != typeof b.getElementsByTagName ? b.getElementsByTagName("*") : "undefined" != typeof b.querySelectorAll ? b.querySelectorAll("*") : []
    }
    function u(b) {
        xb.test(b.type) && (b.defaultChecked = b.checked)
    }
    function B(b, c) {
        if (c in b) return c;
        for (var d = c.charAt(0).toUpperCase() + c.slice(1), e = c, j = yb.length; j--;) if (c = yb[j] + d, c in b) return c;
        return e
    }
    function I(b, c) {
        return b = c || b,
        "none" === j.css(b, "display") || !j.contains(b.ownerDocument, b)
    }
    function z(b, c) {
        for (var d, e, f = [], g = 0, v = b.length; g < v; g++) d = b[g],
        d.style && (f[g] = j._data(d, "olddisplay"), c ? (!f[g] && "none" === d.style.display && (d.style.display = ""), "" === d.style.display && I(d) && (f[g] = j._data(d, "olddisplay", P(d.nodeName)))) : (e = Q(d, "display"), !f[g] && "none" !== e && j._data(d, "olddisplay", e)));
        for (g = 0; g < v; g++) if (d = b[g], d.style && (!c || "none" === d.style.display || "" === d.style.display)) d.style.display = c ? f[g] || "": "none";
        return b
    }
    function D(b, c, d) {
        return (b = wc.exec(c)) ? Math.max(0, b[1] - (d || 0)) + (b[2] || "px") : c
    }
    function Xa(b, c, d, e) {
        c = d === (e ? "border": "content") ? 4 : "width" === c ? 1 : 0;
        for (var f = 0; 4 > c; c += 2)"margin" === d && (f += j.css(b, d + ea[c], !0)),
        e ? ("content" === d && (f -= parseFloat(Q(b, "padding" + ea[c])) || 0), "margin" !== d && (f -= parseFloat(Q(b, "border" + ea[c] + "Width")) || 0)) : (f += parseFloat(Q(b, "padding" + ea[c])) || 0, "padding" !== d && (f += parseFloat(Q(b, "border" + ea[c] + "Width")) || 0));
        return f
    }
    function E(b, c, d) {
        var e = "width" === c ? b.offsetWidth: b.offsetHeight,
        f = !0,
        g = j.support.boxSizing && "border-box" === j.css(b, "boxSizing");
        if (0 >= e || null == e) {
            e = Q(b, c);
            if (0 > e || null == e) e = b.style[c];
            if (ya.test(e)) return e;
            f = g && (j.support.boxSizingReliable || e === b.style[c]);
            e = parseFloat(e) || 0
        }
        return e + Xa(b, c, d || (g ? "border": "content"), f) + "px"
    }
    function P(b) {
        if (Ya[b]) return Ya[b];
        var c = j("<" + b + ">").appendTo(x.body),
        d = c.css("display");
        c.remove();
        if ("none" === d || "" === d) {
            la = x.body.appendChild(la || j.extend(x.createElement("iframe"), {
                frameBorder: 0,
                width: 0,
                height: 0
            }));
            if (!ma || !la.createElement) ma = (la.contentWindow || la.contentDocument).document,
            ma.write("<!doctype html><html><body>"),
            ma.close();
            c = ma.body.appendChild(ma.createElement(b));
            d = Q(c, "display");
            x.body.removeChild(la)
        }
        return Ya[b] = d,
        d
    }
    function L(b, c, d, e) {
        var f;
        if (j.isArray(c)) j.each(c,
        function(c, H) {
            d || xc.test(b) ? e(b, H) : L(b + "[" + ("object" == typeof H ? c: "") + "]", H, d, e)
        });
        else if (!d && "object" === j.type(c)) for (f in c) L(b + "[" + f + "]", c[f], d, e);
        else e(b, c)
    }
    function za(b) {
        return function(c, d) {
            "string" != typeof c && (d = c, c = "*");
            var e, f, g = c.toLowerCase().split(fa),
            v = 0,
            n = g.length;
            if (j.isFunction(d)) for (; v < n; v++) e = g[v],
            (f = /^\+/.test(e)) && (e = e.substr(1) || "*"),
            e = b[e] = b[e] || [],
            e[f ? "unshift": "push"](d)
        }
    }
    function na(b, d, e, f, j, g) {
        j = j || d.dataTypes[0];
        g = g || {};
        g[j] = !0;
        var v;
        j = b[j];
        for (var n = 0,
        m = j ? j.length: 0, p = b === Za; n < m && (p || !v); n++) v = j[n](d, e, f),
        "string" == typeof v && (!p || g[v] ? v = c: (d.dataTypes.unshift(v), v = na(b, d, e, f, v, g)));
        return (p || !v) && !g["*"] && (v = na(b, d, e, f, "*", g)),
        v
    }
    function sa(b, d) {
        var e, f, g = j.ajaxSettings.flatOptions || {};
        for (e in d) d[e] !== c && ((g[e] ? b: f || (f = {}))[e] = d[e]);
        f && j.extend(!0, b, f)
    }
    function zb() {
        try {
            return new b.XMLHttpRequest
        } catch(c) {}
    }
    function Ab() {
        return setTimeout(function() {
            Aa = c
        },
        0),
        Aa = j.now()
    }
    function Bb(b, c, d) {
        var e, f = 0,
        g = Ba.length,
        v = j.Deferred().always(function() {
            delete n.elem
        }),
        n = function() {
            for (var c = Aa || Ab(), c = Math.max(0, m.startTime + m.duration - c), d = 1 - (c / m.duration || 0), e = 0, H = m.tweens.length; e < H; e++) m.tweens[e].run(d);
            return v.notifyWith(b, [m, d, c]),
            1 > d && H ? c: (v.resolveWith(b, [m]), !1)
        },
        m = v.promise({
            elem: b,
            props: j.extend({},
            c),
            opts: j.extend(!0, {
                specialEasing: {}
            },
            d),
            originalProperties: c,
            originalOptions: d,
            startTime: Aa || Ab(),
            duration: d.duration,
            tweens: [],
            createTween: function(c, d) {
                var e = j.Tween(b, m.opts, c, d, m.opts.specialEasing[c] || m.opts.easing);
                return m.tweens.push(e),
                e
            },
            stop: function(c) {
                for (var d = 0,
                e = c ? m.tweens.length: 0; d < e; d++) m.tweens[d].run(1);
                return c ? v.resolveWith(b, [m, c]) : v.rejectWith(b, [m, c]),
                this
            }
        });
        c = m.props;
        d = m.opts.specialEasing;
        var p, s, q, r;
        for (e in c) if (p = j.camelCase(e), s = d[p], q = c[e], j.isArray(q) && (s = q[1], q = c[e] = q[0]), e !== p && (c[p] = q, delete c[e]), (r = j.cssHooks[p]) && "expand" in r) for (e in q = r.expand(q), delete c[p], q) e in c || (c[e] = q[e], d[e] = s);
        else d[p] = s;
        for (; f < g; f++) if (e = Ba[f].call(m, b, c, m.opts)) return e;
        var u = m;
        j.each(c,
        function(b, c) {
            for (var d = (ta[b] || []).concat(ta["*"]), C = 0, e = d.length; C < e && !d[C].call(u, b, c); C++);
        });
        return j.isFunction(m.opts.start) && m.opts.start.call(b, m),
        j.fx.timer(j.extend(n, {
            anim: m,
            queue: m.opts.queue,
            elem: b
        })),
        m.progress(m.opts.progress).done(m.opts.done, m.opts.complete).fail(m.opts.fail).always(m.opts.always)
    }
    function S(b, c, d, e, f) {
        return new S.prototype.init(b, c, d, e, f)
    }
    function Ca(b, c) {
        var d, e = {
            height: b
        },
        f = 0;
        for (c = c ? 1 : 0; 4 > f; f += 2 - c) d = ea[f],
        e["margin" + d] = e["padding" + d] = b;
        return c && (e.opacity = e.width = b),
        e
    }
    function Cb(b) {
        return j.isWindow(b) ? b: 9 === b.nodeType ? b.defaultView || b.parentWindow: !1
    }
    var Db, Da, x = b.document,
    zc = b.location,
    Ac = b.navigator,
    Bc = b.jQuery,
    Cc = b.$,
    Eb = Array.prototype.push,
    aa = Array.prototype.slice,
    Fb = Array.prototype.indexOf,
    Dc = Object.prototype.toString,
    $a = Object.prototype.hasOwnProperty,
    ab = String.prototype.trim,
    j = function(b, c) {
        return new j.fn.init(b, c, Db)
    },
    Ea = /[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,
    Ec = /\S/,
    fa = /\s+/,
    Fc = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,
    Gc = /^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,
    Gb = /^<(\w+)\s*\/?>(?:<\/\1>|)$/,
    Hc = /^[\],:{}\s]*$/,
    Ic = /(?:^|:|,)(?:\s*\[)+/g,
    Jc = /\\(?:["\\\/bfnrt]|u[\da-fA-F]{4})/g,
    Kc = /"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
    Lc = /^-ms-/,
    Mc = /-([\da-z])/gi,
    Nc = function(b, c) {
        return (c + "").toUpperCase()
    },
    Fa = function() {
        x.addEventListener ? (x.removeEventListener("DOMContentLoaded", Fa, !1), j.ready()) : "complete" === x.readyState && (x.detachEvent("onreadystatechange", Fa), j.ready())
    },
    Hb = {};
    j.fn = j.prototype = {
        constructor: j,
        init: function(b, d, e) {
            var f, g;
            if (!b) return this;
            if (b.nodeType) return this.context = this[0] = b,
            this.length = 1,
            this;
            if ("string" == typeof b) {
                "<" === b.charAt(0) && ">" === b.charAt(b.length - 1) && 3 <= b.length ? f = [null, b, null] : f = Gc.exec(b);
                if (f && (f[1] || !d)) {
                    if (f[1]) return d = d instanceof j ? d[0] : d,
                    g = d && d.nodeType ? d.ownerDocument || d: x,
                    b = j.parseHTML(f[1], g, !0),
                    Gb.test(f[1]) && j.isPlainObject(d) && this.attr.call(b, d, !0),
                    j.merge(this, b);
                    if ((d = x.getElementById(f[2])) && d.parentNode) {
                        if (d.id !== f[2]) return e.find(b);
                        this.length = 1;
                        this[0] = d
                    }
                    return this.context = x,
                    this.selector = b,
                    this
                }
                return ! d || d.jquery ? (d || e).find(b) : this.constructor(d).find(b)
            }
            return j.isFunction(b) ? e.ready(b) : (b.selector !== c && (this.selector = b.selector, this.context = b.context), j.makeArray(b, this))
        },
        selector: "",
        jquery: "1.8.2",
        length: 0,
        size: function() {
            return this.length
        },
        toArray: function() {
            return aa.call(this)
        },
        get: function(b) {
            return null == b ? this.toArray() : 0 > b ? this[this.length + b] : this[b]
        },
        pushStack: function(b, c, d) {
            b = j.merge(this.constructor(), b);
            return b.prevObject = this,
            b.context = this.context,
            "find" === c ? b.selector = this.selector + (this.selector ? " ": "") + d: c && (b.selector = this.selector + "." + c + "(" + d + ")"),
            b
        },
        each: function(b, c) {
            return j.each(this, b, c)
        },
        ready: function(b) {
            return j.ready.promise().done(b),
            this
        },
        eq: function(b) {
            return b = +b,
            -1 === b ? this.slice(b) : this.slice(b, b + 1)
        },
        first: function() {
            return this.eq(0)
        },
        last: function() {
            return this.eq( - 1)
        },
        slice: function() {
            return this.pushStack(aa.apply(this, arguments), "slice", aa.call(arguments).join(","))
        },
        map: function(b) {
            return this.pushStack(j.map(this,
            function(c, d) {
                return b.call(c, d, c)
            }))
        },
        end: function() {
            return this.prevObject || this.constructor(null)
        },
        push: Eb,
        sort: [].sort,
        splice: [].splice
    };
    j.fn.init.prototype = j.fn;
    j.extend = j.fn.extend = function() {
        var b, d, e, f, g, n, v = arguments[0] || {},
        m = 1,
        p = arguments.length,
        s = !1;
        "boolean" == typeof v && (s = v, v = arguments[1] || {},
        m = 2);
        "object" != typeof v && !j.isFunction(v) && (v = {});
        for (p === m && (v = this, --m); m < p; m++) if (null != (b = arguments[m])) for (d in b) e = v[d],
        f = b[d],
        v !== f && (s && f && (j.isPlainObject(f) || (g = j.isArray(f))) ? (g ? (g = !1, n = e && j.isArray(e) ? e: []) : n = e && j.isPlainObject(e) ? e: {},
        v[d] = j.extend(s, n, f)) : f !== c && (v[d] = f));
        return v
    };
    j.extend({
        noConflict: function(c) {
            return b.$ === j && (b.$ = Cc),
            c && b.jQuery === j && (b.jQuery = Bc),
            j
        },
        isReady: !1,
        readyWait: 1,
        holdReady: function(b) {
            b ? j.readyWait++:j.ready(!0)
        },
        ready: function(b) {
            if (! (!0 === b ? --j.readyWait: j.isReady)) {
                if (!x.body) return setTimeout(j.ready, 1);
                j.isReady = !0; ! 0 !== b && 0 < --j.readyWait || (Da.resolveWith(x, [j]), j.fn.trigger && j(x).trigger("ready").off("ready"))
            }
        },
        isFunction: function(b) {
            return "function" === j.type(b)
        },
        isArray: Array.isArray ||
        function(b) {
            return "array" === j.type(b)
        },
        isWindow: function(b) {
            return null != b && b == b.window
        },
        isNumeric: function(b) {
            return ! isNaN(parseFloat(b)) && isFinite(b)
        },
        type: function(b) {
            return null == b ? String(b) : Hb[Dc.call(b)] || "object"
        },
        isPlainObject: function(b) {
            if (!b || "object" !== j.type(b) || b.nodeType || j.isWindow(b)) return ! 1;
            try {
                if (b.constructor && !$a.call(b, "constructor") && !$a.call(b.constructor.prototype, "isPrototypeOf")) return ! 1
            } catch(d) {
                return ! 1
            }
            for (var e in b);
            return e === c || $a.call(b, e)
        },
        isEmptyObject: function(b) {
            for (var c in b) return ! 1;
            return ! 0
        },
        error: function(b) {
            throw Error(b);
        },
        parseHTML: function(b, c, d) {
            var e;
            return ! b || "string" != typeof b ? null: ("boolean" == typeof c && (d = c, c = 0), c = c || x, (e = Gb.exec(b)) ? [c.createElement(e[1])] : (e = j.buildFragment([b], c, d ? null: []), j.merge([], (e.cacheable ? j.clone(e.fragment) : e.fragment).childNodes)))
        },
        parseJSON: function(c) {
            if (!c || "string" != typeof c) return null;
            c = j.trim(c);
            if (b.JSON && b.JSON.parse) return b.JSON.parse(c);
            if (Hc.test(c.replace(Jc, "@").replace(Kc, "]").replace(Ic, ""))) return (new Function("return " + c))();
            j.error("Invalid JSON: " + c)
        },
        parseXML: function(d) {
            var e, f;
            if (!d || "string" != typeof d) return null;
            try {
                b.DOMParser ? (f = new DOMParser, e = f.parseFromString(d, "text/xml")) : (e = new ActiveXObject("Microsoft.XMLDOM"), e.async = "false", e.loadXML(d))
            } catch(g) {
                e = c
            }
            return (!e || !e.documentElement || e.getElementsByTagName("parsererror").length) && j.error("Invalid XML: " + d),
            e
        },
        noop: function() {},
        globalEval: function(c) {
            c && Ec.test(c) && (b.execScript ||
            function(c) {
                b.eval.call(b, c)
            })(c)
        },
        camelCase: function(b) {
            return b.replace(Lc, "ms-").replace(Mc, Nc)
        },
        nodeName: function(b, c) {
            return b.nodeName && b.nodeName.toLowerCase() === c.toLowerCase()
        },
        each: function(b, d, e) {
            var f, g = 0,
            n = b.length,
            v = n === c || j.isFunction(b);
            if (e) if (v) for (f in b) {
                if (!1 === d.apply(b[f], e)) break
            } else for (; g < n && !1 !== d.apply(b[g++], e););
            else if (v) for (f in b) {
                if (!1 === d.call(b[f], f, b[f])) break
            } else for (; g < n && !1 !== d.call(b[g], g, b[g++]););
            return b
        },
        trim: ab && !ab.call("\ufeff\u00a0") ?
        function(b) {
            return null == b ? "": ab.call(b)
        }: function(b) {
            return null == b ? "": (b + "").replace(Fc, "")
        },
        makeArray: function(b, c) {
            var d, e = c || [];
            return null != b && (d = j.type(b), null == b.length || "string" === d || "function" === d || "regexp" === d || j.isWindow(b) ? Eb.call(e, b) : j.merge(e, b)),
            e
        },
        inArray: function(b, c, d) {
            var e;
            if (c) {
                if (Fb) return Fb.call(c, b, d);
                e = c.length;
                for (d = d ? 0 > d ? Math.max(0, e + d) : d: 0; d < e; d++) if (d in c && c[d] === b) return d
            }
            return - 1
        },
        merge: function(b, d) {
            var e = d.length,
            f = b.length,
            j = 0;
            if ("number" == typeof e) for (; j < e; j++) b[f++] = d[j];
            else for (; d[j] !== c;) b[f++] = d[j++];
            return b.length = f,
            b
        },
        grep: function(b, c, d) {
            var e, f = [],
            j = 0,
            g = b.length;
            for (d = !!d; j < g; j++) e = !!c(b[j], j),
            d !== e && f.push(b[j]);
            return f
        },
        map: function(b, d, e) {
            var f, g, n = [],
            v = 0,
            m = b.length;
            if (b instanceof j || m !== c && "number" == typeof m && (0 < m && b[0] && b[m - 1] || 0 === m || j.isArray(b))) for (; v < m; v++) f = d(b[v], v, e),
            null != f && (n[n.length] = f);
            else for (g in b) f = d(b[g], g, e),
            null != f && (n[n.length] = f);
            return n.concat.apply([], n)
        },
        guid: 1,
        proxy: function(b, d) {
            var e, f, g;
            return "string" == typeof d && (e = b[d], d = b, b = e),
            j.isFunction(b) ? (f = aa.call(arguments, 2), g = function() {
                return b.apply(d, f.concat(aa.call(arguments)))
            },
            g.guid = b.guid = b.guid || j.guid++, g) : c
        },
        access: function(b, d, e, f, g, n, v) {
            var m, p = null == e,
            s = 0,
            q = b.length;
            if (e && "object" == typeof e) {
                for (s in e) j.access(b, d, s, e[s], 1, n, f);
                g = 1
            } else if (f !== c) {
                m = v === c && j.isFunction(f);
                p && (m ? (m = d, d = function(b, c, d) {
                    return m.call(j(b), d)
                }) : (d.call(b, f), d = null));
                if (d) for (; s < q; s++) d(b[s], e, m ? f.call(b[s], s, d(b[s], e)) : f, v);
                g = 1
            }
            return g ? b: p ? d.call(b) : q ? d(b[0], e) : n
        },
        now: function() {
            return (new Date).getTime()
        }
    });
    j.ready.promise = function(c) {
        if (!Da) if (Da = j.Deferred(), "complete" === x.readyState) setTimeout(j.ready, 1);
        else if (x.addEventListener) x.addEventListener("DOMContentLoaded", Fa, !1),
        b.addEventListener("load", j.ready, !1);
        else {
            x.attachEvent("onreadystatechange", Fa);
            b.attachEvent("onload", j.ready);
            var d = !1;
            try {
                d = null == b.frameElement && x.documentElement
            } catch(e) {}
            d && d.doScroll &&
            function uc() {
                if (!j.isReady) {
                    try {
                        d.doScroll("left")
                    } catch(b) {
                        return setTimeout(uc, 50)
                    }
                    j.ready()
                }
            } ()
        }
        return Da.promise(c)
    };
    j.each("Boolean Number String Function Array Date RegExp Object".split(" "),
    function(b, c) {
        Hb["[object " + c + "]"] = c.toLowerCase()
    });
    Db = j(x);
    var Ib = {};
    j.Callbacks = function(b) {
        var d;
        if ("string" == typeof b) {
            if (! (d = Ib[b])) {
                d = b;
                var e = Ib[d] = {};
                d = (j.each(d.split(fa),
                function(b, c) {
                    e[c] = !0
                }), e)
            }
        } else d = j.extend({},
        b);
        b = d;
        var f, g, n, v, m, p, s = [],
        q = !b.once && [],
        r = function(c) {
            f = b.memory && c;
            g = !0;
            p = v || 0;
            v = 0;
            m = s.length;
            for (n = !0; s && p < m; p++) if (!1 === s[p].apply(c[0], c[1]) && b.stopOnFalse) {
                f = !1;
                break
            }
            n = !1;
            s && (q ? q.length && r(q.shift()) : f ? s = [] : u.disable())
        },
        u = {
            add: function() {
                if (s) {
                    var c = s.length; (function yc(c) {
                        j.each(c,
                        function(c, d) {
                            var e = j.type(d);
                            "function" === e && (!b.unique || !u.has(d)) ? s.push(d) : d && d.length && "string" !== e && yc(d)
                        })
                    })(arguments);
                    n ? m = s.length: f && (v = c, r(f))
                }
                return this
            },
            remove: function() {
                return s && j.each(arguments,
                function(b, c) {
                    for (var d; - 1 < (d = j.inArray(c, s, d));) s.splice(d, 1),
                    n && (d <= m && m--, d <= p && p--)
                }),
                this
            },
            has: function(b) {
                return - 1 < j.inArray(b, s)
            },
            empty: function() {
                return s = [],
                this
            },
            disable: function() {
                return s = q = f = c,
                this
            },
            disabled: function() {
                return ! s
            },
            lock: function() {
                return q = c,
                f || u.disable(),
                this
            },
            locked: function() {
                return ! q
            },
            fireWith: function(b, c) {
                return c = c || [],
                c = [b, c.slice ? c.slice() : c],
                s && (!g || q) && (n ? q.push(c) : r(c)),
                this
            },
            fire: function() {
                return u.fireWith(this, arguments),
                this
            },
            fired: function() {
                return !! g
            }
        };
        return u
    };
    j.extend({
        Deferred: function(b) {
            var c = [["resolve", "done", j.Callbacks("once memory"), "resolved"], ["reject", "fail", j.Callbacks("once memory"), "rejected"], ["notify", "progress", j.Callbacks("memory")]],
            d = "pending",
            e = {
                state: function() {
                    return d
                },
                always: function() {
                    return f.done(arguments).fail(arguments),
                    this
                },
                then: function() {
                    var b = arguments;
                    return j.Deferred(function(d) {
                        j.each(c,
                        function(c, C) {
                            var e = C[0],
                            H = b[c];
                            f[C[1]](j.isFunction(H) ?
                            function() {
                                var b = H.apply(this, arguments);
                                b && j.isFunction(b.promise) ? b.promise().done(d.resolve).fail(d.reject).progress(d.notify) : d[e + "With"](this === f ? d: this, [b])
                            }: d[e])
                        });
                        b = null
                    }).promise()
                },
                promise: function(b) {
                    return null != b ? j.extend(b, e) : e
                }
            },
            f = {};
            return e.pipe = e.then,
            j.each(c,
            function(b, C) {
                var j = C[2],
                g = C[3];
                e[C[1]] = j.add;
                g && j.add(function() {
                    d = g
                },
                c[b ^ 1][2].disable, c[2][2].lock);
                f[C[0]] = j.fire;
                f[C[0] + "With"] = j.fireWith
            }),
            e.promise(f),
            b && b.call(f, f),
            f
        },
        when: function(b) {
            var c = 0,
            d = aa.call(arguments),
            e = d.length,
            f = 1 !== e || b && j.isFunction(b.promise) ? e: 0,
            g = 1 === f ? b: j.Deferred(),
            n = function(b, c, d) {
                return function(C) {
                    c[b] = this;
                    d[b] = 1 < arguments.length ? aa.call(arguments) : C;
                    d === m ? g.notifyWith(c, d) : --f || g.resolveWith(c, d)
                }
            },
            m,
            p,
            s;
            if (1 < e) {
                m = Array(e);
                p = Array(e);
                for (s = Array(e); c < e; c++) d[c] && j.isFunction(d[c].promise) ? d[c].promise().done(n(c, s, d)).fail(g.reject).progress(n(c, p, m)) : --f
            }
            return f || g.resolveWith(s, d),
            g.promise()
        }
    });
    var Oc = j,
    bb, M, Ga, ga, Ha, Ia, T, ha, Ja, cb, ua, Jb, J = x.createElement("div");
    J.setAttribute("className", "t");
    J.innerHTML = "  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
    Ga = J.getElementsByTagName("*");
    ga = J.getElementsByTagName("a")[0];
    ga.style.cssText = "top:1px;float:left;opacity:.5";
    if (!Ga || !Ga.length) bb = {};
    else {
        Ha = x.createElement("select");
        Ia = Ha.appendChild(x.createElement("option"));
        T = J.getElementsByTagName("input")[0];
        M = {
            leadingWhitespace: 3 === J.firstChild.nodeType,
            tbody: !J.getElementsByTagName("tbody").length,
            htmlSerialize: !!J.getElementsByTagName("link").length,
            style: /top/.test(ga.getAttribute("style")),
            hrefNormalized: "/a" === ga.getAttribute("href"),
            opacity: /^0.5/.test(ga.style.opacity),
            cssFloat: !!ga.style.cssFloat,
            checkOn: "on" === T.value,
            optSelected: Ia.selected,
            getSetAttribute: "t" !== J.className,
            enctype: !!x.createElement("form").enctype,
            html5Clone: "<:nav></:nav>" !== x.createElement("nav").cloneNode(!0).outerHTML,
            boxModel: "CSS1Compat" === x.compatMode,
            submitBubbles: !0,
            changeBubbles: !0,
            focusinBubbles: !1,
            deleteExpando: !0,
            noCloneEvent: !0,
            inlineBlockNeedsLayout: !1,
            shrinkWrapBlocks: !1,
            reliableMarginRight: !0,
            boxSizingReliable: !0,
            pixelPosition: !1
        };
        T.checked = !0;
        M.noCloneChecked = T.cloneNode(!0).checked;
        Ha.disabled = !0;
        M.optDisabled = !Ia.disabled;
        try {
            delete J.test
        } catch(Qd) {
            M.deleteExpando = !1
        } ! J.addEventListener && J.attachEvent && J.fireEvent && (J.attachEvent("onclick", Jb = function() {
            M.noCloneEvent = !1
        }), J.cloneNode(!0).fireEvent("onclick"), J.detachEvent("onclick", Jb));
        T = x.createElement("input");
        T.value = "t";
        T.setAttribute("type", "radio");
        M.radioValue = "t" === T.value;
        T.setAttribute("checked", "checked");
        T.setAttribute("name", "t");
        J.appendChild(T);
        ha = x.createDocumentFragment();
        ha.appendChild(J.lastChild);
        M.checkClone = ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
        M.appendChecked = T.checked;
        ha.removeChild(T);
        ha.appendChild(J);
        if (J.attachEvent) for (cb in {
            submit: !0,
            change: !0,
            focusin: !0
        }) Ja = "on" + cb,
        (ua = Ja in J) || (J.setAttribute(Ja, "return;"), ua = "function" == typeof J[Ja]),
        M[cb + "Bubbles"] = ua;
        bb = (j(function() {
            var c, d, e, f, j = x.getElementsByTagName("body")[0];
            j && (c = x.createElement("div"), c.style.cssText = "visibility:hidden;border:0;width:0;height:0;position:static;top:0;margin-top:1px", j.insertBefore(c, j.firstChild), d = x.createElement("div"), c.appendChild(d), d.innerHTML = "<table><tr><td></td><td>t</td></tr></table>", e = d.getElementsByTagName("td"), e[0].style.cssText = "padding:0;margin:0;border:0;display:none", ua = 0 === e[0].offsetHeight, e[0].style.display = "", e[1].style.display = "none", M.reliableHiddenOffsets = ua && 0 === e[0].offsetHeight, d.innerHTML = "", d.style.cssText = "box-sizing:border-box;-moz-box-sizing:border-box;-webkit-box-sizing:border-box;padding:1px;border:1px;display:block;width:4px;margin-top:1%;position:absolute;top:1%;", M.boxSizing = 4 === d.offsetWidth, M.doesNotIncludeMarginInBodyOffset = 1 !== j.offsetTop, b.getComputedStyle && (M.pixelPosition = "1%" !== (b.getComputedStyle(d, null) || {}).top, M.boxSizingReliable = "4px" === (b.getComputedStyle(d, null) || {
                width: "4px"
            }).width, f = x.createElement("div"), f.style.cssText = d.style.cssText = "padding:0;margin:0;border:0;display:block;overflow:hidden;", f.style.marginRight = f.style.width = "0", d.style.width = "1px", d.appendChild(f), M.reliableMarginRight = !parseFloat((b.getComputedStyle(f, null) || {}).marginRight)), "undefined" != typeof d.style.zoom && (d.innerHTML = "", d.style.cssText = "padding:0;margin:0;border:0;display:block;overflow:hidden;width:1px;padding:1px;display:inline;zoom:1", M.inlineBlockNeedsLayout = 3 === d.offsetWidth, d.style.display = "block", d.style.overflow = "visible", d.innerHTML = "<div></div>", d.firstChild.style.width = "5px", M.shrinkWrapBlocks = 3 !== d.offsetWidth, c.style.zoom = 1), j.removeChild(c))
        }), ha.removeChild(J), Ga = ga = Ha = Ia = T = ha = J = null, M)
    }
    Oc.support = bb;
    var tc = /(?:\{[\s\S]*\}|\[[\s\S]*\])$/,
    sc = /([A-Z])/g;
    j.extend({
        cache: {},
        deletedIds: [],
        uuid: 0,
        expando: "jQuery" + (j.fn.jquery + Math.random()).replace(/\D/g, ""),
        noData: {
            embed: !0,
            object: "clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",
            applet: !0
        },
        hasData: function(b) {
            return b = b.nodeType ? j.cache[b[j.expando]] : b[j.expando],
            !!b && !e(b)
        },
        data: function(b, d, e, f) {
            if (j.acceptData(b)) {
                var g, n, v = j.expando,
                m = "string" == typeof d,
                p = b.nodeType,
                s = p ? j.cache: b,
                q = p ? b[v] : b[v] && v;
                if (q && s[q] && (f || s[q].data) || !(m && e === c)) {
                    q || (p ? b[v] = q = j.deletedIds.pop() || j.guid++:q = v);
                    s[q] || (s[q] = {},
                    p || (s[q].toJSON = j.noop));
                    if ("object" == typeof d || "function" == typeof d) f ? s[q] = j.extend(s[q], d) : s[q].data = j.extend(s[q].data, d);
                    return g = s[q],
                    f || (g.data || (g.data = {}), g = g.data),
                    e !== c && (g[j.camelCase(d)] = e),
                    m ? (n = g[d], null == n && (n = g[j.camelCase(d)])) : n = g,
                    n
                }
            }
        },
        removeData: function(b, c, d) {
            if (j.acceptData(b)) {
                var f, g, n, v = b.nodeType,
                m = v ? j.cache: b,
                p = v ? b[j.expando] : j.expando;
                if (m[p]) {
                    if (c && (f = d ? m[p] : m[p].data)) {
                        j.isArray(c) || (c in f ? c = [c] : (c = j.camelCase(c), c in f ? c = [c] : c = c.split(" ")));
                        g = 0;
                        for (n = c.length; g < n; g++) delete f[c[g]];
                        if (! (d ? e: j.isEmptyObject)(f)) return
                    }
                    if (d || !(delete m[p].data, !e(m[p]))) v ? j.cleanData([b], !0) : j.support.deleteExpando || m != m.window ? delete m[p] : m[p] = null
                }
            }
        },
        _data: function(b, c, d) {
            return j.data(b, c, d, !0)
        },
        acceptData: function(b) {
            var c = b.nodeName && j.noData[b.nodeName.toLowerCase()];
            return ! c || !0 !== c && b.getAttribute("classid") === c
        }
    });
    j.fn.extend({
        data: function(b, e) {
            var f, g, n, m, v, p = this[0],
            s = 0,
            q = null;
            if (b === c) {
                if (this.length && (q = j.data(p), 1 === p.nodeType && !j._data(p, "parsedAttrs"))) {
                    n = p.attributes;
                    for (v = n.length; s < v; s++) m = n[s].name,
                    m.indexOf("data-") || (m = j.camelCase(m.substring(5)), d(p, m, q[m]));
                    j._data(p, "parsedAttrs", !0)
                }
                return q
            }
            return "object" == typeof b ? this.each(function() {
                j.data(this, b)
            }) : (f = b.split(".", 2), f[1] = f[1] ? "." + f[1] : "", g = f[1] + "!", j.access(this,
            function(e) {
                if (e === c) return q = this.triggerHandler("getData" + g, [f[0]]),
                q === c && p && (q = j.data(p, b), q = d(p, b, q)),
                q === c && f[1] ? this.data(f[0]) : q;
                f[1] = e;
                this.each(function() {
                    var c = j(this);
                    c.triggerHandler("setData" + g, f);
                    j.data(this, b, e);
                    c.triggerHandler("changeData" + g, f)
                })
            },
            null, e, 1 < arguments.length, null, !1))
        },
        removeData: function(b) {
            return this.each(function() {
                j.removeData(this, b)
            })
        }
    });
    j.extend({
        queue: function(b, c, d) {
            var e;
            if (b) return c = (c || "fx") + "queue",
            e = j._data(b, c),
            d && (!e || j.isArray(d) ? e = j._data(b, c, j.makeArray(d)) : e.push(d)),
            e || []
        },
        dequeue: function(b, c) {
            c = c || "fx";
            var d = j.queue(b, c),
            e = d.length,
            f = d.shift(),
            g = j._queueHooks(b, c),
            n = function() {
                j.dequeue(b, c)
            };
            "inprogress" === f && (f = d.shift(), e--);
            f && ("fx" === c && d.unshift("inprogress"), delete g.stop, f.call(b, n, g)); ! e && g && g.empty.fire()
        },
        _queueHooks: function(b, c) {
            var d = c + "queueHooks";
            return j._data(b, d) || j._data(b, d, {
                empty: j.Callbacks("once memory").add(function() {
                    j.removeData(b, c + "queue", !0);
                    j.removeData(b, d, !0)
                })
            })
        }
    });
    j.fn.extend({
        queue: function(b, d) {
            var e = 2;
            return "string" != typeof b && (d = b, b = "fx", e--),
            arguments.length < e ? j.queue(this[0], b) : d === c ? this: this.each(function() {
                var c = j.queue(this, b, d);
                j._queueHooks(this, b);
                "fx" === b && "inprogress" !== c[0] && j.dequeue(this, b)
            })
        },
        dequeue: function(b) {
            return this.each(function() {
                j.dequeue(this, b)
            })
        },
        delay: function(b, c) {
            return b = j.fx ? j.fx.speeds[b] || b: b,
            c = c || "fx",
            this.queue(c,
            function(c, d) {
                var e = setTimeout(c, b);
                d.stop = function() {
                    clearTimeout(e)
                }
            })
        },
        clearQueue: function(b) {
            return this.queue(b || "fx", [])
        },
        promise: function(b, d) {
            var e, f = 1,
            g = j.Deferred(),
            n = this,
            v = this.length,
            m = function() {--f || g.resolveWith(n, [n])
            };
            "string" != typeof b && (d = b, b = c);
            for (b = b || "fx"; v--;)(e = j._data(n[v], b + "queueHooks")) && e.empty && (f++, e.empty.add(m));
            return m(),
            g.promise(d)
        }
    });
    var ba, Kb, Lb, Mb = /[\t\r\n]/g,
    Pc = /\r/g,
    Qc = /^(?:button|input)$/i,
    Rc = /^(?:button|input|object|select|textarea)$/i,
    Sc = /^a(?:rea|)$/i,
    Nb = /^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,
    Ob = j.support.getSetAttribute;
    j.fn.extend({
        attr: function(b, c) {
            return j.access(this, j.attr, b, c, 1 < arguments.length)
        },
        removeAttr: function(b) {
            return this.each(function() {
                j.removeAttr(this, b)
            })
        },
        prop: function(b, c) {
            return j.access(this, j.prop, b, c, 1 < arguments.length)
        },
        removeProp: function(b) {
            return b = j.propFix[b] || b,
            this.each(function() {
                try {
                    this[b] = c,
                    delete this[b]
                } catch(d) {}
            })
        },
        addClass: function(b) {
            var c, d, e, f, g, n, m;
            if (j.isFunction(b)) return this.each(function(c) {
                j(this).addClass(b.call(this, c, this.className))
            });
            if (b && "string" == typeof b) {
                c = b.split(fa);
                d = 0;
                for (e = this.length; d < e; d++) if (f = this[d], 1 === f.nodeType) if (!f.className && 1 === c.length) f.className = b;
                else {
                    g = " " + f.className + " ";
                    n = 0;
                    for (m = c.length; n < m; n++) 0 > g.indexOf(" " + c[n] + " ") && (g += c[n] + " ");
                    f.className = j.trim(g)
                }
            }
            return this
        },
        removeClass: function(b) {
            var d, e, f, g, n, v, m;
            if (j.isFunction(b)) return this.each(function(c) {
                j(this).removeClass(b.call(this, c, this.className))
            });
            if (b && "string" == typeof b || b === c) {
                d = (b || "").split(fa);
                v = 0;
                for (m = this.length; v < m; v++) if (f = this[v], 1 === f.nodeType && f.className) {
                    e = (" " + f.className + " ").replace(Mb, " ");
                    g = 0;
                    for (n = d.length; g < n; g++) for (; 0 <= e.indexOf(" " + d[g] + " ");) e = e.replace(" " + d[g] + " ", " ");
                    f.className = b ? j.trim(e) : ""
                }
            }
            return this
        },
        toggleClass: function(b, c) {
            var d = typeof b,
            e = "boolean" == typeof c;
            return j.isFunction(b) ? this.each(function(d) {
                j(this).toggleClass(b.call(this, d, this.className, c), c)
            }) : this.each(function() {
                if ("string" === d) for (var f, g = 0,
                n = j(this), m = c, p = b.split(fa); f = p[g++];) m = e ? m: !n.hasClass(f),
                n[m ? "addClass": "removeClass"](f);
                else if ("undefined" === d || "boolean" === d) this.className && j._data(this, "__className__", this.className),
                this.className = this.className || !1 === b ? "": j._data(this, "__className__") || ""
            })
        },
        hasClass: function(b) {
            b = " " + b + " ";
            for (var c = 0,
            d = this.length; c < d; c++) if (1 === this[c].nodeType && 0 <= (" " + this[c].className + " ").replace(Mb, " ").indexOf(b)) return ! 0;
            return ! 1
        },
        val: function(b) {
            var d, e, f, g = this[0];
            if (arguments.length) return f = j.isFunction(b),
            this.each(function(e) {
                var g, N = j(this);
                if (1 === this.nodeType && (f ? g = b.call(this, e, N.val()) : g = b, null == g ? g = "": "number" == typeof g ? g += "": j.isArray(g) && (g = j.map(g,
                function(b) {
                    return null == b ? "": b + ""
                })), d = j.valHooks[this.type] || j.valHooks[this.nodeName.toLowerCase()], !d || !("set" in d) || d.set(this, g, "value") === c)) this.value = g
            });
            if (g) return d = j.valHooks[g.type] || j.valHooks[g.nodeName.toLowerCase()],
            d && "get" in d && (e = d.get(g, "value")) !== c ? e: (e = g.value, "string" == typeof e ? e.replace(Pc, "") : null == e ? "": e)
        }
    });
    j.extend({
        valHooks: {
            option: {
                get: function(b) {
                    var c = b.attributes.value;
                    return ! c || c.specified ? b.value: b.text
                }
            },
            select: {
                get: function(b) {
                    var c, d, e = b.selectedIndex,
                    f = [],
                    g = b.options,
                    n = "select-one" === b.type;
                    if (0 > e) return null;
                    b = n ? e: 0;
                    for (d = n ? e + 1 : g.length; b < d; b++) if (c = g[b], c.selected && (j.support.optDisabled ? !c.disabled: null === c.getAttribute("disabled")) && (!c.parentNode.disabled || !j.nodeName(c.parentNode, "optgroup"))) {
                        c = j(c).val();
                        if (n) return c;
                        f.push(c)
                    }
                    return n && !f.length && g.length ? j(g[e]).val() : f
                },
                set: function(b, c) {
                    var d = j.makeArray(c);
                    return j(b).find("option").each(function() {
                        this.selected = 0 <= j.inArray(j(this).val(), d)
                    }),
                    d.length || (b.selectedIndex = -1),
                    d
                }
            }
        },
        attrFn: {},
        attr: function(b, d, e, f) {
            var g, n, v = b.nodeType;
            if (b && !(3 === v || 8 === v || 2 === v)) {
                if (f && j.isFunction(j.fn[d])) return j(b)[d](e);
                if ("undefined" == typeof b.getAttribute) return j.prop(b, d, e); (f = 1 !== v || !j.isXMLDoc(b)) && (d = d.toLowerCase(), n = j.attrHooks[d] || (Nb.test(d) ? Kb: ba));
                if (e !== c) {
                    if (null === e) {
                        j.removeAttr(b, d);
                        return
                    }
                    return n && "set" in n && f && (g = n.set(b, e, d)) !== c ? g: (b.setAttribute(d, e + ""), e)
                }
                return n && "get" in n && f && null !== (g = n.get(b, d)) ? g: (g = b.getAttribute(d), null === g ? c: g)
            }
        },
        removeAttr: function(b, c) {
            var d, e, f, g, n = 0;
            if (c && 1 === b.nodeType) for (e = c.split(fa); n < e.length; n++)(f = e[n]) && (d = j.propFix[f] || f, g = Nb.test(f), g || j.attr(b, f, ""), b.removeAttribute(Ob ? f: d), g && d in b && (b[d] = !1))
        },
        attrHooks: {
            type: {
                set: function(b, c) {
                    if (Qc.test(b.nodeName) && b.parentNode) j.error("type property can't be changed");
                    else if (!j.support.radioValue && "radio" === c && j.nodeName(b, "input")) {
                        var d = b.value;
                        return b.setAttribute("type", c),
                        d && (b.value = d),
                        c
                    }
                }
            },
            value: {
                get: function(b, c) {
                    return ba && j.nodeName(b, "button") ? ba.get(b, c) : c in b ? b.value: null
                },
                set: function(b, c, d) {
                    if (ba && j.nodeName(b, "button")) return ba.set(b, c, d);
                    b.value = c
                }
            }
        },
        propFix: {
            tabindex: "tabIndex",
            readonly: "readOnly",
            "for": "htmlFor",
            "class": "className",
            maxlength: "maxLength",
            cellspacing: "cellSpacing",
            cellpadding: "cellPadding",
            rowspan: "rowSpan",
            colspan: "colSpan",
            usemap: "useMap",
            frameborder: "frameBorder",
            contenteditable: "contentEditable"
        },
        prop: function(b, d, e) {
            var f, g, n, v = b.nodeType;
            if (b && !(3 === v || 8 === v || 2 === v)) return n = 1 !== v || !j.isXMLDoc(b),
            n && (d = j.propFix[d] || d, g = j.propHooks[d]),
            e !== c ? g && "set" in g && (f = g.set(b, e, d)) !== c ? f: b[d] = e: g && "get" in g && null !== (f = g.get(b, d)) ? f: b[d]
        },
        propHooks: {
            tabIndex: {
                get: function(b) {
                    var d = b.getAttributeNode("tabindex");
                    return d && d.specified ? parseInt(d.value, 10) : Rc.test(b.nodeName) || Sc.test(b.nodeName) && b.href ? 0 : c
                }
            }
        }
    });
    Kb = {
        get: function(b, d) {
            var e, f = j.prop(b, d);
            return ! 0 === f || "boolean" != typeof f && (e = b.getAttributeNode(d)) && !1 !== e.nodeValue ? d.toLowerCase() : c
        },
        set: function(b, c, d) {
            var e;
            return ! 1 === c ? j.removeAttr(b, d) : (e = j.propFix[d] || d, e in b && (b[e] = !0), b.setAttribute(d, d.toLowerCase())),
            d
        }
    };
    Ob || (Lb = {
        name: !0,
        id: !0,
        coords: !0
    },
    ba = j.valHooks.button = {
        get: function(b, d) {
            var e;
            return e = b.getAttributeNode(d),
            e && (Lb[d] ? "" !== e.value: e.specified) ? e.value: c
        },
        set: function(b, c, d) {
            var e = b.getAttributeNode(d);
            return e || (e = x.createAttribute(d), b.setAttributeNode(e)),
            e.value = c + ""
        }
    },
    j.each(["width", "height"],
    function(b, c) {
        j.attrHooks[c] = j.extend(j.attrHooks[c], {
            set: function(b, d) {
                if ("" === d) return b.setAttribute(c, "auto"),
                d
            }
        })
    }), j.attrHooks.contenteditable = {
        get: ba.get,
        set: function(b, c, d) {
            "" === c && (c = "false");
            ba.set(b, c, d)
        }
    });
    j.support.hrefNormalized || j.each(["href", "src", "width", "height"],
    function(b, d) {
        j.attrHooks[d] = j.extend(j.attrHooks[d], {
            get: function(b) {
                b = b.getAttribute(d, 2);
                return null === b ? c: b
            }
        })
    });
    j.support.style || (j.attrHooks.style = {
        get: function(b) {
            return b.style.cssText.toLowerCase() || c
        },
        set: function(b, c) {
            return b.style.cssText = c + ""
        }
    });
    j.support.optSelected || (j.propHooks.selected = j.extend(j.propHooks.selected, {
        get: function(b) {
            b = b.parentNode;
            return b && (b.selectedIndex, b.parentNode && b.parentNode.selectedIndex),
            null
        }
    }));
    j.support.enctype || (j.propFix.enctype = "encoding");
    j.support.checkOn || j.each(["radio", "checkbox"],
    function() {
        j.valHooks[this] = {
            get: function(b) {
                return null === b.getAttribute("value") ? "on": b.value
            }
        }
    });
    j.each(["radio", "checkbox"],
    function() {
        j.valHooks[this] = j.extend(j.valHooks[this], {
            set: function(b, c) {
                if (j.isArray(c)) return b.checked = 0 <= j.inArray(j(b).val(), c)
            }
        })
    });
    var db = /^(?:textarea|input|select)$/i,
    Pb = /^([^\.]*|)(?:\.(.+)|)$/,
    Tc = /(?:^|\s)hover(\.\S+|)\b/,
    Uc = /^key/,
    Vc = /^(?:mouse|contextmenu)|click/,
    Qb = /^(?:focusinfocus|focusoutblur)$/,
    Rb = function(b) {
        return j.event.special.hover ? b: b.replace(Tc, "mouseenter$1 mouseleave$1")
    };
    j.event = {
        add: function(b, d, e, f, g) {
            var n, v, m, p, s, q, r, u, t;
            if (! (3 === b.nodeType || 8 === b.nodeType || !d || !e || !(n = j._data(b)))) {
                e.handler && (r = e, e = r.handler, g = r.selector);
                e.guid || (e.guid = j.guid++); (m = n.events) || (n.events = m = {}); (v = n.handle) || (n.handle = v = function(b) {
                    return "undefined" != typeof j && (!b || j.event.triggered !== b.type) ? j.event.dispatch.apply(v.elem, arguments) : c
                },
                v.elem = b);
                d = j.trim(Rb(d)).split(" ");
                for (n = 0; n < d.length; n++) {
                    p = Pb.exec(d[n]) || [];
                    s = p[1];
                    q = (p[2] || "").split(".").sort();
                    t = j.event.special[s] || {};
                    s = (g ? t.delegateType: t.bindType) || s;
                    t = j.event.special[s] || {};
                    p = j.extend({
                        type: s,
                        origType: p[1],
                        data: f,
                        handler: e,
                        guid: e.guid,
                        selector: g,
                        needsContext: g && j.expr.match.needsContext.test(g),
                        namespace: q.join(".")
                    },
                    r);
                    u = m[s];
                    if (!u && (u = m[s] = [], u.delegateCount = 0, !t.setup || !1 === t.setup.call(b, f, q, v))) b.addEventListener ? b.addEventListener(s, v, !1) : b.attachEvent && b.attachEvent("on" + s, v);
                    t.add && (t.add.call(b, p), p.handler.guid || (p.handler.guid = e.guid));
                    g ? u.splice(u.delegateCount++, 0, p) : u.push(p);
                    j.event.global[s] = !0
                }
                b = null
            }
        },
        global: {},
        remove: function(b, c, d, e, f) {
            var g, n, m, p, s, q, r, u, t, B, I = j.hasData(b) && j._data(b);
            if (I && (r = I.events)) {
                c = j.trim(Rb(c || "")).split(" ");
                for (g = 0; g < c.length; g++) if (n = Pb.exec(c[g]) || [], m = p = n[1], n = n[2], m) {
                    u = j.event.special[m] || {};
                    m = (e ? u.delegateType: u.bindType) || m;
                    t = r[m] || [];
                    s = t.length;
                    n = n ? RegExp("(^|\\.)" + n.split(".").sort().join("\\.(?:.*\\.|)") + "(\\.|$)") : null;
                    for (q = 0; q < t.length; q++) B = t[q],
                    (f || p === B.origType) && (!d || d.guid === B.guid) && (!n || n.test(B.namespace)) && (!e || e === B.selector || "**" === e && B.selector) && (t.splice(q--, 1), B.selector && t.delegateCount--, u.remove && u.remove.call(b, B));
                    0 === t.length && s !== t.length && ((!u.teardown || !1 === u.teardown.call(b, n, I.handle)) && j.removeEvent(b, m, I.handle), delete r[m])
                } else for (m in r) j.event.remove(b, m + c[g], d, e, !0);
                j.isEmptyObject(r) && (delete I.handle, j.removeData(b, "events", !0))
            }
        },
        customEvent: {
            getData: !0,
            setData: !0,
            changeData: !0
        },
        trigger: function(d, e, f, g) {
            if (!f || 3 !== f.nodeType && 8 !== f.nodeType) {
                var n, m, v, p, s, q, r, u = d.type || d;
                p = [];
                if (!Qb.test(u + j.event.triggered) && (0 <= u.indexOf("!") && (u = u.slice(0, -1), n = !0), 0 <= u.indexOf(".") && (p = u.split("."), u = p.shift(), p.sort()), f && !j.event.customEvent[u] || j.event.global[u])) if (d = "object" == typeof d ? d[j.expando] ? d: new j.Event(u, d) : new j.Event(u), d.type = u, d.isTrigger = !0, d.exclusive = n, d.namespace = p.join("."), d.namespace_re = d.namespace ? RegExp("(^|\\.)" + p.join("\\.(?:.*\\.|)") + "(\\.|$)") : null, p = 0 > u.indexOf(":") ? "on" + u: "", f) {
                    if (d.result = c, d.target || (d.target = f), e = null != e ? j.makeArray(e) : [], e.unshift(d), s = j.event.special[u] || {},
                    !(s.trigger && !1 === s.trigger.apply(f, e))) {
                        r = [[f, s.bindType || u]];
                        if (!g && !s.noBubble && !j.isWindow(f)) {
                            m = s.delegateType || u;
                            n = Qb.test(m + u) ? f: f.parentNode;
                            for (v = f; n; n = n.parentNode) r.push([n, m]),
                            v = n;
                            v === (f.ownerDocument || x) && r.push([v.defaultView || v.parentWindow || b, m])
                        }
                        for (m = 0; m < r.length && !d.isPropagationStopped(); m++) n = r[m][0],
                        d.type = r[m][1],
                        (q = (j._data(n, "events") || {})[d.type] && j._data(n, "handle")) && q.apply(n, e),
                        (q = p && n[p]) && j.acceptData(n) && q.apply && !1 === q.apply(n, e) && d.preventDefault();
                        return d.type = u,
                        !g && !d.isDefaultPrevented() && (!s._default || !1 === s._default.apply(f.ownerDocument, e)) && ("click" !== u || !j.nodeName(f, "a")) && j.acceptData(f) && p && f[u] && ("focus" !== u && "blur" !== u || 0 !== d.target.offsetWidth) && !j.isWindow(f) && (v = f[p], v && (f[p] = null), j.event.triggered = u, f[u](), j.event.triggered = c, v && (f[p] = v)),
                        d.result
                    }
                } else for (m in f = j.cache, f) f[m].events && f[m].events[u] && j.event.trigger(d, e, f[m].handle.elem, !0)
            }
        },
        dispatch: function(d) {
            d = j.event.fix(d || b.event);
            var e, f, g, n, m, v, p = (j._data(this, "events") || {})[d.type] || [],
            s = p.delegateCount,
            q = aa.call(arguments),
            u = !d.exclusive && !d.namespace,
            r = j.event.special[d.type] || {},
            t = [];
            q[0] = d;
            d.delegateTarget = this;
            if (! (r.preDispatch && !1 === r.preDispatch.call(this, d))) {
                if (s && (!d.button || "click" !== d.type)) for (f = d.target; f != this; f = f.parentNode || this) if (!0 !== f.disabled || "click" !== d.type) {
                    n = {};
                    m = [];
                    for (e = 0; e < s; e++) g = p[e],
                    v = g.selector,
                    n[v] === c && (n[v] = g.needsContext ? 0 <= j(v, this).index(f) : j.find(v, this, null, [f]).length),
                    n[v] && m.push(g);
                    m.length && t.push({
                        elem: f,
                        matches: m
                    })
                }
                p.length > s && t.push({
                    elem: this,
                    matches: p.slice(s)
                });
                for (e = 0; e < t.length && !d.isPropagationStopped(); e++) {
                    n = t[e];
                    d.currentTarget = n.elem;
                    for (f = 0; f < n.matches.length && !d.isImmediatePropagationStopped(); f++) if (g = n.matches[f], u || !d.namespace && !g.namespace || d.namespace_re && d.namespace_re.test(g.namespace)) d.data = g.data,
                    d.handleObj = g,
                    g = ((j.event.special[g.origType] || {}).handle || g.handler).apply(n.elem, q),
                    g !== c && (d.result = g, !1 === g && (d.preventDefault(), d.stopPropagation()))
                }
                return r.postDispatch && r.postDispatch.call(this, d),
                d.result
            }
        },
        props: "attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),
        fixHooks: {},
        keyHooks: {
            props: ["char", "charCode", "key", "keyCode"],
            filter: function(b, c) {
                return null == b.which && (b.which = null != c.charCode ? c.charCode: c.keyCode),
                b
            }
        },
        mouseHooks: {
            props: "button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),
            filter: function(b, d) {
                var e, f, j, g = d.button,
                n = d.fromElement;
                return null == b.pageX && null != d.clientX && (e = b.target.ownerDocument || x, f = e.documentElement, j = e.body, b.pageX = d.clientX + (f && f.scrollLeft || j && j.scrollLeft || 0) - (f && f.clientLeft || j && j.clientLeft || 0), b.pageY = d.clientY + (f && f.scrollTop || j && j.scrollTop || 0) - (f && f.clientTop || j && j.clientTop || 0)),
                !b.relatedTarget && n && (b.relatedTarget = n === b.target ? d.toElement: n),
                !b.which && g !== c && (b.which = g & 1 ? 1 : g & 2 ? 3 : g & 4 ? 2 : 0),
                b
            }
        },
        fix: function(b) {
            if (b[j.expando]) return b;
            var c, d, e = b,
            f = j.event.fixHooks[b.type] || {},
            g = f.props ? this.props.concat(f.props) : this.props;
            b = j.Event(e);
            for (c = g.length; c;) d = g[--c],
            b[d] = e[d];
            return b.target || (b.target = e.srcElement || x),
            3 === b.target.nodeType && (b.target = b.target.parentNode),
            b.metaKey = !!b.metaKey,
            f.filter ? f.filter(b, e) : b
        },
        special: {
            load: {
                noBubble: !0
            },
            focus: {
                delegateType: "focusin"
            },
            blur: {
                delegateType: "focusout"
            },
            beforeunload: {
                setup: function(b, c, d) {
                    j.isWindow(this) && (this.onbeforeunload = d)
                },
                teardown: function(b, c) {
                    this.onbeforeunload === c && (this.onbeforeunload = null)
                }
            }
        },
        simulate: function(b, c, d, e) {
            b = j.extend(new j.Event, d, {
                type: b,
                isSimulated: !0,
                originalEvent: {}
            });
            e ? j.event.trigger(b, null, c) : j.event.dispatch.call(c, b);
            b.isDefaultPrevented() && d.preventDefault()
        }
    };
    j.event.handle = j.event.dispatch;
    j.removeEvent = x.removeEventListener ?
    function(b, c, d) {
        b.removeEventListener && b.removeEventListener(c, d, !1)
    }: function(b, c, d) {
        c = "on" + c;
        b.detachEvent && ("undefined" == typeof b[c] && (b[c] = null), b.detachEvent(c, d))
    };
    j.Event = function(b, c) {
        if (this instanceof j.Event) b && b.type ? (this.originalEvent = b, this.type = b.type, this.isDefaultPrevented = b.defaultPrevented || !1 === b.returnValue || b.getPreventDefault && b.getPreventDefault() ? g: f) : this.type = b,
        c && j.extend(this, c),
        this.timeStamp = b && b.timeStamp || j.now(),
        this[j.expando] = !0;
        else return new j.Event(b, c)
    };
    j.Event.prototype = {
        preventDefault: function() {
            this.isDefaultPrevented = g;
            var b = this.originalEvent;
            b && (b.preventDefault ? b.preventDefault() : b.returnValue = !1)
        },
        stopPropagation: function() {
            this.isPropagationStopped = g;
            var b = this.originalEvent;
            b && (b.stopPropagation && b.stopPropagation(), b.cancelBubble = !0)
        },
        stopImmediatePropagation: function() {
            this.isImmediatePropagationStopped = g;
            this.stopPropagation()
        },
        isDefaultPrevented: f,
        isPropagationStopped: f,
        isImmediatePropagationStopped: f
    };
    j.each({
        mouseenter: "mouseover",
        mouseleave: "mouseout"
    },
    function(b, c) {
        j.event.special[b] = {
            delegateType: c,
            bindType: c,
            handle: function(b) {
                var d, e = b.relatedTarget,
                f = b.handleObj;
                if (!e || e !== this && !j.contains(this, e)) b.type = f.origType,
                d = f.handler.apply(this, arguments),
                b.type = c;
                return d
            }
        }
    });
    j.support.submitBubbles || (j.event.special.submit = {
        setup: function() {
            if (j.nodeName(this, "form")) return ! 1;
            j.event.add(this, "click._submit keypress._submit",
            function(b) {
                b = b.target; (b = j.nodeName(b, "input") || j.nodeName(b, "button") ? b.form: c) && !j._data(b, "_submit_attached") && (j.event.add(b, "submit._submit",
                function(b) {
                    b._submit_bubble = !0
                }), j._data(b, "_submit_attached", !0))
            })
        },
        postDispatch: function(b) {
            b._submit_bubble && (delete b._submit_bubble, this.parentNode && !b.isTrigger && j.event.simulate("submit", this.parentNode, b, !0))
        },
        teardown: function() {
            if (j.nodeName(this, "form")) return ! 1;
            j.event.remove(this, "._submit")
        }
    });
    j.support.changeBubbles || (j.event.special.change = {
        setup: function() {
            if (db.test(this.nodeName)) {
                if ("checkbox" === this.type || "radio" === this.type) j.event.add(this, "propertychange._change",
                function(b) {
                    "checked" === b.originalEvent.propertyName && (this._just_changed = !0)
                }),
                j.event.add(this, "click._change",
                function(b) {
                    this._just_changed && !b.isTrigger && (this._just_changed = !1);
                    j.event.simulate("change", this, b, !0)
                });
                return ! 1
            }
            j.event.add(this, "beforeactivate._change",
            function(b) {
                b = b.target;
                db.test(b.nodeName) && !j._data(b, "_change_attached") && (j.event.add(b, "change._change",
                function(b) {
                    this.parentNode && !b.isSimulated && !b.isTrigger && j.event.simulate("change", this.parentNode, b, !0)
                }), j._data(b, "_change_attached", !0))
            })
        },
        handle: function(b) {
            var c = b.target;
            if (this !== c || b.isSimulated || b.isTrigger || "radio" !== c.type && "checkbox" !== c.type) return b.handleObj.handler.apply(this, arguments)
        },
        teardown: function() {
            return j.event.remove(this, "._change"),
            !db.test(this.nodeName)
        }
    });
    j.support.focusinBubbles || j.each({
        focus: "focusin",
        blur: "focusout"
    },
    function(b, c) {
        var d = 0,
        e = function(b) {
            j.event.simulate(c, b.target, j.event.fix(b), !0)
        };
        j.event.special[c] = {
            setup: function() {
                0 === d++&&x.addEventListener(b, e, !0)
            },
            teardown: function() {
                0 === --d && x.removeEventListener(b, e, !0)
            }
        }
    });
    j.fn.extend({
        on: function(b, d, e, g, n) {
            var m, v;
            if ("object" == typeof b) {
                "string" != typeof d && (e = e || d, d = c);
                for (v in b) this.on(v, d, e, b[v], n);
                return this
            }
            null == e && null == g ? (g = d, e = d = c) : null == g && ("string" == typeof d ? (g = e, e = c) : (g = e, e = d, d = c));
            if (!1 === g) g = f;
            else if (!g) return this;
            return 1 === n && (m = g, g = function(b) {
                return j().off(b),
                m.apply(this, arguments)
            },
            g.guid = m.guid || (m.guid = j.guid++)),
            this.each(function() {
                j.event.add(this, b, g, e, d)
            })
        },
        one: function(b, c, d, e) {
            return this.on(b, c, d, e, 1)
        },
        off: function(b, d, e) {
            var g, n;
            if (b && b.preventDefault && b.handleObj) return g = b.handleObj,
            j(b.delegateTarget).off(g.namespace ? g.origType + "." + g.namespace: g.origType, g.selector, g.handler),
            this;
            if ("object" == typeof b) {
                for (n in b) this.off(n, d, b[n]);
                return this
            }
            if (!1 === d || "function" == typeof d) e = d,
            d = c;
            return ! 1 === e && (e = f),
            this.each(function() {
                j.event.remove(this, b, e, d)
            })
        },
        bind: function(b, c, d) {
            return this.on(b, null, c, d)
        },
        unbind: function(b, c) {
            return this.off(b, null, c)
        },
        live: function(b, c, d) {
            return j(this.context).on(b, this.selector, c, d),
            this
        },
        die: function(b, c) {
            return j(this.context).off(b, this.selector || "**", c),
            this
        },
        delegate: function(b, c, d, e) {
            return this.on(c, b, d, e)
        },
        undelegate: function(b, c, d) {
            return 1 === arguments.length ? this.off(b, "**") : this.off(c, b || "**", d)
        },
        trigger: function(b, c) {
            return this.each(function() {
                j.event.trigger(b, c, this)
            })
        },
        triggerHandler: function(b, c) {
            if (this[0]) return j.event.trigger(b, c, this[0], !0)
        },
        toggle: function(b) {
            var c = arguments,
            d = b.guid || j.guid++,
            e = 0,
            f = function(d) {
                var f = (j._data(this, "lastToggle" + b.guid) || 0) % e;
                return j._data(this, "lastToggle" + b.guid, f + 1),
                d.preventDefault(),
                c[f].apply(this, arguments) || !1
            };
            for (f.guid = d; e < c.length;) c[e++].guid = d;
            return this.click(f)
        },
        hover: function(b, c) {
            return this.mouseenter(b).mouseleave(c || b)
        }
    });
    j.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
    function(b, c) {
        j.fn[c] = function(b, d) {
            return null == d && (d = b, b = null),
            0 < arguments.length ? this.on(c, null, b, d) : this.trigger(c)
        };
        Uc.test(c) && (j.event.fixHooks[c] = j.event.keyHooks);
        Vc.test(c) && (j.event.fixHooks[c] = j.event.mouseHooks)
    });
    var Wc = b,
    A = function(b, c, d, e) {
        d = d || [];
        c = c || X;
        var f, j, g, n, m = c.nodeType;
        if (!b || "string" != typeof b) return d;
        if (1 !== m && 9 !== m) return [];
        g = Ka(c);
        if (!g && !e && (f = Xc.exec(b))) if (n = f[1]) if (9 === m) {
            j = c.getElementById(n);
            if (!j || !j.parentNode) return d;
            if (j.id === n) return d.push(j),
            d
        } else {
            if (c.ownerDocument && (j = c.ownerDocument.getElementById(n)) && Sb(c, j) && j.id === n) return d.push(j),
            d
        } else {
            if (f[2]) return oa.apply(d, pa.call(c.getElementsByTagName(b), 0)),
            d;
            if ((n = f[3]) && Tb && c.getElementsByClassName) return oa.apply(d, pa.call(c.getElementsByClassName(n), 0)),
            d
        }
        return eb(b.replace(La, "$1"), c, d, e, g)
    },
    va = function(b) {
        return function(c) {
            return "input" === c.nodeName.toLowerCase() && c.type === b
        }
    },
    Ub = function(b) {
        return function(c) {
            var d = c.nodeName.toLowerCase();
            return ("input" === d || "button" === d) && c.type === b
        }
    },
    ia = function(b) {
        return Y(function(c) {
            return c = +c,
            Y(function(d, e) {
                for (var f, j = b([], d.length, c), g = j.length; g--;) d[f = j[g]] && (d[f] = !(e[f] = d[f]))
            })
        })
    },
    Ma = function(b, c, d) {
        if (b === c) return d;
        for (b = b.nextSibling; b;) {
            if (b === c) return - 1;
            b = b.nextSibling
        }
        return 1
    },
    Oa = function(b, c) {
        var d, e, f, j, g, n, m;
        if (g = Vb[F][b]) return c ? 0 : g.slice(0);
        g = b;
        n = [];
        for (m = K.preFilter; g;) {
            if (!d || (e = Yc.exec(g))) e && (g = g.slice(e[0].length)),
            n.push(f = []);
            d = !1;
            if (e = Zc.exec(g)) f.push(d = new Wb(e.shift())),
            g = g.slice(d.length),
            d.type = e[0].replace(La, " ");
            for (j in K.filter)(e = Na[j].exec(g)) && (!m[j] || (e = m[j](e, X, !0))) && (f.push(d = new Wb(e.shift())), g = g.slice(d.length), d.type = j, d.matches = e);
            if (!d) break
        }
        return c ? g.length: g ? A.error(b) : Vb(b, n).slice(0)
    },
    gb = function(b, c, d) {
        var e = c.dir,
        f = d && "parentNode" === c.dir,
        j = $c++;
        return c.first ?
        function(c, d, j) {
            for (; c = c[e];) if (f || 1 === c.nodeType) return b(c, d, j)
        }: function(c, d, g) {
            if (g) for (; c = c[e];) {
                if ((f || 1 === c.nodeType) && b(c, d, g)) return c
            } else for (var n, H = wa + " " + j + " ",
            m = H + fb; c = c[e];) if (f || 1 === c.nodeType) {
                if ((n = c[F]) === m) return c.sizset;
                if ("string" == typeof n && 0 === n.indexOf(H)) {
                    if (c.sizset) return c
                } else {
                    c[F] = m;
                    if (b(c, d, g)) return c.sizset = !0,
                    c;
                    c.sizset = !1
                }
            }
        }
    },
    hb = function(b) {
        return 1 < b.length ?
        function(c, d, e) {
            for (var f = b.length; f--;) if (!b[f](c, d, e)) return ! 1;
            return ! 0
        }: b[0]
    },
    Pa = function(b, c, d, e, f) {
        for (var j, g = [], n = 0, m = b.length, p = null != c; n < m; n++) if (j = b[n]) if (!d || d(j, e, f)) g.push(j),
        p && c.push(n);
        return g
    },
    ib = function(b, c, d, e, f, j) {
        return e && !e[F] && (e = ib(e)),
        f && !f[F] && (f = ib(f, j)),
        Y(function(j, g, n, m) {
            if (!j || !f) {
                var p, s, q = [],
                r = [],
                u = g.length;
                if (! (s = j)) {
                    s = c || "*";
                    var O = n.nodeType ? [n] : n,
                    t = [];
                    p = 0;
                    for (var B = O.length; p < B; p++) A(s, O[p], t, j);
                    s = t
                }
                O = b && (j || !c) ? Pa(s, q, b, n, m) : s;
                t = d ? f || (j ? b: u || e) ? [] : g: O;
                d && d(O, t, n, m);
                if (e) {
                    s = Pa(t, r);
                    e(s, [], n, m);
                    for (n = s.length; n--;) if (p = s[n]) t[r[n]] = !(O[r[n]] = p)
                }
                if (j) for (n = b && t.length; n--;) {
                    if (p = t[n]) j[q[n]] = !(g[q[n]] = p)
                } else t = Pa(t === g ? t.splice(u, t.length) : t),
                f ? f(null, g, t, m) : oa.apply(g, t)
            }
        })
    },
    jb = function(b) {
        var c, d, e, f = b.length,
        j = K.relative[b[0].type];
        d = j || K.relative[" "];
        for (var g = j ? 1 : 0, n = gb(function(b) {
            return b === c
        },
        d, !0), m = gb(function(b) {
            return - 1 < Xb.call(c, b)
        },
        d, !0), p = [function(b, d, e) {
            return ! j && (e || d !== Qa) || ((c = d).nodeType ? n(b, d, e) : m(b, d, e))
        }]; g < f; g++) if (d = K.relative[b[g].type]) p = [gb(hb(p), d)];
        else {
            d = K.filter[b[g].type].apply(null, b[g].matches);
            if (d[F]) {
                for (e = ++g; e < f && !K.relative[b[e].type]; e++);
                return ib(1 < g && hb(p), 1 < g && b.slice(0, g - 1).join("").replace(La, "$1"), d, g < e && jb(b.slice(g, e)), e < f && jb(b = b.slice(e)), e < f && b.join(""))
            }
            p.push(d)
        }
        return hb(p)
    },
    eb = function(b, c, d, e, f) {
        var j, g, n, m, p = Oa(b);
        if (!e && 1 === p.length) {
            g = p[0] = p[0].slice(0);
            if (2 < g.length && "ID" === (n = g[0]).type && 9 === c.nodeType && !f && K.relative[g[1].type]) {
                c = K.find.ID(n.matches[0].replace(ja, ""), c, f)[0];
                if (!c) return d;
                b = b.slice(g.shift().length)
            }
            for (j = Na.POS.test(b) ? -1 : g.length - 1; 0 <= j; j--) {
                n = g[j];
                if (K.relative[m = n.type]) break;
                if (m = K.find[m]) if (e = m(n.matches[0].replace(ja, ""), kb.test(g[0].type) && c.parentNode || c, f)) {
                    g.splice(j, 1);
                    b = e.length && g.join("");
                    if (!b) return oa.apply(d, pa.call(e, 0)),
                    d;
                    break
                }
            }
        }
        return lb(b, p)(e, c, f, d, kb.test(b)),
        d
    },
    Yb = function() {},
    fb,
    mb,
    K,
    Ra,
    Ka,
    Sb,
    lb,
    nb,
    xa,
    Qa,
    Zb = !0,
    F = ("sizcache" + Math.random()).replace(".", ""),
    Wb = String,
    X = Wc.document,
    W = X.documentElement,
    wa = 0,
    $c = 0,
    ad = [].pop,
    oa = [].push,
    pa = [].slice,
    Xb = [].indexOf ||
    function(b) {
        for (var c = 0,
        d = this.length; c < d; c++) if (this[c] === b) return c;
        return - 1
    },
    Y = function(b, c) {
        return b[F] = null == c || c,
        b
    },
    ob = function() {
        var b = {},
        c = [];
        return Y(function(d, e) {
            return c.push(d) > K.cacheLength && delete b[c.shift()],
            b[d] = e
        },
        b)
    },
    $b = ob(),
    Vb = ob(),
    ac = ob(),
    bc = "\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|(" + "(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w", "w#") + ")|)|)[\\x20\\t\\r\\n\\f]*\\]",
    pb = ":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:" + bc + ")|[^:]|\\\\.)*|.*))\\)|)",
    La = /^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,
    Yc = /^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,
    Zc = /^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,
    bd = RegExp(pb),
    Xc = /^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,
    kb = /[\x20\t\r\n\f]*[+~]/,
    cd = /h\d/i,
    dd = /input|select|textarea|button/i,
    ja = /\\(?!\\)/g,
    Na = {
        ID: /^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,
        CLASS: /^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,
        NAME: /^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,
        TAG: RegExp("^(" + "(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w", "w*") + ")"),
        ATTR: RegExp("^" + bc),
        PSEUDO: RegExp("^" + pb),
        POS: /:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,
        CHILD: RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)", "i"),
        needsContext: RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)", "i")
    },
    ca = function(b) {
        var c = X.createElement("div");
        try {
            return b(c)
        } catch(d) {
            return ! 1
        } finally {}
    },
    ed = ca(function(b) {
        return b.appendChild(X.createComment("")),
        !b.getElementsByTagName("*").length
    }),
    fd = ca(function(b) {
        return b.innerHTML = "<a href='#'></a>",
        b.firstChild && "undefined" !== typeof b.firstChild.getAttribute && "#" === b.firstChild.getAttribute("href")
    }),
    gd = ca(function(b) {
        b.innerHTML = "<select></select>";
        b = typeof b.lastChild.getAttribute("multiple");
        return "boolean" !== b && "string" !== b
    }),
    Tb = ca(function(b) {
        return b.innerHTML = "<div class='hidden e'></div><div class='hidden'></div>",
        !b.getElementsByClassName || !b.getElementsByClassName("e").length ? !1 : (b.lastChild.className = "e", 2 === b.getElementsByClassName("e").length)
    }),
    hd = ca(function(b) {
        b.id = F + 0;
        b.innerHTML = "<a name='" + F + "'></a><div name='" + F + "'></div>";
        W.insertBefore(b, W.firstChild);
        var c = X.getElementsByName && X.getElementsByName(F).length === 2 + X.getElementsByName(F + 0).length;
        return mb = !X.getElementById(F),
        W.removeChild(b),
        c
    });
    try {
        pa.call(W.childNodes, 0)[0].nodeType
    } catch(Rd) {
        pa = function(b) {
            for (var c, d = []; c = this[b]; b++) d.push(c);
            return d
        }
    }
    A.matches = function(b, c) {
        return A(b, null, null, c)
    };
    A.matchesSelector = function(b, c) {
        return 0 < A(c, null, null, [b]).length
    };
    Ra = A.getText = function(b) {
        var c, d = "",
        e = 0;
        if (c = b.nodeType) if (1 === c || 9 === c || 11 === c) {
            if ("string" == typeof b.textContent) return b.textContent;
            for (b = b.firstChild; b; b = b.nextSibling) d += Ra(b)
        } else {
            if (3 === c || 4 === c) return b.nodeValue
        } else for (; c = b[e]; e++) d += Ra(c);
        return d
    };
    Ka = A.isXML = function(b) {
        return (b = b && (b.ownerDocument || b).documentElement) ? "HTML" !== b.nodeName: !1
    };
    Sb = A.contains = W.contains ?
    function(b, c) {
        var d = 9 === b.nodeType ? b.documentElement: b,
        e = c && c.parentNode;
        return b === e || !(!e || !(1 === e.nodeType && d.contains && d.contains(e)))
    }: W.compareDocumentPosition ?
    function(b, c) {
        return c && !!(b.compareDocumentPosition(c) & 16)
    }: function(b, c) {
        for (; c = c.parentNode;) if (c === b) return ! 0;
        return ! 1
    };
    A.attr = function(b, c) {
        var d, e = Ka(b);
        return e || (c = c.toLowerCase()),
        (d = K.attrHandle[c]) ? d(b) : e || gd ? b.getAttribute(c) : (d = b.getAttributeNode(c), d ? "boolean" == typeof b[c] ? b[c] ? c: null: d.specified ? d.value: null: null)
    };
    K = A.selectors = {
        cacheLength: 50,
        createPseudo: Y,
        match: Na,
        attrHandle: fd ? {}: {
            href: function(b) {
                return b.getAttribute("href", 2)
            },
            type: function(b) {
                return b.getAttribute("type")
            }
        },
        find: {
            ID: mb ?
            function(b, c, d) {
                if ("undefined" !== typeof c.getElementById && !d) return (b = c.getElementById(b)) && b.parentNode ? [b] : []
            }: function(b, c, d) {
                if ("undefined" !== typeof c.getElementById && !d) return (c = c.getElementById(b)) ? c.id === b || "undefined" !== typeof c.getAttributeNode && c.getAttributeNode("id").value === b ? [c] : void 0 : []
            },
            TAG: ed ?
            function(b, c) {
                if ("undefined" !== typeof c.getElementsByTagName) return c.getElementsByTagName(b)
            }: function(b, c) {
                var d = c.getElementsByTagName(b);
                if ("*" === b) {
                    for (var e, f = [], j = 0; e = d[j]; j++) 1 === e.nodeType && f.push(e);
                    return f
                }
                return d
            },
            NAME: hd &&
            function(b, c) {
                if ("undefined" !== typeof c.getElementsByName) return c.getElementsByName(name)
            },
            CLASS: Tb &&
            function(b, c, d) {
                if ("undefined" !== typeof c.getElementsByClassName && !d) return c.getElementsByClassName(b)
            }
        },
        relative: {
            ">": {
                dir: "parentNode",
                first: !0
            },
            " ": {
                dir: "parentNode"
            },
            "+": {
                dir: "previousSibling",
                first: !0
            },
            "~": {
                dir: "previousSibling"
            }
        },
        preFilter: {
            ATTR: function(b) {
                return b[1] = b[1].replace(ja, ""),
                b[3] = (b[4] || b[5] || "").replace(ja, ""),
                "~=" === b[2] && (b[3] = " " + b[3] + " "),
                b.slice(0, 4)
            },
            CHILD: function(b) {
                return b[1] = b[1].toLowerCase(),
                "nth" === b[1] ? (b[2] || A.error(b[0]), b[3] = +(b[3] ? b[4] + (b[5] || 1) : 2 * ("even" === b[2] || "odd" === b[2])), b[4] = +(b[6] + b[7] || "odd" === b[2])) : b[2] && A.error(b[0]),
                b
            },
            PSEUDO: function(b) {
                var c, d;
                if (Na.CHILD.test(b[0])) return null;
                if (b[3]) b[2] = b[3];
                else if (c = b[4]) bd.test(c) && (d = Oa(c, !0)) && (d = c.indexOf(")", c.length - d) - c.length) && (c = c.slice(0, d), b[0] = b[0].slice(0, d)),
                b[2] = c;
                return b.slice(0, 3)
            }
        },
        filter: {
            ID: mb ?
            function(b) {
                return b = b.replace(ja, ""),
                function(c) {
                    return c.getAttribute("id") === b
                }
            }: function(b) {
                return b = b.replace(ja, ""),
                function(c) {
                    return (c = "undefined" !== typeof c.getAttributeNode && c.getAttributeNode("id")) && c.value === b
                }
            },
            TAG: function(b) {
                return "*" === b ?
                function() {
                    return ! 0
                }: (b = b.replace(ja, "").toLowerCase(),
                function(c) {
                    return c.nodeName && c.nodeName.toLowerCase() === b
                })
            },
            CLASS: function(b) {
                var c = $b[F][b];
                return c || (c = $b(b, RegExp("(^|[\\x20\\t\\r\\n\\f])" + b + "([\\x20\\t\\r\\n\\f]|$)"))),
                function(b) {
                    return c.test(b.className || "undefined" !== typeof b.getAttribute && b.getAttribute("class") || "")
                }
            },
            ATTR: function(b, c, d) {
                return function(e) {
                    e = A.attr(e, b);
                    return null == e ? "!=" === c: c ? (e += "", "=" === c ? e === d: "!=" === c ? e !== d: "^=" === c ? d && 0 === e.indexOf(d) : "*=" === c ? d && -1 < e.indexOf(d) : "$=" === c ? d && e.substr(e.length - d.length) === d: "~=" === c ? -1 < (" " + e + " ").indexOf(d) : "|=" === c ? e === d || e.substr(0, d.length + 1) === d + "-": !1) : !0
                }
            },
            CHILD: function(b, c, d, e) {
                return "nth" === b ?
                function(b) {
                    var c, f;
                    c = b.parentNode;
                    if (1 === d && 0 === e) return ! 0;
                    if (c) {
                        f = 0;
                        for (c = c.firstChild; c && !(1 === c.nodeType && (f++, b === c)); c = c.nextSibling);
                    }
                    return f -= e,
                    f === d || 0 === f % d && 0 <= f / d
                }: function(c) {
                    var d = c;
                    switch (b) {
                    case "only":
                    case "first":
                        for (; d = d.previousSibling;) if (1 === d.nodeType) return ! 1;
                        if ("first" === b) return ! 0;
                        d = c;
                    case "last":
                        for (; d = d.nextSibling;) if (1 === d.nodeType) return ! 1;
                        return ! 0
                    }
                }
            },
            PSEUDO: function(b, c) {
                var d, e = K.pseudos[b] || K.setFilters[b.toLowerCase()] || A.error("unsupported pseudo: " + b);
                return e[F] ? e(c) : 1 < e.length ? (d = [b, b, "", c], K.setFilters.hasOwnProperty(b.toLowerCase()) ? Y(function(b, d) {
                    for (var f, j = e(b, c), g = j.length; g--;) f = Xb.call(b, j[g]),
                    b[f] = !(d[f] = j[g])
                }) : function(b) {
                    return e(b, 0, d)
                }) : e
            }
        },
        pseudos: {
            not: Y(function(b) {
                var c = [],
                d = [],
                e = lb(b.replace(La, "$1"));
                return e[F] ? Y(function(b, c, d, f) {
                    f = e(b, null, f, []);
                    for (var j = b.length; j--;) if (d = f[j]) b[j] = !(c[j] = d)
                }) : function(b, f, j) {
                    return c[0] = b,
                    e(c, null, j, d),
                    !d.pop()
                }
            }),
            has: Y(function(b) {
                return function(c) {
                    return 0 < A(b, c).length
                }
            }),
            contains: Y(function(b) {
                return function(c) {
                    return - 1 < (c.textContent || c.innerText || Ra(c)).indexOf(b)
                }
            }),
            enabled: function(b) {
                return ! 1 === b.disabled
            },
            disabled: function(b) {
                return ! 0 === b.disabled
            },
            checked: function(b) {
                var c = b.nodeName.toLowerCase();
                return "input" === c && !!b.checked || "option" === c && !!b.selected
            },
            selected: function(b) {
                return b.parentNode && b.parentNode.selectedIndex,
                !0 === b.selected
            },
            parent: function(b) {
                return ! K.pseudos.empty(b)
            },
            empty: function(b) {
                var c;
                for (b = b.firstChild; b;) {
                    if ("@" < b.nodeName || 3 === (c = b.nodeType) || 4 === c) return ! 1;
                    b = b.nextSibling
                }
                return ! 0
            },
            header: function(b) {
                return cd.test(b.nodeName)
            },
            text: function(b) {
                var c, d;
                return "input" === b.nodeName.toLowerCase() && "text" === (c = b.type) && (null == (d = b.getAttribute("type")) || d.toLowerCase() === c)
            },
            radio: va("radio"),
            checkbox: va("checkbox"),
            file: va("file"),
            password: va("password"),
            image: va("image"),
            submit: Ub("submit"),
            reset: Ub("reset"),
            button: function(b) {
                var c = b.nodeName.toLowerCase();
                return "input" === c && "button" === b.type || "button" === c
            },
            input: function(b) {
                return dd.test(b.nodeName)
            },
            focus: function(b) {
                var c = b.ownerDocument;
                return b === c.activeElement && (!c.hasFocus || c.hasFocus()) && ( !! b.type || !!b.href)
            },
            active: function(b) {
                return b === b.ownerDocument.activeElement
            },
            first: ia(function() {
                return [0]
            }),
            last: ia(function(b, c) {
                return [c - 1]
            }),
            eq: ia(function(b, c, d) {
                return [0 > d ? d + c: d]
            }),
            even: ia(function(b, c) {
                for (var d = 0; d < c; d += 2) b.push(d);
                return b
            }),
            odd: ia(function(b, c) {
                for (var d = 1; d < c; d += 2) b.push(d);
                return b
            }),
            lt: ia(function(b, c, d) {
                for (c = 0 > d ? d + c: d; 0 <= --c;) b.push(c);
                return b
            }),
            gt: ia(function(b, c, d) {
                for (d = 0 > d ? d + c: d; ++d < c;) b.push(d);
                return b
            })
        }
    };
    nb = W.compareDocumentPosition ?
    function(b, c) {
        return b === c ? (xa = !0, 0) : (!b.compareDocumentPosition || !c.compareDocumentPosition ? b.compareDocumentPosition: b.compareDocumentPosition(c) & 4) ? -1 : 1
    }: function(b, c) {
        if (b === c) return xa = !0,
        0;
        if (b.sourceIndex && c.sourceIndex) return b.sourceIndex - c.sourceIndex;
        var d, e, f = [],
        j = [];
        d = b.parentNode;
        e = c.parentNode;
        var g = d;
        if (d === e) return Ma(b, c);
        if (!d) return - 1;
        if (!e) return 1;
        for (; g;) f.unshift(g),
        g = g.parentNode;
        for (g = e; g;) j.unshift(g),
        g = g.parentNode;
        d = f.length;
        e = j.length;
        for (g = 0; g < d && g < e; g++) if (f[g] !== j[g]) return Ma(f[g], j[g]);
        return g === d ? Ma(b, j[g], -1) : Ma(f[g], c, 1)
    }; [0, 0].sort(nb);
    Zb = !xa;
    A.uniqueSort = function(b) {
        var c, d = 1;
        xa = Zb;
        b.sort(nb);
        if (xa) for (; c = b[d]; d++) c === b[d - 1] && b.splice(d--, 1);
        return b
    };
    A.error = function(b) {
        throw Error("Syntax error, unrecognized expression: " + b);
    };
    lb = A.compile = function(b, c) {
        var d, e = [],
        f = [],
        j = ac[F][b];
        if (!j) {
            c || (c = Oa(b));
            for (d = c.length; d--;) j = jb(c[d]),
            j[F] ? e.push(j) : f.push(j);
            var g = 0 < e.length,
            n = 0 < f.length,
            m = function(b, c, d, j, C) {
                var p, H, s = [],
                q = 0,
                N = "0",
                r = b && [],
                u = null != C,
                t = Qa,
                O = b || n && K.find.TAG("*", C && c.parentNode || c),
                B = wa += null == t ? 1 : Math.E;
                for (u && (Qa = c !== X && c, fb = m.el); null != (C = O[N]); N++) {
                    if (n && C) {
                        for (p = 0; H = f[p]; p++) if (H(C, c, d)) {
                            j.push(C);
                            break
                        }
                        u && (wa = B, fb = ++m.el)
                    }
                    g && ((C = !H && C) && q--, b && r.push(C))
                }
                q += N;
                if (g && N !== q) {
                    for (p = 0; H = e[p]; p++) H(r, s, c, d);
                    if (b) {
                        if (0 < q) for (; N--;) ! r[N] && !s[N] && (s[N] = ad.call(j));
                        s = Pa(s)
                    }
                    oa.apply(j, s);
                    u && !b && 0 < s.length && 1 < q + e.length && A.uniqueSort(j)
                }
                return u && (wa = B, Qa = t),
                r
            };
            d = (m.el = 0, g ? Y(m) : m);
            j = ac(b, d)
        }
        return j
    };
    if (X.querySelectorAll) {
        var cc, id = eb,
        jd = /'|\\/g,
        kd = /\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,
        Z = [":focus"],
        Sa = [":active", ":focus"],
        Ta = W.matchesSelector || W.mozMatchesSelector || W.webkitMatchesSelector || W.oMatchesSelector || W.msMatchesSelector;
        ca(function(b) {
            b.innerHTML = "<select><option selected=''></option></select>";
            b.querySelectorAll("[selected]").length || Z.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
            b.querySelectorAll(":checked").length || Z.push(":checked")
        });
        ca(function(b) {
            b.innerHTML = "<p test=''></p>";
            b.querySelectorAll("[test^='']").length && Z.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
            b.innerHTML = "<input type='hidden'/>";
            b.querySelectorAll(":enabled").length || Z.push(":enabled", ":disabled")
        });
        Z = RegExp(Z.join("|"));
        eb = function(b, c, d, e, f) {
            if (!e && !f && (!Z || !Z.test(b))) {
                var j, g, n = !0,
                m = F;
                g = c;
                j = 9 === c.nodeType && b;
                if (1 === c.nodeType && "object" !== c.nodeName.toLowerCase()) {
                    j = Oa(b); (n = c.getAttribute("id")) ? m = n.replace(jd, "\\$&") : c.setAttribute("id", m);
                    m = "[id='" + m + "'] ";
                    for (g = j.length; g--;) j[g] = m + j[g].join("");
                    g = kb.test(b) && c.parentNode || c;
                    j = j.join(",")
                }
                if (j) try {
                    return oa.apply(d, pa.call(g.querySelectorAll(j), 0)),
                    d
                } catch(p) {} finally {
                    n || c.removeAttribute("id")
                }
            }
            return id(b, c, d, e, f)
        };
        Ta && (ca(function(b) {
            cc = Ta.call(b, "div");
            try {
                Ta.call(b, "[test!='']:sizzle"),
                Sa.push("!=", pb)
            } catch(c) {}
        }), Sa = RegExp(Sa.join("|")), A.matchesSelector = function(b, c) {
            c = c.replace(kd, "='$1']");
            if (!Ka(b) && !Sa.test(c) && (!Z || !Z.test(c))) try {
                var d = Ta.call(b, c);
                if (d || cc || b.document && 11 !== b.document.nodeType) return d
            } catch(e) {}
            return 0 < A(c, null, null, [b]).length
        })
    }
    K.pseudos.nth = K.pseudos.eq;
    K.filters = Yb.prototype = K.pseudos;
    K.setFilters = new Yb;
    A.attr = j.attr;
    j.find = A;
    j.expr = A.selectors;
    j.expr[":"] = j.expr.pseudos;
    j.unique = A.uniqueSort;
    j.text = A.getText;
    j.isXMLDoc = A.isXML;
    j.contains = A.contains;
    var ld = /Until$/,
    md = /^(?:parents|prev(?:Until|All))/,
    vc = /^.[^:#\[\.,]*$/,
    dc = j.expr.match.needsContext,
    nd = {
        children: !0,
        contents: !0,
        next: !0,
        prev: !0
    };
    j.fn.extend({
        find: function(b) {
            var c, d, e, f, g, n, m = this;
            if ("string" != typeof b) return j(b).filter(function() {
                c = 0;
                for (d = m.length; c < d; c++) if (j.contains(m[c], this)) return ! 0
            });
            n = this.pushStack("", "find", b);
            c = 0;
            for (d = this.length; c < d; c++) if (e = n.length, j.find(b, this[c], n), 0 < c) for (f = e; f < n.length; f++) for (g = 0; g < e; g++) if (n[g] === n[f]) {
                n.splice(f--, 1);
                break
            }
            return n
        },
        has: function(b) {
            var c, d = j(b, this),
            e = d.length;
            return this.filter(function() {
                for (c = 0; c < e; c++) if (j.contains(this, d[c])) return ! 0
            })
        },
        not: function(b) {
            return this.pushStack(p(this, b, !1), "not", b)
        },
        filter: function(b) {
            return this.pushStack(p(this, b, !0), "filter", b)
        },
        is: function(b) {
            return !! b && ("string" == typeof b ? dc.test(b) ? 0 <= j(b, this.context).index(this[0]) : 0 < j.filter(b, this).length: 0 < this.filter(b).length)
        },
        closest: function(b, c) {
            for (var d, e = 0,
            f = this.length,
            g = [], n = dc.test(b) || "string" != typeof b ? j(b, c || this.context) : 0; e < f; e++) for (d = this[e]; d && d.ownerDocument && d !== c && 11 !== d.nodeType;) {
                if (n ? -1 < n.index(d) : j.find.matchesSelector(d, b)) {
                    g.push(d);
                    break
                }
                d = d.parentNode
            }
            return g = 1 < g.length ? j.unique(g) : g,
            this.pushStack(g, "closest", b)
        },
        index: function(b) {
            return b ? "string" == typeof b ? j.inArray(this[0], j(b)) : j.inArray(b.jquery ? b[0] : b, this) : this[0] && this[0].parentNode ? this.prevAll().length: -1
        },
        add: function(b, c) {
            var d = "string" == typeof b ? j(b, c) : j.makeArray(b && b.nodeType ? [b] : b),
            e = j.merge(this.get(), d);
            return this.pushStack(m(d[0]) || m(e[0]) ? e: j.unique(e))
        },
        addBack: function(b) {
            return this.add(null == b ? this.prevObject: this.prevObject.filter(b))
        }
    });
    j.fn.andSelf = j.fn.addBack;
    j.each({
        parent: function(b) {
            return (b = b.parentNode) && 11 !== b.nodeType ? b: null
        },
        parents: function(b) {
            return j.dir(b, "parentNode")
        },
        parentsUntil: function(b, c, d) {
            return j.dir(b, "parentNode", d)
        },
        next: function(b) {
            return t(b, "nextSibling")
        },
        prev: function(b) {
            return t(b, "previousSibling")
        },
        nextAll: function(b) {
            return j.dir(b, "nextSibling")
        },
        prevAll: function(b) {
            return j.dir(b, "previousSibling")
        },
        nextUntil: function(b, c, d) {
            return j.dir(b, "nextSibling", d)
        },
        prevUntil: function(b, c, d) {
            return j.dir(b, "previousSibling", d)
        },
        siblings: function(b) {
            return j.sibling((b.parentNode || {}).firstChild, b)
        },
        children: function(b) {
            return j.sibling(b.firstChild)
        },
        contents: function(b) {
            return j.nodeName(b, "iframe") ? b.contentDocument || b.contentWindow.document: j.merge([], b.childNodes)
        }
    },
    function(b, c) {
        j.fn[b] = function(d, e) {
            var f = j.map(this, c, d);
            return ld.test(b) || (e = d),
            e && "string" == typeof e && (f = j.filter(e, f)),
            f = 1 < this.length && !nd[b] ? j.unique(f) : f,
            1 < this.length && md.test(b) && (f = f.reverse()),
            this.pushStack(f, b, aa.call(arguments).join(","))
        }
    });
    j.extend({
        filter: function(b, c, d) {
            return d && (b = ":not(" + b + ")"),
            1 === c.length ? j.find.matchesSelector(c[0], b) ? [c[0]] : [] : j.find.matches(b, c)
        },
        dir: function(b, d, e) {
            var f = [];
            for (b = b[d]; b && 9 !== b.nodeType && (e === c || 1 !== b.nodeType || !j(b).is(e));) 1 === b.nodeType && f.push(b),
            b = b[d];
            return f
        },
        sibling: function(b, c) {
            for (var d = []; b; b = b.nextSibling) 1 === b.nodeType && b !== c && d.push(b);
            return d
        }
    });
    var wb = "abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",
    od = / jQuery\d+="(?:null|\d+)"/g,
    qb = /^\s+/,
    ec = /<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,
    fc = /<([\w:]+)/,
    pd = /<tbody/i,
    qd = /<|&#?\w+;/,
    rd = /<(?:script|style|link)/i,
    sd = /<(?:script|object|embed|option|style)/i,
    rb = RegExp("<(?:" + wb + ")[\\s/>]", "i"),
    xb = /^(?:checkbox|radio)$/,
    gc = /checked\s*(?:[^=]|=\s*.checked.)/i,
    td = /\/(java|ecma)script/i,
    ud = /^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{2}>\s*$/g,
    V = {
        option: [1, "<select multiple='multiple'>", "</select>"],
        legend: [1, "<fieldset>", "</fieldset>"],
        thead: [1, "<table>", "</table>"],
        tr: [2, "<table><tbody>", "</tbody></table>"],
        td: [3, "<table><tbody><tr>", "</tr></tbody></table>"],
        col: [2, "<table><tbody></tbody><colgroup>", "</colgroup></table>"],
        area: [1, "<map>", "</map>"],
        _default: [0, "", ""]
    },
    hc = r(x),
    sb = hc.appendChild(x.createElement("div"));
    V.optgroup = V.option;
    V.tbody = V.tfoot = V.colgroup = V.caption = V.thead;
    V.th = V.td;
    j.support.htmlSerialize || (V._default = [1, "X<div>", "</div>"]);
    j.fn.extend({
        text: function(b) {
            return j.access(this,
            function(b) {
                return b === c ? j.text(this) : this.empty().append((this[0] && this[0].ownerDocument || x).createTextNode(b))
            },
            null, b, arguments.length)
        },
        wrapAll: function(b) {
            if (j.isFunction(b)) return this.each(function(c) {
                j(this).wrapAll(b.call(this, c))
            });
            if (this[0]) {
                var c = j(b, this[0].ownerDocument).eq(0).clone(!0);
                this[0].parentNode && c.insertBefore(this[0]);
                c.map(function() {
                    for (var b = this; b.firstChild && 1 === b.firstChild.nodeType;) b = b.firstChild;
                    return b
                }).append(this)
            }
            return this
        },
        wrapInner: function(b) {
            return j.isFunction(b) ? this.each(function(c) {
                j(this).wrapInner(b.call(this, c))
            }) : this.each(function() {
                var c = j(this),
                d = c.contents();
                d.length ? d.wrapAll(b) : c.append(b)
            })
        },
        wrap: function(b) {
            var c = j.isFunction(b);
            return this.each(function(d) {
                j(this).wrapAll(c ? b.call(this, d) : b)
            })
        },
        unwrap: function() {
            return this.parent().each(function() {
                j.nodeName(this, "body") || j(this).replaceWith(this.childNodes)
            }).end()
        },
        append: function() {
            return this.domManip(arguments, !0,
            function(b) { (1 === this.nodeType || 11 === this.nodeType) && this.appendChild(b)
            })
        },
        prepend: function() {
            return this.domManip(arguments, !0,
            function(b) { (1 === this.nodeType || 11 === this.nodeType) && this.insertBefore(b, this.firstChild)
            })
        },
        before: function() {
            if (!m(this[0])) return this.domManip(arguments, !1,
            function(b) {
                this.parentNode.insertBefore(b, this)
            });
            if (arguments.length) {
                var b = j.clean(arguments);
                return this.pushStack(j.merge(b, this), "before", this.selector)
            }
        },
        after: function() {
            if (!m(this[0])) return this.domManip(arguments, !1,
            function(b) {
                this.parentNode.insertBefore(b, this.nextSibling)
            });
            if (arguments.length) {
                var b = j.clean(arguments);
                return this.pushStack(j.merge(this, b), "after", this.selector)
            }
        },
        remove: function(b, c) {
            for (var d, e = 0; null != (d = this[e]); e++) if (!b || j.filter(b, [d]).length) ! c && 1 === d.nodeType && (j.cleanData(d.getElementsByTagName("*")), j.cleanData([d])),
            d.parentNode && d.parentNode.removeChild(d);
            return this
        },
        empty: function() {
            for (var b, c = 0; null != (b = this[c]); c++) for (1 === b.nodeType && j.cleanData(b.getElementsByTagName("*")); b.firstChild;) b.removeChild(b.firstChild);
            return this
        },
        clone: function(b, c) {
            return b = null == b ? !1 : b,
            c = null == c ? b: c,
            this.map(function() {
                return j.clone(this, b, c)
            })
        },
        html: function(b) {
            return j.access(this,
            function(b) {
                var d = this[0] || {},
                e = 0,
                f = this.length;
                if (b === c) return 1 === d.nodeType ? d.innerHTML.replace(od, "") : c;
                if ("string" == typeof b && !rd.test(b) && (j.support.htmlSerialize || !rb.test(b)) && (j.support.leadingWhitespace || !qb.test(b)) && !V[(fc.exec(b) || ["", ""])[1].toLowerCase()]) {
                    b = b.replace(ec, "<$1></$2>");
                    try {
                        for (; e < f; e++) d = this[e] || {},
                        1 === d.nodeType && (j.cleanData(d.getElementsByTagName("*")), d.innerHTML = b);
                        d = 0
                    } catch(g) {}
                }
                d && this.empty().append(b)
            },
            null, b, arguments.length)
        },
        replaceWith: function(b) {
            return m(this[0]) ? this.length ? this.pushStack(j(j.isFunction(b) ? b() : b), "replaceWith", b) : this: j.isFunction(b) ? this.each(function(c) {
                var d = j(this),
                e = d.html();
                d.replaceWith(b.call(this, c, e))
            }) : ("string" != typeof b && (b = j(b).detach()), this.each(function() {
                var c = this.nextSibling,
                d = this.parentNode;
                j(this).remove();
                c ? j(c).before(b) : j(d).append(b)
            }))
        },
        detach: function(b) {
            return this.remove(b, !0)
        },
        domManip: function(b, d, e) {
            b = [].concat.apply([], b);
            var f, g, n, m = 0,
            p = b[0],
            s = [],
            q = this.length;
            if (!j.support.checkClone && 1 < q && "string" == typeof p && gc.test(p)) return this.each(function() {
                j(this).domManip(b, d, e)
            });
            if (j.isFunction(p)) return this.each(function(f) {
                var g = j(this);
                b[0] = p.call(this, f, d ? g.html() : c);
                g.domManip(b, d, e)
            });
            if (this[0]) {
                f = j.buildFragment(b, this, s);
                n = f.fragment;
                g = n.firstChild;
                1 === n.childNodes.length && (n = g);
                if (g) {
                    d = d && j.nodeName(g, "tr");
                    for (f = f.cacheable || q - 1; m < q; m++) e.call(d && j.nodeName(this[m], "table") ? this[m].getElementsByTagName("tbody")[0] || this[m].appendChild(this[m].ownerDocument.createElement("tbody")) : this[m], m === f ? n: j.clone(n, !0, !0))
                }
                n = g = null;
                s.length && j.each(s,
                function(b, c) {
                    c.src ? j.ajax ? j.ajax({
                        url: c.src,
                        type: "GET",
                        dataType: "script",
                        async: !1,
                        global: !1,
                        "throws": !0
                    }) : j.error("no ajax") : j.globalEval((c.text || c.textContent || c.innerHTML || "").replace(ud, ""));
                    c.parentNode && c.parentNode.removeChild(c)
                })
            }
            return this
        }
    });
    j.buildFragment = function(b, d, e) {
        var f, g, n, m = b[0];
        return d = d || x,
        d = !d.nodeType && d[0] || d,
        d = d.ownerDocument || d,
        1 === b.length && "string" == typeof m && 512 > m.length && d === x && "<" === m.charAt(0) && !sd.test(m) && (j.support.checkClone || !gc.test(m)) && (j.support.html5Clone || !rb.test(m)) && (g = !0, f = j.fragments[m], n = f !== c),
        f || (f = d.createDocumentFragment(), j.clean(b, d, f, e), g && (j.fragments[m] = n && f)),
        {
            fragment: f,
            cacheable: g
        }
    };
    j.fragments = {};
    j.each({
        appendTo: "append",
        prependTo: "prepend",
        insertBefore: "before",
        insertAfter: "after",
        replaceAll: "replaceWith"
    },
    function(b, c) {
        j.fn[b] = function(d) {
            var e, f = 0,
            g = [];
            d = j(d);
            var n = d.length;
            e = 1 === this.length && this[0].parentNode;
            if ((null == e || e && 11 === e.nodeType && 1 === e.childNodes.length) && 1 === n) return d[c](this[0]),
            this;
            for (; f < n; f++) e = (0 < f ? this.clone(!0) : this).get(),
            j(d[f])[c](e),
            g = g.concat(e);
            return this.pushStack(g, b, d.selector)
        }
    });
    j.extend({
        clone: function(b, c, d) {
            var e, f, g, m;
            j.support.html5Clone || j.isXMLDoc(b) || !rb.test("<" + b.nodeName + ">") ? m = b.cloneNode(!0) : (sb.innerHTML = b.outerHTML, sb.removeChild(m = sb.firstChild));
            if ((!j.support.noCloneEvent || !j.support.noCloneChecked) && (1 === b.nodeType || 11 === b.nodeType) && !j.isXMLDoc(b)) {
                n(b, m);
                e = s(b);
                f = s(m);
                for (g = 0; e[g]; ++g) f[g] && n(e[g], f[g])
            }
            if (c && (q(b, m), d)) {
                e = s(b);
                f = s(m);
                for (g = 0; e[g]; ++g) q(e[g], f[g])
            }
            return m
        },
        clean: function(b, c, d, e) {
            var f, g, n, m, p, s, q, t = c === x && hc,
            B = [];
            if (!c || "undefined" == typeof c.createDocumentFragment) c = x;
            for (f = 0; null != (n = b[f]); f++) if ("number" == typeof n && (n += ""), n) {
                if ("string" == typeof n) if (qd.test(n)) {
                    t = t || r(c);
                    s = c.createElement("div");
                    t.appendChild(s);
                    n = n.replace(ec, "<$1></$2>");
                    g = (fc.exec(n) || ["", ""])[1].toLowerCase();
                    m = V[g] || V._default;
                    p = m[0];
                    for (s.innerHTML = m[1] + n + m[2]; p--;) s = s.lastChild;
                    if (!j.support.tbody) {
                        p = pd.test(n);
                        m = "table" === g && !p ? s.firstChild && s.firstChild.childNodes: "<table>" === m[1] && !p ? s.childNodes: [];
                        for (g = m.length - 1; 0 <= g; --g) j.nodeName(m[g], "tbody") && !m[g].childNodes.length && m[g].parentNode.removeChild(m[g])
                    } ! j.support.leadingWhitespace && qb.test(n) && s.insertBefore(c.createTextNode(qb.exec(n)[0]), s.firstChild);
                    n = s.childNodes;
                    s.parentNode.removeChild(s)
                } else n = c.createTextNode(n);
                n.nodeType ? B.push(n) : j.merge(B, n)
            }
            s && (n = s = t = null);
            if (!j.support.appendChecked) for (f = 0; null != (n = B[f]); f++) j.nodeName(n, "input") ? u(n) : "undefined" != typeof n.getElementsByTagName && j.grep(n.getElementsByTagName("input"), u);
            if (d) {
                b = function(b) {
                    if (!b.type || td.test(b.type)) return e ? e.push(b.parentNode ? b.parentNode.removeChild(b) : b) : d.appendChild(b)
                };
                for (f = 0; null != (n = B[f]); f++) if (!j.nodeName(n, "script") || !b(n)) d.appendChild(n),
                "undefined" != typeof n.getElementsByTagName && (q = j.grep(j.merge([], n.getElementsByTagName("script")), b), B.splice.apply(B, [f + 1, 0].concat(q)), f += q.length)
            }
            return B
        },
        cleanData: function(b, c) {
            for (var d, e, f, g, n = 0,
            m = j.expando,
            p = j.cache,
            s = j.support.deleteExpando,
            q = j.event.special; null != (f = b[n]); n++) if (c || j.acceptData(f)) if (d = (e = f[m]) && p[e]) {
                if (d.events) for (g in d.events) q[g] ? j.event.remove(f, g) : j.removeEvent(f, g, d.handle);
                p[e] && (delete p[e], s ? delete f[m] : f.removeAttribute ? f.removeAttribute(m) : f[m] = null, j.deletedIds.push(e))
            }
        }
    });
    var Ua, da;
    j.uaMatch = function(b) {
        b = b.toLowerCase();
        b = /(chrome)[ \/]([\w.]+)/.exec(b) || /(webkit)[ \/]([\w.]+)/.exec(b) || /(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b) || /(msie) ([\w.]+)/.exec(b) || 0 > b.indexOf("compatible") && /(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b) || [];
        return {
            browser: b[1] || "",
            version: b[2] || "0"
        }
    };
    Ua = j.uaMatch(Ac.userAgent);
    da = {};
    Ua.browser && (da[Ua.browser] = !0, da.version = Ua.version);
    da.chrome ? da.webkit = !0 : da.webkit && (da.safari = !0);
    j.browser = da;
    j.sub = function() {
        function b(c, d) {
            return new b.fn.init(c, d)
        }
        j.extend(!0, b, this);
        b.superclass = this;
        b.fn = b.prototype = this();
        b.fn.constructor = b;
        b.sub = this.sub;
        b.fn.init = function(d, e) {
            return e && e instanceof j && !(e instanceof b) && (e = b(e)),
            j.fn.init.call(this, d, e, c)
        };
        b.fn.init.prototype = b.fn;
        var c = b(x);
        return b
    };
    var Q, la, ma, tb = /alpha\([^)]*\)/i,
    vd = /opacity=([^)]*)/,
    wd = /^(top|right|bottom|left)$/,
    xd = /^(none|table(?!-c[ea]).+)/,
    ic = /^margin/,
    wc = RegExp("^(" + Ea + ")(.*)$", "i"),
    ya = RegExp("^(" + Ea + ")(?!px)[a-z%]+$", "i"),
    yd = RegExp("^([-+])=(" + Ea + ")", "i"),
    Ya = {},
    zd = {
        position: "absolute",
        visibility: "hidden",
        display: "block"
    },
    jc = {
        letterSpacing: 0,
        fontWeight: 400
    },
    ea = ["Top", "Right", "Bottom", "Left"],
    yb = ["Webkit", "O", "Moz", "ms"],
    Ad = j.fn.toggle;
    j.fn.extend({
        css: function(b, d) {
            return j.access(this,
            function(b, d, e) {
                return e !== c ? j.style(b, d, e) : j.css(b, d)
            },
            b, d, 1 < arguments.length)
        },
        show: function() {
            return z(this, !0)
        },
        hide: function() {
            return z(this)
        },
        toggle: function(b, c) {
            var d = "boolean" == typeof b;
            return j.isFunction(b) && j.isFunction(c) ? Ad.apply(this, arguments) : this.each(function() { (d ? b: I(this)) ? j(this).show() : j(this).hide()
            })
        }
    });
    j.extend({
        cssHooks: {
            opacity: {
                get: function(b, c) {
                    if (c) {
                        var d = Q(b, "opacity");
                        return "" === d ? "1": d
                    }
                }
            }
        },
        cssNumber: {
            fillOpacity: !0,
            fontWeight: !0,
            lineHeight: !0,
            opacity: !0,
            orphans: !0,
            widows: !0,
            zIndex: !0,
            zoom: !0
        },
        cssProps: {
            "float": j.support.cssFloat ? "cssFloat": "styleFloat"
        },
        style: function(b, d, e, f) {
            if (b && !(3 === b.nodeType || 8 === b.nodeType || !b.style)) {
                var g, n, m, p = j.camelCase(d),
                s = b.style;
                d = j.cssProps[p] || (j.cssProps[p] = B(s, p));
                m = j.cssHooks[d] || j.cssHooks[p];
                if (e === c) return m && "get" in m && (g = m.get(b, !1, f)) !== c ? g: s[d];
                n = typeof e;
                "string" === n && (g = yd.exec(e)) && (e = (g[1] + 1) * g[2] + parseFloat(j.css(b, d)), n = "number");
                if (! (null == e || "number" === n && isNaN(e))) if ("number" === n && !j.cssNumber[p] && (e += "px"), !m || !("set" in m) || (e = m.set(b, e, f)) !== c) try {
                    s[d] = e
                } catch(q) {}
            }
        },
        css: function(b, d, e, f) {
            var g, n, m, p = j.camelCase(d);
            return d = j.cssProps[p] || (j.cssProps[p] = B(b.style, p)),
            m = j.cssHooks[d] || j.cssHooks[p],
            m && "get" in m && (g = m.get(b, !0, f)),
            g === c && (g = Q(b, d)),
            "normal" === g && d in jc && (g = jc[d]),
            e || f !== c ? (n = parseFloat(g), e || j.isNumeric(n) ? n || 0 : g) : g
        },
        swap: function(b, c, d) {
            var e, f = {};
            for (e in c) f[e] = b.style[e],
            b.style[e] = c[e];
            d = d.call(b);
            for (e in c) b.style[e] = f[e];
            return d
        }
    });
    b.getComputedStyle ? Q = function(c, d) {
        var e, f, g, n, m = b.getComputedStyle(c, null),
        p = c.style;
        return m && (e = m[d], "" === e && !j.contains(c.ownerDocument, c) && (e = j.style(c, d)), ya.test(e) && ic.test(d) && (f = p.width, g = p.minWidth, n = p.maxWidth, p.minWidth = p.maxWidth = p.width = e, e = m.width, p.width = f, p.minWidth = g, p.maxWidth = n)),
        e
    }: x.documentElement.currentStyle && (Q = function(b, c) {
        var d, e, f = b.currentStyle && b.currentStyle[c],
        g = b.style;
        return null == f && g && g[c] && (f = g[c]),
        ya.test(f) && !wd.test(c) && (d = g.left, e = b.runtimeStyle && b.runtimeStyle.left, e && (b.runtimeStyle.left = b.currentStyle.left), g.left = "fontSize" === c ? "1em": f, f = g.pixelLeft + "px", g.left = d, e && (b.runtimeStyle.left = e)),
        "" === f ? "auto": f
    });
    j.each(["height", "width"],
    function(b, c) {
        j.cssHooks[c] = {
            get: function(b, d, e) {
                if (d) return 0 === b.offsetWidth && xd.test(Q(b, "display")) ? j.swap(b, zd,
                function() {
                    return E(b, c, e)
                }) : E(b, c, e)
            },
            set: function(b, d, e) {
                return D(b, d, e ? Xa(b, c, e, j.support.boxSizing && "border-box" === j.css(b, "boxSizing")) : 0)
            }
        }
    });
    j.support.opacity || (j.cssHooks.opacity = {
        get: function(b, c) {
            return vd.test((c && b.currentStyle ? b.currentStyle.filter: b.style.filter) || "") ? 0.01 * parseFloat(RegExp.$1) + "": c ? "1": ""
        },
        set: function(b, c) {
            var d = b.style,
            e = b.currentStyle,
            f = j.isNumeric(c) ? "alpha(opacity=" + 100 * c + ")": "",
            g = e && e.filter || d.filter || "";
            d.zoom = 1;
            if (! (1 <= c && "" === j.trim(g.replace(tb, "")) && d.removeAttribute && (d.removeAttribute("filter"), e && !e.filter))) d.filter = tb.test(g) ? g.replace(tb, f) : g + " " + f
        }
    });
    j(function() {
        j.support.reliableMarginRight || (j.cssHooks.marginRight = {
            get: function(b, c) {
                return j.swap(b, {
                    display: "inline-block"
                },
                function() {
                    if (c) return Q(b, "marginRight")
                })
            }
        }); ! j.support.pixelPosition && j.fn.position && j.each(["top", "left"],
        function(b, c) {
            j.cssHooks[c] = {
                get: function(b, d) {
                    if (d) {
                        var e = Q(b, c);
                        return ya.test(e) ? j(b).position()[c] + "px": e
                    }
                }
            }
        })
    });
    j.expr && j.expr.filters && (j.expr.filters.hidden = function(b) {
        return 0 === b.offsetWidth && 0 === b.offsetHeight || !j.support.reliableHiddenOffsets && "none" === (b.style && b.style.display || Q(b, "display"))
    },
    j.expr.filters.visible = function(b) {
        return ! j.expr.filters.hidden(b)
    });
    j.each({
        margin: "",
        padding: "",
        border: "Width"
    },
    function(b, c) {
        j.cssHooks[b + c] = {
            expand: function(d) {
                var e = "string" == typeof d ? d.split(" ") : [d],
                f = {};
                for (d = 0; 4 > d; d++) f[b + ea[d] + c] = e[d] || e[d - 2] || e[0];
                return f
            }
        };
        ic.test(b) || (j.cssHooks[b + c].set = D)
    });
    var Bd = /%20/g,
    xc = /\[\]$/,
    kc = /\r?\n/g,
    Cd = /^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
    Dd = /^(?:select|textarea)/i;
    j.fn.extend({
        serialize: function() {
            return j.param(this.serializeArray())
        },
        serializeArray: function() {
            return this.map(function() {
                return this.elements ? j.makeArray(this.elements) : this
            }).filter(function() {
                return this.name && !this.disabled && (this.checked || Dd.test(this.nodeName) || Cd.test(this.type))
            }).map(function(b, c) {
                var d = j(this).val();
                return null == d ? null: j.isArray(d) ? j.map(d,
                function(b) {
                    return {
                        name: c.name,
                        value: b.replace(kc, "\r\n")
                    }
                }) : {
                    name: c.name,
                    value: d.replace(kc, "\r\n")
                }
            }).get()
        }
    });
    j.param = function(b, d) {
        var e, f = [],
        g = function(b, c) {
            c = j.isFunction(c) ? c() : null == c ? "": c;
            f[f.length] = encodeURIComponent(b) + "=" + encodeURIComponent(c)
        };
        d === c && (d = j.ajaxSettings && j.ajaxSettings.traditional);
        if (j.isArray(b) || b.jquery && !j.isPlainObject(b)) j.each(b,
        function() {
            g(this.name, this.value)
        });
        else for (e in b) L(e, b[e], d, g);
        return f.join("&").replace(Bd, "+")
    };
    var qa, ka, Ed = /#.*$/,
    Fd = /^(.*?):[ \t]*([^\r\n]*)\r?$/mg,
    Gd = /^(?:GET|HEAD)$/,
    Hd = /^\/\//,
    lc = /\?/,
    Id = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    Jd = /([?&])_=[^&]*/,
    mc = /^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,
    nc = j.fn.load,
    Za = {},
    oc = {},
    pc = ["*/"] + ["*"];
    try {
        ka = zc.href
    } catch(Sd) {
        ka = x.createElement("a"),
        ka.href = "",
        ka = ka.href
    }
    qa = mc.exec(ka.toLowerCase()) || [];
    j.fn.load = function(b, d, e) {
        if ("string" != typeof b && nc) return nc.apply(this, arguments);
        if (!this.length) return this;
        var f, g, n, m = this,
        p = b.indexOf(" ");
        return 0 <= p && (f = b.slice(p, b.length), b = b.slice(0, p)),
        j.isFunction(d) ? (e = d, d = c) : d && "object" == typeof d && (g = "POST"),
        j.ajax({
            url: b,
            type: g,
            dataType: "html",
            data: d,
            complete: function(b, c) {
                e && m.each(e, n || [b.responseText, c, b])
            }
        }).done(function(b) {
            n = arguments;
            m.html(f ? j("<div>").append(b.replace(Id, "")).find(f) : b)
        }),
        this
    };
    j.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),
    function(b, c) {
        j.fn[c] = function(b) {
            return this.on(c, b)
        }
    });
    j.each(["get", "post"],
    function(b, d) {
        j[d] = function(b, e, f, g) {
            return j.isFunction(e) && (g = g || f, f = e, e = c),
            j.ajax({
                type: d,
                url: b,
                data: e,
                success: f,
                dataType: g
            })
        }
    });
    j.extend({
        getScript: function(b, d) {
            return j.get(b, c, d, "script")
        },
        getJSON: function(b, c, d) {
            return j.get(b, c, d, "json")
        },
        ajaxSetup: function(b, c) {
            return c ? sa(b, j.ajaxSettings) : (c = b, b = j.ajaxSettings),
            sa(b, c),
            b
        },
        ajaxSettings: {
            url: ka,
            isLocal: /^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(qa[1]),
            global: !0,
            type: "GET",
            contentType: "application/x-www-form-urlencoded; charset=UTF-8",
            processData: !0,
            async: !0,
            accepts: {
                xml: "application/xml, text/xml",
                html: "text/html",
                text: "text/plain",
                json: "application/json, text/javascript",
                "*": pc
            },
            contents: {
                xml: /xml/,
                html: /html/,
                json: /json/
            },
            responseFields: {
                xml: "responseXML",
                text: "responseText"
            },
            converters: {
                "* text": b.String,
                "text html": !0,
                "text json": j.parseJSON,
                "text xml": j.parseXML
            },
            flatOptions: {
                context: !0,
                url: !0
            }
        },
        ajaxPrefilter: za(Za),
        ajaxTransport: za(oc),
        ajax: function(b, d) {
            function e(b, d, n, s) {
                var r, C, H, N, O, z = d;
                if (2 !== E) {
                    E = 2;
                    p && clearTimeout(p);
                    m = c;
                    g = s || "";
                    G.readyState = 0 < b ? 4 : 0;
                    if (n) {
                        N = u;
                        s = G;
                        var U, R, A, J, K = N.contents,
                        L = N.dataTypes,
                        P = N.responseFields;
                        for (R in P) R in n && (s[P[R]] = n[R]);
                        for (;
                        "*" === L[0];) L.shift(),
                        U === c && (U = N.mimeType || s.getResponseHeader("content-type"));
                        if (U) for (R in K) if (K[R] && K[R].test(U)) {
                            L.unshift(R);
                            break
                        }
                        if (L[0] in n) A = L[0];
                        else {
                            for (R in n) {
                                if (!L[0] || N.converters[R + " " + L[0]]) {
                                    A = R;
                                    break
                                }
                                J || (J = R)
                            }
                            A = A || J
                        }
                        N = n = A ? (A !== L[0] && L.unshift(A), n[A]) : void 0
                    }
                    if (200 <= b && 300 > b || 304 === b) if (u.ifModified && (O = G.getResponseHeader("Last-Modified"), O && (j.lastModified[f] = O), O = G.getResponseHeader("Etag"), O && (j.etag[f] = O)), 304 === b) z = "notmodified",
                    r = !0;
                    else {
                        var F;
                        a: {
                            r = u;
                            C = N;
                            var M, z = r.dataTypes.slice();
                            n = z[0];
                            U = {};
                            R = 0;
                            r.dataFilter && (C = r.dataFilter(C, r.dataType));
                            if (z[1]) for (F in r.converters) U[F.toLowerCase()] = r.converters[F];
                            for (; H = z[++R];) if ("*" !== H) {
                                if ("*" !== n && n !== H) {
                                    F = U[n + " " + H] || U["* " + H];
                                    if (!F) for (M in U) if (O = M.split(" "), O[1] === H && (F = U[n + " " + O[0]] || U["* " + O[0]])) { ! 0 === F ? F = U[M] : !0 !== U[M] && (H = O[0], z.splice(R--, 0, H));
                                        break
                                    }
                                    if (!0 !== F) if (F && r["throws"]) C = F(C);
                                    else try {
                                        C = F(C)
                                    } catch(Q) {
                                        F = {
                                            state: "parsererror",
                                            error: F ? Q: "No conversion from " + n + " to " + H
                                        };
                                        break a
                                    }
                                }
                                n = H
                            }
                            F = {
                                state: "success",
                                data: C
                            }
                        }
                        r = F;
                        z = r.state;
                        C = r.data;
                        H = r.error;
                        r = !H
                    } else if (H = z, !z || b) z = "error",
                    0 > b && (b = 0);
                    G.status = b;
                    G.statusText = (d || z) + "";
                    r ? I.resolveWith(t, [C, z, G]) : I.rejectWith(t, [G, z, H]);
                    G.statusCode(D);
                    D = c;
                    q && B.trigger("ajax" + (r ? "Success": "Error"), [G, u, r ? C: H]);
                    x.fireWith(t, [G, z]);
                    q && (B.trigger("ajaxComplete", [G, u]), --j.active || j.event.trigger("ajaxStop"))
                }
            }
            "object" == typeof b && (d = b, b = c);
            d = d || {};
            var f, g, n, m, p, s, q, r, u = j.ajaxSetup({},
            d),
            t = u.context || u,
            B = t !== u && (t.nodeType || t instanceof j) ? j(t) : j.event,
            I = j.Deferred(),
            x = j.Callbacks("once memory"),
            D = u.statusCode || {},
            z = {},
            A = {},
            E = 0,
            J = "canceled",
            G = {
                readyState: 0,
                setRequestHeader: function(b, c) {
                    if (!E) {
                        var d = b.toLowerCase();
                        b = A[d] = A[d] || b;
                        z[b] = c
                    }
                    return this
                },
                getAllResponseHeaders: function() {
                    return 2 === E ? g: null
                },
                getResponseHeader: function(b) {
                    var d;
                    if (2 === E) {
                        if (!n) for (n = {}; d = Fd.exec(g);) n[d[1].toLowerCase()] = d[2];
                        d = n[b.toLowerCase()]
                    }
                    return d === c ? null: d
                },
                overrideMimeType: function(b) {
                    return E || (u.mimeType = b),
                    this
                },
                abort: function(b) {
                    return b = b || J,
                    m && m.abort(b),
                    e(0, b),
                    this
                }
            };
            I.promise(G);
            G.success = G.done;
            G.error = G.fail;
            G.complete = x.add;
            G.statusCode = function(b) {
                if (b) {
                    var c;
                    if (2 > E) for (c in b) D[c] = [D[c], b[c]];
                    else c = b[G.status],
                    G.always(c)
                }
                return this
            };
            u.url = ((b || u.url) + "").replace(Ed, "").replace(Hd, qa[1] + "//");
            u.dataTypes = j.trim(u.dataType || "*").toLowerCase().split(fa);
            null == u.crossDomain && (s = mc.exec(u.url.toLowerCase()) || !1, u.crossDomain = s && s.join(":") + (s[3] ? "": "http:" === s[1] ? 80 : 443) !== qa.join(":") + (qa[3] ? "": "http:" === qa[1] ? 80 : 443));
            u.data && u.processData && "string" != typeof u.data && (u.data = j.param(u.data, u.traditional));
            na(Za, u, d, G);
            if (2 === E) return G;
            q = u.global;
            u.type = u.type.toUpperCase();
            u.hasContent = !Gd.test(u.type);
            q && 0 === j.active++&&j.event.trigger("ajaxStart");
            if (!u.hasContent && (u.data && (u.url += (lc.test(u.url) ? "&": "?") + u.data, delete u.data), f = u.url, !1 === u.cache)) {
                s = j.now();
                var K = u.url.replace(Jd, "$1_=" + s);
                u.url = K + (K === u.url ? (lc.test(u.url) ? "&": "?") + "_=" + s: "")
            } (u.data && u.hasContent && !1 !== u.contentType || d.contentType) && G.setRequestHeader("Content-Type", u.contentType);
            u.ifModified && (f = f || u.url, j.lastModified[f] && G.setRequestHeader("If-Modified-Since", j.lastModified[f]), j.etag[f] && G.setRequestHeader("If-None-Match", j.etag[f]));
            G.setRequestHeader("Accept", u.dataTypes[0] && u.accepts[u.dataTypes[0]] ? u.accepts[u.dataTypes[0]] + ("*" !== u.dataTypes[0] ? ", " + pc + "; q=0.01": "") : u.accepts["*"]);
            for (r in u.headers) G.setRequestHeader(r, u.headers[r]);
            if (!u.beforeSend || !1 !== u.beforeSend.call(t, G, u) && 2 !== E) {
                J = "abort";
                for (r in {
                    success: 1,
                    error: 1,
                    complete: 1
                }) G[r](u[r]);
                if (m = na(oc, u, d, G)) {
                    G.readyState = 1;
                    q && B.trigger("ajaxSend", [G, u]);
                    u.async && 0 < u.timeout && (p = setTimeout(function() {
                        G.abort("timeout")
                    },
                    u.timeout));
                    try {
                        E = 1,
                        m.send(z, e)
                    } catch(L) {
                        if (2 > E) e( - 1, L);
                        else throw L;
                    }
                } else e( - 1, "No Transport");
                return G
            }
            return G.abort()
        },
        active: 0,
        lastModified: {},
        etag: {}
    });
    var qc = [],
    Kd = /\?/,
    Va = /(=)\?(?=&|$)|\?\?/,
    Ld = j.now();
    j.ajaxSetup({
        jsonp: "callback",
        jsonpCallback: function() {
            var b = qc.pop() || j.expando + "_" + Ld++;
            return this[b] = !0,
            b
        }
    });
    j.ajaxPrefilter("json jsonp",
    function(d, e, f) {
        var g, n, m, p = d.data,
        s = d.url,
        q = !1 !== d.jsonp,
        u = q && Va.test(s),
        r = q && !u && "string" == typeof p && !(d.contentType || "").indexOf("application/x-www-form-urlencoded") && Va.test(p);
        if ("jsonp" === d.dataTypes[0] || u || r) return g = d.jsonpCallback = j.isFunction(d.jsonpCallback) ? d.jsonpCallback() : d.jsonpCallback,
        n = b[g],
        u ? d.url = s.replace(Va, "$1" + g) : r ? d.data = p.replace(Va, "$1" + g) : q && (d.url += (Kd.test(s) ? "&": "?") + d.jsonp + "=" + g),
        d.converters["script json"] = function() {
            return m || j.error(g + " was not called"),
            m[0]
        },
        d.dataTypes[0] = "json",
        b[g] = function() {
            m = arguments
        },
        f.always(function() {
            b[g] = n;
            d[g] && (d.jsonpCallback = e.jsonpCallback, qc.push(g));
            m && j.isFunction(n) && n(m[0]);
            m = n = c
        }),
        "script"
    });
    j.ajaxSetup({
        accepts: {
            script: "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
        },
        contents: {
            script: /javascript|ecmascript/
        },
        converters: {
            "text script": function(b) {
                return j.globalEval(b),
                b
            }
        }
    });
    j.ajaxPrefilter("script",
    function(b) {
        b.cache === c && (b.cache = !1);
        b.crossDomain && (b.type = "GET", b.global = !1)
    });
    j.ajaxTransport("script",
    function(b) {
        if (b.crossDomain) {
            var d, e = x.head || x.getElementsByTagName("head")[0] || x.documentElement;
            return {
                send: function(f, g) {
                    d = x.createElement("script");
                    d.async = "async";
                    b.scriptCharset && (d.charset = b.scriptCharset);
                    d.src = b.url;
                    d.onload = d.onreadystatechange = function(b, f) {
                        if (f || !d.readyState || /loaded|complete/.test(d.readyState)) d.onload = d.onreadystatechange = null,
                        e && d.parentNode && e.removeChild(d),
                        d = c,
                        f || g(200, "success")
                    };
                    e.insertBefore(d, e.firstChild)
                },
                abort: function() {
                    d && d.onload(0, 1)
                }
            }
        }
    });
    var ra, ub = b.ActiveXObject ?
    function() {
        for (var b in ra) ra[b](0, 1)
    }: !1,
    Md = 0;
    j.ajaxSettings.xhr = b.ActiveXObject ?
    function() {
        var c;
        if (! (c = !this.isLocal && zb())) a: {
            try {
                c = new b.ActiveXObject("Microsoft.XMLHTTP");
                break a
            } catch(d) {}
            c = void 0
        }
        return c
    }: zb;
    var vb = j.ajaxSettings.xhr();
    j.extend(j.support, {
        ajax: !!vb,
        cors: !!vb && "withCredentials" in vb
    });
    j.support.ajax && j.ajaxTransport(function(d) {
        if (!d.crossDomain || j.support.cors) {
            var e;
            return {
                send: function(f, g) {
                    var n, m, p = d.xhr();
                    d.username ? p.open(d.type, d.url, d.async, d.username, d.password) : p.open(d.type, d.url, d.async);
                    if (d.xhrFields) for (m in d.xhrFields) p[m] = d.xhrFields[m];
                    d.mimeType && p.overrideMimeType && p.overrideMimeType(d.mimeType); ! d.crossDomain && !f["X-Requested-With"] && (f["X-Requested-With"] = "XMLHttpRequest");
                    try {
                        for (m in f) p.setRequestHeader(m, f[m])
                    } catch(s) {}
                    p.send(d.hasContent && d.data || null);
                    e = function(b, f) {
                        var m, s, q, u, r;
                        try {
                            if (e && (f || 4 === p.readyState)) if (e = c, n && (p.onreadystatechange = j.noop, ub && delete ra[n]), f) 4 !== p.readyState && p.abort();
                            else {
                                m = p.status;
                                q = p.getAllResponseHeaders();
                                u = {}; (r = p.responseXML) && r.documentElement && (u.xml = r);
                                try {
                                    u.text = p.responseText
                                } catch(t) {}
                                try {
                                    s = p.statusText
                                } catch(B) {
                                    s = ""
                                } ! m && d.isLocal && !d.crossDomain ? m = u.text ? 200 : 404 : 1223 === m && (m = 204)
                            }
                        } catch(N) {
                            f || g( - 1, N)
                        }
                        u && g(m, s, u, q)
                    };
                    d.async ? 4 === p.readyState ? setTimeout(e, 0) : (n = ++Md, ub && (ra || (ra = {},
                    j(b).unload(ub)), ra[n] = e), p.onreadystatechange = e) : e()
                },
                abort: function() {
                    e && e(0, 1)
                }
            }
        }
    });
    var Aa, Wa, Nd = /^(?:toggle|show|hide)$/,
    Od = RegExp("^(?:([-+])=|)(" + Ea + ")([a-z%]*)$", "i"),
    Pd = /queueHooks$/,
    Ba = [function(b, c, d) {
        var e, f, g, n, m, p, s = this,
        u = b.style,
        q = {},
        r = [],
        t = b.nodeType && I(b);
        d.queue || (m = j._queueHooks(b, "fx"), null == m.unqueued && (m.unqueued = 0, p = m.empty.fire, m.empty.fire = function() {
            m.unqueued || p()
        }), m.unqueued++, s.always(function() {
            s.always(function() {
                m.unqueued--;
                j.queue(b, "fx").length || m.empty.fire()
            })
        }));
        1 === b.nodeType && ("height" in c || "width" in c) && (d.overflow = [u.overflow, u.overflowX, u.overflowY], "inline" === j.css(b, "display") && "none" === j.css(b, "float") && (!j.support.inlineBlockNeedsLayout || "inline" === P(b.nodeName) ? u.display = "inline-block": u.zoom = 1));
        d.overflow && (u.overflow = "hidden", j.support.shrinkWrapBlocks || s.done(function() {
            u.overflow = d.overflow[0];
            u.overflowX = d.overflow[1];
            u.overflowY = d.overflow[2]
        }));
        for (e in c) f = c[e],
        Nd.exec(f) && (delete c[e], f !== (t ? "hide": "show") && r.push(e));
        if (f = r.length) {
            g = j._data(b, "fxshow") || j._data(b, "fxshow", {});
            t ? j(b).show() : s.done(function() {
                j(b).hide()
            });
            s.done(function() {
                var c;
                j.removeData(b, "fxshow", !0);
                for (c in q) j.style(b, c, q[c])
            });
            for (e = 0; e < f; e++) c = r[e],
            n = s.createTween(c, t ? g[c] : 0),
            q[c] = g[c] || j.style(b, c),
            c in g || (g[c] = n.start, t && (n.end = n.start, n.start = "width" === c || "height" === c ? 1 : 0))
        }
    }],
    ta = {
        "*": [function(b, c) {
            var d, e, f = this.createTween(b, c),
            g = Od.exec(c),
            n = f.cur(),
            m = +n || 0,
            p = 1,
            s = 20;
            if (g) {
                d = +g[2];
                e = g[3] || (j.cssNumber[b] ? "": "px");
                if ("px" !== e && m) {
                    m = j.css(f.elem, b, !0) || d || 1;
                    do p = p || ".5",
                    m /= p,
                    j.style(f.elem, b, m + e);
                    while (p !== (p = f.cur() / n) && 1 !== p && --s)
                }
                f.unit = e;
                f.start = m;
                f.end = g[1] ? m + (g[1] + 1) * d: d
            }
            return f
        }]
    };
    j.Animation = j.extend(Bb, {
        tweener: function(b, c) {
            j.isFunction(b) ? (c = b, b = ["*"]) : b = b.split(" ");
            for (var d, e = 0,
            f = b.length; e < f; e++) d = b[e],
            ta[d] = ta[d] || [],
            ta[d].unshift(c)
        },
        prefilter: function(b, c) {
            c ? Ba.unshift(b) : Ba.push(b)
        }
    });
    j.Tween = S;
    S.prototype = {
        constructor: S,
        init: function(b, c, d, e, f, g) {
            this.elem = b;
            this.prop = d;
            this.easing = f || "swing";
            this.options = c;
            this.start = this.now = this.cur();
            this.end = e;
            this.unit = g || (j.cssNumber[d] ? "": "px")
        },
        cur: function() {
            var b = S.propHooks[this.prop];
            return b && b.get ? b.get(this) : S.propHooks._default.get(this)
        },
        run: function(b) {
            var c, d = S.propHooks[this.prop];
            return this.options.duration ? this.pos = c = j.easing[this.easing](b, this.options.duration * b, 0, 1, this.options.duration) : this.pos = c = b,
            this.now = (this.end - this.start) * c + this.start,
            this.options.step && this.options.step.call(this.elem, this.now, this),
            d && d.set ? d.set(this) : S.propHooks._default.set(this),
            this
        }
    };
    S.prototype.init.prototype = S.prototype;
    S.propHooks = {
        _default: {
            get: function(b) {
                var c;
                return null == b.elem[b.prop] || b.elem.style && null != b.elem.style[b.prop] ? (c = j.css(b.elem, b.prop, !1, ""), !c || "auto" === c ? 0 : c) : b.elem[b.prop]
            },
            set: function(b) {
                j.fx.step[b.prop] ? j.fx.step[b.prop](b) : b.elem.style && (null != b.elem.style[j.cssProps[b.prop]] || j.cssHooks[b.prop]) ? j.style(b.elem, b.prop, b.now + b.unit) : b.elem[b.prop] = b.now
            }
        }
    };
    S.propHooks.scrollTop = S.propHooks.scrollLeft = {
        set: function(b) {
            b.elem.nodeType && b.elem.parentNode && (b.elem[b.prop] = b.now)
        }
    };
    j.each(["toggle", "show", "hide"],
    function(b, c) {
        var d = j.fn[c];
        j.fn[c] = function(e, f, g) {
            return null == e || "boolean" == typeof e || !b && j.isFunction(e) && j.isFunction(f) ? d.apply(this, arguments) : this.animate(Ca(c, !0), e, f, g)
        }
    });
    j.fn.extend({
        fadeTo: function(b, c, d, e) {
            return this.filter(I).css("opacity", 0).show().end().animate({
                opacity: c
            },
            b, d, e)
        },
        animate: function(b, c, d, e) {
            var f = j.isEmptyObject(b),
            g = j.speed(c, d, e);
            c = function() {
                var c = Bb(this, j.extend({},
                b), g);
                f && c.stop(!0)
            };
            return f || !1 === g.queue ? this.each(c) : this.queue(g.queue, c)
        },
        stop: function(b, d, e) {
            var f = function(b) {
                var c = b.stop;
                delete b.stop;
                c(e)
            };
            return "string" != typeof b && (e = d, d = b, b = c),
            d && !1 !== b && this.queue(b || "fx", []),
            this.each(function() {
                var c = !0,
                d = null != b && b + "queueHooks",
                g = j.timers,
                n = j._data(this);
                if (d) n[d] && n[d].stop && f(n[d]);
                else for (d in n) n[d] && n[d].stop && Pd.test(d) && f(n[d]);
                for (d = g.length; d--;) g[d].elem === this && (null == b || g[d].queue === b) && (g[d].anim.stop(e), c = !1, g.splice(d, 1)); (c || !e) && j.dequeue(this, b)
            })
        }
    });
    j.each({
        slideDown: Ca("show"),
        slideUp: Ca("hide"),
        slideToggle: Ca("toggle"),
        fadeIn: {
            opacity: "show"
        },
        fadeOut: {
            opacity: "hide"
        },
        fadeToggle: {
            opacity: "toggle"
        }
    },
    function(b, c) {
        j.fn[b] = function(b, d, e) {
            return this.animate(c, b, d, e)
        }
    });
    j.speed = function(b, c, d) {
        var e = b && "object" == typeof b ? j.extend({},
        b) : {
            complete: d || !d && c || j.isFunction(b) && b,
            duration: b,
            easing: d && c || c && !j.isFunction(c) && c
        };
        e.duration = j.fx.off ? 0 : "number" == typeof e.duration ? e.duration: e.duration in j.fx.speeds ? j.fx.speeds[e.duration] : j.fx.speeds._default;
        if (null == e.queue || !0 === e.queue) e.queue = "fx";
        return e.old = e.complete,
        e.complete = function() {
            j.isFunction(e.old) && e.old.call(this);
            e.queue && j.dequeue(this, e.queue)
        },
        e
    };
    j.easing = {
        linear: function(b) {
            return b
        },
        swing: function(b) {
            return 0.5 - Math.cos(b * Math.PI) / 2
        }
    };
    j.timers = [];
    j.fx = S.prototype.init;
    j.fx.tick = function() {
        for (var b, c = j.timers,
        d = 0; d < c.length; d++) b = c[d],
        !b() && c[d] === b && c.splice(d--, 1);
        c.length || j.fx.stop()
    };
    j.fx.timer = function(b) {
        b() && j.timers.push(b) && !Wa && (Wa = setInterval(j.fx.tick, j.fx.interval))
    };
    j.fx.interval = 13;
    j.fx.stop = function() {
        clearInterval(Wa);
        Wa = null
    };
    j.fx.speeds = {
        slow: 600,
        fast: 200,
        _default: 400
    };
    j.fx.step = {};
    j.expr && j.expr.filters && (j.expr.filters.animated = function(b) {
        return j.grep(j.timers,
        function(c) {
            return b === c.elem
        }).length
    });
    var rc = /^(?:body|html)$/i;
    j.fn.offset = function(b) {
        if (arguments.length) return b === c ? this: this.each(function(c) {
            j.offset.setOffset(this, b, c)
        });
        var d, e, f, g, n, m, p, s = {
            top: 0,
            left: 0
        },
        u = this[0],
        q = u && u.ownerDocument;
        if (q) return (e = q.body) === u ? j.offset.bodyOffset(u) : (d = q.documentElement, j.contains(d, u) ? ("undefined" != typeof u.getBoundingClientRect && (s = u.getBoundingClientRect()), f = Cb(q), g = d.clientTop || e.clientTop || 0, n = d.clientLeft || e.clientLeft || 0, m = f.pageYOffset || d.scrollTop, p = f.pageXOffset || d.scrollLeft, {
            top: s.top + m - g,
            left: s.left + p - n
        }) : s)
    };
    j.offset = {
        bodyOffset: function(b) {
            var c = b.offsetTop,
            d = b.offsetLeft;
            return j.support.doesNotIncludeMarginInBodyOffset && (c += parseFloat(j.css(b, "marginTop")) || 0, d += parseFloat(j.css(b, "marginLeft")) || 0),
            {
                top: c,
                left: d
            }
        },
        setOffset: function(b, c, d) {
            var e = j.css(b, "position");
            "static" === e && (b.style.position = "relative");
            var f = j(b),
            g = f.offset(),
            n = j.css(b, "top"),
            m = j.css(b, "left"),
            p = {},
            s = {},
            u,
            q; ("absolute" === e || "fixed" === e) && -1 < j.inArray("auto", [n, m]) ? (s = f.position(), u = s.top, q = s.left) : (u = parseFloat(n) || 0, q = parseFloat(m) || 0);
            j.isFunction(c) && (c = c.call(b, d, g));
            null != c.top && (p.top = c.top - g.top + u);
            null != c.left && (p.left = c.left - g.left + q);
            "using" in c ? c.using.call(b, p) : f.css(p)
        }
    };
    j.fn.extend({
        position: function() {
            if (this[0]) {
                var b = this[0],
                c = this.offsetParent(),
                d = this.offset(),
                e = rc.test(c[0].nodeName) ? {
                    top: 0,
                    left: 0
                }: c.offset();
                return d.top -= parseFloat(j.css(b, "marginTop")) || 0,
                d.left -= parseFloat(j.css(b, "marginLeft")) || 0,
                e.top += parseFloat(j.css(c[0], "borderTopWidth")) || 0,
                e.left += parseFloat(j.css(c[0], "borderLeftWidth")) || 0,
                {
                    top: d.top - e.top,
                    left: d.left - e.left
                }
            }
        },
        offsetParent: function() {
            return this.map(function() {
                for (var b = this.offsetParent || x.body; b && !rc.test(b.nodeName) && "static" === j.css(b, "position");) b = b.offsetParent;
                return b || x.body
            })
        }
    });
    j.each({
        scrollLeft: "pageXOffset",
        scrollTop: "pageYOffset"
    },
    function(b, d) {
        var e = /Y/.test(d);
        j.fn[b] = function(f) {
            return j.access(this,
            function(b, f, g) {
                var n = Cb(b);
                if (g === c) return n ? d in n ? n[d] : n.document.documentElement[f] : b[f];
                n ? n.scrollTo(e ? j(n).scrollLeft() : g, e ? g: j(n).scrollTop()) : b[f] = g
            },
            b, f, arguments.length, null)
        }
    });
    j.each({
        Height: "height",
        Width: "width"
    },
    function(b, d) {
        j.each({
            padding: "inner" + b,
            content: d,
            "": "outer" + b
        },
        function(e, f) {
            j.fn[f] = function(f, g) {
                var n = arguments.length && (e || "boolean" != typeof f),
                m = e || (!0 === f || !0 === g ? "margin": "border");
                return j.access(this,
                function(d, e, f) {
                    var g;
                    return j.isWindow(d) ? d.document.documentElement["client" + b] : 9 === d.nodeType ? (g = d.documentElement, Math.max(d.body["scroll" + b], g["scroll" + b], d.body["offset" + b], g["offset" + b], g["client" + b])) : f === c ? j.css(d, e, f, m) : j.style(d, e, f, m)
                },
                d, n ? f: c, n, null)
            }
        })
    });
    b.jQuery = b.$ = j;
    "function" == typeof define && define.amd && define.amd.jQuery && define("jquery", [],
    function() {
        return j
    })
})(window);
var portraitMode = !1,
mobilePortraitWidth = 480,
mobilePortraitHeight = 640,
mobileLandscapeWidth = 640,
mobileLandscapeHeight = 480,
mobileWidth = portraitMode ? mobilePortraitWidth: mobileLandscapeWidth,
mobileHeight = portraitMode ? mobilePortraitHeight: mobileLandscapeHeight,
desktopWidth = 640,
desktopHeight = 480,
w,
h,
multiplier,
destW,
destH,
dynamicClickableEntityDivs = {},
coreDivsToResize = ["game", "play", "orientate"],
advancedDivsToResize = {
   
};
function adjustLayers(b) {
    for (i = 0; i < coreDivsToResize.length; i++) ig.ua.mobile ? ($("#" + coreDivsToResize[i]).width(w), $("#" + coreDivsToResize[i]).height(h)) : ($("#" + coreDivsToResize[i]).width(destW), $("#" + coreDivsToResize[i]).height(destH), $("#" + coreDivsToResize[i]).css("left", b ? 0 : w / 2 - destW / 2));
    for (key in advancedDivsToResize) try {
        $("#" + key).width(w),
        $("#" + key).height(h),
        $("#" + key + "-Box").css("left", (w - advancedDivsToResize[key]["box-width"]) / 2),
        $("#" + key + "-Box").css("top", (h - advancedDivsToResize[key]["box-height"]) / 2)
    } catch(c) {
        console.log(c)
    }
    $("#ajaxbar").width(w);
    $("#ajaxbar").height(h)
}
var minHeight = 99999999;
function sizeHandler() {
    if ($("#game")) {
        w = window.innerWidth;
        h = window.innerHeight;
        ig.ua.mobile ? (multiplier = Math.min(h / mobileHeight, w / mobileWidth), destW = mobileWidth * multiplier, destH = mobileHeight * multiplier) : (multiplier = Math.min(h / desktopHeight, w / desktopWidth), destW = desktopWidth * multiplier, destH = desktopHeight * multiplier);
        widthRatio = window.innerWidth / mobileWidth;
        heightRatio = window.innerHeight / mobileHeight;
        adjustLayers();
        window.scrollTo(0, 1);
        ig.ua.mobile || $("#tempdiv").hide();
        for (var b = navigator.userAgent.split(" "), c = null, d = 0; d < b.length; d++)"Version/" == b[d].substr(0, 8) && (c = b[d]);
        b = window.chrome; - 1 < navigator.userAgent.indexOf("Chrome") && null == c ? ig.ua.mobile && null !== b && void 0 !== b && $(window) && (c = document.getElementById("scrollDown"), c.src = "media/graphics/orientate/scroll_down.png", c.style.height = "40%", c.style.width = "20%", c.style.backgroundColor = "rgba(11,156,49,0.4)", 0 == window.orientation && $("#scrollDown").hide(), 90 == Math.abs(window.orientation) && (c = document.body.offsetHeight, c < minHeight && (minHeight = c), c = portraitMode ? document.getElementById("orientate") : document.getElementById("game"), b = document.getElementById("tempdiv"), c = c.clientHeight + b.clientHeight, console.log(c + "," + minHeight), c > minHeight ? $("#scrollDown").hide() : $("#scrollDown").show()), $(window).on("orientationchange",
        function() {
            0 == window.orientation && $("#scrollDown").hide();
            Math.abs(window.orientation);
            $("#scrollDown").show();
            0 == window.orientation && $("#scrollDown").hide()
        }), window.addEventListener("resize",
        function() {
            0 == window.orientation && $("#scrollDown").hide();
            if (90 == Math.abs(window.orientation)) {
                var b = portraitMode ? document.getElementById("orientate") : document.getElementById("game"),
                c = document.getElementById("tempdiv");
                b.clientHeight + c.clientHeight > minHeight ? $("#scrollDown").hide() : $("#scrollDown").show()
            }
        })) : ($("#scrollDown").hide(), $("#tempdiv").hide())
    }
}
function orientationHandler() {
    console.log("changing orientation ...");
    ig.ua.mobile && ((portraitMode ? window.innerHeight < window.innerWidth: window.innerHeight > window.innerWidth) ? ($("#orientate").show(), $("#game").hide()) : ($("#orientate").hide(), $("#game").show()));
    sizeHandler()
}
function fixSamsungHandler() {
    ig.ua.android && !(4.2 > parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android") + 8, navigator.userAgent.indexOf("Android") + 11))) && (!(0 > navigator.userAgent.indexOf("GT")) && !(0 < navigator.userAgent.indexOf("Chrome")) && !(0 < navigator.userAgent.indexOf("Firefox"))) && (document.addEventListener("touchstart",
    function(b) {
        b.preventDefault();
        return ! 1
    },
    !1), document.addEventListener("touchmove",
    function(b) {
        b.preventDefault();
        return ! 1
    },
    !1), document.addEventListener("touchend",
    function(b) {
        b.preventDefault();
        return ! 1
    },
    !1))
}
window.addEventListener("resize",
function() {
    orientationHandler()
},
!1);
window.addEventListener("orientationchange",
function() {
    orientationHandler()
},
!1);
document.ontouchmove = function() {
    window.scrollTo(0, 1)
};
function getInternetExplorerVersion() {
    var b = -1;
    "Microsoft Internet Explorer" == navigator.appName && null != /MSIE ([0-9]{1,}[.0-9]{0,})/.exec(navigator.userAgent) && (b = parseFloat(RegExp.$1));
    return b
}
var ie = getInternetExplorerVersion();
function getQueryVariable(b) {
    for (var c = window.location.search.substring(1).split("&"), d = 0; d < c.length; d++) {
        var e = c[d].split("=");
        if (decodeURIComponent(e[0]) == b) return decodeURIComponent(e[1])
    }
}
this.jukebox = {};
jukebox.Player = function(b, c) {
    this.id = ++jukebox.__jukeboxId;
    this.origin = c || null;
    this.settings = {};
    for (var d in this.defaults) this.settings[d] = this.defaults[d];
    if ("[object Object]" === Object.prototype.toString.call(b)) for (var e in b) this.settings[e] = b[e];
    "[object Function]" === Object.prototype.toString.call(jukebox.Manager) && (jukebox.Manager = new jukebox.Manager);
    this.resource = this.isPlaying = null;
    this.resource = "[object Object]" === Object.prototype.toString.call(jukebox.Manager) ? jukebox.Manager.getPlayableResource(this.settings.resources) : this.settings.resources[0] || null;
    if (null === this.resource) throw "Your browser can't playback the given resources - or you have missed to include jukebox.Manager";
    this.__init();
    return this
};
jukebox.__jukeboxId = 0;
jukebox.Player.prototype = {
    defaults: {
        resources: [],
        autoplay: !1,
        spritemap: {},
        flashMediaElement: "./swf/FlashMediaElement.swf",
        timeout: 1E3
    },
    __addToManager: function() { ! 0 !== this.__wasAddedToManager && (jukebox.Manager.add(this), this.__wasAddedToManager = !0)
    },
    __init: function() {
        var b = this,
        c = this.settings,
        d = {},
        e;
        jukebox.Manager && void 0 !== jukebox.Manager.features && (d = jukebox.Manager.features);
        if (!0 === d.html5audio) {
            this.context = new Audio;
            this.context.src = this.resource;
            if (null === this.origin) {
                var f = function(c) {
                    b.__addToManager(c)
                };
                this.context.addEventListener("canplaythrough", f, !0);
                window.setTimeout(function() {
                    b.context.removeEventListener("canplaythrough", f, !0);
                    f("timeout")
                },
                c.timeout)
            }
            this.context.autobuffer = !0;
            this.context.preload = !0;
            for (e in this.HTML5API) this[e] = this.HTML5API[e];
            1 < d.channels ? !0 === c.autoplay ? this.context.autoplay = !0 : void 0 !== c.spritemap[c.autoplay] && this.play(c.autoplay) : 1 === d.channels && void 0 !== c.spritemap[c.autoplay] && (this.backgroundMusic = c.spritemap[c.autoplay], this.backgroundMusic.started = Date.now ? Date.now() : +new Date, this.play(c.autoplay));
            1 == d.channels && !0 !== c.canPlayBackground && (window.addEventListener("pagehide",
            function() {
                null !== b.isPlaying && (b.pause(), b.__wasAutoPaused = !0)
            }), window.addEventListener("pageshow",
            function() {
                b.__wasAutoPaused && (b.resume(), delete b._wasAutoPaused)
            }))
        } else if (!0 === d.flashaudio) {
            for (e in this.FLASHAPI) this[e] = this.FLASHAPI[e];
            d = ["id=jukebox-flashstream-" + this.id, "autoplay=" + c.autoplay, "file=" + window.encodeURIComponent(this.resource)];
            this.__initFlashContext(d); ! 0 === c.autoplay ? this.play(0) : c.spritemap[c.autoplay] && this.play(c.autoplay)
        } else throw "Your Browser does not support Flash Audio or HTML5 Audio.";
    },
    __initFlashContext: function(b) {
        var c, d = this.settings.flashMediaElement,
        e, f = {
            flashvars: b.join("&"),
            quality: "high",
            bgcolor: "#000000",
            wmode: "transparent",
            allowscriptaccess: "always",
            allowfullscreen: "true"
        };
        if (navigator.userAgent.match(/MSIE/)) {
            c = document.createElement("div");
            document.getElementsByTagName("body")[0].appendChild(c);
            var g = document.createElement("object");
            g.id = "jukebox-flashstream-" + this.id;
            g.setAttribute("type", "application/x-shockwave-flash");
            g.setAttribute("classid", "clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
            g.setAttribute("width", "0");
            g.setAttribute("height", "0");
            f.movie = d + "?x=" + (Date.now ? Date.now() : +new Date);
            f.flashvars = b.join("&amp;");
            for (e in f) b = document.createElement("param"),
            b.setAttribute("name", e),
            b.setAttribute("value", f[e]),
            g.appendChild(b);
            c.outerHTML = g.outerHTML;
            this.context = document.getElementById("jukebox-flashstream-" + this.id)
        } else {
            c = document.createElement("embed");
            c.id = "jukebox-flashstream-" + this.id;
            c.setAttribute("type", "application/x-shockwave-flash");
            c.setAttribute("width", "100");
            c.setAttribute("height", "100");
            f.play = !1;
            f.loop = !1;
            f.src = d + "?x=" + (Date.now ? Date.now() : +new Date);
            for (e in f) c.setAttribute(e, f[e]);
            document.getElementsByTagName("body")[0].appendChild(c);
            this.context = c
        }
    },
    backgroundHackForiOS: function() {
        if (void 0 !== this.backgroundMusic) {
            var b = Date.now ? Date.now() : +new Date;
            void 0 === this.backgroundMusic.started ? (this.backgroundMusic.started = b, this.setCurrentTime(this.backgroundMusic.start)) : (this.backgroundMusic.lastPointer = (b - this.backgroundMusic.started) / 1E3 % (this.backgroundMusic.end - this.backgroundMusic.start) + this.backgroundMusic.start, this.play(this.backgroundMusic.lastPointer))
        }
    },
    play: function(b, c) {
        if (null !== this.isPlaying && !0 !== c) void 0 !== jukebox.Manager && jukebox.Manager.addToQueue(b, this.id);
        else {
            var d = this.settings.spritemap,
            e;
            if (void 0 !== d[b]) e = d[b].start;
            else if ("number" === typeof b) {
                e = b;
                for (var f in d) if (e >= d[f].start && e <= d[f].end) {
                    b = f;
                    break
                }
            }
            void 0 !== e && "[object Object]" === Object.prototype.toString.call(d[b]) && (this.isPlaying = this.settings.spritemap[b], this.context.play && this.context.play(), this.wasReady = this.setCurrentTime(e))
        }
    },
    stop: function() {
        this.__lastPosition = 0;
        this.isPlaying = null;
        this.backgroundMusic ? this.backgroundHackForiOS() : this.context.pause();
        return ! 0
    },
    pause: function() {
        this.isPlaying = null;
        this.__lastPosition = this.getCurrentTime();
        this.context.pause();
        return this.__lastPosition
    },
    resume: function(b) {
        b = "number" === typeof b ? b: this.__lastPosition;
        if (null !== b) return this.play(b),
        this.__lastPosition = null,
        !0;
        this.context.play();
        return ! 1
    },
    HTML5API: {
        getVolume: function() {
            return this.context.volume || 1
        },
        setVolume: function(b) {
            this.context.volume = b;
            return 1E-4 > Math.abs(this.context.volume - b) ? !0 : !1
        },
        getCurrentTime: function() {
            return this.context.currentTime || 0
        },
        setCurrentTime: function(b) {
            try {
                return this.context.currentTime = b,
                !0
            } catch(c) {
                return ! 1
            }
        }
    },
    FLASHAPI: {
        getVolume: function() {
            return this.context && "function" === typeof this.context.getVolume ? this.context.getVolume() : 1
        },
        setVolume: function(b) {
            return this.context && "function" === typeof this.context.setVolume ? (this.context.setVolume(b), !0) : !1
        },
        getCurrentTime: function() {
            return this.context && "function" === typeof this.context.getCurrentTime ? this.context.getCurrentTime() : 0
        },
        setCurrentTime: function(b) {
            return this.context && "function" === typeof this.context.setCurrentTime ? this.context.setCurrentTime(b) : !1
        }
    }
};
if (void 0 === this.jukebox) throw "jukebox.Manager requires jukebox.Player (Player.js) to run properly.";
jukebox.Manager = function(b) {
    this.features = {};
    this.codecs = {};
    this.__players = {};
    this.__playersLength = 0;
    this.__clones = {};
    this.__queue = [];
    this.settings = {};
    for (var c in this.defaults) this.settings[c] = this.defaults[c];
    if ("[object Object]" === Object.prototype.toString.call(b)) for (var d in b) this.settings[d] = b[d];
    this.__detectFeatures();
    jukebox.Manager.__initialized = !1 === this.settings.useGameLoop ? window.setInterval(function() {
        jukebox.Manager.loop()
    },
    20) : !0
};
jukebox.Manager.prototype = {
    defaults: {
        useFlash: !1,
        useGameLoop: !1
    },
    __detectFeatures: function() {
        var b = window.Audio && new Audio;
        if (b && b.canPlayType && !1 === this.settings.useFlash) {
            for (var c = [{
                e: "3gp",
                m: ["audio/3gpp", "audio/amr"]
            },
            {
                e: "aac",
                m: ["audio/aac", "audio/aacp"]
            },
            {
                e: "amr",
                m: ["audio/amr", "audio/3gpp"]
            },
            {
                e: "caf",
                m: ["audio/IMA-ADPCM", "audio/x-adpcm", 'audio/x-aiff; codecs="IMA-ADPCM, ADPCM"']
            },
            {
                e: "m4a",
                m: 'audio/mp4{audio/mp4; codecs="mp4a.40.2,avc1.42E01E"{audio/mpeg4{audio/mpeg4-generic{audio/mp4a-latm{audio/MP4A-LATM{audio/x-m4a'.split("{")
            },
            {
                e: "mp3",
                m: ["audio/mp3", "audio/mpeg", 'audio/mpeg; codecs="mp3"', "audio/MPA", "audio/mpa-robust"]
            },
            {
                e: "mpga",
                m: ["audio/MPA", "audio/mpa-robust", "audio/mpeg", "video/mpeg"]
            },
            {
                e: "mp4",
                m: ["audio/mp4", "video/mp4"]
            },
            {
                e: "ogg",
                m: ["application/ogg", "audio/ogg", 'audio/ogg; codecs="theora, vorbis"', "video/ogg", 'video/ogg; codecs="theora, vorbis"']
            },
            {
                e: "wav",
                m: ["audio/wave", "audio/wav", 'audio/wav; codecs="1"', "audio/x-wav", "audio/x-pn-wav"]
            },
            {
                e: "webm",
                m: ["audio/webm", 'audio/webm; codecs="vorbis"', "video/webm"]
            }], d, e, f = 0, g = c.length; f < g; f++) if (e = c[f].e, c[f].m.length && "object" === typeof c[f].m) for (var m = 0,
            t = c[f].m.length; m < t; m++) if (d = c[f].m[m], "" !== b.canPlayType(d)) {
                this.codecs[e] = d;
                break
            } else this.codecs[e] || (this.codecs[e] = !1);
            this.features.html5audio = !(!this.codecs.mp3 && !this.codecs.ogg && !this.codecs.webm && !this.codecs.wav);
            this.features.channels = 8;
            b.volume = 0.1337;
            this.features.volume = !!(1E-4 > Math.abs(b.volume - 0.1337));
            navigator.userAgent.match(/iPhone|iPod|iPad/i) && (this.features.channels = 1)
        }
        this.features.flashaudio = !!navigator.mimeTypes["application/x-shockwave-flash"] || !!navigator.plugins["Shockwave Flash"] || !1;
        if (window.ActiveXObject) try {
            new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),
            this.features.flashaudio = !0
        } catch(p) {} ! 0 === this.settings.useFlash && (this.features.flashaudio = !0); ! 0 === this.features.flashaudio && !this.features.html5audio && (this.codecs.mp3 = "audio/mp3", this.codecs.mpga = "audio/mpeg", this.codecs.mp4 = "audio/mp4", this.codecs.m4a = "audio/mp4", this.codecs["3gp"] = "audio/3gpp", this.codecs.amr = "audio/amr", this.features.volume = !0, this.features.channels = 1)
    },
    __getPlayerById: function(b) {
        return this.__players && void 0 !== this.__players[b] ? this.__players[b] : null
    },
    __getClone: function(b, c) {
        for (var d in this.__clones) {
            var e = this.__clones[d];
            if (null === e.isPlaying && e.origin === b) return e
        }
        if ("[object Object]" === Object.prototype.toString.call(c)) {
            d = {};
            for (var f in c) d[f] = c[f];
            d.autoplay = !1;
            f = new jukebox.Player(d, b);
            f.isClone = !0;
            f.wasReady = !1;
            return this.__clones[f.id] = f
        }
        return null
    },
    loop: function() {
        if (0 !== this.__playersLength) if (this.__queue.length && this.__playersLength < this.features.channels) {
            var b = this.__queue[0],
            c = this.__getPlayerById(b.origin);
            if (null !== c) {
                var d = this.__getClone(b.origin, c.settings);
                null !== d && (!0 === this.features.volume && (c = this.__players[b.origin]) && d.setVolume(c.getVolume()), this.add(d), d.play(b.pointer, !0))
            }
            this.__queue.splice(0, 1)
        } else for (d in this.__queue.length && 1 === this.features.channels && (b = this.__queue[0], c = this.__getPlayerById(b.origin), null !== c && c.play(b.pointer, !0), this.__queue.splice(0, 1)), this.__players) b = this.__players[d],
        c = b.getCurrentTime() || 0,
        b.isPlaying && !1 === b.wasReady ? b.wasReady = b.setCurrentTime(b.isPlaying.start) : b.isPlaying && !0 === b.wasReady ? c > b.isPlaying.end && (!0 === b.isPlaying.loop ? b.play(b.isPlaying.start, !0) : b.stop()) : b.isClone && null === b.isPlaying ? this.remove(b) : void 0 !== b.backgroundMusic && null === b.isPlaying && c > b.backgroundMusic.end && b.backgroundHackForiOS()
    },
    getPlayableResource: function(b) {
        "[object Array]" !== Object.prototype.toString.call(b) && (b = [b]);
        for (var c = 0,
        d = b.length; c < d; c++) {
            var e = b[c],
            f = e.match(/\.([^\.]*)$/)[1];
            if (f && this.codecs[f]) return e
        }
        return null
    },
    add: function(b) {
        return b instanceof jukebox.Player && void 0 === this.__players[b.id] ? (this.__playersLength++, this.__players[b.id] = b, !0) : !1
    },
    remove: function(b) {
        return b instanceof jukebox.Player && void 0 !== this.__players[b.id] ? (this.__playersLength--, delete this.__players[b.id], !0) : !1
    },
    addToQueue: function(b, c) {
        return ("string" === typeof b || "number" === typeof b) && void 0 !== this.__players[c] ? (this.__queue.push({
            pointer: b,
            origin: c
        }), !0) : !1
    }
}; (function() {
    var b = {},
    c = null,
    d = !0,
    e = !1;
    if ("undefined" !== typeof AudioContext) c = new AudioContext;
    else if ("undefined" !== typeof webkitAudioContext) c = new webkitAudioContext;
    else if ("undefined" !== typeof Audio) {
        d = !1;
        try {
            new Audio
        } catch(f) {
            e = !0
        }
    } else d = !1,
    e = !0;
    if (d) {
        var g = "undefined" === typeof c.createGain ? c.createGainNode() : c.createGain();
        g.gain.value = 1;
        g.connect(c.destination)
    }
    var m = function() {
        this._volume = 1;
        this._muted = !1;
        this.usingWebAudio = d;
        this.noAudio = e;
        this._howls = []
    };
    m.prototype = {
        volume: function(b) {
            b = parseFloat(b);
            if (0 <= b && 1 >= b) {
                this._volume = b;
                d && (g.gain.value = b);
                for (var c in this._howls) if (this._howls.hasOwnProperty(c) && !1 === this._howls[c]._webAudio) for (b = 0; b < this._howls[c]._audioNode.length; b++) this._howls[c]._audioNode[b].volume = this._howls[c]._volume * this._volume;
                return this
            }
            return d ? g.gain.value: this._volume
        },
        mute: function() {
            this._setMuted(!0);
            return this
        },
        unmute: function() {
            this._setMuted(!1);
            return this
        },
        _setMuted: function(b) {
            this._muted = b;
            d && (g.gain.value = b ? 0 : this._volume);
            for (var c in this._howls) if (this._howls.hasOwnProperty(c) && !1 === this._howls[c]._webAudio) for (var e = 0; e < this._howls[c]._audioNode.length; e++) this._howls[c]._audioNode[e].muted = b
        }
    };
    var t = new m,
    m = null;
    if (!e) var m = new Audio,
    p = {
        mp3: !!m.canPlayType("audio/mpeg;").replace(/^no$/, ""),
        opus: !!m.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
        ogg: !!m.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
        wav: !!m.canPlayType('audio/wav; codecs="1"').replace(/^no$/, ""),
        m4a: !!(m.canPlayType("audio/x-m4a;") || m.canPlayType("audio/aac;")).replace(/^no$/, ""),
        mp4: !!(m.canPlayType("audio/x-mp4;") || m.canPlayType("audio/aac;")).replace(/^no$/, ""),
        weba: !!m.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")
    };
    var r = function(b) {
        this._autoplay = b.autoplay || !1;
        this._buffer = b.buffer || !1;
        this._duration = b.duration || 0;
        this._format = b.format || null;
        this._loop = b.loop || !1;
        this._loaded = !1;
        this._sprite = b.sprite || {};
        this._src = b.src || "";
        this._pos3d = b.pos3d || [0, 0, -0.5];
        this._volume = void 0 !== b.volume ? b.volume: 1;
        this._urls = b.urls || [];
        this._rate = b.rate || 1;
        this._onload = [b.onload ||
        function() {}];
        this._onloaderror = [b.onloaderror ||
        function() {}];
        this._onend = [b.onend ||
        function() {}];
        this._onpause = [b.onpause ||
        function() {}];
        this._onplay = [b.onplay ||
        function() {}];
        this._onendTimer = [];
        this._webAudio = d && !this._buffer;
        this._audioNode = [];
        this._webAudio && this._setupAudioNode();
        t._howls.push(this);
        this.load()
    };
    r.prototype = {
        load: function() {
            var d = this,
            f = null;
            if (!e) {
                for (var g = 0; g < d._urls.length; g++) {
                    var m, r;
                    if (d._format) m = d._format;
                    else if (r = d._urls[g].toLowerCase().split("?")[0], m = (m = r.match(/.+\.([^?]+)(\?|$)/)) && 2 <= m.length ? m: r.match(/data\:audio\/([^?]+);/)) m = m[1];
                    else {
                        d.on("loaderror");
                        return
                    }
                    if (p[m]) {
                        f = d._urls[g];
                        break
                    }
                }
                if (f) {
                    d._src = f;
                    if (d._webAudio) {
                        var z = f;
                        if (z in b) d._duration = b[z].duration,
                        q(d);
                        else {
                            var D = new XMLHttpRequest;
                            D.open("GET", z, !0);
                            D.responseType = "arraybuffer";
                            D.onload = function() {
                                c.decodeAudioData(D.response,
                                function(c) {
                                    c && (b[z] = c, q(d, c))
                                },
                                function() {
                                    d.on("loaderror")
                                })
                            };
                            D.onerror = function() {
                                d._webAudio && (d._buffer = !0, d._webAudio = !1, d._audioNode = [], delete d._gainNode, d.load())
                            };
                            try {
                                D.send()
                            } catch(Xa) {
                                D.onerror()
                            }
                        }
                    } else {
                        var E = new Audio;
                        d._audioNode.push(E);
                        E.src = f;
                        E._pos = 0;
                        E.preload = "auto";
                        E.volume = t._muted ? 0 : d._volume * t.volume();
                        b[f] = d;
                        var P = function() {
                            d._duration = Math.ceil(10 * E.duration) / 10;
                            0 === Object.getOwnPropertyNames(d._sprite).length && (d._sprite = {
                                _default: [0, 1E3 * d._duration]
                            });
                            d._loaded || (d._loaded = !0, d.on("load"));
                            d._autoplay && d.play();
                            E.removeEventListener("canplaythrough", P, !1)
                        };
                        E.addEventListener("canplaythrough", P, !1);
                        E.load()
                    }
                    return d
                }
            }
            d.on("loaderror")
        },
        urls: function(b) {
            return b ? (this.stop(), this._urls = "string" === typeof b ? [b] : b, this._loaded = !1, this.load(), this) : this._urls
        },
        play: function(d, e) {
            var f = this;
            "function" === typeof d && (e = d);
            if (!d || "function" === typeof d) d = "_default";
            if (!f._loaded) return f.on("load",
            function() {
                f.play(d, e)
            }),
            f;
            if (!f._sprite[d]) return "function" === typeof e && e(),
            f;
            f._inactiveNode(function(g) {
                g._sprite = d;
                var m = 0 < g._pos ? g._pos: f._sprite[d][0] / 1E3,
                p = f._sprite[d][1] / 1E3 - g._pos,
                q = !(!f._loop && !f._sprite[d][2]),
                r = "string" === typeof e ? e: Math.round(Date.now() * Math.random()) + "",
                E,
                P = {
                    id: r,
                    sprite: d,
                    loop: q
                };
                E = setTimeout(function() { ! f._webAudio && q && f.stop(P.id, P.timer).play(d, P.id);
                    f._webAudio && !q && (f._nodeById(P.id).paused = !0, f._nodeById(P.id)._pos = 0); ! f._webAudio && !q && f.stop(P.id, P.timer);
                    f.on("end", r)
                },
                1E3 * p);
                f._onendTimer.push(E);
                P.timer = f._onendTimer[f._onendTimer.length - 1];
                if (f._webAudio) {
                    E = f._sprite[d][0] / 1E3;
                    var L = f._sprite[d][1] / 1E3;
                    g.id = r;
                    g.paused = !1;
                    E = [q, E, L];
                    L = f._nodeById(r);
                    L.bufferSource = c.createBufferSource();
                    L.bufferSource.buffer = b[f._src];
                    L.bufferSource.connect(L.panner);
                    L.bufferSource.loop = E[0];
                    E[0] && (L.bufferSource.loopStart = E[1], L.bufferSource.loopEnd = E[1] + E[2]);
                    L.bufferSource.playbackRate.value = f._rate;
                    f._playStart = c.currentTime;
                    g.gain.value = f._volume;
                    "undefined" === typeof g.bufferSource.start ? g.bufferSource.noteGrainOn(0, m, p) : g.bufferSource.start(0, m, p)
                } else if (4 === g.readyState) g.id = r,
                g.currentTime = m,
                g.muted = t._muted,
                g.volume = f._volume * t.volume(),
                setTimeout(function() {
                    g.play()
                },
                0);
                else {
                    f._clearEndTimer(E);
                    var za = d,
                    na = e,
                    sa = function() {
                        f.play(za, na);
                        g.removeEventListener("canplaythrough", sa, !1)
                    };
                    g.addEventListener("canplaythrough", sa, !1);
                    return f
                }
                f.on("play");
                "function" === typeof e && e(r);
                return f
            });
            return f
        },
        pause: function(b, c) {
            var d = this;
            if (!d._loaded) return d.on("play",
            function() {
                d.pause(b)
            }),
            d;
            d._clearEndTimer(c || 0);
            var e = b ? d._nodeById(b) : d._activeNode();
            if (e) if (e._pos = d.pos(null, b), d._webAudio) {
                if (!e.bufferSource || e.paused) return d;
                e.paused = !0;
                "undefined" === typeof e.bufferSource.stop ? e.bufferSource.noteOff(0) : e.bufferSource.stop(0)
            } else e.pause();
            d.on("pause");
            return d
        },
        stop: function(b, c) {
            var d = this;
            if (!d._loaded) return d.on("play",
            function() {
                d.stop(b)
            }),
            d;
            d._clearEndTimer(c || 0);
            var e = b ? d._nodeById(b) : d._activeNode();
            if (e) if (e._pos = 0, d._webAudio) {
                if (!e.bufferSource || e.paused) return d;
                e.paused = !0;
                "undefined" === typeof e.bufferSource.stop ? e.bufferSource.noteOff(0) : e.bufferSource.stop(0)
            } else e.pause(),
            e.currentTime = 0;
            return d
        },
        mute: function(b) {
            var c = this;
            if (!c._loaded) return c.on("play",
            function() {
                c.mute(b)
            }),
            c;
            var d = b ? c._nodeById(b) : c._activeNode();
            d && (c._webAudio ? d.gain.value = 0 : d.volume = 0);
            return c
        },
        unmute: function(b) {
            var c = this;
            if (!c._loaded) return c.on("play",
            function() {
                c.unmute(b)
            }),
            c;
            var d = b ? c._nodeById(b) : c._activeNode();
            d && (c._webAudio ? d.gain.value = c._volume: d.volume = c._volume);
            return c
        },
        volume: function(b, c) {
            var d = this;
            b = parseFloat(b);
            if (0 <= b && 1 >= b) {
                d._volume = b;
                if (!d._loaded) return d.on("play",
                function() {
                    d.volume(b, c)
                }),
                d;
                var e = c ? d._nodeById(c) : d._activeNode();
                e && (d._webAudio ? e.gain.value = b: e.volume = b * t.volume());
                return d
            }
            return d._volume
        },
        loop: function(b) {
            return "boolean" === typeof b ? (this._loop = b, this) : this._loop
        },
        sprite: function(b) {
            return "object" === typeof b ? (this._sprite = b, this) : this._sprite
        },
        pos: function(b, d) {
            var e = this;
            if (!e._loaded) return e.on("load",
            function() {
                e.pos(b)
            }),
            "number" === typeof b ? e: e._pos || 0;
            b = parseFloat(b);
            var f = d ? e._nodeById(d) : e._activeNode();
            if (f) return 0 <= b ? (e.pause(d), f._pos = b, e.play(f._sprite, d), e) : e._webAudio ? f._pos + (c.currentTime - e._playStart) : f.currentTime;
            if (0 <= b) return e;
            for (f = 0; f < e._audioNode.length; f++) if (e._audioNode[f].paused && 4 === e._audioNode[f].readyState) return e._webAudio ? e._audioNode[f]._pos: e._audioNode[f].currentTime
        },
        pos3d: function(b, c, d, e) {
            var f = this;
            c = "undefined" === typeof c || !c ? 0 : c;
            d = "undefined" === typeof d || !d ? -0.5 : d;
            if (!f._loaded) return f.on("play",
            function() {
                f.pos3d(b, c, d, e)
            }),
            f;
            if (0 <= b || 0 > b) {
                if (f._webAudio) {
                    var g = e ? f._nodeById(e) : f._activeNode();
                    g && (f._pos3d = [b, c, d], g.panner.setPosition(b, c, d))
                }
            } else return f._pos3d;
            return f
        },
        fade: function(b, c, d, e, f) {
            var g = this,
            m = Math.abs(b - c),
            p = b > c ? "down": "up",
            m = m / 0.01,
            q = d / m;
            if (!g._loaded) return g.on("load",
            function() {
                g.fade(b, c, d, e, f)
            }),
            g;
            g.volume(b, f);
            for (var r = 1; r <= m; r++)(function() {
                var b = Math.round(1E3 * (g._volume + ("up" === p ? 0.01 : -0.01) * r)) / 1E3;
                setTimeout(function() {
                    g.volume(b, f);
                    b === c && e && e()
                },
                q * r)
            })()
        },
        fadeIn: function(b, c, d) {
            return this.volume(0).play().fade(0, b, c, d)
        },
        fadeOut: function(b, c, d, e) {
            var f = this;
            return f.fade(f._volume, b, c,
            function() {
                d && d();
                f.pause(e);
                f.on("end")
            },
            e)
        },
        _nodeById: function(b) {
            for (var c = this._audioNode[0], d = 0; d < this._audioNode.length; d++) if (this._audioNode[d].id === b) {
                c = this._audioNode[d];
                break
            }
            return c
        },
        _activeNode: function() {
            for (var b = null,
            c = 0; c < this._audioNode.length; c++) if (!this._audioNode[c].paused) {
                b = this._audioNode[c];
                break
            }
            this._drainPool();
            return b
        },
        _inactiveNode: function(b) {
            for (var c = null,
            d = 0; d < this._audioNode.length; d++) if (this._audioNode[d].paused && 4 === this._audioNode[d].readyState) {
                b(this._audioNode[d]);
                c = !0;
                break
            }
            this._drainPool();
            if (!c) {
                var e;
                this._webAudio ? (e = this._setupAudioNode(), b(e)) : (this.load(), e = this._audioNode[this._audioNode.length - 1], e.addEventListener("loadedmetadata",
                function() {
                    b(e)
                }))
            }
        },
        _drainPool: function() {
            var b = 0,
            c;
            for (c = 0; c < this._audioNode.length; c++) this._audioNode[c].paused && b++;
            for (c = this._audioNode.length - 1; 0 <= c && !(5 >= b); c--) this._audioNode[c].paused && (this._webAudio && this._audioNode[c].disconnect(0), b--, this._audioNode.splice(c, 1))
        },
        _clearEndTimer: function(b) {
            b = this._onendTimer.indexOf(b);
            b = 0 <= b ? b: 0;
            this._onendTimer[b] && (clearTimeout(this._onendTimer[b]), this._onendTimer.splice(b, 1))
        },
        _setupAudioNode: function() {
            var b = this._audioNode,
            d = this._audioNode.length;
            b[d] = "undefined" === typeof c.createGain ? c.createGainNode() : c.createGain();
            b[d].gain.value = this._volume;
            b[d].paused = !0;
            b[d]._pos = 0;
            b[d].readyState = 4;
            b[d].connect(g);
            b[d].panner = c.createPanner();
            b[d].panner.setPosition(this._pos3d[0], this._pos3d[1], this._pos3d[2]);
            b[d].panner.connect(b[d]);
            return b[d]
        },
        on: function(b, c) {
            var d = this["_on" + b];
            if ("function" === typeof c) d.push(c);
            else for (var e = 0; e < d.length; e++) c ? d[e].call(this, c) : d[e].call(this);
            return this
        },
        off: function(b, c) {
            for (var d = this["_on" + b], e = c.toString(), f = 0; f < d.length; f++) if (e === d[f].toString()) {
                d.splice(f, 1);
                break
            }
            return this
        },
        unload: function() {
            for (var c = this._audioNode,
            d = 0; d < this._audioNode.length; d++) c[d].paused || this.stop(c[d].id),
            this._webAudio ? c[d].disconnect(0) : c[d].src = "";
            c = t._howls.indexOf(this);
            null !== c && 0 <= c && t._howls.splice(c, 1);
            delete b[this._src]
        }
    };
    if (d) var q = function(b, c) {
        b._duration = c ? c.duration: b._duration;
        0 === Object.getOwnPropertyNames(b._sprite).length && (b._sprite = {
            _default: [0, 1E3 * b._duration]
        });
        b._loaded || (b._loaded = !0, b.on("load"));
        b._autoplay && b.play()
    };
    "function" === typeof define && define.amd && define(function() {
        return {
            Howler: t,
            Howl: r
        }
    });
    "undefined" !== typeof exports && (exports.Howler = t, exports.Howl = r);
    window.Howler = t;
    window.Howl = r
})(); (function(b) {
    Number.prototype.map = function(b, c, d, e) {
        return d + (e - d) * ((this - b) / (c - b))
    };
    Number.prototype.limit = function(b, c) {
        return Math.min(c, Math.max(b, this))
    };
    Number.prototype.round = function(b) {
        b = Math.pow(10, b || 0);
        return Math.round(this * b) / b
    };
    Number.prototype.floor = function() {
        return Math.floor(this)
    };
    Number.prototype.ceil = function() {
        return Math.ceil(this)
    };
    Number.prototype.toInt = function() {
        return this | 0
    };
    Number.prototype.toRad = function() {
        return this / 180 * Math.PI
    };
    Number.prototype.toDeg = function() {
        return 180 * this / Math.PI
    };
    Array.prototype.erase = function(b) {
        for (var c = this.length; c--;) this[c] === b && this.splice(c, 1);
        return this
    };
    Array.prototype.random = function() {
        return this[Math.floor(Math.random() * this.length)]
    };
    Function.prototype.bind = Function.prototype.bind ||
    function(b) {
        var c = this;
        return function() {
            var d = Array.prototype.slice.call(arguments);
            return c.apply(b || null, d)
        }
    };
    b.ig = {
        game: null,
        debug: null,
        version: "1.20",
        global: b,
        modules: {},
        resources: [],
        ready: !1,
        baked: !1,
        nocache: "",
        ua: {},
        prefix: b.ImpactPrefix || "",
        lib: "lib/",
        _current: null,
        _loadQueue: [],
        _waitForOnload: 0,
        $: function(b) {
            return "#" == b.charAt(0) ? document.getElementById(b.substr(1)) : document.getElementsByTagName(b)
        },
        $new: function(b) {
            return document.createElement(b)
        },
        copy: function(b) {
            if (!b || "object" != typeof b || b instanceof HTMLElement || b instanceof ig.Class) return b;
            if (b instanceof Array) for (var c = [], d = 0, e = b.length; d < e; d++) c[d] = ig.copy(b[d]);
            else for (d in c = {},
            b) c[d] = ig.copy(b[d]);
            return c
        },
        merge: function(b, c) {
            for (var d in c) {
                var e = c[d];
                if ("object" != typeof e || e instanceof HTMLElement || e instanceof ig.Class) b[d] = e;
                else {
                    if (!b[d] || "object" != typeof b[d]) b[d] = e instanceof Array ? [] : {};
                    ig.merge(b[d], e)
                }
            }
            return b
        },
        ksort: function(b) {
            if (!b || "object" != typeof b) return [];
            var c = [],
            d = [],
            e;
            for (e in b) c.push(e);
            c.sort();
            for (e = 0; e < c.length; e++) d.push(b[c[e]]);
            return d
        },
        setVendorAttribute: function(b, c, d) {
            var e = c.charAt(0).toUpperCase() + c.substr(1);
            b[c] = b["ms" + e] = b["moz" + e] = b["webkit" + e] = b["o" + e] = d
        },
        getVendorAttribute: function(b, c) {
            var d = c.charAt(0).toUpperCase() + c.substr(1);
            return b[c] || b["ms" + d] || b["moz" + d] || b["webkit" + d] || b["o" + d]
        },
        normalizeVendorAttribute: function(b, c) {
            var d = ig.getVendorAttribute(b, c); ! b[c] && d && (b[c] = d)
        },
        getImagePixels: function(b, c, d, e, f) {
            var g = ig.$new("canvas");
            g.width = b.width;
            g.height = b.height;
            var m = g.getContext("2d");
            ig.System.SCALE.CRISP(g, m);
            var t = ig.getVendorAttribute(m, "backingStorePixelRatio") || 1;
            ig.normalizeVendorAttribute(m, "getImageDataHD");
            var z = b.width / t,
            D = b.height / t;
            g.width = Math.ceil(z);
            g.height = Math.ceil(D);
            m.drawImage(b, 0, 0, z, D);
            return 1 === t ? m.getImageData(c, d, e, f) : m.getImageDataHD(c, d, e, f)
        },
        module: function(b) {
            if (ig._current) throw "Module '" + ig._current.name + "' defines nothing";
            if (ig.modules[b] && ig.modules[b].body) throw "Module '" + b + "' is already defined";
            ig._current = {
                name: b,
                requires: [],
                loaded: !1,
                body: null
            };
            ig.modules[b] = ig._current;
            ig._loadQueue.push(ig._current);
            return ig
        },
        requires: function() {
            ig._current.requires = Array.prototype.slice.call(arguments);
            return ig
        },
        defines: function(b) {
            ig._current.body = b;
            ig._current = null;
            ig._initDOMReady()
        },
        addResource: function(b) {
            ig.resources.push(b)
        },
        setNocache: function(b) {
            ig.nocache = b ? "?" + Date.now() : ""
        },
        log: function() {},
        assert: function() {},
        show: function() {},
        mark: function() {},
        _loadScript: function(b, c) {
            ig.modules[b] = {
                name: b,
                requires: [],
                loaded: !1,
                body: null
            };
            ig._waitForOnload++;
            var d = ig.prefix + ig.lib + b.replace(/\./g, "/") + ".js" + ig.nocache,
            e = ig.$new("script");
            e.type = "text/javascript";
            e.src = d;
            e.onload = function() {
                ig._waitForOnload--;
                ig._execModules()
            };
            e.onerror = function() {
                throw "Failed to load module " + b + " at " + d + " required from " + c;
            };
            ig.$("head")[0].appendChild(e)
        },
        _execModules: function() {
            for (var b = !1,
            c = 0; c < ig._loadQueue.length; c++) {
                for (var d = ig._loadQueue[c], e = !0, f = 0; f < d.requires.length; f++) {
                    var g = d.requires[f];
                    ig.modules[g] ? ig.modules[g].loaded || (e = !1) : (e = !1, ig._loadScript(g, d.name))
                }
                e && d.body && (ig._loadQueue.splice(c, 1), d.loaded = !0, d.body(), b = !0, c--)
            }
            if (b) ig._execModules();
            else if (!ig.baked && 0 == ig._waitForOnload && 0 != ig._loadQueue.length) {
                b = [];
                for (c = 0; c < ig._loadQueue.length; c++) {
                    e = [];
                    g = ig._loadQueue[c].requires;
                    for (f = 0; f < g.length; f++) d = ig.modules[g[f]],
                    (!d || !d.loaded) && e.push(g[f]);
                    b.push(ig._loadQueue[c].name + " (requires: " + e.join(", ") + ")")
                }
                throw "Unresolved (circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules:\n" + b.join("\n");
            }
        },
        _DOMReady: function() {
            if (!ig.modules["dom.ready"].loaded) {
                if (!document.body) return setTimeout(ig._DOMReady, 13);
                ig.modules["dom.ready"].loaded = !0;
                ig._waitForOnload--;
                ig._execModules()
            }
            return 0
        },
        _boot: function() {
            document.location.href.match(/\?nocache/) && ig.setNocache(!0);
            ig.ua.pixelRatio = b.devicePixelRatio || 1;
            ig.ua.viewport = {
                width: b.innerWidth,
                height: b.innerHeight
            };
            ig.ua.screen = {
                width: b.screen.availWidth * ig.ua.pixelRatio,
                height: b.screen.availHeight * ig.ua.pixelRatio
            };
            ig.ua.iPhone = /iPhone/i.test(navigator.userAgent);
            ig.ua.iPhone4 = ig.ua.iPhone && 2 == ig.ua.pixelRatio;
            ig.ua.iPad = /iPad/i.test(navigator.userAgent);
            ig.ua.android = /android/i.test(navigator.userAgent);
            ig.ua.is_uiwebview = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
            ig.ua.is_safari_or_uiwebview = /(iPhone|iPod|iPad).*AppleWebKit/i.test(navigator.userAgent);
            ig.ua.iOS = ig.ua.iPhone || ig.ua.iPad;
            ig.ua.iOS6_tag = /OS 6_/i.test(navigator.userAgent);
            ig.ua.iOS6 = (ig.ua.iPhone || ig.ua.iPad) && ig.ua.iOS6_tag;
            ig.ua.iOSgt5 = ig.ua.iOS && 5 < parseInt(navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/)[1]);
            ig.ua.HTCONE = /HTC_One/i.test(navigator.userAgent);
            ig.ua.winPhone = /Windows Phone/i.test(navigator.userAgent);
            ig.ua.Kindle = /Silk/i.test(navigator.userAgent);
            ig.ua.touchDevice = "ontouchstart" in b || b.navigator.msMaxTouchPoints;
            ig.ua.mobile = ig.ua.iOS || ig.ua.android || ig.ua.iOS6 || ig.ua.winPhone || ig.ua.Kindle || /mobile/i.test(navigator.userAgent)
        },
        _initDOMReady: function() {
            ig.modules["dom.ready"] ? ig._execModules() : (ig._boot(), ig.modules["dom.ready"] = {
                requires: [],
                loaded: !1,
                body: null
            },
            ig._waitForOnload++, "complete" === document.readyState ? ig._DOMReady() : (document.addEventListener("DOMContentLoaded", ig._DOMReady, !1), b.addEventListener("load", ig._DOMReady, !1)))
        }
    };
    for (var c = ["ms", "moz", "webkit", "o"], d = 0; d < c.length && !b.requestAnimationFrame; d++) b.requestAnimationFrame = b[c[d] + "RequestAnimationFrame"];
    if (b.requestAnimationFrame) {
        var e = 1,
        f = {};
        b.ig.setAnimation = function(c, d) {
            var g = e++;
            f[g] = !0;
            var m = function() {
                f[g] && (b.requestAnimationFrame(m, d), c())
            };
            b.requestAnimationFrame(m, d);
            return g
        };
        b.ig.clearAnimation = function(b) {
            delete f[b]
        }
    } else b.ig.setAnimation = function(c) {
        return b.setInterval(c, 1E3 / 60)
    },
    b.ig.clearAnimation = function(c) {
        b.clearInterval(c)
    };
    var g = !1,
    m = /xyz/.test(function() {
        xyz
    }) ? /\bparent\b/: /.*/;
    b.ig.Class = function() {};
    var t = function(b) {
        var c = this.prototype,
        d = {},
        e;
        for (e in b)"function" == typeof b[e] && "function" == typeof c[e] && m.test(b[e]) ? (d[e] = c[e], c[e] = function(b, c) {
            return function() {
                var e = this.parent;
                this.parent = d[b];
                var f = c.apply(this, arguments);
                this.parent = e;
                return f
            }
        } (e, b[e])) : c[e] = b[e]
    };
    b.ig.Class.extend = function(c) {
        function d() {
            if (!g) {
                if (this.staticInstantiate) {
                    var b = this.staticInstantiate.apply(this, arguments);
                    if (b) return b
                }
                for (var c in this)"object" == typeof this[c] && (this[c] = ig.copy(this[c]));
                this.init && this.init.apply(this, arguments)
            }
            return this
        }
        var e = this.prototype;
        g = !0;
        var f = new this;
        g = !1;
        for (var s in c) f[s] = "function" == typeof c[s] && "function" == typeof e[s] && m.test(c[s]) ?
        function(b, c) {
            return function() {
                var d = this.parent;
                this.parent = e[b];
                var f = c.apply(this, arguments);
                this.parent = d;
                return f
            }
        } (s, c[s]) : c[s];
        d.prototype = f;
        d.constructor = d;
        d.extend = b.ig.Class.extend;
        d.inject = t;
        return d
    }
})(window);
ig.baked = !0;
ig.module("impact.image").defines(function() {
    ig.Image = ig.Class.extend({
        data: null,
        width: 0,
        height: 0,
        loaded: !1,
        failed: !1,
        loadCallback: null,
        path: "",
        staticInstantiate: function(b) {
            return ig.Image.cache[b] || null
        },
        init: function(b) {
            this.path = b;
            this.load()
        },
        load: function(b) {
            this.loaded ? b && b(this.path, !0) : (!this.loaded && ig.ready ? (this.loadCallback = b || null, this.data = new Image, this.data.onload = this.onload.bind(this), this.data.onerror = this.onerror.bind(this), this.data.src = ig.prefix + this.path + ig.nocache) : ig.addResource(this), ig.Image.cache[this.path] = this)
        },
        reload: function() {
            this.loaded = !1;
            this.data = new Image;
            this.data.onload = this.onload.bind(this);
            this.data.src = this.path + "?" + Date.now()
        },
        onload: function() {
            this.width = this.data.width;
            this.height = this.data.height;
            this.loaded = !0;
            1 != ig.system.scale && this.resize(ig.system.scale);
            this.loadCallback && this.loadCallback(this.path, !0)
        },
        onerror: function() {
            this.failed = !0;
            this.loadCallback && this.loadCallback(this.path, !1)
        },
        resize: function(b) {
            var c = this.width * b,
            d = this.height * b,
            e = ig.$new("canvas");
            e.width = this.width;
            e.height = this.height;
            e = e.getContext("2d");
            e.drawImage(this.data, 0, 0, this.width, this.height, 0, 0, this.width, this.height);
            var e = e.getImageData(0, 0, this.width, this.height),
            f = ig.$new("canvas");
            f.width = c;
            f.height = d;
            for (var g = f.getContext("2d"), m = g.getImageData(0, 0, c, d), t = 0; t < d; t++) for (var p = 0; p < c; p++) {
                var r = 4 * (Math.floor(t / b) * this.width + Math.floor(p / b)),
                q = 4 * (t * c + p);
                m.data[q] = e.data[r];
                m.data[q + 1] = e.data[r + 1];
                m.data[q + 2] = e.data[r + 2];
                m.data[q + 3] = e.data[r + 3]
            }
            g.putImageData(m, 0, 0);
            this.data = f
        },
        draw: function(b, c, d, e, f, g) {
            if (this.loaded) {
                var m = ig.system.scale;
                f = (f ? f: this.width) * m;
                g = (g ? g: this.height) * m;
                ig.system.context.drawImage(this.data, d ? d * m: 0, e ? e * m: 0, f, g, ig.system.getDrawPos(b), ig.system.getDrawPos(c), f, g);
                ig.Image.drawCount++
            }
        },
        drawTile: function(b, c, d, e, f, g, m) {
            f = f ? f: e;
            if (this.loaded && !(e > this.width || f > this.height)) {
                var t = ig.system.scale,
                p = Math.floor(e * t),
                r = Math.floor(f * t),
                q = g ? -1 : 1,
                n = m ? -1 : 1;
                if (g || m) ig.system.context.save(),
                ig.system.context.scale(q, n);
                ig.system.context.drawImage(this.data, Math.floor(d * e) % this.width * t, Math.floor(d * e / this.width) * f * t, p, r, ig.system.getDrawPos(b) * q - (g ? p: 0), ig.system.getDrawPos(c) * n - (m ? r: 0), p, r); (g || m) && ig.system.context.restore();
                ig.Image.drawCount++
            }
        }
    });
    ig.Image.drawCount = 0;
    ig.Image.cache = {};
    ig.Image.reloadCache = function() {
        for (var b in ig.Image.cache) ig.Image.cache[b].reload()
    }
});
ig.baked = !0;
ig.module("impact.font").requires("impact.image").defines(function() {
    ig.Font = ig.Image.extend({
        widthMap: [],
        indices: [],
        firstChar: 32,
        alpha: 1,
        letterSpacing: 1,
        lineSpacing: 0,
        onload: function(b) {
            this._loadMetrics(this.data);
            this.parent(b)
        },
        widthForString: function(b) {
            if ( - 1 !== b.indexOf("\n")) {
                b = b.split("\n");
                for (var c = 0,
                d = 0; d < b.length; d++) c = Math.max(c, this._widthForLine(b[d]));
                return c
            }
            return this._widthForLine(b)
        },
        _widthForLine: function(b) {
            for (var c = 0,
            d = 0; d < b.length; d++) c += this.widthMap[b.charCodeAt(d) - this.firstChar] + this.letterSpacing;
            return c
        },
        heightForString: function(b) {
            return b.split("\n").length * (this.height + this.lineSpacing)
        },
        draw: function(b, c, d, e) {
            "string" != typeof b && (b = b.toString());
            if ( - 1 !== b.indexOf("\n")) {
                b = b.split("\n");
                for (var f = this.height + this.lineSpacing,
                g = 0; g < b.length; g++) this.draw(b[g], c, d + g * f, e)
            } else {
                if (e == ig.Font.ALIGN.RIGHT || e == ig.Font.ALIGN.CENTER) g = this._widthForLine(b),
                c -= e == ig.Font.ALIGN.CENTER ? g / 2 : g;
                1 !== this.alpha && (ig.system.context.globalAlpha = this.alpha);
                for (g = 0; g < b.length; g++) e = b.charCodeAt(g),
                c += this._drawChar(e - this.firstChar, c, d);
                1 !== this.alpha && (ig.system.context.globalAlpha = 1);
                ig.Image.drawCount += b.length
            }
        },
        _drawChar: function(b, c, d) {
            if (!this.loaded || 0 > b || b >= this.indices.length) return 0;
            var e = ig.system.scale,
            f = this.widthMap[b] * e,
            g = (this.height - 2) * e;
            ig.system.context.drawImage(this.data, this.indices[b] * e, 0, f, g, ig.system.getDrawPos(c), ig.system.getDrawPos(d), f, g);
            return this.widthMap[b] + this.letterSpacing
        },
        _loadMetrics: function(b) {
            this.height = b.height - 1;
            this.widthMap = [];
            this.indices = [];
            for (var c = ig.getImagePixels(b, 0, b.height - 1, b.width, 1), d = 0, e = 0, f = 0; f < b.width; f++) {
                var g = 4 * f + 3;
                0 != c.data[g] ? e++:0 == c.data[g] && e && (this.widthMap.push(e), this.indices.push(f - e), d++, e = 0)
            }
            this.widthMap.push(e);
            this.indices.push(f - e)
        }
    });
    ig.Font.ALIGN = {
        LEFT: 0,
        RIGHT: 1,
        CENTER: 2
    }
});
ig.baked = !0;
ig.module("impact.sound").defines(function() {
    ig.SoundManager = ig.Class.extend({
        clips: {},
        volume: 1,
        format: null,
        init: function() {
            for (var b = new Audio,
            c = 0; c < ig.Sound.use.length; c++) {
                var d = ig.Sound.use[c];
                if (b.canPlayType(d.mime)) {
                    this.format = d;
                    break
                }
            }
            this.format || (ig.Sound.enabled = !1)
        },
        load: function(b, c, d) {
            var e = ig.prefix + b.replace(/[^\.]+$/, this.format.ext) + ig.nocache;
            if (this.clips[b]) {
                if (c && this.clips[b].length < ig.Sound.channels) for (c = this.clips[b].length; c < ig.Sound.channels; c++) {
                    var f = new Audio(e);
                    f.load();
                    this.clips[b].push(f)
                }
                return this.clips[b][0]
            }
            var g = new Audio(e);
            d && (g.addEventListener("canplaythrough",
            function t(c) {
                g.removeEventListener("canplaythrough", t, !1);
                d(b, !0, c)
            },
            !1), g.addEventListener("error",
            function(c) {
                d(b, !0, c)
            },
            !1));
            g.preload = "auto";
            g.load();
            this.clips[b] = [g];
            if (c) for (c = 1; c < ig.Sound.channels; c++) f = new Audio(e),
            f.load(),
            this.clips[b].push(f);
            return g
        },
        get: function(b) {
            b = this.clips[b];
            for (var c = 0,
            d; d = b[c++];) if (d.paused || d.ended) return d.ended && (d.currentTime = 0),
            d;
            b[0].pause();
            b[0].currentTime = 0;
            return b[0]
        }
    });
    ig.Music = ig.Class.extend({
        tracks: [],
        namedTracks: {},
        currentTrack: null,
        currentIndex: 0,
        random: !1,
        _volume: 1,
        _loop: !1,
        _fadeInterval: 0,
        _fadeTimer: null,
        _endedCallbackBound: null,
        init: function() {
            this._endedCallbackBound = this._endedCallback.bind(this);
            Object.defineProperty ? (Object.defineProperty(this, "volume", {
                get: this.getVolume.bind(this),
                set: this.setVolume.bind(this)
            }), Object.defineProperty(this, "loop", {
                get: this.getLooping.bind(this),
                set: this.setLooping.bind(this)
            })) : this.__defineGetter__ && (this.__defineGetter__("volume", this.getVolume.bind(this)), this.__defineSetter__("volume", this.setVolume.bind(this)), this.__defineGetter__("loop", this.getLooping.bind(this)), this.__defineSetter__("loop", this.setLooping.bind(this)))
        },
        add: function(b, c) {
            if (ig.Sound.enabled) {
                var d = ig.soundManager.load(b instanceof ig.Sound ? b.path: b, !1);
                d.loop = this._loop;
                d.volume = this._volume;
                d.addEventListener("ended", this._endedCallbackBound, !1);
                this.tracks.push(d);
                c && (this.namedTracks[c] = d);
                this.currentTrack || (this.currentTrack = d)
            }
        },
        next: function() {
            this.tracks.length && (this.stop(), this.currentIndex = this.random ? Math.floor(Math.random() * this.tracks.length) : (this.currentIndex + 1) % this.tracks.length, this.currentTrack = this.tracks[this.currentIndex], this.play())
        },
        pause: function() {
            this.currentTrack && this.currentTrack.pause()
        },
        stop: function() {
            if (this.currentTrack) {
                this.currentTrack.pause();
                try {
                    this.currentTrack.currentTime = 0
                } catch(b) {
                    console.log(b)
                }
            }
        },
        play: function(b) {
            if (b && this.namedTracks[b]) b = this.namedTracks[b],
            b != this.currentTrack && (this.stop(), this.currentTrack = b);
            else if (!this.currentTrack) return;
            this.currentTrack.play()
        },
        getLooping: function() {
            return this._loop
        },
        setLooping: function(b) {
            this._loop = b;
            for (var c in this.tracks) this.tracks[c].loop = b
        },
        getVolume: function() {
            return this._volume
        },
        setVolume: function(b) {
            this._volume = b.limit(0, 1);
            for (var c in this.tracks) this.tracks[c].volume = this._volume
        },
        fadeOut: function(b) {
            this.currentTrack && (clearInterval(this._fadeInterval), this.fadeTimer = new ig.Timer(b), this._fadeInterval = setInterval(this._fadeStep.bind(this), 50))
        },
        _fadeStep: function() {
            var b = this.fadeTimer.delta().map( - this.fadeTimer.target, 0, 1, 0).limit(0, 1) * this._volume;
            0.01 >= b ? (this.stop(), this.currentTrack.volume = this._volume, clearInterval(this._fadeInterval)) : this.currentTrack.volume = b
        },
        _endedCallback: function() {
            this._loop ? this.play() : this.next()
        }
    });
    ig.Sound = ig.Class.extend({
        path: "",
        volume: 1,
        currentClip: null,
        multiChannel: !0,
        init: function(b, c) {
            this.path = b;
            this.multiChannel = !1 !== c;
            this.load()
        },
        load: function(b) {
            ig.Sound.enabled ? ig.ready ? ig.soundManager.load(this.path, this.multiChannel, b) : ig.addResource(this) : b && b(this.path, !0)
        },
        play: function() {
            ig.Sound.enabled && (this.currentClip = ig.soundManager.get(this.path), this.currentClip.volume = ig.soundManager.volume * this.volume, this.currentClip.play())
        },
        stop: function() {
            this.currentClip && (this.currentClip.pause(), this.currentClip.currentTime = 0)
        }
    });
    ig.Sound.FORMAT = {
        MP3: {
            ext: "mp3",
            mime: "audio/mpeg"
        },
        M4A: {
            ext: "m4a",
            mime: "audio/mp4; codecs=mp4a"
        },
        OGG: {
            ext: "ogg",
            mime: "audio/ogg; codecs=vorbis"
        },
        WEBM: {
            ext: "webm",
            mime: "audio/webm; codecs=vorbis"
        },
        CAF: {
            ext: "caf",
            mime: "audio/x-caf"
        }
    };
    ig.Sound.use = [ig.Sound.FORMAT.MP3, ig.Sound.FORMAT.OGG];
    ig.Sound.channels = 4;
    ig.Sound.enabled = !0
});
ig.baked = !0;
ig.module("impact.loader").requires("impact.image", "impact.font", "impact.sound").defines(function() {
    ig.Loader = ig.Class.extend({
        resources: [],
        gameClass: null,
        status: 0,
        done: !1,
        _unloaded: [],
        _drawStatus: 0,
        _intervalId: 0,
        _loadCallbackBound: null,
        init: function(b, c) {
            this.gameClass = b;
            this.resources = c;
            this._loadCallbackBound = this._loadCallback.bind(this);
            for (var d = 0; d < this.resources.length; d++) this._unloaded.push(this.resources[d].path)
        },
        load: function() {
            ig.system.clear("#000");
            if (this.resources.length) {
                for (var b = 0; b < this.resources.length; b++) this.loadResource(this.resources[b]);
                this._intervalId = setInterval(this.draw.bind(this), 16)
            } else this.end()
        },
        loadResource: function(b) {
            b.load(this._loadCallbackBound)
        },
        end: function() {
            this.done || (this.done = !0, clearInterval(this._intervalId))
        },
        draw: function() {},
        _loadCallback: function(b, c) {
            if (c) this._unloaded.erase(b);
            else throw "Failed to load resource: " + b;
            this.status = 1 - this._unloaded.length / this.resources.length;
            0 == this._unloaded.length && setTimeout(this.end.bind(this), 250)
        }
    })
});
ig.baked = !0;
ig.module("impact.timer").defines(function() {
    ig.Timer = ig.Class.extend({
        target: 0,
        base: 0,
        last: 0,
        pausedAt: 0,
        init: function(b) {
            this.last = this.base = ig.Timer.time;
            this.target = b || 0
        },
        set: function(b) {
            this.target = b || 0;
            this.base = ig.Timer.time;
            this.pausedAt = 0
        },
        reset: function() {
            this.base = ig.Timer.time;
            this.pausedAt = 0
        },
        tick: function() {
            var b = ig.Timer.time - this.last;
            this.last = ig.Timer.time;
            return this.pausedAt ? 0 : b
        },
        delta: function() {
            return (this.pausedAt || ig.Timer.time) - this.base - this.target
        },
        pause: function() {
            this.pausedAt || (this.pausedAt = ig.Timer.time)
        },
        unpause: function() {
            this.pausedAt && (this.base += ig.Timer.time - this.pausedAt, this.pausedAt = 0)
        }
    });
    ig.Timer._last = 0;
    ig.Timer.time = 0;
    ig.Timer.timeScale = 1;
    ig.Timer.maxStep = 0.05;
    ig.Timer.step = function() {
        var b = Date.now();
        ig.Timer.time += Math.min((b - ig.Timer._last) / 1E3, ig.Timer.maxStep) * ig.Timer.timeScale;
        ig.Timer._last = b
    }
});
ig.baked = !0;
ig.module("impact.system").requires("impact.timer", "impact.image").defines(function() {
    ig.System = ig.Class.extend({
        fps: 30,
        width: 320,
        height: 240,
        realWidth: 320,
        realHeight: 240,
        scale: 1,
        tick: 0,
        animationId: 0,
        newGameClass: null,
        running: !1,
        delegate: null,
        clock: null,
        canvas: null,
        context: null,
        init: function(b, c, d, e, f) {
            this.fps = c;
            this.clock = new ig.Timer;
            this.canvas = ig.$(b);
            this.resize(d, e, f);
            this.context = this.canvas.getContext("2d");
            this.getDrawPos = ig.System.drawMode
        },
        resize: function(b, c, d) {
            this.width = b;
            this.height = c;
            this.scale = d || this.scale;
            this.realWidth = this.width * this.scale;
            this.realHeight = this.height * this.scale;
            this.canvas.width = this.realWidth;
            this.canvas.height = this.realHeight
        },
        setGame: function(b) {
            this.running ? this.newGameClass = b: this.setGameNow(b)
        },
        setGameNow: function(b) {
            ig.game = new b;
            ig.system.setDelegate(ig.game)
        },
        setDelegate: function(b) {
            if ("function" == typeof b.run) this.delegate = b,
            this.startRunLoop();
            else throw "System.setDelegate: No run() function in object";
        },
        stopRunLoop: function() {
            ig.clearAnimation(this.animationId);
            this.running = !1
        },
        startRunLoop: function() {
            this.stopRunLoop();
            this.animationId = ig.setAnimation(this.run.bind(this), this.canvas);
            this.running = !0
        },
        clear: function(b) {
            this.context.fillStyle = b;
            this.context.fillRect(0, 0, this.realWidth, this.realHeight)
        },
        run: function() {
            ig.Timer.step();
            this.tick = this.clock.tick();
            this.delegate.run();
            ig.input.clearPressed();
            this.newGameClass && (this.setGameNow(this.newGameClass), this.newGameClass = null)
        },
        getDrawPos: null
    });
    ig.System.DRAW = {
        AUTHENTIC: function(b) {
            return Math.round(b) * this.scale
        },
        SMOOTH: function(b) {
            return Math.round(b * this.scale)
        },
        SUBPIXEL: function(b) {
            return b * this.scale
        }
    };
    ig.System.drawMode = ig.System.DRAW.SMOOTH;
    ig.System.SCALE = {
        CRISP: function(b, c) {
            ig.setVendorAttribute(c, "imageSmoothingEnabled", !1);
            b.style.imageRendering = "-moz-crisp-edges";
            b.style.imageRendering = "-o-crisp-edges";
            b.style.imageRendering = "-webkit-optimize-contrast";
            b.style.imageRendering = "crisp-edges";
            b.style.msInterpolationMode = "nearest-neighbor"
        },
        SMOOTH: function(b, c) {
            ig.setVendorAttribute(c, "imageSmoothingEnabled", !0);
            b.style.imageRendering = "";
            b.style.msInterpolationMode = ""
        }
    };
    ig.System.scaleMode = ig.System.SCALE.SMOOTH
});
ig.baked = !0;
ig.module("impact.input").defines(function() {
    ig.KEY = {
        MOUSE1: -1,
        MOUSE2: -3,
        MWHEEL_UP: -4,
        MWHEEL_DOWN: -5,
        BACKSPACE: 8,
        TAB: 9,
        ENTER: 13,
        PAUSE: 19,
        CAPS: 20,
        ESC: 27,
        SPACE: 32,
        PAGE_UP: 33,
        PAGE_DOWN: 34,
        END: 35,
        HOME: 36,
        LEFT_ARROW: 37,
        UP_ARROW: 38,
        RIGHT_ARROW: 39,
        DOWN_ARROW: 40,
        INSERT: 45,
        DELETE: 46,
        _0: 48,
        _1: 49,
        _2: 50,
        _3: 51,
        _4: 52,
        _5: 53,
        _6: 54,
        _7: 55,
        _8: 56,
        _9: 57,
        A: 65,
        B: 66,
        C: 67,
        D: 68,
        E: 69,
        F: 70,
        G: 71,
        H: 72,
        I: 73,
        J: 74,
        K: 75,
        L: 76,
        M: 77,
        N: 78,
        O: 79,
        P: 80,
        Q: 81,
        R: 82,
        S: 83,
        T: 84,
        U: 85,
        V: 86,
        W: 87,
        X: 88,
        Y: 89,
        Z: 90,
        NUMPAD_0: 96,
        NUMPAD_1: 97,
        NUMPAD_2: 98,
        NUMPAD_3: 99,
        NUMPAD_4: 100,
        NUMPAD_5: 101,
        NUMPAD_6: 102,
        NUMPAD_7: 103,
        NUMPAD_8: 104,
        NUMPAD_9: 105,
        MULTIPLY: 106,
        ADD: 107,
        SUBSTRACT: 109,
        DECIMAL: 110,
        DIVIDE: 111,
        F1: 112,
        F2: 113,
        F3: 114,
        F4: 115,
        F5: 116,
        F6: 117,
        F7: 118,
        F8: 119,
        F9: 120,
        F10: 121,
        F11: 122,
        F12: 123,
        SHIFT: 16,
        CTRL: 17,
        ALT: 18,
        PLUS: 187,
        COMMA: 188,
        MINUS: 189,
        PERIOD: 190
    };
    ig.Input = ig.Class.extend({
        bindings: {},
        actions: {},
        presses: {},
        locks: {},
        delayedKeyup: {},
        isUsingMouse: !1,
        isUsingKeyboard: !1,
        isUsingAccelerometer: !1,
        mouse: {
            x: 0,
            y: 0
        },
        accel: {
            x: 0,
            y: 0,
            z: 0
        },
        initMouse: function() {
            if (!this.isUsingMouse) {
                this.isUsingMouse = !0;
                var b = this.mousewheel.bind(this);
                ig.system.canvas.addEventListener("mousewheel", b, !1);
                ig.system.canvas.addEventListener("DOMMouseScroll", b, !1);
                ig.system.canvas.addEventListener("contextmenu", this.contextmenu.bind(this), !1);
                ig.system.canvas.addEventListener("mousedown", this.keydown.bind(this), !1);
                ig.system.canvas.addEventListener("mouseup", this.keyup.bind(this), !1);
                ig.system.canvas.addEventListener("mousemove", this.mousemove.bind(this), !1);
                ig.ua.touchDevice && (ig.system.canvas.addEventListener("touchstart", this.keydown.bind(this), !1), ig.system.canvas.addEventListener("touchend", this.keyup.bind(this), !1), ig.system.canvas.addEventListener("touchmove", this.mousemove.bind(this), !1), ig.system.canvas.addEventListener("MSPointerDown", this.keydown.bind(this), !1), ig.system.canvas.addEventListener("MSPointerUp", this.keyup.bind(this), !1), ig.system.canvas.addEventListener("MSPointerMove", this.mousemove.bind(this), !1), ig.system.canvas.style.msTouchAction = "none")
            }
        },
        initKeyboard: function() {
            this.isUsingKeyboard || (this.isUsingKeyboard = !0, window.addEventListener("keydown", this.keydown.bind(this), !1), window.addEventListener("keyup", this.keyup.bind(this), !1))
        },
        initAccelerometer: function() {
            this.isUsingAccelerometer || window.addEventListener("devicemotion", this.devicemotion.bind(this), !1)
        },
        mousewheel: function(b) {
            var c = this.bindings[0 < (b.wheelDelta ? b.wheelDelta: -1 * b.detail) ? ig.KEY.MWHEEL_UP: ig.KEY.MWHEEL_DOWN];
            c && (this.actions[c] = !0, this.presses[c] = !0, this.delayedKeyup[c] = !0, b.stopPropagation(), b.preventDefault())
        },
        mousemove: function(b) {
            for (var c = ig.system.canvas,
            d = 0,
            e = 0; null != c;) d += c.offsetLeft,
            e += c.offsetTop,
            c = c.offsetParent;
            var c = b.pageX,
            f = b.pageY;
            b.touches && (c = b.touches[0].clientX, f = b.touches[0].clientY);
            this.mouse.x = (c - d) / ig.system.scale;
            this.mouse.y = (f - e) / ig.system.scale
        },
        contextmenu: function(b) {
            this.bindings[ig.KEY.MOUSE2] && (b.stopPropagation(), b.preventDefault())
        },
        keydown: function(b) {
            if ("text" != b.target.type) {
                var c = "keydown" == b.type ? b.keyCode: 2 == b.button ? ig.KEY.MOUSE2: ig.KEY.MOUSE1; ("touchstart" == b.type || "mousedown" == b.type) && this.mousemove(b);
                if (c = this.bindings[c]) this.actions[c] = !0,
                this.locks[c] || (this.presses[c] = !0, this.locks[c] = !0),
                b.stopPropagation(),
                b.preventDefault()
            }
        },
        keyup: function(b) {
            if ("text" != b.target.type) {
                var c = this.bindings["keyup" == b.type ? b.keyCode: 2 == b.button ? ig.KEY.MOUSE2: ig.KEY.MOUSE1];
                c && (this.delayedKeyup[c] = !0, b.stopPropagation(), b.preventDefault())
            }
        },
        devicemotion: function(b) {
            this.accel = b.accelerationIncludingGravity
        },
        bind: function(b, c) {
            0 > b ? this.initMouse() : 0 < b && this.initKeyboard();
            this.bindings[b] = c
        },
        bindTouch: function(b, c) {
            var d = ig.$(b),
            e = this;
            d.addEventListener("touchstart",
            function(b) {
                e.touchStart(b, c)
            },
            !1);
            d.addEventListener("touchend",
            function(b) {
                e.touchEnd(b, c)
            },
            !1)
        },
        unbind: function(b) {
            this.delayedKeyup[this.bindings[b]] = !0;
            this.bindings[b] = null
        },
        unbindAll: function() {
            this.bindings = {};
            this.actions = {};
            this.presses = {};
            this.locks = {};
            this.delayedKeyup = {}
        },
        state: function(b) {
            return this.actions[b]
        },
        pressed: function(b) {
            return this.presses[b]
        },
        released: function(b) {
            return this.delayedKeyup[b]
        },
        clearPressed: function() {
            for (var b in this.delayedKeyup) this.actions[b] = !1,
            this.locks[b] = !1;
            this.delayedKeyup = {};
            this.presses = {}
        },
        touchStart: function(b, c) {
            this.actions[c] = !0;
            this.presses[c] = !0;
            b.stopPropagation();
            b.preventDefault();
            return ! 1
        },
        touchEnd: function(b, c) {
            this.delayedKeyup[c] = !0;
            b.stopPropagation();
            b.preventDefault();
            return ! 1
        }
    })
});
ig.baked = !0;
ig.module("impact.sound-handler").defines(function() {
    ig.SoundHandler = ig.Class.extend({
        formats: {
            ogg: ".ogg",
            mp3: ".mp3"
        },
        jukebox: null,
        pausePosition: null,
        globalMute: !1,
        forceMuted: !1,
        muted: !1,
        bgmPlaying: !1,
        soundPlaying: !1,
        currentSoundPlaying: null,
        soundBuffer: [],
        voSoundLoaded: [],
        sfxSoundLoaded: [],
        SOUNDID: {},
        voSoundsToLoad: [],
        sfxSoundsToLoad: [{
            name: "staticSound",
            path: "media/audio/play/static"
        },
        {
            name: "openingSound",
            path: "media/audio/opening/opening"
        },
        {
            name: "kittyopeningSound",
            path: "media/audio/opening/kittyopening"
        },
        {
            name: "button",
            path: "media/audio/sfx/button"
        },
        {
            name: "thunder",
            path: "media/audio/sfx/thunder"
        },
        {
            name: "blocked",
            path: "media/audio/sfx/blocked"
        },
        {
            name: "hit",
            path: "media/audio/sfx/hit"
        },
        {
            name: "hitkill",
            path: "media/audio/sfx/hitkill"
        },
        {
            name: "coindrop",
            path: "media/audio/sfx/coindrop"
        }],
        debug: !1,
        init: function() {
            this.initSfx();
            this.setupWindowHandler()
        },
        allVoSoundLoaded: function() {
            if (this.voSoundLoaded.length >= this.voSoundsToLoad.length) {
                this.debug && console.log("Vo ready");
                for (index = 0; index < this.voSoundLoaded.length; index++) this.voSoundLoaded[index].on("end",
                function(b) {
                    b.isPlaying = !1;
                    this.soundBuffer.pop()
                }.bind(this, this.voSoundLoaded[index])),
                this.voSoundLoaded[index].on("play",
                function(b) {
                    b.isPlaying = !0
                }.bind(this, this.voSoundLoaded[index]));
                return ! 0
            }
            return ! 1
        },
        allSfxSoundLoaded: function() {
            return this.sfxSoundLoaded.length >= this.sfxSoundsToLoad.length ? !0 : !1
        },
        stopBackgroundMusic: function() {
            this.jukebox || this.setupJukebox();
            this.jukebox && (this.pausePosition = this.jukebox.player.pause(), this.bgmPlaying = !1)
        },
        playBackgroundMusic: function() {
            this.jukebox || this.setupJukebox();
            this.jukebox && (null != this.pausePosition ? this.jukebox.player.resume(this.pausePosition) : (this.jukebox.player.resume(0), this.jukebox.player.play()), this.bgmPlaying = !0)
        },
        playSound: function(b) {
            if ((b = this[b]) && (!this.forceMuted || !this.muted) && !b.isPlaying) this.soundBuffer.push(b),
            b.play()
        },
        stopAllAndPlaySound: function(b) {
            this.stopAllSounds();
            this.playSound(b)
        },
        stopAllSounds: function() {
            for (index = 0; index < this.soundBuffer.length; index++) this.soundBuffer[index].isPlaying = !1,
            this.soundBuffer.splice(0, 1)[0].stop()
        },
        addSound: function(b, c, d) {
            var e = c + this.formats.ogg;
            c += this.formats.mp3;
            this.SOUNDID[b] = b;
            this[b] = d ? new Howl({
                urls: [e, c],
                onload: d
            }) : new Howl({
                urls: [e, c]
            })
        },
        _muteSounds: function() {
            for (i = 0; i < ig.resources.length; i++) ig.resources[i].multiChannel && ig.resources[i].stop();
            Howler.mute();
            this.debug && console.log("Sounds muted")
        },
        _unMuteSounds: function() {
            Howler.unmute();
            ig.Sound.enabled = !0;
            this.debug && console.log("Sounds can play")
        },
        focusBlurMute: function() {
            this.forceMuted || this.mute()
        },
        focusBlurUnmute: function() {
            this.forceMuted || this.unmute()
        },
        setForceMuted: function(b) {
            this.forceMuted = b
        },
        mute: function() {
            this._muteSounds();
            this.jukebox && (this.jukebox.player.pause(), this.jukebox.player.setVolume(0.01));
            this.muted = !0
        },
        unmute: function() {
            this._unMuteSounds();
            if (this.jukebox && this.bgmPlaying) {
                this.jukebox.player.resume();
                var b = this.musicVolume;
                0 == b && (b = 0.01);
                this.jukebox.player.setVolume(b)
            }
            this.muted = !1
        },
        setupWindowHandler: function() {
            "true" === getQueryVariable("webview") ? ($(window).focus(function() {
                ig.game && ig.game.resumeGame();
                ig.soundHandler && ig.soundHandler.focusBlurUnmute()
            }), $(window).blur(function() {
                ig.game && ig.game.pauseGame();
                ig.soundHandler && ig.soundHandler.focusBlurMute()
            })) : (window.onfocus = function() {
                ig.game && ig.game.resumeGame();
                ig.soundHandler && ig.soundHandler.focusBlurUnmute()
            },
            window.onblur = function() {
                ig.game && ig.game.pauseGame();
                ig.soundHandler && ig.soundHandler.focusBlurMute()
            })
        },
        initSfx: function() {
            for (index = 0; index < this.sfxSoundsToLoad.length; index++) {
                var b = function(b) {
                    this.sfxSoundLoaded.push(this[b])
                }.bind(this, this.sfxSoundsToLoad[index].name);
                this.addSound(this.sfxSoundsToLoad[index].name, this.sfxSoundsToLoad[index].path, b)
            }
        },
        initVoSfx: function() {
            for (index = 0; index < this.voSoundsToLoad.length; index++) {
                var b = function(b) {
                    this.voSoundLoaded.push(this[b])
                }.bind(this, this.voSoundsToLoad[index].name);
                this.addSound(this.voSoundsToLoad[index].name, this.voSoundsToLoad[index].path, b)
            }
        },
        setupDesktopMusic: function() {
            ig.music.add("media/audio/music/bgm.*", "background")
        },
        setupJukebox: function() {
            this.jukebox = new ig.Jukebox;
            this.jukebox.player.setVolume(0.01);
            this.stopBackgroundMusic()
        },
        forceLoopBGM: function() {
            if (this.bgmPlaying && !this.forceMuted && this.jukebox && this.jukebox.player) if (this.jukebox.player.getCurrentTime()) {
                var b = 0.06;
                ig.ua.mobile && (b = 0.06, ig.ua.android && (b = 0.07));
                this.jukebox.player.settings.spritemap.music && this.jukebox.player.settings.spritemap.music.loop ? this.jukebox.player.getCurrentTime() >= this.jukebox.player.settings.spritemap.music.end - b && (this.jukebox.player.pause(), this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start)) : this.jukebox.player.isPlaying && this.jukebox.player.isPlaying.loop ? this.jukebox.player.getCurrentTime() >= this.jukebox.player.isPlaying.end - b && (this.jukebox.player.pause(), this.jukebox.player.resume(this.jukebox.player.isPlaying.start)) : this.jukebox.player.backgroundMusic && this.jukebox.player.backgroundMusic.loop && this.jukebox.player.getCurrentTime() >= this.jukebox.player.backgroundMusic.end - b && (this.jukebox.player.pause(), this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
            } else this.jukebox.player.resume()
        },
        setSfxVolume: function(b) {
            this.sfxVolume = b;
            Howler.volume(this.sfxVolume)
        },
        setMusicVolume: function(b) {
            this.musicVolume = b;
            this.jukebox && (b = this.musicVolume, 0 == b ? (this.jukebox.player.setVolume(0.01), this.bgmPlaying && this.jukebox.player.pause(), this.bgmPlaying = !1) : (this.jukebox.player.setVolume(b), this.bgmPlaying || this.jukebox.player.resume(0), this.bgmPlaying = !0))
        }
    })
});
ig.baked = !0;
ig.module("impact.impact").requires("dom.ready", "impact.loader", "impact.system", "impact.input", "impact.sound", "impact.sound-handler").defines(function() {
    ig.main = function(b, c, d, e, f, g, m) {
        ig.system = new ig.System(b, d, e, f, g || 1);
        ig.input = new ig.Input;
        ig.soundManager = new ig.SoundManager;
        ig.music = new ig.Music;
        ig.ready = !0;
        ig.soundHandler = new ig.SoundHandler; (new(m || ig.Loader)(c, ig.resources)).load()
    }
});
ig.baked = !0;
ig.module("impact.animation").requires("impact.timer", "impact.image").defines(function() {
    ig.AnimationSheet = ig.Class.extend({
        width: 8,
        height: 8,
        image: null,
        init: function(b, c, d) {
            this.width = c;
            this.height = d;
            this.image = new ig.Image(b)
        }
    });
    ig.Animation = ig.Class.extend({
        sheet: null,
        timer: null,
        sequence: [],
        flip: {
            x: !1,
            y: !1
        },
        pivot: {
            x: 0,
            y: 0
        },
        frame: 0,
        tile: 0,
        loopCount: 0,
        alpha: 1,
        angle: 0,
        init: function(b, c, d, e) {
            this.sheet = b;
            this.pivot = {
                x: b.width / 2,
                y: b.height / 2
            };
            this.timer = new ig.Timer;
            this.frameTime = c;
            this.sequence = d;
            this.stop = !!e;
            this.tile = this.sequence[0]
        },
        rewind: function() {
            this.timer.reset();
            this.loopCount = 0;
            this.tile = this.sequence[0];
            return this
        },
        gotoFrame: function(b) {
            this.timer.set(this.frameTime * -b);
            this.update()
        },
        gotoRandomFrame: function() {
            this.gotoFrame(Math.floor(Math.random() * this.sequence.length))
        },
        update: function() {
            var b = Math.floor(this.timer.delta() / this.frameTime);
            this.loopCount = Math.floor(b / this.sequence.length);
            this.frame = this.stop && 0 < this.loopCount ? this.sequence.length - 1 : b % this.sequence.length;
            this.tile = this.sequence[this.frame]
        },
        draw: function(b, c) {
            var d = Math.max(this.sheet.width, this.sheet.height);
            b > ig.system.width || c > ig.system.height || (0 > b + d || 0 > c + d) || (1 != this.alpha && (ig.system.context.globalAlpha = this.alpha), 0 == this.angle ? this.sheet.image.drawTile(b, c, this.tile, this.sheet.width, this.sheet.height, this.flip.x, this.flip.y) : (ig.system.context.save(), ig.system.context.translate(ig.system.getDrawPos(b + this.pivot.x), ig.system.getDrawPos(c + this.pivot.y)), ig.system.context.rotate(this.angle), this.sheet.image.drawTile( - this.pivot.x, -this.pivot.y, this.tile, this.sheet.width, this.sheet.height, this.flip.x, this.flip.y), ig.system.context.restore()), 1 != this.alpha && (ig.system.context.globalAlpha = 1))
        }
    })
});
ig.baked = !0;
ig.module("impact.entity").requires("impact.animation", "impact.impact").defines(function() {
    ig.Entity = ig.Class.extend({
        id: 0,
        settings: {},
        size: {
            x: 16,
            y: 16
        },
        offset: {
            x: 0,
            y: 0
        },
        posMP: {
            x: 0,
            y: 0
        },
        posML: {
            x: 0,
            y: 0
        },
        enableReposition: !1,
        pos: {
            x: 0,
            y: 0
        },
        last: {
            x: 0,
            y: 0
        },
        vel: {
            x: 0,
            y: 0
        },
        accel: {
            x: 0,
            y: 0
        },
        friction: {
            x: 0,
            y: 0
        },
        maxVel: {
            x: 100,
            y: 100
        },
        zIndex: 0,
        gravityFactor: 1,
        standing: !1,
        bounciness: 0,
        minBounceVelocity: 40,
        anims: {},
        animSheet: null,
        currentAnim: null,
        health: 10,
        type: 0,
        checkAgainst: 0,
        collides: 0,
        _killed: !1,
        slopeStanding: {
            min: (44).toRad(),
            max: (136).toRad()
        },
        init: function(b, c, d) {
            this.id = ++ig.Entity._lastId;
            this.pos.x = b;
            this.pos.y = c;
            ig.merge(this, d)
        },
        addAnim: function(b, c, d, e) {
            if (!this.animSheet) throw "No animSheet to add the animation " + b + " to.";
            c = new ig.Animation(this.animSheet, c, d, e);
            this.anims[b] = c;
            this.currentAnim || (this.currentAnim = c);
            return c
        },
        update: function() {
            this.last.x = this.pos.x;
            this.last.y = this.pos.y;
            this.vel.y += ig.game.gravity * ig.system.tick * this.gravityFactor;
            this.vel.x = this.getNewVelocity(this.vel.x, this.accel.x, this.friction.x, this.maxVel.x);
            this.vel.y = this.getNewVelocity(this.vel.y, this.accel.y, this.friction.y, this.maxVel.y);
            var b = ig.game.collisionMap.trace(this.pos.x, this.pos.y, this.vel.x * ig.system.tick, this.vel.y * ig.system.tick, this.size.x, this.size.y);
            this.handleMovementTrace(b);
            this.currentAnim && this.currentAnim.update()
        },
        getNewVelocity: function(b, c, d, e) {
            return c ? (b + c * ig.system.tick).limit( - e, e) : d ? (c = d * ig.system.tick, 0 < b - c ? b - c: 0 > b + c ? b + c: 0) : b.limit( - e, e)
        },
        handleMovementTrace: function(b) {
            this.standing = !1;
            b.collision.y && (0 < this.bounciness && Math.abs(this.vel.y) > this.minBounceVelocity ? this.vel.y *= -this.bounciness: (0 < this.vel.y && (this.standing = !0), this.vel.y = 0));
            b.collision.x && (this.vel.x = 0 < this.bounciness && Math.abs(this.vel.x) > this.minBounceVelocity ? this.vel.x * -this.bounciness: 0);
            if (b.collision.slope) {
                var c = b.collision.slope;
                if (0 < this.bounciness) {
                    var d = this.vel.x * c.nx + this.vel.y * c.ny;
                    this.vel.x = (this.vel.x - 2 * c.nx * d) * this.bounciness;
                    this.vel.y = (this.vel.y - 2 * c.ny * d) * this.bounciness
                } else d = (this.vel.x * c.x + this.vel.y * c.y) / (c.x * c.x + c.y * c.y),
                this.vel.x = c.x * d,
                this.vel.y = c.y * d,
                c = Math.atan2(c.x, c.y),
                c > this.slopeStanding.min && c < this.slopeStanding.max && (this.standing = !0)
            }
            this.pos = b.pos
        },
        reposition: function() {
            ig.ua.mobile && this.enableReposition && (portraitMode ? (this.pos.x = this.posMP.x, this.pos.y = this.posMP.y) : (this.pos.x = this.posML.x, this.pos.y = this.posML.y))
        },
        draw: function() {
            this.currentAnim && this.currentAnim.draw(this.pos.x - this.offset.x - ig.game._rscreen.x, this.pos.y - this.offset.y - ig.game._rscreen.y)
        },
        kill: function() {
            ig.game.removeEntity(this)
        },
        receiveDamage: function(b) {
            this.health -= b;
            0 >= this.health && this.kill()
        },
        touches: function(b) {
            return ! (this.pos.x >= b.pos.x + b.size.x || this.pos.x + this.size.x <= b.pos.x || this.pos.y >= b.pos.y + b.size.y || this.pos.y + this.size.y <= b.pos.y)
        },
        distanceTo: function(b) {
            var c = this.pos.x + this.size.x / 2 - (b.pos.x + b.size.x / 2);
            b = this.pos.y + this.size.y / 2 - (b.pos.y + b.size.y / 2);
            return Math.sqrt(c * c + b * b)
        },
        angleTo: function(b) {
            return Math.atan2(b.pos.y + b.size.y / 2 - (this.pos.y + this.size.y / 2), b.pos.x + b.size.x / 2 - (this.pos.x + this.size.x / 2))
        },
        check: function() {},
        collideWith: function() {},
        ready: function() {}
    });
    ig.Entity._lastId = 0;
    ig.Entity.COLLIDES = {
        NEVER: 0,
        LITE: 1,
        PASSIVE: 2,
        ACTIVE: 4,
        FIXED: 8
    };
    ig.Entity.TYPE = {
        NONE: 0,
        A: 1,
        B: 2,
        BOTH: 3
    };
    ig.Entity.checkPair = function(b, c) {
        b.checkAgainst & c.type && b.check(c);
        c.checkAgainst & b.type && c.check(b);
        b.collides && c.collides && b.collides + c.collides > ig.Entity.COLLIDES.ACTIVE && ig.Entity.solveCollision(b, c)
    };
    ig.Entity.solveCollision = function(b, c) {
        var d = null;
        if (b.collides == ig.Entity.COLLIDES.LITE || c.collides == ig.Entity.COLLIDES.FIXED) d = b;
        else if (c.collides == ig.Entity.COLLIDES.LITE || b.collides == ig.Entity.COLLIDES.FIXED) d = c;
        b.last.x + b.size.x > c.last.x && b.last.x < c.last.x + c.size.x ? (b.last.y < c.last.y ? ig.Entity.seperateOnYAxis(b, c, d) : ig.Entity.seperateOnYAxis(c, b, d), b.collideWith(c, "y"), c.collideWith(b, "y")) : b.last.y + b.size.y > c.last.y && b.last.y < c.last.y + c.size.y && (b.last.x < c.last.x ? ig.Entity.seperateOnXAxis(b, c, d) : ig.Entity.seperateOnXAxis(c, b, d), b.collideWith(c, "x"), c.collideWith(b, "x"))
    };
    ig.Entity.seperateOnXAxis = function(b, c, d) {
        var e = b.pos.x + b.size.x - c.pos.x;
        d ? (d.vel.x = -d.vel.x * d.bounciness + (b === d ? c: b).vel.x, c = ig.game.collisionMap.trace(d.pos.x, d.pos.y, d == b ? -e: e, 0, d.size.x, d.size.y), d.pos.x = c.pos.x) : (d = (b.vel.x - c.vel.x) / 2, b.vel.x = -d, c.vel.x = d, d = ig.game.collisionMap.trace(b.pos.x, b.pos.y, -e / 2, 0, b.size.x, b.size.y), b.pos.x = Math.floor(d.pos.x), b = ig.game.collisionMap.trace(c.pos.x, c.pos.y, e / 2, 0, c.size.x, c.size.y), c.pos.x = Math.ceil(b.pos.x))
    };
    ig.Entity.seperateOnYAxis = function(b, c, d) {
        var e = b.pos.y + b.size.y - c.pos.y;
        if (d) {
            c = b === d ? c: b;
            d.vel.y = -d.vel.y * d.bounciness + c.vel.y;
            var f = 0;
            d == b && Math.abs(d.vel.y - c.vel.y) < d.minBounceVelocity && (d.standing = !0, f = c.vel.x * ig.system.tick);
            b = ig.game.collisionMap.trace(d.pos.x, d.pos.y, f, d == b ? -e: e, d.size.x, d.size.y);
            d.pos.y = b.pos.y;
            d.pos.x = b.pos.x
        } else ig.game.gravity && (c.standing || 0 < b.vel.y) ? (d = ig.game.collisionMap.trace(b.pos.x, b.pos.y, 0, -(b.pos.y + b.size.y - c.pos.y), b.size.x, b.size.y), b.pos.y = d.pos.y, 0 < b.bounciness && b.vel.y > b.minBounceVelocity ? b.vel.y *= -b.bounciness: (b.standing = !0, b.vel.y = 0)) : (d = (b.vel.y - c.vel.y) / 2, b.vel.y = -d, c.vel.y = d, f = c.vel.x * ig.system.tick, d = ig.game.collisionMap.trace(b.pos.x, b.pos.y, f, -e / 2, b.size.x, b.size.y), b.pos.y = d.pos.y, b = ig.game.collisionMap.trace(c.pos.x, c.pos.y, 0, e / 2, c.size.x, c.size.y), c.pos.y = b.pos.y)
    }
});
ig.baked = !0;
ig.module("impact.map").defines(function() {
    ig.Map = ig.Class.extend({
        tilesize: 8,
        width: 1,
        height: 1,
        data: [[]],
        name: null,
        init: function(b, c) {
            this.tilesize = b;
            this.data = c;
            this.height = c.length;
            this.width = c[0].length
        },
        getTile: function(b, c) {
            var d = Math.floor(b / this.tilesize),
            e = Math.floor(c / this.tilesize);
            return 0 <= d && d < this.width && 0 <= e && e < this.height ? this.data[e][d] : 0
        },
        setTile: function(b, c, d) {
            b = Math.floor(b / this.tilesize);
            c = Math.floor(c / this.tilesize);
            0 <= b && b < this.width && 0 <= c && c < this.height && (this.data[c][b] = d)
        }
    })
});
ig.baked = !0;
ig.module("impact.collision-map").requires("impact.map").defines(function() {
    ig.CollisionMap = ig.Map.extend({
        lastSlope: 1,
        tiledef: null,
        init: function(b, c, f) {
            this.parent(b, c);
            this.tiledef = f || ig.CollisionMap.defaultTileDef;
            for (var g in this.tiledef) g | 0 > this.lastSlope && (this.lastSlope = g | 0)
        },
        trace: function(b, c, f, g, m, t) {
            var p = {
                collision: {
                    x: !1,
                    y: !1,
                    slope: !1
                },
                pos: {
                    x: b,
                    y: c
                },
                tile: {
                    x: 0,
                    y: 0
                }
            },
            r = Math.ceil(Math.max(Math.abs(f), Math.abs(g)) / this.tilesize);
            if (1 < r) for (var q = f / r,
            n = g / r,
            s = 0; s < r && (q || n) && !(this._traceStep(p, b, c, q, n, m, t, f, g, s), b = p.pos.x, c = p.pos.y, p.collision.x && (f = q = 0), p.collision.y && (g = n = 0), p.collision.slope); s++);
            else this._traceStep(p, b, c, f, g, m, t, f, g, 0);
            return p
        },
        _traceStep: function(b, c, f, g, m, t, p, r, q, n) {
            b.pos.x += g;
            b.pos.y += m;
            var s = 0;
            if (g) {
                var u = 0 < g ? t: 0,
                B = 0 > g ? this.tilesize: 0,
                s = Math.max(Math.floor(f / this.tilesize), 0),
                I = Math.min(Math.ceil((f + p) / this.tilesize), this.height);
                g = Math.floor((b.pos.x + u) / this.tilesize);
                var z = Math.floor((c + u) / this.tilesize);
                if (0 < n || g == z || 0 > z || z >= this.width) z = -1;
                if (0 <= g && g < this.width) for (var D = s; D < I && !( - 1 != z && (s = this.data[D][z], 1 < s && s <= this.lastSlope && this._checkTileDef(b, s, c, f, r, q, t, p, z, D))); D++) if (s = this.data[D][g], 1 == s || s > this.lastSlope || 1 < s && this._checkTileDef(b, s, c, f, r, q, t, p, g, D)) {
                    if (1 < s && s <= this.lastSlope && b.collision.slope) break;
                    b.collision.x = !0;
                    b.tile.x = s;
                    c = b.pos.x = g * this.tilesize - u + B;
                    r = 0;
                    break
                }
            }
            if (m) {
                u = 0 < m ? p: 0;
                m = 0 > m ? this.tilesize: 0;
                s = Math.max(Math.floor(b.pos.x / this.tilesize), 0);
                B = Math.min(Math.ceil((b.pos.x + t) / this.tilesize), this.width);
                D = Math.floor((b.pos.y + u) / this.tilesize);
                I = Math.floor((f + u) / this.tilesize);
                if (0 < n || D == I || 0 > I || I >= this.height) I = -1;
                if (0 <= D && D < this.height) for (g = s; g < B && !( - 1 != I && (s = this.data[I][g], 1 < s && s <= this.lastSlope && this._checkTileDef(b, s, c, f, r, q, t, p, g, I))); g++) if (s = this.data[D][g], 1 == s || s > this.lastSlope || 1 < s && this._checkTileDef(b, s, c, f, r, q, t, p, g, D)) {
                    if (1 < s && s <= this.lastSlope && b.collision.slope) break;
                    b.collision.y = !0;
                    b.tile.y = s;
                    b.pos.y = D * this.tilesize - u + m;
                    break
                }
            }
        },
        _checkTileDef: function(b, c, f, g, m, t, p, r, q, n) {
            var s = this.tiledef[c];
            if (!s) return ! 1;
            c = (s[2] - s[0]) * this.tilesize;
            var u = (s[3] - s[1]) * this.tilesize,
            B = s[4];
            p = f + m + (0 > u ? p: 0) - (q + s[0]) * this.tilesize;
            r = g + t + (0 < c ? r: 0) - (n + s[1]) * this.tilesize;
            if (0 < c * r - u * p) {
                if (0 > m * -u + t * c) return B;
                q = Math.sqrt(c * c + u * u);
                n = u / q;
                q = -c / q;
                var I = p * n + r * q,
                s = n * I,
                I = q * I;
                if (s * s + I * I >= m * m + t * t) return B || 0.5 > c * (r - t) - u * (p - m);
                b.pos.x = f + m - s;
                b.pos.y = g + t - I;
                b.collision.slope = {
                    x: c,
                    y: u,
                    nx: n,
                    ny: q
                };
                return ! 0
            }
            return ! 1
        }
    });
    var b = 1 / 3,
    c = 2 / 3;
    ig.CollisionMap.defaultTileDef = {
        5 : [0, 1, 1, c, !0],
        6 : [0, c, 1, b, !0],
        7 : [0, b, 1, 0, !0],
        3 : [0, 1, 1, 0.5, !0],
        4 : [0, 0.5, 1, 0, !0],
        2 : [0, 1, 1, 0, !0],
        10 : [0.5, 1, 1, 0, !0],
        21 : [0, 1, 0.5, 0, !0],
        32 : [c, 1, 1, 0, !0],
        43 : [b, 1, c, 0, !0],
        54 : [0, 1, b, 0, !0],
        27 : [0, 0, 1, b, !0],
        28 : [0, b, 1, c, !0],
        29 : [0, c, 1, 1, !0],
        25 : [0, 0, 1, 0.5, !0],
        26 : [0, 0.5, 1, 1, !0],
        24 : [0, 0, 1, 1, !0],
        11 : [0, 0, 0.5, 1, !0],
        22 : [0.5, 0, 1, 1, !0],
        33 : [0, 0, b, 1, !0],
        44 : [b, 0, c, 1, !0],
        55 : [c, 0, 1, 1, !0],
        16 : [1, b, 0, 0, !0],
        17 : [1, c, 0, b, !0],
        18 : [1, 1, 0, c, !0],
        14 : [1, 0.5, 0, 0, !0],
        15 : [1, 1, 0, 0.5, !0],
        13 : [1, 1, 0, 0, !0],
        8 : [0.5, 1, 0, 0, !0],
        19 : [1, 1, 0.5, 0, !0],
        30 : [b, 1, 0, 0, !0],
        41 : [c, 1, b, 0, !0],
        52 : [1, 1, c, 0, !0],
        38 : [1, c, 0, 1, !0],
        39 : [1, b, 0, c, !0],
        40 : [1, 0, 0, b, !0],
        36 : [1, 0.5, 0, 1, !0],
        37 : [1, 0, 0, 0.5, !0],
        35 : [1, 0, 0, 1, !0],
        9 : [1, 0, 0.5, 1, !0],
        20 : [0.5, 0, 0, 1, !0],
        31 : [1, 0, c, 1, !0],
        42 : [c, 0, b, 1, !0],
        53 : [b, 0, 0, 1, !0],
        12 : [0, 0, 1, 0, !1],
        23 : [1, 1, 0, 1, !1],
        34 : [1, 0, 1, 1, !1],
        45 : [0, 1, 0, 0, !1]
    };
    ig.CollisionMap.staticNoCollision = {
        trace: function(b, c, f, g) {
            return {
                collision: {
                    x: !1,
                    y: !1,
                    slope: !1
                },
                pos: {
                    x: b + f,
                    y: c + g
                },
                tile: {
                    x: 0,
                    y: 0
                }
            }
        }
    }
});
ig.baked = !0;
ig.module("impact.background-map").requires("impact.map", "impact.image").defines(function() {
    ig.BackgroundMap = ig.Map.extend({
        tiles: null,
        scroll: {
            x: 0,
            y: 0
        },
        distance: 1,
        repeat: !1,
        tilesetName: "",
        foreground: !1,
        enabled: !0,
        preRender: !1,
        preRenderedChunks: null,
        chunkSize: 512,
        debugChunks: !1,
        anims: {},
        init: function(b, c, d) {
            this.parent(b, c);
            this.setTileset(d)
        },
        setTileset: function(b) {
            this.tilesetName = b instanceof ig.Image ? b.path: b;
            this.tiles = new ig.Image(this.tilesetName);
            this.preRenderedChunks = null
        },
        setScreenPos: function(b, c) {
            this.scroll.x = b / this.distance;
            this.scroll.y = c / this.distance
        },
        preRenderMapToChunks: function() {
            var b = this.width * this.tilesize * ig.system.scale,
            c = this.height * this.tilesize * ig.system.scale,
            d = Math.ceil(b / this.chunkSize),
            e = Math.ceil(c / this.chunkSize);
            this.preRenderedChunks = [];
            for (var f = 0; f < e; f++) {
                this.preRenderedChunks[f] = [];
                for (var g = 0; g < d; g++) this.preRenderedChunks[f][g] = this.preRenderChunk(g, f, g == d - 1 ? b - g * this.chunkSize: this.chunkSize, f == e - 1 ? c - f * this.chunkSize: this.chunkSize)
            }
        },
        preRenderChunk: function(b, c, d, e) {
            var f = d / this.tilesize / ig.system.scale + 1,
            g = e / this.tilesize / ig.system.scale + 1,
            m = b * this.chunkSize / ig.system.scale % this.tilesize,
            t = c * this.chunkSize / ig.system.scale % this.tilesize;
            b = Math.floor(b * this.chunkSize / this.tilesize / ig.system.scale);
            c = Math.floor(c * this.chunkSize / this.tilesize / ig.system.scale);
            var p = ig.$new("canvas");
            p.width = d;
            p.height = e;
            d = ig.system.context;
            ig.system.context = p.getContext("2d");
            for (e = 0; e < f; e++) for (var r = 0; r < g; r++) if (e + b < this.width && r + c < this.height) {
                var q = this.data[r + c][e + b];
                q && this.tiles.drawTile(e * this.tilesize - m, r * this.tilesize - t, q - 1, this.tilesize)
            }
            ig.system.context = d;
            return p
        },
        draw: function() {
            this.tiles.loaded && this.enabled && (this.preRender ? this.drawPreRendered() : this.drawTiled())
        },
        drawPreRendered: function() {
            this.preRenderedChunks || this.preRenderMapToChunks();
            var b = ig.system.getDrawPos(this.scroll.x),
            c = ig.system.getDrawPos(this.scroll.y);
            this.repeat && (b %= this.width * this.tilesize * ig.system.scale, c %= this.height * this.tilesize * ig.system.scale);
            var d = Math.max(Math.floor(b / this.chunkSize), 0),
            e = Math.max(Math.floor(c / this.chunkSize), 0),
            f = Math.ceil((b + ig.system.realWidth) / this.chunkSize),
            g = Math.ceil((c + ig.system.realHeight) / this.chunkSize),
            m = this.preRenderedChunks[0].length,
            t = this.preRenderedChunks.length;
            this.repeat || (f = Math.min(f, m), g = Math.min(g, t));
            for (var p = 0; e < g; e++) {
                for (var r = 0,
                q = d; q < f; q++) {
                    var n = this.preRenderedChunks[e % t][q % m],
                    s = -b + q * this.chunkSize - r,
                    u = -c + e * this.chunkSize - p;
                    ig.system.context.drawImage(n, s, u);
                    ig.Image.drawCount++;
                    this.debugChunks && (ig.system.context.strokeStyle = "#f0f", ig.system.context.strokeRect(s, u, this.chunkSize, this.chunkSize));
                    this.repeat && n.width < this.chunkSize && s + n.width < ig.system.realWidth && (r = this.chunkSize - n.width, f++)
                }
                this.repeat && n.height < this.chunkSize && u + n.height < ig.system.realHeight && (p = this.chunkSize - n.height, g++)
            }
        },
        drawTiled: function() {
            for (var b = 0,
            c = null,
            d = (this.scroll.x / this.tilesize).toInt(), e = (this.scroll.y / this.tilesize).toInt(), f = this.scroll.x % this.tilesize, g = this.scroll.y % this.tilesize, m = -f - this.tilesize, f = ig.system.width + this.tilesize - f, t = ig.system.height + this.tilesize - g, p = -1, g = -g - this.tilesize; g < t; p++, g += this.tilesize) {
                var r = p + e;
                if (r >= this.height || 0 > r) {
                    if (!this.repeat) continue;
                    r = 0 < r ? r % this.height: (r + 1) % this.height + this.height - 1
                }
                for (var q = -1,
                n = m; n < f; q++, n += this.tilesize) {
                    b = q + d;
                    if (b >= this.width || 0 > b) {
                        if (!this.repeat) continue;
                        b = 0 < b ? b % this.width: (b + 1) % this.width + this.width - 1
                    }
                    if (b = this.data[r][b])(c = this.anims[b - 1]) ? c.draw(n, g) : this.tiles.drawTile(n, g, b - 1, this.tilesize)
                }
            }
        }
    })
});
ig.baked = !0;
ig.module("impact.game").requires("impact.impact", "impact.entity", "impact.collision-map", "impact.background-map").defines(function() {
    ig.Game = ig.Class.extend({
        clearColor: "#000000",
        gravity: 0,
        screen: {
            x: 0,
            y: 0
        },
        _rscreen: {
            x: 0,
            y: 0
        },
        entities: [],
        namedEntities: {},
        collisionMap: ig.CollisionMap.staticNoCollision,
        backgroundMaps: [],
        backgroundAnims: {},
        autoSort: !1,
        sortBy: null,
        cellSize: 64,
        _deferredKill: [],
        _levelToLoad: null,
        _doSortEntities: !1,
        staticInstantiate: function() {
            this.sortBy = this.sortBy || ig.Game.SORT.Z_INDEX;
            ig.game = this;
            return null
        },
        loadLevelWithoutEntities: function(b) {
            this.screen = {
                x: 0,
                y: 0
            };
            this.collisionMap = ig.CollisionMap.staticNoCollision;
            this.backgroundMaps = [];
            for (var c = 0; c < b.layer.length; c++) {
                var d = b.layer[c];
                if ("collision" == d.name) this.collisionMap = new ig.CollisionMap(d.tilesize, d.data);
                else {
                    var e = new ig.BackgroundMap(d.tilesize, d.data, d.tilesetName);
                    e.anims = this.backgroundAnims[d.tilesetName] || {};
                    e.repeat = d.repeat;
                    e.distance = d.distance;
                    e.foreground = !!d.foreground;
                    e.preRender = !!d.preRender;
                    e.name = d.name;
                    this.backgroundMaps.push(e)
                }
            }
        },
        loadLevel: function(b) {
            this.screen = {
                x: 0,
                y: 0
            };
            this.entities = [];
            this.namedEntities = {};
            for (var c = 0; c < b.entities.length; c++) {
                var d = b.entities[c];
                this.spawnEntity(d.type, d.x, d.y, d.settings)
            }
            this.sortEntities();
            this.collisionMap = ig.CollisionMap.staticNoCollision;
            this.backgroundMaps = [];
            for (c = 0; c < b.layer.length; c++) if (d = b.layer[c], "collision" == d.name) this.collisionMap = new ig.CollisionMap(d.tilesize, d.data);
            else {
                var e = new ig.BackgroundMap(d.tilesize, d.data, d.tilesetName);
                e.anims = this.backgroundAnims[d.tilesetName] || {};
                e.repeat = d.repeat;
                e.distance = d.distance;
                e.foreground = !!d.foreground;
                e.preRender = !!d.preRender;
                e.name = d.name;
                this.backgroundMaps.push(e)
            }
            for (c = 0; c < this.entities.length; c++) this.entities[c].ready()
        },
        loadLevelDeferred: function(b) {
            this._levelToLoad = b
        },
        getMapByName: function(b) {
            if ("collision" == b) return this.collisionMap;
            for (var c = 0; c < this.backgroundMaps.length; c++) if (this.backgroundMaps[c].name == b) return this.backgroundMaps[c];
            return null
        },
        getEntityByName: function(b) {
            return this.namedEntities[b]
        },
        getEntitiesByType: function(b) {
            b = "string" === typeof b ? ig.global[b] : b;
            for (var c = [], d = 0; d < this.entities.length; d++) {
                var e = this.entities[d];
                e instanceof b && !e._killed && c.push(e)
            }
            return c
        },
        spawnEntity: function(b, c, d, e) {
            var f = "string" === typeof b ? ig.global[b] : b;
            if (!f) throw "Can't spawn entity of type " + b;
            b = new f(c, d, e || {});
            this.entities.push(b);
            b.name && (this.namedEntities[b.name] = b);
            return b
        },
        sortEntities: function() {
            this.entities.sort(this.sortBy)
        },
        sortEntitiesDeferred: function() {
            this._doSortEntities = !0
        },
        removeEntity: function(b) {
            b.name && delete this.namedEntities[b.name];
            b._killed = !0;
            b.type = ig.Entity.TYPE.NONE;
            b.checkAgainst = ig.Entity.TYPE.NONE;
            b.collides = ig.Entity.COLLIDES.NEVER;
            this._deferredKill.push(b)
        },
        run: function() {
            this.update();
            this.draw()
        },
        update: function() {
            this._levelToLoad && (this.loadLevel(this._levelToLoad), this._levelToLoad = null);
            if (this._doSortEntities || this.autoSort) this.sortEntities(),
            this._doSortEntities = !1;
            this.updateEntities();
            this.checkEntities();
            for (var b = 0; b < this._deferredKill.length; b++) this.entities.erase(this._deferredKill[b]);
            this._deferredKill = [];
            for (var c in this.backgroundAnims) {
                var b = this.backgroundAnims[c],
                d;
                for (d in b) b[d].update()
            }
        },
        updateEntities: function() {
            for (var b = 0; b < this.entities.length; b++) {
                var c = this.entities[b];
                c._killed || c.update()
            }
        },
        draw: function() {
            this.clearColor && ig.system.clear(this.clearColor);
            this._rscreen.x = ig.system.getDrawPos(this.screen.x) / ig.system.scale;
            this._rscreen.y = ig.system.getDrawPos(this.screen.y) / ig.system.scale;
            var b;
            for (b = 0; b < this.backgroundMaps.length; b++) {
                var c = this.backgroundMaps[b];
                if (c.foreground) break;
                c.setScreenPos(this.screen.x, this.screen.y);
                c.draw()
            }
            this.drawEntities();
            for (b; b < this.backgroundMaps.length; b++) c = this.backgroundMaps[b],
            c.setScreenPos(this.screen.x, this.screen.y),
            c.draw()
        },
        drawEntities: function() {
            for (var b = 0; b < this.entities.length; b++) this.entities[b].draw()
        },
        checkEntities: function() {
            for (var b = {},
            c = 0; c < this.entities.length; c++) {
                var d = this.entities[c];
                if (! (d.type == ig.Entity.TYPE.NONE && d.checkAgainst == ig.Entity.TYPE.NONE && d.collides == ig.Entity.COLLIDES.NEVER)) for (var e = {},
                f = Math.floor(d.pos.y / this.cellSize), g = Math.floor((d.pos.x + d.size.x) / this.cellSize) + 1, m = Math.floor((d.pos.y + d.size.y) / this.cellSize) + 1, t = Math.floor(d.pos.x / this.cellSize); t < g; t++) for (var p = f; p < m; p++) if (b[t]) if (b[t][p]) {
                    for (var r = b[t][p], q = 0; q < r.length; q++) d.touches(r[q]) && !e[r[q].id] && (e[r[q].id] = !0, ig.Entity.checkPair(d, r[q]));
                    r.push(d)
                } else b[t][p] = [d];
                else b[t] = {},
                b[t][p] = [d]
            }
        }
    });
    ig.Game.SORT = {
        Z_INDEX: function(b, c) {
            return b.zIndex - c.zIndex
        },
        POS_X: function(b, c) {
            return b.pos.x + b.size.x - (c.pos.x + c.size.x)
        },
        POS_Y: function(b, c) {
            return b.pos.y + b.size.y - (c.pos.y + c.size.y)
        }
    }
});
ig.baked = !0;
ig.module("impact.debug.menu").requires("dom.ready", "impact.system").defines(function() {
    ig.System.inject({
        run: function() {
            ig.debug.beforeRun();
            this.parent();
            ig.debug.afterRun()
        },
        setGameNow: function(b) {
            this.parent(b);
            ig.debug.ready()
        }
    });
    ig.Debug = ig.Class.extend({
        options: {},
        panels: {},
        numbers: {},
        container: null,
        panelMenu: null,
        activePanel: null,
        debugTime: 0,
        debugTickAvg: 0.016,
        debugRealTime: Date.now(),
        init: function() {
            this.container = ig.$new("div");
            this.container.className = "ig_debug";
            ig.$("body")[0].appendChild(this.container);
            this.panelMenu = ig.$new("div");
            this.panelMenu.innerHTML = '<div class="ig_debug_head">Impact.Debug:</div>';
            this.panelMenu.className = "ig_debug_panel_menu";
            this.container.appendChild(this.panelMenu);
            this.numberContainer = ig.$new("div");
            this.numberContainer.className = "ig_debug_stats";
            this.panelMenu.appendChild(this.numberContainer);
            window.console && window.console.log && window.console.assert && (ig.log = console.log.bind ? console.log.bind(console) : console.log, ig.assert = console.assert.bind ? console.assert.bind(console) : console.assert);
            ig.show = this.showNumber.bind(this)
        },
        addNumber: function(b) {
            var c = ig.$new("span");
            this.numberContainer.appendChild(c);
            this.numberContainer.appendChild(document.createTextNode(b));
            this.numbers[b] = c
        },
        showNumber: function(b, c, d) {
            this.numbers[b] || this.addNumber(b, d);
            this.numbers[b].textContent = c
        },
        addPanel: function(b) {
            var c = new b.type(b.name, b.label);
            if (b.options) for (var d = 0; d < b.options.length; d++) {
                var e = b.options[d];
                c.addOption(new ig.DebugOption(e.name, e.object, e.property))
            }
            this.panels[c.name] = c;
            c.container.style.display = "none";
            this.container.appendChild(c.container);
            b = ig.$new("div");
            b.className = "ig_debug_menu_item";
            b.textContent = c.label;
            b.addEventListener("click",
            function() {
                this.togglePanel(c)
            }.bind(this), !1);
            c.menuItem = b;
            e = !1;
            for (d = 1; d < this.panelMenu.childNodes.length; d++) {
                var f = this.panelMenu.childNodes[d];
                if (f.textContent > c.label) {
                    this.panelMenu.insertBefore(b, f);
                    e = !0;
                    break
                }
            }
            e || this.panelMenu.appendChild(b)
        },
        showPanel: function(b) {
            this.togglePanel(this.panels[b])
        },
        togglePanel: function(b) {
            b != this.activePanel && this.activePanel && (this.activePanel.toggle(!1), this.activePanel.menuItem.className = "ig_debug_menu_item", this.activePanel = null);
            var c = "block" != b.container.style.display;
            b.toggle(c);
            b.menuItem.className = "ig_debug_menu_item" + (c ? " active": "");
            c && (this.activePanel = b)
        },
        ready: function() {
            for (var b in this.panels) this.panels[b].ready()
        },
        beforeRun: function() {
            var b = Date.now();
            this.debugTickAvg = 0.8 * this.debugTickAvg + 0.2 * (b - this.debugRealTime);
            this.debugRealTime = b;
            this.activePanel && this.activePanel.beforeRun()
        },
        afterRun: function() {
            var b = Date.now() - this.debugRealTime;
            this.debugTime = 0.8 * this.debugTime + 0.2 * b;
            this.activePanel && this.activePanel.afterRun();
            this.showNumber("ms", this.debugTime.toFixed(2));
            this.showNumber("fps", Math.round(1E3 / this.debugTickAvg));
            this.showNumber("draws", ig.Image.drawCount);
            ig.game && ig.game.entities && this.showNumber("entities", ig.game.entities.length);
            ig.Image.drawCount = 0
        }
    });
    ig.DebugPanel = ig.Class.extend({
        active: !1,
        container: null,
        options: [],
        panels: [],
        label: "",
        name: "",
        init: function(b, c) {
            this.name = b;
            this.label = c;
            this.container = ig.$new("div");
            this.container.className = "ig_debug_panel " + this.name
        },
        toggle: function(b) {
            this.active = b;
            this.container.style.display = b ? "block": "none"
        },
        addPanel: function(b) {
            this.panels.push(b);
            this.container.appendChild(b.container)
        },
        addOption: function(b) {
            this.options.push(b);
            this.container.appendChild(b.container)
        },
        ready: function() {},
        beforeRun: function() {},
        afterRun: function() {}
    });
    ig.DebugOption = ig.Class.extend({
        name: "",
        labelName: "",
        className: "ig_debug_option",
        label: null,
        mark: null,
        container: null,
        active: !1,
        colors: {
            enabled: "#fff",
            disabled: "#444"
        },
        init: function(b, c, d) {
            this.name = b;
            this.object = c;
            this.property = d;
            this.active = this.object[this.property];
            this.container = ig.$new("div");
            this.container.className = "ig_debug_option";
            this.label = ig.$new("span");
            this.label.className = "ig_debug_label";
            this.label.textContent = this.name;
            this.mark = ig.$new("span");
            this.mark.className = "ig_debug_label_mark";
            this.container.appendChild(this.mark);
            this.container.appendChild(this.label);
            this.container.addEventListener("click", this.click.bind(this), !1);
            this.setLabel()
        },
        setLabel: function() {
            this.mark.style.backgroundColor = this.active ? this.colors.enabled: this.colors.disabled
        },
        click: function(b) {
            this.active = !this.active;
            this.object[this.property] = this.active;
            this.setLabel();
            b.stopPropagation();
            b.preventDefault();
            return ! 1
        }
    });
    ig.debug = new ig.Debug
});
ig.baked = !0;
ig.module("impact.debug.entities-panel").requires("impact.debug.menu", "impact.entity").defines(function() {
    ig.Entity.inject({
        colors: {
            names: "#fff",
            velocities: "#0f0",
            boxes: "#f00"
        },
        draw: function() {
            this.parent();
            ig.Entity._debugShowBoxes && (ig.system.context.strokeStyle = this.colors.boxes, ig.system.context.lineWidth = 1, ig.system.context.strokeRect(ig.system.getDrawPos(this.pos.x.round() - ig.game.screen.x) - 0.5, ig.system.getDrawPos(this.pos.y.round() - ig.game.screen.y) - 0.5, this.size.x * ig.system.scale, this.size.y * ig.system.scale));
            if (ig.Entity._debugShowVelocities) {
                var b = this.pos.x + this.size.x / 2,
                c = this.pos.y + this.size.y / 2;
                this._debugDrawLine(this.colors.velocities, b, c, b + this.vel.x, c + this.vel.y)
            }
            if (ig.Entity._debugShowNames && (this.name && (ig.system.context.fillStyle = this.colors.names, ig.system.context.fillText(this.name, ig.system.getDrawPos(this.pos.x - ig.game.screen.x), ig.system.getDrawPos(this.pos.y - ig.game.screen.y))), "object" == typeof this.target)) for (var d in this.target)(b = ig.game.getEntityByName(this.target[d])) && this._debugDrawLine(this.colors.names, this.pos.x + this.size.x / 2, this.pos.y + this.size.y / 2, b.pos.x + b.size.x / 2, b.pos.y + b.size.y / 2)
        },
        _debugDrawLine: function(b, c, d, e, f) {
            ig.system.context.strokeStyle = b;
            ig.system.context.lineWidth = 1;
            ig.system.context.beginPath();
            ig.system.context.moveTo(ig.system.getDrawPos(c - ig.game.screen.x), ig.system.getDrawPos(d - ig.game.screen.y));
            ig.system.context.lineTo(ig.system.getDrawPos(e - ig.game.screen.x), ig.system.getDrawPos(f - ig.game.screen.y));
            ig.system.context.stroke();
            ig.system.context.closePath()
        }
    });
    ig.Entity._debugEnableChecks = !0;
    ig.Entity._debugShowBoxes = !1;
    ig.Entity._debugShowVelocities = !1;
    ig.Entity._debugShowNames = !1;
    ig.Entity.oldCheckPair = ig.Entity.checkPair;
    ig.Entity.checkPair = function(b, c) {
        ig.Entity._debugEnableChecks && ig.Entity.oldCheckPair(b, c)
    };
    ig.debug.addPanel({
        type: ig.DebugPanel,
        name: "entities",
        label: "Entities",
        options: [{
            name: "Checks & Collisions",
            object: ig.Entity,
            property: "_debugEnableChecks"
        },
        {
            name: "Show Collision Boxes",
            object: ig.Entity,
            property: "_debugShowBoxes"
        },
        {
            name: "Show Velocities",
            object: ig.Entity,
            property: "_debugShowVelocities"
        },
        {
            name: "Show Names & Targets",
            object: ig.Entity,
            property: "_debugShowNames"
        }]
    })
});
ig.baked = !0;
ig.module("impact.debug.maps-panel").requires("impact.debug.menu", "impact.game", "impact.background-map").defines(function() {
    ig.Game.inject({
        loadLevel: function(b) {
            this.parent(b);
            ig.debug.panels.maps.load(this)
        }
    });
    ig.DebugMapsPanel = ig.DebugPanel.extend({
        maps: [],
        mapScreens: [],
        init: function(b, c) {
            this.parent(b, c);
            this.load()
        },
        load: function(b) {
            this.options = [];
            this.panels = [];
            if (!b || !b.backgroundMaps.length) this.container.innerHTML = "<em>No Maps Loaded</em>";
            else {
                this.maps = b.backgroundMaps;
                this.mapScreens = [];
                this.container.innerHTML = "";
                for (b = 0; b < this.maps.length; b++) {
                    var c = this.maps[b],
                    d = new ig.DebugPanel(b, "Layer " + b),
                    e = new ig.$new("strong");
                    e.textContent = b + ": " + c.tiles.path;
                    d.container.appendChild(e);
                    d.addOption(new ig.DebugOption("Enabled", c, "enabled"));
                    d.addOption(new ig.DebugOption("Pre Rendered", c, "preRender"));
                    d.addOption(new ig.DebugOption("Show Chunks", c, "debugChunks"));
                    this.generateMiniMap(d, c, b);
                    this.addPanel(d)
                }
            }
        },
        generateMiniMap: function(b, c, d) {
            var e = ig.system.scale,
            f = ig.$new("canvas"),
            g = f.getContext("2d"),
            m = c.tiles.width * e,
            t = c.tiles.height * e,
            p = m / c.tilesize;
            g.drawImage(c.tiles.data, 0, 0, m, t, 0, 0, p, t / c.tilesize);
            g = ig.$new("canvas");
            g.width = c.width * e;
            g.height = c.height * e;
            var r = g.getContext("2d");
            ig.game.clearColor && (r.fillStyle = ig.game.clearColor, r.fillRect(0, 0, m, t));
            for (t = m = 0; t < c.width; t++) for (var q = 0; q < c.height; q++)(m = c.data[q][t]) && r.drawImage(f, Math.floor((m - 1) * e % p), Math.floor((m - 1) * e / p) * e, e, e, t * e, q * e, e, e);
            f = ig.$new("div");
            f.className = "ig_debug_map_container";
            f.style.width = c.width * e + "px";
            f.style.height = c.height * e + "px";
            p = ig.$new("div");
            p.className = "ig_debug_map_screen";
            p.style.width = ig.system.width / c.tilesize * e - 2 + "px";
            p.style.height = ig.system.height / c.tilesize * e - 2 + "px";
            this.mapScreens[d] = p;
            f.appendChild(g);
            f.appendChild(p);
            b.container.appendChild(f)
        },
        afterRun: function() {
            for (var b = ig.system.scale,
            c = 0; c < this.maps.length; c++) {
                var d = this.maps[c],
                e = this.mapScreens[c];
                if (d && e) {
                    var f = d.scroll.x / d.tilesize,
                    g = d.scroll.y / d.tilesize;
                    d.repeat && (f %= d.width, g %= d.height);
                    e.style.left = f * b + "px";
                    e.style.top = g * b + "px"
                }
            }
        }
    });
    ig.debug.addPanel({
        type: ig.DebugMapsPanel,
        name: "maps",
        label: "Background Maps"
    })
});
ig.baked = !0;
ig.module("impact.debug.graph-panel").requires("impact.debug.menu", "impact.system", "impact.game", "impact.image").defines(function() {
    ig.Game.inject({
        draw: function() {
            ig.graph.beginClock("draw");
            this.parent();
            ig.graph.endClock("draw")
        },
        update: function() {
            ig.graph.beginClock("update");
            this.parent();
            ig.graph.endClock("update")
        },
        checkEntities: function() {
            ig.graph.beginClock("checks");
            this.parent();
            ig.graph.endClock("checks")
        }
    });
    ig.DebugGraphPanel = ig.DebugPanel.extend({
        clocks: {},
        marks: [],
        textY: 0,
        height: 128,
        ms: 64,
        timeBeforeRun: 0,
        init: function(b, c) {
            this.parent(b, c);
            this.mark16ms = (this.height - 16 * (this.height / this.ms)).round();
            this.mark33ms = (this.height - 33 * (this.height / this.ms)).round();
            this.msHeight = this.height / this.ms;
            this.graph = ig.$new("canvas");
            this.graph.width = window.innerWidth;
            this.graph.height = this.height;
            this.container.appendChild(this.graph);
            this.ctx = this.graph.getContext("2d");
            this.ctx.fillStyle = "#444";
            this.ctx.fillRect(0, this.mark16ms, this.graph.width, 1);
            this.ctx.fillRect(0, this.mark33ms, this.graph.width, 1);
            this.addGraphMark("16ms", this.mark16ms);
            this.addGraphMark("33ms", this.mark33ms);
            this.addClock("draw", "Draw", "#13baff");
            this.addClock("update", "Entity Update", "#bb0fff");
            this.addClock("checks", "Entity Checks & Collisions", "#a2e908");
            this.addClock("lag", "System Lag", "#f26900");
            ig.mark = this.mark.bind(this);
            ig.graph = this
        },
        addGraphMark: function(b, c) {
            var d = ig.$new("span");
            d.className = "ig_debug_graph_mark";
            d.textContent = b;
            d.style.top = c.round() + "px";
            this.container.appendChild(d)
        },
        addClock: function(b, c, d) {
            var e = ig.$new("span");
            e.className = "ig_debug_legend_color";
            e.style.backgroundColor = d;
            var f = ig.$new("span");
            f.className = "ig_debug_legend_number";
            f.appendChild(document.createTextNode("0"));
            var g = ig.$new("span");
            g.className = "ig_debug_legend";
            g.appendChild(e);
            g.appendChild(document.createTextNode(c + " ("));
            g.appendChild(f);
            g.appendChild(document.createTextNode("ms)"));
            this.container.appendChild(g);
            this.clocks[b] = {
                description: c,
                color: d,
                current: 0,
                start: Date.now(),
                avg: 0,
                html: f
            }
        },
        beginClock: function(b, c) {
            this.clocks[b].start = Date.now() + (c || 0)
        },
        endClock: function(b) {
            b = this.clocks[b];
            b.current = Math.round(Date.now() - b.start);
            b.avg = 0.8 * b.avg + 0.2 * b.current
        },
        mark: function(b, c) {
            this.active && this.marks.push({
                msg: b,
                color: c || "#fff"
            })
        },
        beforeRun: function() {
            this.endClock("lag");
            this.timeBeforeRun = Date.now()
        },
        afterRun: function() {
            var b = Date.now() - this.timeBeforeRun;
            this.beginClock("lag", Math.max(1E3 / ig.system.fps - b, 0));
            var b = this.graph.width - 1,
            c = this.height;
            this.ctx.drawImage(this.graph, -1, 0);
            this.ctx.fillStyle = "#000";
            this.ctx.fillRect(b, 0, 1, this.height);
            this.ctx.fillStyle = "#444";
            this.ctx.fillRect(b, this.mark16ms, 1, 1);
            this.ctx.fillStyle = "#444";
            this.ctx.fillRect(b, this.mark33ms, 1, 1);
            for (var d in this.clocks) {
                var e = this.clocks[d];
                e.html.textContent = e.avg.toFixed(2);
                if (e.color && 0 < e.current) {
                    this.ctx.fillStyle = e.color;
                    var f = e.current * this.msHeight,
                    c = c - f;
                    this.ctx.fillRect(b, c, 1, f);
                    e.current = 0
                }
            }
            this.ctx.textAlign = "right";
            this.ctx.textBaseline = "top";
            this.ctx.globalAlpha = 0.5;
            for (d = 0; d < this.marks.length; d++) c = this.marks[d],
            this.ctx.fillStyle = c.color,
            this.ctx.fillRect(b, 0, 1, this.height),
            c.msg && (this.ctx.fillText(c.msg, b - 1, this.textY), this.textY = (this.textY + 8) % 32);
            this.ctx.globalAlpha = 1;
            this.marks = []
        }
    });
    ig.debug.addPanel({
        type: ig.DebugGraphPanel,
        name: "graph",
        label: "Performance"
    })
});
ig.baked = !0;
ig.module("impact.debug.debug").requires("impact.debug.entities-panel", "impact.debug.maps-panel", "impact.debug.graph-panel").defines(function() {});
ig.baked = !0;
ig.module("plugins.splash-loader").requires("impact.loader", "impact.animation").defines(function() {
    ig.SplashLoader = ig.Loader.extend({
        titleImage: new ig.Image("media/graphics/game/ui/title0.png"),
        titlePos: {
            x: 103,
            y: 10
        },
        bgImage: new ig.Image("media/graphics/game/backgrounds/slideshow-0.png"),
        loadBarSheet: new ig.Image("media/graphics/game/ui/bar.png"),
        loadBarFrameLeftSheetData: {
            x: 0,
            y: 0,
            w: 12,
            h: 52
        },
        loadBarFrameRightSheetData: {
            x: 20,
            y: 0,
            w: 12,
            h: 52
        },
        loadBarFrameCenterUnitSheetData: {
            x: 12,
            y: 0,
            w: 8,
            h: 52
        },
        loadBarUnitSheetData: {
            x: 32,
            y: 0,
            w: 8,
            h: 52
        },
        loadingTextAlpha: 1,
        init: function(b, c) {
            this.parent(b, c);
            this.setupCustomAnimation();
            ig.ua.mobile;
            ig.system.context.font = "18px mainfont, Helvetica, Verdana"
        },
        end: function() {
            this.loadingTextAlpha = 1;
            this.draw();
            this.parent();
            var b = 0 <= document.URL.indexOf("localhost") ? 500 : 3E3;
            window.setTimeout("ig.system.setGame(MyGame)", b);
            window.clearInterval(ig.loadingScreen.animationTimer)
        },
        setupCustomAnimation: function() {
            ig.loadingScreen = this;
            ig.loadingScreen.animationTimer = window.setInterval("ig.loadingScreen.animate()", 100)
        },
        animate: function() {
            var b = Date.now() / 1E3 % 1;
            0.5 < b && (b = 1 - b);
            this.loadingTextAlpha = 2 * b
        },
        draw: function() {
            this._drawStatus += (this.status - this._drawStatus) / 5;
            ig.system.context.fillStyle = "#ffffff";
            ig.system.context.fillRect(0, 0, ig.system.width, ig.system.height);
            this.bgImage.draw(0, 0);
            this.titleImage.draw(this.titlePos.x, this.titlePos.y);
            var b, c, d, e;
            w0 = 240;
            h0 = 52;
            x0 = (ig.system.width - w0) / 2;
            y0 = 331;
            d = x0;
            e = y0;
            var f = this.loadBarFrameLeftSheetData.x,
            g = this.loadBarFrameLeftSheetData.y;
            b = this.loadBarFrameLeftSheetData.w;
            c = this.loadBarFrameLeftSheetData.h;
            this.loadBarSheet.draw(d, e, f, g, b, c);
            d += b;
            f = this.loadBarFrameCenterUnitSheetData.x;
            b = this.loadBarFrameCenterUnitSheetData.w;
            for (var m = (w0 - 40) / 8, t = 0; t < m + 2; t++) this.loadBarSheet.draw(d, e, f, g, b, c),
            d += b;
            f = this.loadBarFrameRightSheetData.x;
            b = this.loadBarFrameRightSheetData.w;
            this.loadBarSheet.draw(d, e, f, g, b, c);
            d = x0 + 20;
            e = y0;
            f = this.loadBarUnitSheetData.x;
            g = this.loadBarUnitSheetData.y;
            b = this.loadBarUnitSheetData.w;
            c = this.loadBarUnitSheetData.h;
            m = Math.ceil(this._drawStatus * m);
            for (t = 0; t < m; t++) this.loadBarSheet.draw(d, e, f, g, b, c),
            d += b;
            ig.system.context.font = "27px mainfont, Helvetica, Verdana";
            ig.system.context.fillText("", 0, 0);
            ig.system.context.fillStyle = "#ffffff";
            ig.system.context.font = "27px mainfont, Helvetica, Verdana";
            b = _STRINGS.Loading.Loading;
            c = ig.system.context.measureText("m").width;
            d = x0 + w0 / 2;
            e = y0 + h0 + c;
            ig.system.context.save();
            ig.system.context.globalAlpha = this.loadingTextAlpha;
            ig.system.context.textAlign = "center";
            ig.system.context.fillText(b, d, e);
            ig.system.context.restore()
        }
    })
});
ig.baked = !0;
ig.module("plugins.tween").requires("impact.entity").defines(function() {
    Array.prototype.indexOf || (Array.prototype.indexOf = function(b) {
        for (var c = 0; c < this.length; ++c) if (this[c] === b) return c;
        return - 1
    });
    ig.Entity.prototype.tweens = [];
    ig.Entity.prototype._preTweenUpdate = ig.Entity.prototype.update;
    ig.Entity.prototype.update = function() {
        this._preTweenUpdate();
        if (0 < this.tweens.length) {
            for (var b = [], c = 0; c < this.tweens.length; c++) this.tweens[c].update(),
            this.tweens[c].complete || b.push(this.tweens[c]);
            this.tweens = b
        }
    };
    ig.Entity.prototype.tween = function(b, c, d) {
        b = new ig.Tween(this, b, c, d);
        this.tweens.push(b);
        return b
    };
    ig.Entity.prototype.pauseTweens = function() {
        for (var b = 0; b < this.tweens.length; b++) this.tweens[b].pause()
    };
    ig.Entity.prototype.resumeTweens = function() {
        for (var b = 0; b < this.tweens.length; b++) this.tweens[b].resume()
    };
    ig.Entity.prototype.stopTweens = function(b) {
        for (var c = 0; c < this.tweens.length; c++) this.tweens[c].stop(b)
    };
    ig.Tween = function(b, c, d, e) {
        var f = {},
        g = {},
        m = {},
        t = 0,
        p = !1,
        r = !1,
        q = !1;
        this.duration = d;
        this.paused = this.complete = !1;
        this.easing = ig.Tween.Easing.Linear.EaseNone;
        this.onComplete = !1;
        this.loop = this.delay = 0;
        this.loopCount = -1;
        ig.merge(this, e);
        this.loopNum = this.loopCount;
        this.chain = function(b) {
            q = b
        };
        this.initEnd = function(b, c, d) {
            if ("object" !== typeof c[b]) d[b] = c[b];
            else for (subprop in c[b]) d[b] || (d[b] = {}),
            this.initEnd(subprop, c[b], d[b])
        };
        this.initStart = function(b, c, d, e) {
            if ("object" !== typeof d[b])"undefined" !== typeof c[b] && (e[b] = d[b]);
            else for (subprop in d[b]) e[b] || (e[b] = {}),
            "undefined" !== typeof c[b] && this.initStart(subprop, c[b], d[b], e[b])
        };
        this.start = function() {
            this.paused = this.complete = !1;
            this.loopNum = this.loopCount;
            t = 0; - 1 == b.tweens.indexOf(this) && b.tweens.push(this);
            r = !0;
            p = new ig.Timer;
            for (var d in c) this.initEnd(d, c, g);
            for (d in g) this.initStart(d, g, b, f),
            this.initDelta(d, m, b, g)
        };
        this.initDelta = function(b, c, d, e) {
            if ("object" !== typeof e[b]) c[b] = e[b] - d[b];
            else for (subprop in e[b]) c[b] || (c[b] = {}),
            this.initDelta(subprop, c[b], d[b], e[b])
        };
        this.propUpdate = function(b, c, d, e, f) {
            if ("object" !== typeof d[b]) c[b] = "undefined" != typeof d[b] ? d[b] + e[b] * f: c[b];
            else for (subprop in d[b]) this.propUpdate(subprop, c[b], d[b], e[b], f)
        };
        this.propSet = function(b, c, d) {
            if ("object" !== typeof c[b]) d[b] = c[b];
            else for (subprop in c[b]) d[b] || (d[b] = {}),
            this.propSet(subprop, c[b], d[b])
        };
        this.update = function() {
            if (!r) return ! 1;
            if (this.delay) {
                if (p.delta() < this.delay) return;
                this.delay = 0;
                p.reset()
            }
            if (this.paused || this.complete) return ! 1;
            var c = (p.delta() + t) / this.duration,
            c = 1 < c ? 1 : c,
            d = this.easing(c);
            for (property in m) this.propUpdate(property, b, f, m, d);
            if (1 <= c) {
                if (0 == this.loopNum || !this.loop) {
                    this.complete = !0;
                    if (this.onComplete) this.onComplete();
                    q && q.start();
                    return ! 1
                }
                if (this.loop == ig.Tween.Loop.Revert) {
                    for (property in f) this.propSet(property, f, b);
                    t = 0;
                    p.reset(); - 1 != this.loopNum && this.loopNum--
                } else if (this.loop == ig.Tween.Loop.Reverse) {
                    c = {};
                    d = {};
                    ig.merge(c, g);
                    ig.merge(d, f);
                    ig.merge(f, c);
                    ig.merge(g, d);
                    for (property in g) this.initDelta(property, m, b, g);
                    t = 0;
                    p.reset(); - 1 != this.loopNum && this.loopNum--
                }
            }
        };
        this.pause = function() {
            this.paused = !0;
            t += p.delta()
        };
        this.resume = function() {
            this.paused = !1;
            p.reset()
        };
        this.stop = function(b) {
            b && (this.loop = this.complete = this.paused = !1, t += d, this.update());
            this.complete = !0
        }
    };
    ig.Tween.Loop = {
        Revert: 1,
        Reverse: 2
    };
    ig.Tween.Easing = {
        Linear: {},
        Quadratic: {},
        Cubic: {},
        Quartic: {},
        Quintic: {},
        Sinusoidal: {},
        Exponential: {},
        Circular: {},
        Elastic: {},
        Back: {},
        Bounce: {}
    };
    ig.Tween.Easing.Linear.EaseNone = function(b) {
        return b
    };
    ig.Tween.Easing.Quadratic.EaseIn = function(b) {
        return b * b
    };
    ig.Tween.Easing.Quadratic.EaseOut = function(b) {
        return - b * (b - 2)
    };
    ig.Tween.Easing.Quadratic.EaseInOut = function(b) {
        return 1 > (b *= 2) ? 0.5 * b * b: -0.5 * (--b * (b - 2) - 1)
    };
    ig.Tween.Easing.Cubic.EaseIn = function(b) {
        return b * b * b
    };
    ig.Tween.Easing.Cubic.EaseOut = function(b) {
        return--b * b * b + 1
    };
    ig.Tween.Easing.Cubic.EaseInOut = function(b) {
        return 1 > (b *= 2) ? 0.5 * b * b * b: 0.5 * ((b -= 2) * b * b + 2)
    };
    ig.Tween.Easing.Quartic.EaseIn = function(b) {
        return b * b * b * b
    };
    ig.Tween.Easing.Quartic.EaseOut = function(b) {
        return - (--b * b * b * b - 1)
    };
    ig.Tween.Easing.Quartic.EaseInOut = function(b) {
        return 1 > (b *= 2) ? 0.5 * b * b * b * b: -0.5 * ((b -= 2) * b * b * b - 2)
    };
    ig.Tween.Easing.Quintic.EaseIn = function(b) {
        return b * b * b * b * b
    };
    ig.Tween.Easing.Quintic.EaseOut = function(b) {
        return (b -= 1) * b * b * b * b + 1
    };
    ig.Tween.Easing.Quintic.EaseInOut = function(b) {
        return 1 > (b *= 2) ? 0.5 * b * b * b * b * b: 0.5 * ((b -= 2) * b * b * b * b + 2)
    };
    ig.Tween.Easing.Sinusoidal.EaseIn = function(b) {
        return - Math.cos(b * Math.PI / 2) + 1
    };
    ig.Tween.Easing.Sinusoidal.EaseOut = function(b) {
        return Math.sin(b * Math.PI / 2)
    };
    ig.Tween.Easing.Sinusoidal.EaseInOut = function(b) {
        return - 0.5 * (Math.cos(Math.PI * b) - 1)
    };
    ig.Tween.Easing.Exponential.EaseIn = function(b) {
        return 0 == b ? 0 : Math.pow(2, 10 * (b - 1))
    };
    ig.Tween.Easing.Exponential.EaseOut = function(b) {
        return 1 == b ? 1 : -Math.pow(2, -10 * b) + 1
    };
    ig.Tween.Easing.Exponential.EaseInOut = function(b) {
        return 0 == b ? 0 : 1 == b ? 1 : 1 > (b *= 2) ? 0.5 * Math.pow(2, 10 * (b - 1)) : 0.5 * ( - Math.pow(2, -10 * (b - 1)) + 2)
    };
    ig.Tween.Easing.Circular.EaseIn = function(b) {
        return - (Math.sqrt(1 - b * b) - 1)
    };
    ig.Tween.Easing.Circular.EaseOut = function(b) {
        return Math.sqrt(1 - --b * b)
    };
    ig.Tween.Easing.Circular.EaseInOut = function(b) {
        return 1 > (b /= 0.5) ? -0.5 * (Math.sqrt(1 - b * b) - 1) : 0.5 * (Math.sqrt(1 - (b -= 2) * b) + 1)
    };
    ig.Tween.Easing.Elastic.EaseIn = function(b) {
        var c, d = 0.1,
        e = 0.4;
        if (0 == b) return 0;
        if (1 == b) return 1;
        e || (e = 0.3); ! d || 1 > d ? (d = 1, c = e / 4) : c = e / (2 * Math.PI) * Math.asin(1 / d);
        return - (d * Math.pow(2, 10 * (b -= 1)) * Math.sin(2 * (b - c) * Math.PI / e))
    };
    ig.Tween.Easing.Elastic.EaseOut = function(b) {
        var c, d = 0.1,
        e = 0.4;
        if (0 == b) return 0;
        if (1 == b) return 1;
        e || (e = 0.3); ! d || 1 > d ? (d = 1, c = e / 4) : c = e / (2 * Math.PI) * Math.asin(1 / d);
        return d * Math.pow(2, -10 * b) * Math.sin(2 * (b - c) * Math.PI / e) + 1
    };
    ig.Tween.Easing.Elastic.EaseInOut = function(b) {
        var c, d = 0.1,
        e = 0.4;
        if (0 == b) return 0;
        if (1 == b) return 1;
        e || (e = 0.3); ! d || 1 > d ? (d = 1, c = e / 4) : c = e / (2 * Math.PI) * Math.asin(1 / d);
        return 1 > (b *= 2) ? -0.5 * d * Math.pow(2, 10 * (b -= 1)) * Math.sin(2 * (b - c) * Math.PI / e) : 0.5 * d * Math.pow(2, -10 * (b -= 1)) * Math.sin(2 * (b - c) * Math.PI / e) + 1
    };
    ig.Tween.Easing.Back.EaseIn = function(b) {
        return b * b * (2.70158 * b - 1.70158)
    };
    ig.Tween.Easing.Back.EaseOut = function(b) {
        return (b -= 1) * b * (2.70158 * b + 1.70158) + 1
    };
    ig.Tween.Easing.Back.EaseInOut = function(b) {
        return 1 > (b *= 2) ? 0.5 * b * b * (3.5949095 * b - 2.5949095) : 0.5 * ((b -= 2) * b * (3.5949095 * b + 2.5949095) + 2)
    };
    ig.Tween.Easing.Bounce.EaseIn = function(b) {
        return 1 - ig.Tween.Easing.Bounce.EaseOut(1 - b)
    };
    ig.Tween.Easing.Bounce.EaseOut = function(b) {
        return (b /= 1) < 1 / 2.75 ? 7.5625 * b * b: b < 2 / 2.75 ? 7.5625 * (b -= 1.5 / 2.75) * b + 0.75 : b < 2.5 / 2.75 ? 7.5625 * (b -= 2.25 / 2.75) * b + 0.9375 : 7.5625 * (b -= 2.625 / 2.75) * b + 0.984375
    };
    ig.Tween.Easing.Bounce.EaseInOut = function(b) {
        return 0.5 > b ? 0.5 * ig.Tween.Easing.Bounce.EaseIn(2 * b) : 0.5 * ig.Tween.Easing.Bounce.EaseOut(2 * b - 1) + 0.5
    }
});
ig.baked = !0;
ig.module("plugins.url-parameters").defines(function() {
    ig.UrlParameters = ig.Class.extend({
        init: function() {
            switch (getQueryVariable("iphone")) {
            case "true":
                ig.ua.iPhone = !0,
                console.log("iPhone mode")
            }
            var b = getQueryVariable("webview");
            if (b) switch (b) {
            case "true":
                ig.ua.is_uiwebview = !0,
                console.log("webview mode")
            }
            if (b = getQueryVariable("debug")) switch (b) {
            case "true":
                ig.game.showDebugMenu(),
                console.log("debug mode")
            }
            switch (getQueryVariable("view")) {
            case "stats":
                ig.game.resetPlayerStats(),
                ig.game.endGame()
            }
            getQueryVariable("ad")
        }
    })
});
ig.baked = !0;
ig.module("plugins.jukebox").defines(function() {
    ig.Jukebox = ig.Class.extend({
        init: function() {
            this.player = new jukebox.Player({
                resources: ["media/audio/music/bgm.mp3", "media/audio/music/bgm.ogg"],
                spritemap: {
                    music: {
                        start: 0,
                        end: 25.6,
                        loop: !0
                    }
                }
            })
        }
    })
});
ig.baked = !0;
ig.module("plugins.director").requires("impact.impact").defines(function() {
    ig.Director = ig.Class.extend({
        init: function(b, c) {
            this.game = b;
            this.levels = [];
            this.currentLevel = 0;
            this.append(c)
        },
        loadLevel: function(b) {
            for (key in dynamicClickableEntityDivs) ig.game.hideOverlay([key]);
            this.currentLevel = b;
            this.game.loadLevel(this.levels[b]);
            return ! 0
        },
        loadLevelWithoutEntities: function(b) {
            this.currentLevel = b;
            this.game.loadLevelWithoutEntities(this.levels[b]);
            return ! 0
        },
        append: function(b) {
            newLevels = [];
            return "object" === typeof b ? (b.constructor === [].constructor ? newLevels = b: newLevels[0] = b, this.levels = this.levels.concat(newLevels), !0) : !1
        },
        nextLevel: function() {
            return this.currentLevel + 1 < this.levels.length ? this.loadLevel(this.currentLevel + 1) : !1
        },
        previousLevel: function() {
            return 0 <= this.currentLevel - 1 ? this.loadLevel(this.currentLevel - 1) : !1
        },
        jumpTo: function(b) {
            var c = null;
            for (i = 0; i < this.levels.length; i++) this.levels[i] == b && (c = i);
            return 0 <= c ? this.loadLevel(c) : !1
        },
        firstLevel: function() {
            return this.loadLevel(0)
        },
        lastLevel: function() {
            return this.loadLevel(this.levels.length - 1)
        },
        reloadLevel: function() {
            return this.loadLevel(this.currentLevel)
        }
    })
});
ig.baked = !0;
ig.module("plugins.impact-storage").requires("impact.game").defines(function() {
    ig.Storage = ig.Class.extend({
        staticInstantiate: function() {
            return ! ig.Storage.instance ? null: ig.Storage.instance
        },
        init: function() {
            ig.Storage.instance = this
        },
        isCapable: function() {
            return "undefined" !== typeof window.localStorage
        },
        isSet: function(b) {
            return null !== this.get(b)
        },
        initUnset: function(b, c) {
            null === this.get(b) && this.set(b, c)
        },
        get: function(b) {
            if (!this.isCapable()) return null;
            try {
                return JSON.parse(localStorage.getItem(b))
            } catch(c) {
                return window.localStorage.getItem(b)
            }
        },
        getInt: function(b) {
            return~~this.get(b)
        },
        getFloat: function(b) {
            return parseFloat(this.get(b))
        },
        getBool: function(b) {
            return !! this.get(b)
        },
        key: function(b) {
            return this.isCapable() ? window.localStorage.key(b) : null
        },
        set: function(b, c) {
            if (!this.isCapable()) return null;
            try {
                window.localStorage.setItem(b, JSON.stringify(c))
            } catch(d) {
                console.log(d)
            }
        },
        setHighest: function(b, c) {
            c > this.getFloat(b) && this.set(b, c)
        },
        remove: function(b) {
            if (!this.isCapable()) return null;
            window.localStorage.removeItem(b)
        },
        clear: function() {
            if (!this.isCapable()) return null;
            window.localStorage.clear()
        }
    })
});
this.START_BRANDING_SPLASH;
ig.baked = !0;
ig.module("plugins.branding.splash").requires("impact.impact", "impact.entity").defines(function() {
    ig.BrandingSplash = ig.Class.extend({
        init: function() {
            ig.game.spawnEntity(EntityBranding, 0, 0)
        }
    });
    EntityBranding = ig.Entity.extend({
        gravityFactor: 0,
        size: {
            x: 32,
            y: 32
        },
        splash_320x480: new ig.AnimationSheet("branding/splash_320x480.png", 320, 200),
        splash_480x640: new ig.AnimationSheet("branding/splash_480x640.png", 480, 240),
        init: function(b, c, d) {
            this.parent(b, c, d);
            320 >= ig.system.width ? (this.size.x = 320, this.size.y = 200, this.anims.idle = new ig.Animation(this.splash_320x480, 0, [0], !0)) : (this.size.x = 480, this.size.y = 240, this.anims.idle = new ig.Animation(this.splash_480x640, 0, [0], !0));
            this.pos.x = (ig.system.width - this.size.x) / 2;
            this.pos.y = -this.size.y - 200;
            this.endPosY = (ig.system.height - this.size.y) / 2;
            b = this.tween({
                pos: {
                    y: this.endPosY
                }
            },
            0.5, {
                easing: ig.Tween.Easing.Bounce.EaseIn
            });
            c = this.tween({},
            2.5, {
                onComplete: function() {
                    ig.game.director.loadLevel(ig.game.director.currentLevel)
                }
            });
            b.chain(c);
            b.start();
            this.currentAnim = this.anims.idle
        },
        createClickableLayer: function() {
            console.log("Build clickable layer");
            this.checkClickableLayer("branding-splash", _SETTINGS.Branding.Logo.Link, !0)
        },
        doesClickableLayerExist: function(b) {
            for (k in dynamicClickableEntityDivs) if (k == b) return ! 0;
            return ! 1
        },
        checkClickableLayer: function(b, c, d) {
            "undefined" == typeof wm && (this.doesClickableLayerExist(b) ? (ig.game.showOverlay([b]), $("#" + b).find("[href]").attr("href", c)) : this.createClickableOutboundLayer(b, c, "media/graphics/misc/invisible.png", d))
        },
        createClickableOutboundLayer: function(b, c, d, e) {
            var f = ig.$new("div");
            f.id = b;
            document.body.appendChild(f);
            $("#" + f.id).css("float", "left");
            $("#" + f.id).css("position", "absolute");
            if (ig.ua.mobile) {
                var g = window.innerHeight / mobileHeight,
                m = window.innerWidth / mobileWidth;
                $("#" + f.id).css("left", this.pos.x * m);
                $("#" + f.id).css("top", this.pos.y * g);
                $("#" + f.id).css("width", this.size.x * m);
                $("#" + f.id).css("height", this.size.y * g)
            } else g = w / 2 - destW / 2,
            m = h / 2 - destH / 2,
            console.log(g, m),
            $("#" + f.id).css("left", g + this.pos.x * multiplier),
            $("#" + f.id).css("top", m + this.pos.y * multiplier),
            $("#" + f.id).css("width", this.size.x * multiplier),
            $("#" + f.id).css("height", this.size.y * multiplier);
            e ? $("#" + f.id).html("<a target='_blank' href='" + c + "'><img style='width:100%;height:100%' src='" + d + "'></a>") : $("#" + f.id).html("<a href='" + c + "'><img style='width:100%;height:100%' src='" + d + "'></a>");
            dynamicClickableEntityDivs[b] = {};
            dynamicClickableEntityDivs[b].width = this.size.x * multiplier;
            dynamicClickableEntityDivs[b].height = this.size.y * multiplier;
            dynamicClickableEntityDivs[b].entity_pos_x = this.pos.x;
            dynamicClickableEntityDivs[b].entity_pos_y = this.pos.y
        },
        draw: function() {
            ig.system.context.fillStyle = "#ffffff";
            ig.system.context.fillRect(0, 0, ig.system.width, ig.system.height);
            this.parent()
        }
    })
});
this.END_BRANDING_SPLASH;
ig.baked = !0;
ig.module("game.entities.branding-logo-placeholder").requires("impact.entity").defines(function() {
    EntityBrandingLogoPlaceholder = ig.Entity.extend({
        gravityFactor: 0,
        size: {
            x: 32,
            y: 32
        },
        _wmDrawBox: !0,
        _wmBoxColor: "rgba(0, 0, 255, 0.7)",
        init: function(b, c, d) {
            this.parent(b, c, d);
            if (d) switch (console.log("settings found ... using that div layer name"), b = d.div_layer_name, console.log("settings.centralize:", d.centralize), d.centralize) {
            case "true":
                console.log("centralize true");
                centralize = !0;
                break;
            case "false":
                console.log("centralize false");
                centralize = !1;
                break;
            default:
                console.log("default ... centralize false"),
                centralize = !1
            } else b = "branding-logo",
            centralize = !1;
            if ("undefined" == typeof wm) {
                if (_SETTINGS.Branding.Logo.Enabled) try {
                    ig.game.spawnEntity(EntityBrandingLogo, this.pos.x, this.pos.y, {
                        div_layer_name: b,
                        centralize: centralize
                    })
                } catch(e) {
                    console.log(e)
                }
                this.kill()
            }
        }
    })
});
this.START_BRANDING_LOGO;
ig.baked = !0;
ig.module("game.entities.branding-logo").requires("impact.entity").defines(function() {
    EntityBrandingLogo = ig.Entity.extend({
        gravityFactor: 0,
        logo: new ig.AnimationSheet("branding/logo.png", _SETTINGS.Branding.Logo.Width, _SETTINGS.Branding.Logo.Height),
        size: {
            x: 32,
            y: 32
        },
        zIndex: 10001,
        init: function(b, c, d) {
            this.parent(b, c, d);
            "undefined" == typeof wm && (_SETTINGS.Branding.Logo.Enabled ? (this.size.x = _SETTINGS.Branding.Logo.Width, this.size.y = _SETTINGS.Branding.Logo.Height, d && d.centralize && (this.pos.x = ig.system.width / 2 - this.size.x / 2, console.log("centralize true ... centering branded logo ..."))) : this.kill());
            this.anims.idle = new ig.Animation(this.logo, 0, [0], !0);
            this.currentAnim = this.anims.idle;
            d ? (console.log("branding settings found ... using that div layer name"), b = d.div_layer_name) : b = "branding-logo";
            _SETTINGS.Branding.Logo.LinkEnabled && (console.log("logo link enabled"), this.checkClickableLayer(b, _SETTINGS.Branding.Logo.Link, !0));
            console.log("branding logo spawed ...")
        },
        doesClickableLayerExist: function(b) {
            for (k in dynamicClickableEntityDivs) if (k == b) return ! 0;
            return ! 1
        },
        checkClickableLayer: function(b, c, d) {
            "undefined" == typeof wm && (this.doesClickableLayerExist(b) ? (ig.game.showOverlay([b]), $("#" + b).find("[href]").attr("href", c)) : this.createClickableOutboundLayer(b, c, "media/graphics/misc/invisible.png", d))
        },
        createClickableOutboundLayer: function(b, c, d, e) {
            var f = ig.$new("div");
            f.id = b;
            document.body.appendChild(f);
            $("#" + f.id).css("float", "left");
            $("#" + f.id).css("position", "absolute");
            if (ig.ua.mobile) {
                var g = window.innerHeight / mobileHeight,
                m = window.innerWidth / mobileWidth;
                $("#" + f.id).css("left", this.pos.x * m);
                $("#" + f.id).css("top", this.pos.y * g);
                $("#" + f.id).css("width", this.size.x * m);
                $("#" + f.id).css("height", this.size.y * g)
            } else g = w / 2 - destW / 2,
            m = h / 2 - destH / 2,
            console.log(g, m),
            $("#" + f.id).css("left", g + this.pos.x * multiplier),
            $("#" + f.id).css("top", m + this.pos.y * multiplier),
            $("#" + f.id).css("width", this.size.x * multiplier),
            $("#" + f.id).css("height", this.size.y * multiplier);
            e ? $("#" + f.id).html("<a target='_blank' href='" + c + "'><img style='width:100%;height:100%' src='" + d + "'></a>") : $("#" + f.id).html("<a href='" + c + "'><img style='width:100%;height:100%' src='" + d + "'></a>");
            dynamicClickableEntityDivs[b] = {};
            dynamicClickableEntityDivs[b].width = this.size.x * multiplier;
            dynamicClickableEntityDivs[b].height = this.size.y * multiplier;
            dynamicClickableEntityDivs[b].entity_pos_x = this.pos.x;
            dynamicClickableEntityDivs[b].entity_pos_y = this.pos.y
        }
    })
});
this.END_BRANDING_LOGO;
ig.baked = !0;
ig.module("game.entities.button-more-games").requires("impact.entity").defines(function() {
    EntityButtonMoreGames = ig.Entity.extend({
        size: {
            x: 176,
            y: 116
        },
        zIndex: 750,
        type: ig.Entity.TYPE.B,
        init: function(b, c, d) {
            this.parent(b, c, d)
        },
        ready: function() {
            setTimeout(this.spawnDiv(), 5)
        },
        spawnDiv: function() {
            if (!this.canSpawnDiv) if (this.canSpawnDiv = !0, _SETTINGS.MoreGames.Enabled) {
                var b;
                b = this.divLayerName ? this.divLayerName: "more-games";
                this.checkClickableLayer(b, _SETTINGS.MoreGames.Link, !0);
                if (ig.ua.mobile) {
                    var c = window.innerHeight / mobileHeight,
                    d = window.innerWidth / mobileWidth;
                    $("#" + b).css("left", this.pos.x * d);
                    $("#" + b).css("top", this.pos.y * c);
                    $("#" + b).css("width", this.size.x * d);
                    $("#" + b).css("height", this.size.y * c)
                } else c = document.getElementById("game").offsetLeft,
                d = document.getElementById("game").offsetTop,
                $("#" + b).css("left", c + this.pos.x * multiplier),
                $("#" + b).css("top", d + this.pos.y * multiplier),
                $("#" + b).css("width", this.size.x * multiplier),
                $("#" + b).css("height", this.size.y * multiplier)
            } else this.kill()
        },
        doesClickableLayerExist: function(b) {
            for (k in dynamicClickableEntityDivs) if (k == b) return ! 0;
            return ! 1
        },
        checkClickableLayer: function(b, c, d) {
            "undefined" == typeof wm && (this.doesClickableLayerExist(b) ? (ig.game.showOverlay([b]), $("#" + b).find("[href]").attr("href", c)) : this.createClickableOutboundLayer(b, c, "media/graphics/misc/invisible.png", d))
        },
        createClickableOutboundLayer: function(b, c, d, e) {
            var f = ig.$new("div");
            f.id = b;
            document.body.appendChild(f);
            $("#" + f.id).css("float", "left");
            $("#" + f.id).css("position", "absolute");
            if (ig.ua.mobile) {
                var g = window.innerHeight / mobileHeight,
                m = window.innerWidth / mobileWidth;
                $("#" + f.id).css("left", this.pos.x * m);
                $("#" + f.id).css("top", this.pos.y * g);
                $("#" + f.id).css("width", this.size.x * m);
                $("#" + f.id).css("height", this.size.y * g)
            } else g = document.getElementById("game").offsetLeft,
            m = document.getElementById("game").offsetTop,
            $("#" + f.id).css("left", g + this.pos.x * multiplier),
            $("#" + f.id).css("top", m + this.pos.y * multiplier),
            $("#" + f.id).css("width", this.size.x * multiplier),
            $("#" + f.id).css("height", this.size.y * multiplier);
            e ? $("#" + f.id).html("<a target='_blank' href='" + c + "'><img style='width:100%;height:100%' src='" + d + "'></a>") : $("#" + f.id).html("<a href='" + c + "'><img style='width:100%;height:100%' src='" + d + "'></a>");
            dynamicClickableEntityDivs[b] = {};
            dynamicClickableEntityDivs[b].width = this.size.x * multiplier;
            dynamicClickableEntityDivs[b].height = this.size.y * multiplier;
            dynamicClickableEntityDivs[b].entity_pos_x = this.pos.x;
            dynamicClickableEntityDivs[b].entity_pos_y = this.pos.y
        },
        hide: function() {
           
        },
        show: function() {
           
        },
        clicking: function() {},
        released: function() {},
        over: function() {},
        leave: function() {}
    })
});
ig.baked = !0;
ig.module("game.entities.opening-shield").requires("impact.entity").defines(function() {
    EntityOpeningShield = ig.Entity.extend({
        size: {
            x: 48,
            y: 48
        },
        move: 0,
        mIconAnim: 0,
        shieldAnim: 0,
        titleAnim: 0,
        shieldImage: new ig.Image("media/graphics/opening/shield.png"),
        mIconImage: new ig.Image("media/graphics/opening/m_icon.png"),
        titleImage: new ig.Image("media/graphics/opening/title.png"),
        init: function(b, c, d) {
            this.parent(b, c, d)
        },
        ready: function() {
            if (!ig.wm) if (_SETTINGS.DeveloperBranding.Splash.Enabled) {
                this.initTimer = new ig.Timer(0.1);
                try {
                    ig.soundHandler.playSound(ig.soundHandler.SOUNDID.openingSound)
                } catch(b) {
                    console.log(b)
                }
            } else ig.game.director.nextLevel(),
            ig.system.context.globalAlpha = 1,
            this.kill()
        },
        update: function() {
            this.parent();
            this.updateOriginalShieldOpening()
        },
        draw: function() {
            this.parent();
            ig.global.wm || (this.nextLevelTimer && 0 > this.nextLevelTimer.delta() && (ig.system.context.globalAlpha = -this.nextLevelTimer.delta()), this.drawOriginalShieldOpening())
        },
        updateOriginalShieldOpening: function() {
            this.initTimer && 0 < this.initTimer.delta() && (this.initTimer = null, this.sheildTimer = new ig.Timer(0.05));
            this.sheildTimer && 0 < this.sheildTimer.delta() && (3 > this.shieldAnim ? (this.shieldAnim++, this.sheildTimer.reset()) : (this.sheildTimer = null, this.moveTimer = new ig.Timer(0.0010), this.mIconTimer = new ig.Timer(0.05), this.titleTimer = new ig.Timer(0.15)));
            this.moveTimer && 0 < this.moveTimer.delta() && (this.move += 0.3, this.moveTimer.reset());
            this.mIconTimer && 0 < this.mIconTimer.delta() && (12 > this.mIconAnim ? (this.mIconAnim++, this.moveTimer.reset()) : this.mIconTimer = null);
            this.titleTimer && 0 < this.titleTimer.delta() && (11 > this.titleAnim ? (this.titleAnim++, this.titleTimer.reset()) : (this.titleTimer = null, this.nextLevelTimer = new ig.Timer(1)));
            this.nextLevelTimer && 0 < this.nextLevelTimer.delta() && (this.nextLevelTimer = null, ig.game.director.nextLevel(), ig.system.context.globalAlpha = 1)
        },
        drawOriginalShieldOpening: function() {
            if (this.moveTimer) {
                var b = ig.system.context;
                b.save();
                var c = ig.system.width / 2,
                d = ig.system.height / 2;
                b.translate(c, d);
                b.rotate(this.move * Math.PI / 180);
                b.beginPath();
                b.moveTo(0, 0);
                for (var e = 0,
                f = 1; 48 >= f; f += 1) b.lineTo(0 + 800 * Math.cos(2 * f * Math.PI / 48), 0 + 800 * Math.sin(2 * f * Math.PI / 48)),
                e++,
                2 == e && (e = 0, b.lineTo(0, 0));
                b.translate( - c, -d);
                c = b.createRadialGradient(c, d, 100, c, d, 250);
                c.addColorStop(0, "rgba(255,255,255,0.1)");
                c.addColorStop(1, "rgba(0,0,0,0)");
                b.fillStyle = c;
                b.fill();
                b.restore()
            }
            this.shieldImage.drawTile(ig.system.width / 2 - 91, 0 - (768 - ig.system.height) / 2, this.shieldAnim, 182, 768);
            this.moveTimer && (this.mIconImage.drawTile(ig.system.width / 2 - 96, ig.system.height / 2 - 70, this.mIconAnim, 166, 160), this.titleImage.drawTile(ig.system.width / 2 - 204, ig.system.height / 2 + 100, this.titleAnim, 409, 76));
            ig.system.context.globalAlpha = 1
        }
    })
});
ig.baked = !0;
ig.module("game.entities.opening-kitty").requires("impact.entity").defines(function() {
    EntityOpeningKitty = ig.Entity.extend({
        size: {
            x: 48,
            y: 48
        },
        kittyAnim: -1,
        kittyImage: new ig.Image("media/graphics/opening/kitty.png"),
        kittyTitleImage: new ig.Image("media/graphics/opening/kittytitle.png"),
        init: function(b, c, d) {
            this.parent(b, c, d)
        },
        ready: function() {
            if (!ig.wm) if (_SETTINGS.DeveloperBranding.Splash.Enabled) {
                this.initTimer = new ig.Timer(0.1);
                try {
                    ig.soundHandler.playSound(ig.soundHandler.SOUNDID.kittyopeningSound)
                } catch(b) {
                    console.log(b)
                }
            } else ig.game.director.nextLevel(),
            ig.system.context.globalAlpha = 1,
            this.kill()
        },
        update: function() {
            this.parent();
            this.updateKittyOpening()
        },
        draw: function() {
            this.parent();
            ig.global.wm || (this.nextLevelTimer && 0 > this.nextLevelTimer.delta() && (ig.system.context.globalAlpha = -this.nextLevelTimer.delta()), this.drawKittyOpening())
        },
        updateKittyOpening: function() {
            this.initTimer && 0 < this.initTimer.delta() && (this.initTimer = null, this.kittyTimer = new ig.Timer(0.15));
            this.kittyTimer && 0 < this.kittyTimer.delta() && (7 > this.kittyAnim ? (this.kittyAnim++, this.kittyTimer.reset()) : (this.kittyTimer = null, this.nextLevelTimer = new ig.Timer(2)));
            this.nextLevelTimer && 0 < this.nextLevelTimer.delta() && (this.nextLevelTimer = null, ig.game.director.nextLevel(), ig.system.context.globalAlpha = 1)
        },
        drawKittyOpening: function() {
            var b = ig.system.context.createLinearGradient(0, 0, 0, ig.system.height);
            b.addColorStop(0, "#ffed94");
            b.addColorStop(1, "#ffcd85");
            ig.system.context.fillStyle = b;
            ig.system.context.fillRect(0, 0, ig.system.width, ig.system.height);
            this.kittyImage.drawTile(ig.system.width / 2 - this.kittyImage.width / 8, ig.system.height / 2 - this.kittyImage.height / 4, this.kittyAnim, 218, 325);
            this.kittyTitleImage.drawTile(ig.system.width / 2 - this.kittyTitleImage.width / 2, ig.system.height / 2 + this.kittyImage.height / 4 + 10, this.kittyAnim, 380, 37);
            ig.system.context.globalAlpha = 1
        }
    })
});
ig.baked = !0;
ig.module("game.entities.pointer").requires("impact.entity").defines(function() {
    EntityPointer = ig.Entity.extend({
        type: ig.Entity.TYPE.A,
        checkAgainst: ig.Entity.TYPE.B,
        isClicking: !1,
        isHovering: !1,
        firstClick: !1,
        isReleased: !1,
        hoveringItem: null,
        objectArray: [],
        ignorePause: !0,
        zIndex: 5E3,
        check: function(b) {
            this.objectArray.push(b)
        },
        clickObject: function(b) {
            this.isClicking && !this.firstClick && "function" == typeof b.clicked && b.clicked();
            this.firstClick && !this.isReleased && "function" == typeof b.clicking && b.clicking();
            this.firstClick && this.isReleased && "function" == typeof b.released && b.released()
        },
        refreshPos: function() {
            if (ig.ua.mobile) {
                var b = window.innerHeight / mobileHeight;
                this.pos.x = ig.input.mouse.x / (window.innerWidth / mobileWidth) - this.size.x / 2 + ig.game.screen.x;
                this.pos.y = ig.input.mouse.y / b - this.size.y / 2
            } else this.pos.x = ig.input.mouse.x / multiplier - this.size.x / 2 + ig.game.screen.x,
            this.pos.y = ig.input.mouse.y / multiplier - this.size.y / 2
        },
        update: function() {
            this.refreshPos();
            var b = null,
            c = -1;
            for (a = this.objectArray.length - 1; - 1 < a; a--) this.objectArray[a].zIndex > c && (c = this.objectArray[a].zIndex, b = this.objectArray[a]);
            null != b ? (null != this.hoveringItem && "function" == typeof this.hoveringItem.leave && this.hoveringItem != b && this.hoveringItem.leave(), null != this.hoveringItem && "function" == typeof this.hoveringItem.over && this.hoveringItem == b && this.hoveringItem.over(), this.hoveringItem = b, this.clickObject(b), this.objectArray = []) : null != this.hoveringItem && "function" == typeof this.hoveringItem.leave && (this.hoveringItem.leave(), this.hoveringItem = null);
            this.isClicking && !this.firstClick ? this.firstClick = !0 : this.isReleased && this.firstClick && (this.firstClick = !1);
            this.isClicking = ig.input.pressed("click");
            this.isReleased = ig.input.released("click")
        }
    })
});
ig.baked = !0;
ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function() {
    EntityPointerSelector = EntityPointer.extend({
        zIndex: 5E3,
        _wmDrawBox: !0,
        _wmBoxColor: "rgba(0, 0, 255, 0.7)",
        size: {
            x: 15,
            y: 15
        },
        init: function(b, c, d) {
            this.parent(b, c, d)
        }
    })
});
ig.baked = !0;
ig.module("game.levels.opening").requires("impact.image", "game.entities.opening-kitty").defines(function() {
    LevelOpening = {
        entities: [{
            type: "EntityOpeningKitty",
            x: 520,
            y: 212
        }],
        layer: []
    }
});
ig.baked = !0;
ig.module("game.entities.settings-control").requires("impact.entity").defines(function() {
    EntitySettingsControl = ig.Entity.extend({
        zIndex: 3E3,
        offImage: new ig.Image("media/graphics/game/ui/audio0.png"),
        onImage: new ig.Image("media/graphics/game/ui/audio1.png"),
        buttonRect: {
            x: 0,
            y: 0,
            w: 80,
            h: 68
        },
        buttonDown: !1,
        audioMuted: !0,
        pointer: null,
        control: null,
        hidden: !1,
        init: function(b, c, d) {
            this.parent(b, c, d)
        },
        ready: function() {
            this.pointer = ig.game.getEntitiesByType(EntityPointer)[0]; (this.control = ig.game.getEntitiesByType(EntityHomeControl)[0]) || (this.control = ig.game.getEntitiesByType(EntityGameControl)[0]);
            this.control || (this.control = ig.game.getEntitiesByType(EntityShopControl)[0]);
            this.audioMuted = ig.game.muted
        },
        draw: function() {
            if (!this.hidden) {
                var b = ig.system.context,
                c = this.buttonRect.x + this.pos.x - this.offset.x - ig.game._rscreen.x,
                d = this.buttonRect.y + this.pos.y - this.offset.y - ig.game._rscreen.y;
                this.buttonDown && (d += 2);
                b.font = "10px mainfont, Helvetica, Verdana";
                b.measureText("m");
                this.audioMuted ? this.offImage.draw(c, d) : this.onImage.draw(c, d)
            }
        },
        show: function() {
            this.hidden = !1
        },
        hide: function() {
            this.hidden = !0
        },
        update: function() {
            this.hidden || this.checkClicks()
        },
        aabbCheck: function(b, c) {
            return b.x + b.w > c.x && b.x < c.x + c.w && b.y + b.h > c.y && b.y < c.y + c.h ? !0 : !1
        },
        checkClicks: function() {
            this.pointer.refreshPos();
            var b = {};
            b.x = this.pointer.pos.x;
            b.y = this.pointer.pos.y;
            b.w = this.pointer.size.x;
            b.h = this.pointer.size.y;
            var c = {};
            c.x = this.buttonRect.x + this.pos.x;
            c.y = this.buttonRect.y + this.pos.y;
            c.w = this.buttonRect.w;
            c.h = this.buttonRect.h;
            this.aabbCheck(b, c) ? (this.buttonDown = !1, ig.input.state("click") && (this.buttonDown = !0), ig.input.released("click") && (this.buttonDown = !1, this.toggleAudio(), this.audioMuted || ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))) : this.buttonDown = !1
        },
        muteAudio: function() {
            ig.game.muted = !0;
            ig.soundHandler.setMusicVolume(0);
            ig.soundHandler.setSfxVolume(0);
            ig.game.savePlayerStats();
            this.audioMuted = !0
        },
        unmuteAudio: function() {
            ig.game.muted = !1;
            ig.soundHandler.setMusicVolume(ig.game.musicVolume);
            ig.soundHandler.setSfxVolume(ig.game.sfxVolume);
            ig.game.savePlayerStats();
            this.audioMuted = !1
        },
        toggleAudio: function() {
            this.audioMuted ? this.unmuteAudio() : this.muteAudio()
        }
    })
});
ig.baked = !0;
ig.module("game.entities.select-location-control").requires("impact.entity").defines(function() {
    EntitySelectLocationControl = ig.Entity.extend({
        zIndex: 2E3,
        bgImage: new ig.Image("media/graphics/game/ui/selectbg0.png"),
        titlePos: {
            x: 256,
            y: 0
        },
        bigButtonImage: new ig.Image("media/graphics/game/ui/button0.png"),
        smallButtonImage: new ig.Image("media/graphics/game/ui/button2.png"),
        locations: [{
            locId: 0,
            str: "",
            rect: {
                x: 110,
                y: 30,
                w: 300,
                h: 85
            },
            down: !1
        },
        {
            locId: 1,
            str: "",
            rect: {
                x: 110,
                y: 116,
                w: 300,
                h: 85
            },
            down: !1
        },
        {
            locId: 2,
            str: "",
            rect: {
                x: 110,
                y: 202,
                w: 300,
                h: 85
            },
            down: !1
        }],
        menuRect: {
            x: 63,
            y: 290,
            w: 172,
            h: 61
        },
        menuDown: !1,
        shopRect: {
            x: 277,
            y: 290,
            w: 172,
            h: 61
        },
        shopDown: !1,
        pointer: null,
        control: null,
        hidden: !0,
        showDone: !1,
        hideDone: !1,
        init: function(b, c, d) {
            this.parent(b, c, d)
        },
        ready: function() {
            this.pointer = ig.game.getEntitiesByType(EntityPointer)[0];
            this.control = ig.game.getEntitiesByType(EntityHomeControl)[0];
            this.locations[0].str = _STRINGS.LOCATIONS["0"];
            this.locations[1].str = _STRINGS.LOCATIONS["1"];
            this.locations[2].str = _STRINGS.LOCATIONS["2"]
        },
        draw: function() {
            if (!this.hidden) {
                ig.system.context.globalAlpha = 0.75;
                ig.system.context.fillStyle = "#000000";
                ig.system.context.fillRect(0, 0, ig.system.width, ig.system.height);
                ig.system.context.globalAlpha = 1;
                this.bgImage.draw(this.pos.x - this.offset.x - ig.game._rscreen.x, this.pos.y - this.offset.y - ig.game._rscreen.y);
                var b = ig.system.context,
                c = _STRINGS.UI.LOCATION,
                d = this.pos.x - this.offset.x - ig.game._rscreen.x + this.titlePos.x,
                e = this.pos.y - this.offset.y - ig.game._rscreen.y + this.titlePos.y;
                b.save();
                b.font = "52px mainfont, Helvetica, Verdana";
                var f = b.measureText("m").width;
                b.translate(d, e + f / 3);
                b.textAlign = "center";
                b.strokeStyle = "#ffffff";
                b.lineWidth = 15;
                b.strokeText(c, 0, 0);
                b.fillStyle = "#000000";
                b.fillText(c, 0, 0);
                c = _STRINGS.UI.SELECT;
                b.translate(0, -f);
                b.strokeStyle = "#ffffff";
                b.lineWidth = 15;
                b.strokeText(c, 0, 0);
                b.fillStyle = "#000000";
                b.fillText(c, 0, 0);
                b.restore();
                for (var g = 0; g < this.locations.length; g++) {
                    var m = this.locations[g],
                    d = m.rect.x + this.pos.x - this.offset.x - ig.game._rscreen.x,
                    e = m.rect.y + this.pos.y - this.offset.y - ig.game._rscreen.y;
                    m.down && (e += 2);
                    c = m.str;
                    b.font = "20px mainfont, Helvetica, Verdana";
                    f = b.measureText("m").width;
                    this.bigButtonImage.draw(d, e);
                    d += m.rect.w / 2;
                    e += m.rect.h / 2 + f / 3;
                    b.save();
                    b.translate(d, e - 2);
                    b.textAlign = "center";
                    b.fillStyle = "#af8013";
                    b.fillText(c, 0, 2);
                    b.fillStyle = "#ffffff";
                    b.fillText(c, 0, 0);
                    b.restore()
                }
                d = this.menuRect.x + this.pos.x - this.offset.x - ig.game._rscreen.x;
                e = this.menuRect.y + this.pos.y - this.offset.y - ig.game._rscreen.y;
                this.menuDown && (e += 2);
                c = _STRINGS.UI.HOME;
                b.font = "24px mainfont, Helvetica, Verdana";
                f = b.measureText("m").width;
                this.smallButtonImage.draw(d, e);
                d += this.menuRect.w / 2;
                e += this.menuRect.h / 2 + f / 3;
                b.save();
                b.translate(d, e - 2);
                b.textAlign = "center";
                b.fillStyle = "#af8013";
                b.fillText(c, 0, 2);
                b.fillStyle = "#ffffff";
                b.fillText(c, 0, 0);
                b.restore();
                d = this.shopRect.x + this.pos.x - this.offset.x - ig.game._rscreen.x;
                e = this.shopRect.y + this.pos.y - this.offset.y - ig.game._rscreen.y;
                this.shopDown && (e += 2);
                c = _STRINGS.UI.SHOP;
                b.font = "24px mainfont, Helvetica, Verdana";
                f = b.measureText("m").width;
                this.smallButtonImage.draw(d, e);
                d += this.shopRect.w / 2;
                e += this.shopRect.h / 2 + f / 3;
                b.save();
                b.translate(d, e - 2);
                b.textAlign = "center";
                b.fillStyle = "#af8013";
                b.fillText(c, 0, 2);
                b.fillStyle = "#ffffff";
                b.fillText(c, 0, 0);
                b.restore()
            }
        },
        show: function() {
            this.hideDone = this.showDone = this.hidden = !1;
            this.offset.y = ig.system.height;
            this.tweenObj = this.tween({
                offset: {
                    x: 0,
                    y: 0
                }
            },
            0.5, {
                easing: ig.Tween.Easing.Elastic.EaseOut,
                entity: this,
                onComplete: function() {
                    this.entity.showDone = !0
                }
            });
            this.tweenObj.start()
        },
        hide: function() {
            this.hideDone = this.showDone = !1;
            this.offset.y = 0;
            this.tweenObj = this.tween({
                offset: {
                    x: 0,
                    y: ig.system.height
                }
            },
            0.5, {
                easing: ig.Tween.Easing.Elastic.EaseIn,
                entity: this,
                onComplete: function() {
                    this.entity.hideDone = !0;
                    this.entity.hidden = !0
                }
            });
            this.tweenObj.start()
        },
        update: function() {
            if (!this.hidden && (this.tweenObj && this.tweenObj.update(), this.showDone && this.checkClicks(), 0 < this.tweens.length)) {
                for (var b = [], c = 0; c < this.tweens.length; c++) this.tweens[c].update(),
                this.tweens[c].complete || b.push(this.tweens[c]);
                this.tweens = b
            }
        },
        aabbCheck: function(b, c) {
            return b.x + b.w > c.x && b.x < c.x + c.w && b.y + b.h > c.y && b.y < c.y + c.h ? !0 : !1
        },
        checkClicks: function() {
            this.pointer.refreshPos();
            var b = {};
            b.x = this.pointer.pos.x;
            b.y = this.pointer.pos.y;
            b.w = this.pointer.size.x;
            b.h = this.pointer.size.y;
            var c = {};
            c.x = this.menuRect.x + this.pos.x;
            c.y = this.menuRect.y + this.pos.y;
            c.w = this.menuRect.w;
            c.h = this.menuRect.h;
            this.aabbCheck(b, c) ? (this.menuDown = !1, ig.input.state("click") && (this.menuDown = !0), ig.input.released("click") && (this.menuDown = !1, this.hide(), this.control.unpause(), ig.game.director.jumpTo(LevelHome), ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))) : this.menuDown = !1;
            c = {};
            c.x = this.shopRect.x + this.pos.x;
            c.y = this.shopRect.y + this.pos.y;
            c.w = this.shopRect.w;
            c.h = this.shopRect.h;
            this.aabbCheck(b, c) ? (this.shopDown = !1, ig.input.state("click") && (this.shopDown = !0), ig.input.released("click") && (this.shopDown = !1, this.control.playShop(), ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))) : this.shopDown = !1;
            for (var d = 0; d < this.locations.length; d++) {
                var e = this.locations[d],
                c = {};
                c.x = e.rect.x + this.pos.x;
                c.y = e.rect.y + this.pos.y;
                c.w = e.rect.w;
                c.h = e.rect.h;
                this.aabbCheck(b, c) ? (e.down = !1, ig.input.state("click") && (e.down = !0), ig.input.released("click") && (e.down = !1, ig.game.selectedLocation = e.locId, this.control.playGame(), ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))) : e.down = !1
            }
        }
    })
});
ig.baked = !0;
ig.module("game.entities.tutorial-prompt-control").requires("impact.entity").defines(function() {
    EntityTutorialPromptControl = ig.Entity.extend({
        zIndex: 2E3,
        bgImage: new ig.Image("media/graphics/game/ui/selectbg1.png"),
        titlePos: {
            x: 256,
            y: 0
        },
        contentPos: {
            x: 256,
            y: 133
        },
        smallButtonImage: new ig.Image("media/graphics/game/ui/button2.png"),
        noRect: {
            x: 63,
            y: 216,
            w: 172,
            h: 61
        },
        noDown: !1,
        yesRect: {
            x: 277,
            y: 216,
            w: 172,
            h: 61
        },
        yesDown: !1,
        pointer: null,
        control: null,
        hidden: !0,
        showDone: !1,
        hideDone: !1,
        init: function(b, c, d) {
            this.parent(b, c, d)
        },
        ready: function() {
            this.pointer = ig.game.getEntitiesByType(EntityPointer)[0]; (this.control = ig.game.getEntitiesByType(EntityHomeControl)[0]) || (this.control = ig.game.getEntitiesByType(EntityGameControl)[0]);
            this.control || (this.control = ig.game.getEntitiesByType(EntityTutorialControl)[0])
        },
        draw: function() {
            if (!this.hidden) {
                ig.system.context.globalAlpha = 0.75;
                ig.system.context.fillStyle = "#000000";
                ig.system.context.fillRect(0, 0, ig.system.width, ig.system.height);
                ig.system.context.globalAlpha = 1;
                this.bgImage.draw(this.pos.x - this.offset.x - ig.game._rscreen.x, this.pos.y - this.offset.y - ig.game._rscreen.y);
                var b = ig.system.context,
                c = _STRINGS.Tutorial.WouldYou2,
                d = this.pos.x - this.offset.x - ig.game._rscreen.x + this.contentPos.x,
                e = this.pos.y - this.offset.y - ig.game._rscreen.y + this.contentPos.y;
                b.save();
                b.font = "28px mainfont, Helvetica, Verdana";
                var f = b.measureText("m").width;
                b.translate(d, e + f / 3);
                b.textAlign = "center";
                b.strokeStyle = "#000000";
                b.lineWidth = 8;
                b.strokeText(c, 0, 0);
                b.fillStyle = "#ffffff";
                b.fillText(c, 0, 0);
                c = _STRINGS.Tutorial.WouldYou1;
                b.translate(0, -f);
                b.strokeStyle = "#000000";
                b.lineWidth = 8;
                b.strokeText(c, 0, 0);
                b.fillStyle = "#ffffff";
                b.fillText(c, 0, 0);
                b.restore();
                d = this.noRect.x + this.pos.x - this.offset.x - ig.game._rscreen.x;
                e = this.noRect.y + this.pos.y - this.offset.y - ig.game._rscreen.y;
                this.noDown && (e += 2);
                c = _STRINGS.Tutorial.NO;
                b.font = "24px mainfont, Helvetica, Verdana";
                f = b.measureText("m").width;
                this.smallButtonImage.draw(d, e);
                d += this.noRect.w / 2;
                e += this.noRect.h / 2 + f / 3;
                b.save();
                b.translate(d, e - 2);
                b.textAlign = "center";
                b.fillStyle = "#af8013";
                b.fillText(c, 0, 2);
                b.fillStyle = "#ffffff";
                b.fillText(c, 0, 0);
                b.restore();
                d = this.yesRect.x + this.pos.x - this.offset.x - ig.game._rscreen.x;
                e = this.yesRect.y + this.pos.y - this.offset.y - ig.game._rscreen.y;
                this.yesDown && (e += 2);
                c = _STRINGS.Tutorial.YES;
                b.font = "24px mainfont, Helvetica, Verdana";
                f = b.measureText("m").width;
                this.smallButtonImage.draw(d, e);
                d += this.yesRect.w / 2;
                e += this.yesRect.h / 2 + f / 3;
                b.save();
                b.translate(d, e - 2);
                b.textAlign = "center";
                b.fillStyle = "#af8013";
                b.fillText(c, 0, 2);
                b.fillStyle = "#ffffff";
                b.fillText(c, 0, 0);
                b.restore()
            }
        },
        show: function() {
            this.hideDone = this.showDone = this.hidden = !1;
            this.offset.y = ig.system.height;
            this.tweenObj = this.tween({
                offset: {
                    x: 0,
                    y: 0
                }
            },
            0.5, {
                easing: ig.Tween.Easing.Elastic.EaseOut,
                entity: this,
                onComplete: function() {
                    this.entity.showDone = !0
                }
            });
            this.tweenObj.start()
        },
        hide: function() {
            this.hideDone = this.showDone = !1;
            this.offset.y = 0;
            this.tweenObj = this.tween({
                offset: {
                    x: 0,
                    y: ig.system.height
                }
            },
            0.5, {
                easing: ig.Tween.Easing.Elastic.EaseIn,
                entity: this,
                onComplete: function() {
                    this.entity.hideDone = !0;
                    this.entity.hidden = !0
                }
            });
            this.tweenObj.start()
        },
        update: function() {
            if (!this.hidden && (this.tweenObj && this.tweenObj.update(), this.showDone && this.checkClicks(), 0 < this.tweens.length)) {
                for (var b = [], c = 0; c < this.tweens.length; c++) this.tweens[c].update(),
                this.tweens[c].complete || b.push(this.tweens[c]);
                this.tweens = b
            }
        },
        aabbCheck: function(b, c) {
            return b.x + b.w > c.x && b.x < c.x + c.w && b.y + b.h > c.y && b.y < c.y + c.h ? !0 : !1
        },
        checkClicks: function() {
            this.pointer.refreshPos();
            var b = {};
            b.x = this.pointer.pos.x;
            b.y = this.pointer.pos.y;
            b.w = this.pointer.size.x;
            b.h = this.pointer.size.y;
            var c = {};
            c.x = this.noRect.x + this.pos.x;
            c.y = this.noRect.y + this.pos.y;
            c.w = this.noRect.w;
            c.h = this.noRect.h;
            this.aabbCheck(b, c) ? (this.noDown = !1, ig.input.state("click") && (this.noDown = !0), ig.input.released("click") && (this.noDown = !1, this.hidden = this.hideDone = !0, this.control.showSelectLocation(), ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))) : this.noDown = !1;
            c = {};
            c.x = this.yesRect.x + this.pos.x;
            c.y = this.yesRect.y + this.pos.y;
            c.w = this.yesRect.w;
            c.h = this.yesRect.h;
            this.aabbCheck(b, c) ? (this.yesDown = !1, ig.input.state("click") && (this.yesDown = !0), ig.input.released("click") && (this.yesDown = !1, this.hidden = this.hideDone = !0, this.control.playTutorial(), ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))) : this.yesDown = !1
        }
    })
});
ig.baked = !0;
ig.module("game.entities.tutorial-control").requires("impact.entity").defines(function() {
    EntityTutorialControl = ig.Entity.extend({
        zIndex: 2E3,
        bgImage: new ig.Image("media/graphics/game/ui/selectbg0.png"),
        tutorialDesktopImage: new ig.Image("media/graphics/game/ui/tutorial-desktop.png"),
        tutorialMobileImage: new ig.Image("media/graphics/game/ui/tutorial-mobile.png"),
        titlePos: {
            x: 256,
            y: 0
        },
        movePos: {
            x: 128,
            y: 45
        },
        attackPos: {
            x: 384,
            y: 45
        },
        smallButtonImage: new ig.Image("media/graphics/game/ui/button2.png"),
        nextRect: {
            x: 170,
            y: 287,
            w: 172,
            h: 61
        },
        nextDown: !1,
        pointer: null,
        control: null,
        hidden: !0,
        showDone: !1,
        hideDone: !1,
        init: function(b, c, d) {
            this.parent(b, c, d)
        },
        ready: function() {
            this.pointer = ig.game.getEntitiesByType(EntityPointer)[0]; (this.control = ig.game.getEntitiesByType(EntityHomeControl)[0]) || (this.control = ig.game.getEntitiesByType(EntityGameControl)[0]);
            this.control || (this.control = ig.game.getEntitiesByType(EntityTutorialControl)[0])
        },
        draw: function() {
            if (!this.hidden) {
                ig.system.context.globalAlpha = 0.75;
                ig.system.context.fillStyle = "#000000";
                ig.system.context.fillRect(0, 0, ig.system.width, ig.system.height);
                ig.system.context.globalAlpha = 1;
                this.bgImage.draw(this.pos.x - this.offset.x - ig.game._rscreen.x, this.pos.y - this.offset.y - ig.game._rscreen.y);
                ig.ua.mobile ? this.tutorialMobileImage.draw(this.pos.x - this.offset.x - ig.game._rscreen.x, this.pos.y - this.offset.y - ig.game._rscreen.y) : this.tutorialDesktopImage.draw(this.pos.x - this.offset.x - ig.game._rscreen.x, this.pos.y - this.offset.y - ig.game._rscreen.y);
                var b = ig.system.context,
                c = _STRINGS.Tutorial.HOWTOPLAY,
                d = this.pos.x - this.offset.x - ig.game._rscreen.x + this.titlePos.x,
                e = this.pos.y - this.offset.y - ig.game._rscreen.y + this.titlePos.y;
                b.save();
                b.font = "52px mainfont, Helvetica, Verdana";
                var f = b.measureText("m").width;
                b.translate(d, e + f / 3);
                b.textAlign = "center";
                b.strokeStyle = "#ffffff";
                b.lineWidth = 15;
                b.strokeText(c, 0, 0);
                b.fillStyle = "#000000";
                b.fillText(c, 0, 0);
                b.restore();
                c = _STRINGS.Tutorial.MOVE;
                d = this.pos.x - this.offset.x - ig.game._rscreen.x + this.movePos.x;
                e = this.pos.y - this.offset.y - ig.game._rscreen.y + this.movePos.y;
                b.save();
                b.font = "30px mainfont, Helvetica, Verdana";
                f = b.measureText("m").width;
                b.translate(d, e + f / 3);
                b.textAlign = "center";
                b.fillStyle = "#000000";
                b.fillText(c, 0, 0);
                b.restore();
                c = _STRINGS.Tutorial.ATTACK;
                d = this.pos.x - this.offset.x - ig.game._rscreen.x + this.attackPos.x;
                e = this.pos.y - this.offset.y - ig.game._rscreen.y + this.attackPos.y;
                b.save();
                b.font = "30px mainfont, Helvetica, Verdana";
                f = b.measureText("m").width;
                b.translate(d, e + f / 3);
                b.textAlign = "center";
                b.fillStyle = "#000000";
                b.fillText(c, 0, 0);
                b.restore();
                d = this.nextRect.x + this.pos.x - this.offset.x - ig.game._rscreen.x;
                e = this.nextRect.y + this.pos.y - this.offset.y - ig.game._rscreen.y;
                this.nextDown && (e += 2);
                c = _STRINGS.Tutorial.NEXT;
                b.font = "24px mainfont, Helvetica, Verdana";
                f = b.measureText("m").width;
                this.smallButtonImage.draw(d, e);
                d += this.nextRect.w / 2;
                e += this.nextRect.h / 2 + f / 3;
                b.save();
                b.translate(d, e - 2);
                b.textAlign = "center";
                b.fillStyle = "#af8013";
                b.fillText(c, 0, 2);
                b.fillStyle = "#ffffff";
                b.fillText(c, 0, 0);
                b.restore()
            }
        },
        show: function() {
            this.hideDone = this.showDone = this.hidden = !1;
            this.offset.y = ig.system.height;
            this.tweenObj = this.tween({
                offset: {
                    x: 0,
                    y: 0
                }
            },
            0.5, {
                easing: ig.Tween.Easing.Elastic.EaseOut,
                entity: this,
                onComplete: function() {
                    this.entity.showDone = !0
                }
            });
            this.tweenObj.start()
        },
        hide: function() {
            this.hideDone = this.showDone = !1;
            this.offset.y = 0;
            this.tweenObj = this.tween({
                offset: {
                    x: 0,
                    y: ig.system.height
                }
            },
            0.5, {
                easing: ig.Tween.Easing.Elastic.EaseIn,
                entity: this,
                onComplete: function() {
                    this.entity.hideDone = !0;
                    this.entity.hidden = !0
                }
            });
            this.tweenObj.start()
        },
        update: function() {
            if (!this.hidden && (this.tweenObj && this.tweenObj.update(), this.showDone && this.checkClicks(), 0 < this.tweens.length)) {
                for (var b = [], c = 0; c < this.tweens.length; c++) this.tweens[c].update(),
                this.tweens[c].complete || b.push(this.tweens[c]);
                this.tweens = b
            }
        },
        aabbCheck: function(b, c) {
            return b.x + b.w > c.x && b.x < c.x + c.w && b.y + b.h > c.y && b.y < c.y + c.h ? !0 : !1
        },
        checkClicks: function() {
            this.pointer.refreshPos();
            var b = {};
            b.x = this.pointer.pos.x;
            b.y = this.pointer.pos.y;
            b.w = this.pointer.size.x;
            b.h = this.pointer.size.y;
            var c = {};
            c.x = this.nextRect.x + this.pos.x;
            c.y = this.nextRect.y + this.pos.y;
            c.w = this.nextRect.w;
            c.h = this.nextRect.h;
            this.aabbCheck(b, c) ? (this.nextDown = !1, ig.input.state("click") && (this.nextDown = !0), ig.input.released("click") && (this.nextDown = !1, this.hidden = this.hideDone = !0, this.control.showSelectLocation(), ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))) : this.nextDown = !1
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-characterbase").requires("impact.entity").defines(function() {
    EntityGameCharacterbase = ig.Entity.extend({
        zIndex: 200,
        pos: {
            x: 0,
            y: 0
        },
        rect: {
            x: 0,
            y: 0,
            w: 0,
            h: 0
        },
        dropCoins: 0,
        isPlayer: !1,
        shakeOffset: {
            x: 0,
            y: 0
        },
        shakeTime: 0,
        shakeDuration: 0.01,
        shakeAmount: 2,
        worldPos: {
            x: 0,
            y: 0
        },
        spriteAlpha: 1,
        spriteOffset: {
            x: 70,
            y: 160
        },
        spriteAnim: null,
        state: 0,
        shadowRect: {
            x: -30,
            y: -10,
            w: 45,
            h: 20
        },
        spriteSheet: new ig.AnimationSheet("media/graphics/game/spritesheets/player.png", 140, 160),
        ultraSpriteSheet: new ig.AnimationSheet("media/graphics/game/spritesheets/player_ultra.png", 140, 160),
        spriteAnim: null,
        stateAnim: [],
        baseArmor: 0,
        curArmor: 0,
        baseMoveMaxSpeed: {
            x: 90,
            y: 90
        },
        moveMaxSpeed: {
            x: 90,
            y: 90
        },
        moveSpeed: {
            x: 0,
            y: 0
        },
        baseHP: 30,
        maxHP: 30,
        curHP: 30,
        baseDamage: 1,
        damage: 1,
        baseSP: 12,
        maxSP: 12,
        curSP: 12,
        baseRegenSP: 1,
        regenSP: 1,
        baseRage: 15,
        maxRage: 15,
        curRage: 0,
        baseRegenRage: -1,
        regenRage: -1,
        rageRegenMultiplier: 3,
        rageOn: !1,
        rageLow: !1,
        rageLowTime: 0,
        lastAttackHitTime: 0,
        lastAttackType: 0,
        isMoving: !1,
        moveVector: {
            x: 0,
            y: 0
        },
        moveDestination: {
            x: 0,
            y: 0
        },
        moveDestinationChanged: !0,
        hitFrom: 0,
        facing: 0,
        idleState: 0,
        walkState: 1,
        attack1State: 2,
        attack2BuildupState: 3,
        attack2State: 4,
        attack3BuildupState: 6,
        attack3State: 7,
        attack3RecoveryState: 8,
        attack4BuildupState: 9,
        attack4State: 10,
        attack4RecoveryState: 11,
        hitState: 12,
        knockdownState: 13,
        getupState: 14,
        dyingState: 15,
        transformState: 16,
        blockState: 17,
        stateTime: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        nextStateStack: [],
        hitBox: {
            x: -40,
            y: -20,
            w: 60,
            h: 40
        },
        hitList: [],
        knockbackDistance: 120,
        attackBox: [{
            x: 0,
            y: -20,
            w: 50,
            h: 40
        },
        {
            x: 0,
            y: -20,
            w: 50,
            h: 40
        },
        {
            x: 0,
            y: -20,
            w: 50,
            h: 40
        },
        {
            x: -15,
            y: -20,
            w: 60,
            h: 40
        }],
        attackHitDuration: [0.3, 0.4, 0.5, 0.6],
        attackHitMoveVector: [{
            ux: -1,
            uy: 0,
            l: 5
        },
        {
            ux: -1,
            uy: 0,
            l: 5
        },
        {
            ux: -1,
            uy: 0,
            l: 10
        },
        {
            ux: -1,
            uy: 0,
            l: 20
        }],
        attackDamage: [{
            hp: 2,
            duration: 0,
            sp: 0,
            rage: 1,
            canKill: !1
        },
        {
            hp: 3,
            duration: 0,
            sp: 0,
            rage: 1,
            canKill: !1
        },
        {
            hp: 4,
            duration: 0,
            sp: 0,
            rage: 1
        },
        {
            hp: 5,
            duration: 0,
            sp: 15,
            rage: 2
        }],
        attackMoveVector: [{
            ux: 1,
            uy: 0,
            l: 5
        },
        {
            ux: 1,
            uy: 0,
            l: 12
        },
        {
            ux: 1,
            uy: 0,
            l: 15
        },
        {
            ux: 1,
            uy: 0,
            l: 25
        }],
        attackEffect: [{
            x: 0,
            y: -90,
            id: 0
        },
        {
            x: 0,
            y: -90,
            id: 0
        },
        {
            x: 0,
            y: -90,
            id: 0
        },
        {
            x: 0,
            y: -90,
            id: 0
        }],
        attackChainWindow: [0.5, 0.5, 0.5],
        transformKnockbackBox: {
            x: -90,
            y: -40,
            w: 180,
            h: 80
        },
        transformKnockbackHitDuration: 0.2,
        transformKnockbackHitMoveVector: {
            ux: -1,
            uy: 0,
            l: 20
        },
        transformKnockbackDamage: {
            hp: 1,
            duration: 0,
            sp: 20,
            rage: 0
        },
        transformKnockbackEffect: {
            x: 0,
            y: -90,
            id: 0
        },
        transformCooldown: 15,
        lastTransformEndTime: -15,
        lastBlockTime: 0,
        minBlockTime: 2,
        noBlockTime: 1,
        blockChance: 0.5,
        lastHitTime: 0,
        hasHit: !1,
        tapTime: 0,
        tapMaxDuration: 0.15,
        isWeak: !1,
        isDead: !1,
        canRage: !1,
        canBlock: !0,
        bloodHeight: 95,
        debugMode: !1,
        control: null,
        ui: null,
        pointer: null,
        init: function(b, c, d) {
            this.parent(b, c, d);
            this.setupAnims()
        },
        ready: function() {
            this.parent();
            this.control = ig.game.getEntitiesByType(EntityGameControl)[0];
            this.ui = ig.game.getEntitiesByType(EntityGameUi)[0];
            this.pointer = ig.game.getEntitiesByType(EntityPointer)[0];
            this.setupStates()
        },
        update: function() {
            this.control.gamePaused || (this.parent(), this.control.gameTime - this.shakeTime > this.shakeDuration && (this.shakeOffset = {
                x: 0,
                y: 0
            }), this.stateAnim[this.state] && this.stateAnim[this.state].update(), this.stateUpdate(this.state), this.checkInputs(), this.checkStates(), this.checkHits(), this.updateHP(), this.updateSP(), this.updateRage(), this.move())
        },
        draw: function() {
            this.parent();
            this.refreshPos();
            var b = ig.system.context;
            b.globalAlpha = this.spriteAlpha;
            var c, d, e, f;
            c = this.shadowRect.x;
            d = this.shadowRect.y;
            e = this.shadowRect.w;
            f = this.shadowRect.h;
            0 == this.facing && (c = -(this.shadowRect.x + this.shadowRect.w));
            c = this.pos.x + c + e / 2;
            d = this.pos.y + d + f / 2;
            f /= 2;
            b.save();
            b.translate(c, d);
            b.scale(3, 1);
            d = b.createRadialGradient(0, 0, 2, 0, 0, f);
            d.addColorStop(0, "rgba(0,0,0,0.33)");
            d.addColorStop(1, "rgba(0,0,0,0)");
            b.fillStyle = d;
            b.beginPath();
            b.arc(0, 0, f, 0, 2 * Math.PI);
            b.fill();
            b.restore();
            this.stateAnim[this.state] && this.stateAnim[this.state].draw(this.pos.x - this.spriteOffset.x + this.shakeOffset.x, this.pos.y - this.spriteOffset.y + this.shakeOffset.y);
            this.drawDebug();
            b.globalAlpha = 1
        },
        drawDebug: function() {
            if (this.debugMode) {
                var b = ig.system.context,
                c = this.pos.x + this.hitBox.x,
                d = this.pos.y + this.hitBox.y,
                e = this.hitBox.w,
                f = this.hitBox.h;
                0 == this.facing && (c = this.pos.x - this.hitBox.x - this.hitBox.w);
                b.save();
                b.strokeStyle = "#0000FF";
                b.lineWidth = 1;
                b.strokeRect(c, d, e, f);
                b.restore();
                this.state == this.attack1State ? (c = this.pos.x + this.attackBox[0].x, d = this.pos.y + this.attackBox[0].y, e = this.attackBox[0].w, f = this.attackBox[0].h, 0 == this.facing && (c = this.pos.x - this.attackBox[0].x - e), b.save(), b.strokeStyle = "#FF0000", b.lineWidth = 1, b.strokeRect(c, d, e, f), b.restore()) : this.state == this.attack2State ? (c = this.pos.x + this.attackBox[1].x, d = this.pos.y + this.attackBox[1].y, e = this.attackBox[1].w, f = this.attackBox[1].h, 0 == this.facing && (c = this.pos.x - this.attackBox[1].x - e), b.save(), b.strokeStyle = "#FF0000", b.lineWidth = 1, b.strokeRect(c, d, e, f), b.restore()) : this.state == this.attack3State ? (c = this.pos.x + this.attackBox[2].x, d = this.pos.y + this.attackBox[2].y, e = this.attackBox[2].w, f = this.attackBox[2].h, 0 == this.facing && (c = this.pos.x - this.attackBox[2].x - e), b.save(), b.strokeStyle = "#FF0000", b.lineWidth = 1, b.strokeRect(c, d, e, f), b.restore()) : this.state == this.attack4State && (c = this.pos.x + this.attackBox[3].x, d = this.pos.y + this.attackBox[3].y, e = this.attackBox[3].w, f = this.attackBox[3].h, 0 == this.facing && (c = this.pos.x - this.attackBox[3].x - e), b.save(), b.strokeStyle = "#FF0000", b.lineWidth = 1, b.strokeRect(c, d, e, f), b.restore());
                this.control.ui.drawSPBar(this);
                this.control.ui.drawHPBar(this)
            }
        },
        setWorldPos: function(b, c) {
            this.worldPos.x = b;
            this.worldPos.y = c;
            this.worldPos.y < this.control.worldMin.y ? (this.worldPos.y = this.control.worldMin.y, this.stackState(this.idleState), this.isMoving = !1) : this.worldPos.y > this.control.worldMax.y && (this.worldPos.y = this.control.worldMax.y, this.stackState(this.idleState), this.isMoving = !1);
            this.control.refreshCameraTargetPos();
            this.refreshPos()
        },
        refreshPos: function() {
            var b = ig.system.height / 2 - (this.control.cameraTargetPos.y - this.worldPos.y);
            this.pos.x = ig.system.width / 2 - (this.control.cameraTargetPos.x - this.worldPos.x);
            this.pos.y = b;
            this.zIndex = 200 + b;
            ig.game.sortEntitiesDeferred()
        },
        setupAnims: function() {
            for (var b = 0; b < this.stateTime.length; b++) this.stateAnim.push(null);
            this.stateAnim[this.idleState] = new ig.Animation(this.spriteSheet, 1, [1], !1);
            this.stateAnim[this.walkState] = new ig.Animation(this.spriteSheet, 0.1, [20, 21, 22, 23, 24, 25], !1);
            this.stateAnim[this.attack1State] = new ig.Animation(this.spriteSheet, 0.2, [2], !0);
            this.stateAnim[this.attack2BuildupState] = new ig.Animation(this.spriteSheet, 0.1, [3], !0);
            this.stateAnim[this.attack2State] = new ig.Animation(this.spriteSheet, 0.2, [4], !0);
            this.stateAnim[this.attack3BuildupState] = new ig.Animation(this.spriteSheet, 0.1, [3], !0);
            this.stateAnim[this.attack3State] = new ig.Animation(this.spriteSheet, 0.2, [5], !0);
            this.stateAnim[this.attack3RecoveryState] = new ig.Animation(this.spriteSheet, 0.1, [3], !0);
            this.stateAnim[this.attack4BuildupState] = new ig.Animation(this.spriteSheet, 0.15, [6, 7], !0);
            this.stateAnim[this.attack4State] = new ig.Animation(this.spriteSheet, 0.3, [8], !0);
            this.stateAnim[this.attack4RecoveryState] = new ig.Animation(this.spriteSheet, 0.3, [9], !0);
            this.stateAnim[this.hitState] = new ig.Animation(this.spriteSheet, 0.1, [10], !0);
            this.stateAnim[this.knockdownState] = new ig.Animation(this.spriteSheet, 0.1, [12, 13, 14, 15, 16, 16, 16], !0);
            this.stateAnim[this.getupState] = new ig.Animation(this.spriteSheet, 0.4, [17], !0);
            this.stateAnim[this.dyingState] = new ig.Animation(this.spriteSheet, 1, [17], !0);
            this.stateAnim[this.transformState] = new ig.Animation(this.ultraSpriteSheet, 0.2, [27, 28, 29], !0);
            this.stateAnim[this.blockState] = new ig.Animation(this.spriteSheet, 0.2, [9], !0);
            this.syncAnimFacing()
        },
        syncAnimFacing: function() {
            for (var b = 0; b < this.stateAnim.length; b++) {
                var c = this.stateAnim[b];
                c && (c.flip.x = 1 == this.facing ? !1 : !0)
            }
        },
        setupStates: function() {
            this.state = this.idleState;
            this.stateStart(this.state)
        },
        checkStates: function() {
            if (! (0 >= this.nextStateStack.length)) {
                for (; ! (0 >= this.nextStateStack.length);) {
                    var b = this.nextStateStack.pop();
                    if (this.state != b || this.state == this.hitState) {
                        this.stateEnd(this.state);
                        this.state = b;
                        this.stateStart(this.state);
                        this.stateTime[this.state] = this.control.gameTime;
                        this.stateAnim[this.state].rewind();
                        break
                    }
                }
                this.nextStateStack = []
            }
        },
        stackState: function(b) {
            if (this.state != b) {
                for (var c = !1,
                d = 0; d < this.nextStateStack.length; d++) if (this.nextStateStack[d] == b) {
                    c = !0;
                    break
                }
                c || this.nextStateStack.push(b)
            }
        },
        stateStart: function(b) {
            switch (b) {
            case this.walkState:
                this.walkStart();
                break;
            case this.attack1State:
                this.attack1Start();
                break;
            case this.knockdownState:
                this.knockdownStart();
                break;
            case this.blockState:
                this.blockStart()
            }
        },
        stateUpdate: function(b) {
            switch (b) {
            case this.walkState:
                this.walkUpdate();
                break;
            case this.attack1State:
                this.attack1Update();
                break;
            case this.attack2BuildupState:
                this.attack2BuildupUpdate();
                break;
            case this.attack2State:
                this.attack2Update();
                break;
            case this.attack3BuildupState:
                this.attack3BuildupUpdate();
                break;
            case this.attack3State:
                this.attack3Update();
                break;
            case this.attack3RecoveryState:
                this.attack3RecoveryUpdate();
                break;
            case this.attack4BuildupState:
                this.attack4BuildupUpdate();
                break;
            case this.attack4State:
                this.attack4Update();
                break;
            case this.attack4RecoveryState:
                this.attack4RecoveryUpdate();
                break;
            case this.hitState:
                this.hitUpdate();
                break;
            case this.knockdownState:
                this.knockdownUpdate();
                break;
            case this.getupState:
                this.getupUpdate();
                break;
            case this.dyingState:
                this.dyingUpdate();
                break;
            case this.blockState:
                this.blockUpdate();
                break;
            case this.transformState:
                this.transformUpdate()
            }
        },
        stateEnd: function() {},
        move: function() {
            if (this.isMoving) {
                var b, c;
                b = this.moveDestination.x - this.worldPos.x;
                c = this.moveDestination.y - this.worldPos.y;
                var d, e;
                d = this.moveSpeed.x * ig.system.tick;
                e = this.moveSpeed.y * ig.system.tick;
                b = Math.abs(b);
                c = Math.abs(c);
                d > b && (d = b);
                e > c && (e = c);
                this.setWorldPos(this.worldPos.x + this.moveVector.x * d, this.worldPos.y + this.moveVector.y * e);
                if (this.worldPos.y == this.control.worldMin.y || this.worldPos.y == this.control.worldMax.y) this.moveDestination.y < this.control.worldMin.y ? this.moveDestination.y = this.control.worldMin.y: this.moveDestination.y > this.control.worldMax.y && (this.moveDestination.y = this.control.worldMax.y);
                b = this.moveDestination.x - this.worldPos.x;
                c = this.moveDestination.y - this.worldPos.y;
                0 == b && 0 == c && (this.stackState(this.idleState), this.isMoving = !1)
            }
        },
        checkInputs: function() {},
        commandAttack: function() {
            if (this.state == this.idleState || this.state == this.walkState) this.stackState(this.attack1State),
            this.isMoving = !1
        },
        addHit: function(b) {
            if (b && this.state != this.dyingState && this.state != this.knockdownState && this.state != this.getupState) {
                0 >= b.direction ? (this.facing = 1, this.syncAnimFacing()) : 0 < b.direction && (this.facing = 0, this.syncAnimFacing());
                var c = this.canBlock,
                d = !1,
                e = this.control.gameTime - this.lastHitTime;
                e <= this.noBlockTime && (c = !1);
                c && (e = this.control.gameTime - this.lastBlockTime, e <= this.minBlockTime ? (d = !0, this.lastBlockTime = this.control.gameTime) : e > this.minBlockTime + this.noBlockTime && Math.random() >= this.blockChance && (d = !0, this.lastBlockTime = this.control.gameTime));
                d ? (b.blocked = !0, b.duration = 0.3, c = b.move, b.move = {},
                b.move.ux = c.ux, b.move.uy = c.uy, b.move.l = 1.5 * c.l, this.hitList.push(b), this.isMoving = !1, this.stackState(this.blockState), c = b.damage.hp, this.curSP <= c && (c = this.curSP - 1, this.lastHitTime = this.control.gameTime), this.damageSP(c), this.control.playBlockedSound()) : (b.blocked = !1, this.hitList.push(b), this.rageOn && (b.duration *= 0.5), this.isWeak || null == b.canKill || !0 == b.canKill ? c = b.damage.hp - this.curArmor: (c = b.damage.hp - this.curArmor, this.curHP <= c && (c = this.curHp - 1)), 0 < c && 0 == b.damage.duration && this.damageHP(c), this.damageSP(b.damage.sp), this.isMoving = !1, 0 < this.curHP ? 0 >= this.curSP ? (this.stackState(this.knockdownState), this.control.playHitKillSound()) : (this.stackState(this.hitState), this.control.playHitSound()) : (this.stackState(this.knockdownState), this.control.playHitKillSound()), this.lastHitTime = this.control.gameTime);
                if (!d && b.effect) {
                    var d = b.effect.id,
                    c = 0,
                    e = b.effect.y,
                    f = this.worldPos.x,
                    g = this.worldPos.y;
                    this.control.addBloodEffect(c, -this.bloodHeight, f, g, b.direction);
                    1 == d && (f = b.source.worldPos.x, g = b.source.worldPos.y, c = b.effect.x);
                    this.control.addPunchEffect(c, e, f, g, b.direction)
                }
                this.shakeTime = this.control.gameTime;
                this.shakeOffset = {
                    x: -this.shakeAmount,
                    y: -this.shakeAmount
                };
                0 < b.direction && (this.shakeOffset.x = this.shakeAmount)
            }
        },
        checkHits: function() {
            for (var b = [], c = 0; c < this.hitList.length; c++) {
                var d = this.hitList[c],
                e = d.duration;
                d.damage && d.damage.duration > e && (e = d.damage.duration);
                var f = this.control.gameTime - d.time;
                f > e ? (0 < d.damage.duration && !d.blocked && f - ig.system.tick < d.damage.duration && (e = d.damage.duration - (f - ig.system.tick), null == d.canKill || !0 == d.canKill ? this.damageHP(d.damage.hp / d.damage.duration * e) : this.damageHP(this.curHP - 1)), b.push(c)) : 0 < d.damage.duration && !d.blocked && (e = ig.system.tick, null == d.canKill || !0 == d.canKill ? this.damageHP(d.damage.hp / d.damage.duration * e) : this.damageHP(this.curHP - 1))
            }
            d = [];
            for (c = 0; c < this.hitList.length; c++) {
                e = !1;
                for (f = 0; f < b.length; f++) if (c == b[f]) {
                    e = !0;
                    break
                }
                e || d.push(this.hitList[c])
            }
            this.hitList = d
        },
        damageHP: function(b) {
            if (b && (this.curHP -= b, 0 >= this.curHP)) {
                this.hitList = [];
                if (this.state != this.getupState && this.state != this.dyingState) {
                    b = !1;
                    for (var c = 0; c < this.nextStateStack.length; c++) if (this.nextStateStack[c] == this.knockdownState) {
                        b = !0;
                        break
                    }
                    b || this.stackState(this.knockdownState)
                }
                this.isMoving = !1
            }
        },
        updateHP: function() {
            if (0 >= this.curHP) {
                if (this.state != this.getupState && this.state != this.dyingState) {
                    for (var b = !1,
                    c = 0; c < this.nextStateStack.length; c++) if (this.nextStateStack[c] == this.knockdownState) {
                        b = !0;
                        break
                    }
                    b || this.stackState(this.knockdownState)
                }
                this.isMoving = !1
            }
        },
        damageSP: function(b) {
            if (b && (this.curSP -= b, 0 >= this.curSP)) {
                if (this.state != this.getupState && this.state != this.dyingState) {
                    b = !1;
                    for (var c = 0; c < this.nextStateStack.length; c++) if (this.nextStateStack[c] == this.knockdownState) {
                        b = !0;
                        break
                    }
                    b || this.stackState(this.knockdownState)
                }
                this.isMoving = !1
            }
        },
        updateSP: function() {
            if (0 >= this.curSP) {
                if (this.state != this.getupState && this.state != this.dyingState) {
                    for (var b = !1,
                    c = 0; c < this.nextStateStack.length; c++) if (this.nextStateStack[c] == this.knockdownState) {
                        b = !0;
                        break
                    }
                    b || this.stackState(this.knockdownState)
                }
                this.isMoving = !1
            } else this.curSP < this.maxSP && (this.curSP += this.regenSP * ig.system.tick, this.curSP > this.maxSP && (this.curSP = this.maxSP))
        },
        addRage: function(b) {
            this.canRage && !(this.control.gameTime - this.lastTransformEndTime <= this.transformCooldown) && (this.curRage += b, this.curRage >= this.maxRage && (this.curRage = this.maxRage, this.rageOn || (this.hasHit = !1, this.stackState(this.transformState))))
        },
        updateRage: function() {
            this.canRage && (this.rageOn ? (this.curRage += this.regenRage * this.rageRegenMultiplier * ig.system.tick, this.curRage > this.maxRage ? this.curRage = this.maxRage: 0 > this.curRage && (this.curRage = 0, this.rageOn = !1, this.deactivateRage(), this.lastTransformEndTime = this.control.gameTime)) : this.curRage < this.maxRage && (this.curRage += this.regenRage * ig.system.tick, this.curRage > this.maxRage ? this.curRage = this.maxRage: 0 > this.curRage && (this.curRage = 0)))
        },
        refreshStats: function() {},
        walkStart: function() {
            this.stateAnim[this.walkState].rewind();
            this.isMoving = !0
        },
        walkUpdate: function() {
            var b, c;
            b = this.moveDestination.x - this.worldPos.x;
            c = this.moveDestination.y - this.worldPos.y;
            if (0 == b && 0 == c) this.stackState(this.idleState),
            this.isMoving = !1;
            else if (this.moveDestinationChanged) {
                var d = Math.sqrt(b * b + c * c);
                if (0 < d) {
                    if (b /= d, c /= d, b != this.moveVector.x || c != this.moveVector.y) this.moveVector.x = b,
                    this.moveVector.y = c
                } else this.moveVector.x = 0,
                this.moveVector.y = 0;
                this.moveDestinationChanged = !1
            }
        },
        attack1Start: function() {
            var b = this.attackChainWindow[0];
            switch (this.lastAttackType) {
            case 1:
                b = this.attackChainWindow[0];
                break;
            case 2:
                b = this.attackChainWindow[1];
                break;
            case 3:
                b = this.attackChainWindow[2]
            }
            var c = !1;
            if (this.control.gameTime - this.lastAttackHitTime <= b) {
                c = !0;
                switch (this.lastAttackType) {
                case 1:
                    this.state = this.attack2BuildupState;
                    break;
                case 2:
                    this.state = this.attack3BuildupState;
                    break;
                case 3:
                    this.state = this.attack4BuildupState;
                    break;
                default:
                    c = !1
                }
                c && (this.stateStart(this.state), this.stateTime[this.state] = this.control.gameTime, this.stateAnim[this.state].rewind())
            }
            c || this.stateAnim[this.attack1State].rewind()
        },
        attack1Update: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[0].ux;
            e = this.attackMoveVector[0].uy;
            c = this.attackMoveVector[0].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.idleState),
            this.hasHit = !1;
            else if (!this.hasHit) {
                d = {};
                d.x = this.pos.x + this.attackBox[0].x;
                d.y = this.pos.y + this.attackBox[0].y;
                d.w = this.attackBox[0].w;
                d.h = this.attackBox[0].h;
                0 == this.facing && (d.x = this.pos.x - this.attackBox[0].x - d.w);
                for (c = 0; c < this.control.enemies.length; c++) if (b = this.control.enemies[c], !b.isDead && !(b.state == b.knockdownState || b.state == b.dyingState || b.state == b.getupState)) if (e = {},
                e.x = b.pos.x + b.hitBox.x, e.y = b.pos.y + b.hitBox.y, e.w = b.hitBox.w, e.h = b.hitBox.h, 0 == b.facing && (e.x = b.pos.x - b.hitBox.x - e.w), this.aabbCheck(d, e)) {
                    e = {
                        source: this
                    };
                    e.time = this.control.gameTime;
                    e.direction = this.facing;
                    e.duration = this.attackHitDuration[0];
                    var f = this.attackDamage[0];
                    e.damage = {};
                    e.damage.hp = f.hp * this.damage;
                    e.damage.duration = f.duration;
                    e.damage.sp = f.sp;
                    e.damage.rage = f.rage;
                    f = this.attackHitMoveVector[0];
                    e.move = {};
                    e.move.ux = f.ux;
                    e.move.uy = f.uy;
                    e.move.l = f.l * this.damage;
                    e.effect = this.attackEffect[0];
                    b.addHit(e);
                    this.hasHit = !0;
                    this.addRage(e.damage.rage)
                }
                this.hasHit && (d = this.attackChainWindow[0], b = this.control.gameTime - this.lastAttackHitTime, 0 == this.lastAttackType ? b <= d && (this.lastAttackType = 1) : this.lastAttackType = 0, this.lastAttackHitTime = this.control.gameTime)
            }
        },
        attack2BuildupUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.attack2State), this.stateAnim[this.attack2State].rewind())
        },
        attack2Update: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[1].ux;
            e = this.attackMoveVector[1].uy;
            c = this.attackMoveVector[1].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.idleState),
            this.hasHit = !1;
            else if (!this.hasHit) {
                d = {};
                d.x = this.pos.x + this.attackBox[1].x;
                d.y = this.pos.y + this.attackBox[1].y;
                d.w = this.attackBox[1].w;
                d.h = this.attackBox[1].h;
                0 == this.facing && (d.x = this.pos.x - this.attackBox[1].x - d.w);
                for (c = 0; c < this.control.enemies.length; c++) if (b = this.control.enemies[c], !b.isDead && !(b.state == b.knockdownState || b.state == b.dyingState || b.state == b.getupState)) if (e = {},
                e.x = b.pos.x + b.hitBox.x, e.y = b.pos.y + b.hitBox.y, e.w = b.hitBox.w, e.h = b.hitBox.h, 0 == b.facing && (e.x = b.pos.x - b.hitBox.x - e.w), this.aabbCheck(d, e)) {
                    e = {
                        source: this
                    };
                    e.time = this.control.gameTime;
                    e.direction = this.facing;
                    e.duration = this.attackHitDuration[1];
                    var f = this.attackDamage[1];
                    e.damage = {};
                    e.damage.hp = f.hp * this.damage;
                    e.damage.duration = f.duration;
                    e.damage.sp = f.sp;
                    e.damage.rage = f.rage;
                    f = this.attackHitMoveVector[1];
                    e.move = {};
                    e.move.ux = f.ux;
                    e.move.uy = f.uy;
                    e.move.l = f.l * this.damage;
                    e.effect = this.attackEffect[1];
                    b.addHit(e);
                    this.hasHit = !0;
                    this.addRage(e.damage.rage)
                }
                this.hasHit && (this.lastAttackHitTime = this.control.gameTime, this.lastAttackType = 2)
            }
        },
        attack3BuildupUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.attack3State), this.stateAnim[this.attack3State].rewind())
        },
        attack3Update: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[2].ux;
            e = this.attackMoveVector[2].uy;
            c = this.attackMoveVector[2].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.attack3RecoveryState),
            this.stateAnim[this.attack3RecoveryState].rewind(),
            this.hasHit = !1;
            else if (!this.hasHit) {
                d = {};
                d.x = this.pos.x + this.attackBox[2].x;
                d.y = this.pos.y + this.attackBox[2].y;
                d.w = this.attackBox[2].w;
                d.h = this.attackBox[2].h;
                0 == this.facing && (d.x = this.pos.x - this.attackBox[2].x - d.w);
                for (c = 0; c < this.control.enemies.length; c++) if (b = this.control.enemies[c], !b.isDead && !(b.state == b.knockdownState || b.state == b.dyingState || b.state == b.getupState)) if (e = {},
                e.x = b.pos.x + b.hitBox.x, e.y = b.pos.y + b.hitBox.y, e.w = b.hitBox.w, e.h = b.hitBox.h, 0 == b.facing && (e.x = b.pos.x - b.hitBox.x - e.w), this.aabbCheck(d, e)) {
                    e = {
                        source: this
                    };
                    e.time = this.control.gameTime;
                    e.direction = this.facing;
                    e.duration = this.attackHitDuration[2];
                    var f = this.attackDamage[2];
                    e.damage = {};
                    e.damage.hp = f.hp * this.damage;
                    e.damage.duration = f.duration;
                    e.damage.sp = f.sp;
                    e.damage.rage = f.rage;
                    f = this.attackHitMoveVector[2];
                    e.move = {};
                    e.move.ux = f.ux;
                    e.move.uy = f.uy;
                    e.move.l = f.l * this.damage;
                    e.effect = this.attackEffect[2];
                    b.addHit(e);
                    this.hasHit = !0;
                    this.addRage(e.damage.rage)
                }
                this.hasHit && (this.lastAttackHitTime = this.control.gameTime, this.lastAttackType = 3)
            }
        },
        attack3RecoveryUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.idleState))
        },
        attack4BuildupUpdate: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[3].ux;
            e = this.attackMoveVector[3].uy;
            c = this.attackMoveVector[3].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.attack4State), this.stateAnim[this.attack4State].rewind())
        },
        attack4Update: function() {
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.attack4RecoveryState),
            this.stateAnim[this.attack4RecoveryState].rewind(),
            this.hasHit = !1;
            else if (!this.hasHit) {
                var b = {};
                b.x = this.pos.x + this.attackBox[3].x;
                b.y = this.pos.y + this.attackBox[3].y;
                b.w = this.attackBox[3].w;
                b.h = this.attackBox[3].h;
                0 == this.facing && (b.x = this.pos.x - this.attackBox[3].x - b.w);
                for (var c = 0; c < this.control.enemies.length; c++) {
                    var d = this.control.enemies[c];
                    if (!d.isDead && !(d.state == d.knockdownState || d.state == d.dyingState || d.state == d.getupState)) {
                        var e = {};
                        e.x = d.pos.x + d.hitBox.x;
                        e.y = d.pos.y + d.hitBox.y;
                        e.w = d.hitBox.w;
                        e.h = d.hitBox.h;
                        0 == d.facing && (e.x = d.pos.x - d.hitBox.x - e.w);
                        if (this.aabbCheck(b, e)) {
                            e = {
                                source: this
                            };
                            e.time = this.control.gameTime;
                            e.direction = this.facing;
                            e.duration = this.attackHitDuration[3];
                            var f = this.attackDamage[3];
                            e.damage = {};
                            e.damage.hp = f.hp * this.damage;
                            e.damage.duration = f.duration;
                            e.damage.sp = f.sp;
                            e.damage.rage = f.rage;
                            f = this.attackHitMoveVector[3];
                            e.move = {};
                            e.move.ux = f.ux;
                            e.move.uy = f.uy;
                            e.move.l = f.l * this.damage;
                            e.effect = this.attackEffect[3];
                            d.addHit(e);
                            this.hasHit = !0;
                            this.addRage(e.damage.rage)
                        }
                    }
                }
                this.hasHit && (this.lastAttackHitTime = this.control.gameTime - this.attackChainWindow[0], this.lastAttackType = 4)
            }
        },
        attack4RecoveryUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.idleState))
        },
        hitUpdate: function() {
            if (0 == this.hitList.length) this.stackState(this.idleState);
            else {
                for (var b = this.hitList[this.hitList.length - 1], c = b.time + b.duration, d = this.control.gameTime - b.time, e = 0; e < this.hitList.length - 1; e++) {
                    var f = this.hitList[e].time + this.hitList[e].duration;
                    f > c && (b = this.hitList[e], c = f, d = this.control.gameTime - this.hitList[e].time)
                }
                c = b.duration;
                e = ig.system.tick;
                d > c && (e -= d - c);
                0 >= b.direction ? (this.facing = 1, this.syncAnimFacing()) : 0 < b.direction && (this.facing = 0, this.syncAnimFacing());
                var g, f = b.move.ux;
                g = b.move.uy;
                b = b.move.l / c;
                0 == this.facing && (f *= -1);
                this.setWorldPos(this.worldPos.x + f * b * e, this.worldPos.y + g * b * e);
                d > c && this.stackState(this.idleState)
            }
        },
        knockdownStart: function() {
            this.curRage = 0
        },
        knockdownUpdate: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = 4 * this.stateAnim[this.state].frameTime,
            d = ig.system.tick;
            b > c && (d -= b - c);
            if (0 < d) {
                var e;
                e = -1;
                c = this.knockbackDistance / c;
                0 == this.facing && (e *= -1);
                this.setWorldPos(this.worldPos.x + e * c * d, this.worldPos.y + 0 * c * d)
            }
            0 >= this.curHP && b > this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length / 5 && (!this.isDead && 0 < this.dropCoins) && (this.control.addCoinEffect(this.dropCoins, this.worldPos.x, this.worldPos.y), this.isDead = !0);
            b > this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length && (0 >= this.curHP ? this.stackState(this.dyingState) : this.stackState(this.getupState))
        },
        getupUpdate: function() {
            0 >= this.curHP ? this.stackState(this.dyingState) : this.control.gameTime - this.stateTime[this.state] > this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length && (0 >= this.curHP ? this.stackState(this.dyingState) : (this.stackState(this.idleState), this.curSP = this.maxSP, this.lastHitTime = 0, this.lastBlockTime = -(this.minBlockTime + this.noBlockTime)))
        },
        dyingUpdate: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = b / c;
            1 < d && (d = 1);
            this.spriteAlpha = 1 - d;
            b > c && (this.isDead = !0, this.kill(), this.control.enemyDefeated())
        },
        blockStart: function() {},
        blockUpdate: function() {
            if (0 == this.hitList.length) this.stackState(this.idleState);
            else {
                for (var b = this.hitList[this.hitList.length - 1], c = b.time + b.duration, d = this.control.gameTime - b.time, e = 0; e < this.hitList.length - 1; e++) {
                    var f = this.hitList[e].time + this.hitList[e].duration;
                    f > c && (b = this.hitList[e], c = f, d = this.control.gameTime - this.hitList[e].time)
                }
                c = b.duration;
                e = ig.system.tick;
                d > c && (e -= d - c);
                var g, f = b.move.ux;
                g = b.move.uy;
                b = b.move.l / c;
                0 == this.facing && (f *= -1);
                this.setWorldPos(this.worldPos.x + f * b * e, this.worldPos.y + g * b * e);
                d > c && this.stackState(this.idleState)
            }
        },
        transformUpdate: function() {
            if (!this.hasHit) {
                var b = {};
                b.x = this.pos.x + this.transformKnockbackBox.x;
                b.y = this.pos.y + this.transformKnockbackBox.y;
                b.w = this.transformKnockbackBox.w;
                b.h = this.transformKnockbackBox.h;
                0 == this.facing && (b.x = this.pos.x - this.transformKnockbackBox.x - b.w);
                for (var c = 0; c < this.control.enemies.length; c++) {
                    var d = this.control.enemies[c];
                    if (!d.isDead) {
                        var e = {};
                        e.x = d.pos.x + d.hitBox.x;
                        e.y = d.pos.y + d.hitBox.y;
                        e.w = d.hitBox.w;
                        e.h = d.hitBox.h;
                        0 == d.facing && (e.x = d.pos.x - d.hitBox.x - e.w);
                        if (this.aabbCheck(b, e)) {
                            e = 1;
                            d.pos.x < this.pos.x && (e = 0);
                            var f = {
                                source: this
                            };
                            f.time = this.control.gameTime;
                            f.direction = e;
                            f.duration = this.transformKnockbackHitDuration;
                            f.damage = this.transformKnockbackDamage;
                            f.move = this.transformKnockbackHitMoveVector;
                            f.effect = this.transformKnockbackEffect;
                            d.addHit(f);
                            this.hasHit = !0
                        }
                    }
                }
            }
            this.control.gameTime - this.stateTime[this.state] > this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length && (this.activateRage(), this.stackState(this.idleState), this.rageOn = !0, this.hasHit = !1)
        },
        aabbCheck: function(b, c) {
            return b.x + b.w > c.x && b.x < c.x + c.w && b.y + b.h > c.y && b.y < c.y + c.h ? !0 : !1
        },
        activateRage: function() {
            this.stateAnim[this.idleState].sheet = this.ultraSpriteSheet;
            this.stateAnim[this.walkState].sheet = this.ultraSpriteSheet;
            this.stateAnim[this.attack1State].sheet = this.ultraSpriteSheet;
            this.stateAnim[this.attack2BuildupState].sheet = this.ultraSpriteSheet;
            this.stateAnim[this.attack2State].sheet = this.ultraSpriteSheet;
            this.stateAnim[this.attack3BuildupState].sheet = this.ultraSpriteSheet;
            this.stateAnim[this.attack3State].sheet = this.ultraSpriteSheet;
            this.stateAnim[this.attack3RecoveryState].sheet = this.ultraSpriteSheet;
            this.stateAnim[this.attack4BuildupState].sheet = this.ultraSpriteSheet;
            this.stateAnim[this.attack4State].sheet = this.ultraSpriteSheet;
            this.stateAnim[this.attack4RecoveryState].sheet = this.ultraSpriteSheet;
            this.stateAnim[this.hitState].sheet = this.ultraSpriteSheet;
            this.stateAnim[this.knockdownState].sheet = this.ultraSpriteSheet;
            this.stateAnim[this.getupState].sheet = this.ultraSpriteSheet;
            this.stateAnim[this.dyingState].sheet = this.ultraSpriteSheet;
            this.stateAnim[this.blockState].sheet = this.ultraSpriteSheet;
            this.moveMaxSpeed.x = 1.5 * this.baseMoveMaxSpeed.x;
            this.moveMaxSpeed.y = 1.5 * this.baseMoveMaxSpeed.y;
            this.stateAnim[this.getupState].frameTime = 0.2;
            this.curSP = this.maxSP;
            this.damage = 1.5 * this.baseDamage;
            this.curArmor = this.baseArmor + 0.5
        },
        deactivateRage: function() {
            this.stateAnim[this.idleState].sheet = this.spriteSheet;
            this.stateAnim[this.walkState].sheet = this.spriteSheet;
            this.stateAnim[this.attack1State].sheet = this.spriteSheet;
            this.stateAnim[this.attack2BuildupState].sheet = this.spriteSheet;
            this.stateAnim[this.attack2State].sheet = this.spriteSheet;
            this.stateAnim[this.attack3BuildupState].sheet = this.spriteSheet;
            this.stateAnim[this.attack3State].sheet = this.spriteSheet;
            this.stateAnim[this.attack3RecoveryState].sheet = this.spriteSheet;
            this.stateAnim[this.attack4BuildupState].sheet = this.spriteSheet;
            this.stateAnim[this.attack4State].sheet = this.spriteSheet;
            this.stateAnim[this.attack4RecoveryState].sheet = this.spriteSheet;
            this.stateAnim[this.hitState].sheet = this.spriteSheet;
            this.stateAnim[this.knockdownState].sheet = this.spriteSheet;
            this.stateAnim[this.getupState].sheet = this.spriteSheet;
            this.stateAnim[this.dyingState].sheet = this.spriteSheet;
            this.stateAnim[this.blockState].sheet = this.spriteSheet;
            this.moveMaxSpeed.x = this.baseMoveMaxSpeed.x;
            this.moveMaxSpeed.y = this.baseMoveMaxSpeed.y;
            this.stateAnim[this.getupState].frameTime = 0.4;
            this.damage = this.baseDamage;
            this.curArmor = this.baseArmor
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-player").requires("impact.entity", "game.entities.game-characterbase").defines(function() {
    EntityGamePlayer = EntityGameCharacterbase.extend({
        spriteOffset: {
            x: 70,
            y: 160
        },
        state: 0,
        spriteSheet: new ig.AnimationSheet("media/graphics/game/spritesheets/player.png", 140, 160),
        ultraSpriteSheet: new ig.AnimationSheet("media/graphics/game/spritesheets/player_ultra.png", 140, 160),
        isPlayer: !0,
        baseArmor: 0,
        curArmor: 0,
        baseMoveMaxSpeed: {
            x: 90,
            y: 90
        },
        moveMaxSpeed: {
            x: 90,
            y: 90
        },
        moveSpeed: {
            x: 0,
            y: 0
        },
        baseHP: 30,
        maxHP: 30,
        curHP: 30,
        baseDamage: 1,
        damage: 1,
        baseSP: 12,
        maxSP: 12,
        curSP: 12,
        baseRegenSP: 1,
        regenSP: 1,
        facing: 0,
        idleState: 0,
        walkState: 1,
        attack1State: 2,
        attack2BuildupState: 3,
        attack2State: 4,
        attack3BuildupState: 6,
        attack3State: 7,
        attack3RecoveryState: 8,
        attack4BuildupState: 9,
        attack4State: 10,
        attack4RecoveryState: 11,
        hitState: 12,
        knockdownState: 13,
        getupState: 14,
        dyingState: 15,
        transformState: 16,
        blockState: 17,
        stateTime: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        hitBox: {
            x: -40,
            y: -20,
            w: 60,
            h: 40
        },
        knockbackDistance: 120,
        attackBox: [{
            x: 0,
            y: -20,
            w: 50,
            h: 40
        },
        {
            x: 0,
            y: -20,
            w: 50,
            h: 40
        },
        {
            x: 0,
            y: -20,
            w: 50,
            h: 40
        },
        {
            x: -15,
            y: -20,
            w: 60,
            h: 40
        }],
        attackHitDuration: [0.4, 0.5, 0.6, 0.7],
        attackHitMoveVector: [{
            ux: -1,
            uy: 0,
            l: 5
        },
        {
            ux: -1,
            uy: 0,
            l: 7
        },
        {
            ux: -1,
            uy: 0,
            l: 10
        },
        {
            ux: -1,
            uy: 0,
            l: 15
        }],
        attackDamage: [{
            hp: 2,
            duration: 0,
            sp: 0,
            rage: 1,
            canKill: !1
        },
        {
            hp: 3,
            duration: 0,
            sp: 0,
            rage: 1,
            canKill: !1
        },
        {
            hp: 4,
            duration: 0,
            sp: 0,
            rage: 1
        },
        {
            hp: 5,
            duration: 0,
            sp: 15,
            rage: 2
        }],
        attackChainWindow: [0.75, 0.75, 0.75],
        attackMoveVector: [{
            ux: 1,
            uy: 0,
            l: 5
        },
        {
            ux: 1,
            uy: 0,
            l: 12
        },
        {
            ux: 1,
            uy: 0,
            l: 15
        },
        {
            ux: 1,
            uy: 0,
            l: 25
        }],
        attackEffect: [{
            x: 45,
            y: -65,
            id: 1
        },
        {
            x: 45,
            y: -65,
            id: 1
        },
        {
            x: 45,
            y: -65,
            id: 1
        },
        {
            x: 45,
            y: -65,
            id: 1
        }],
        minBlockTime: 2,
        noBlockTime: 1,
        blockChance: 0.5,
        tapTime: 0,
        tapMaxDuration: 0.15,
        isDead: !1,
        canRage: !1,
        canBlock: !1,
        control: null,
        ui: null,
        pointer: null,
        init: function(b, c, d) {
            this.parent(b, c, d);
            ig.game.upgrades[0] && (this.damage = this.baseDamage += 0.5);
            ig.game.upgrades[1] && (this.canRage = !0);
            ig.game.upgrades[2] && (this.moveMaxSpeed.x *= 1.2, this.moveMaxSpeed.y *= 1.2);
            ig.game.upgrades[3] && (this.curHP = this.maxHP *= 1.2);
            ig.game.upgrades[4] && (this.curArmor = this.baseArmor += 1)
        },
        ready: function() {
            this.parent()
        },
        update: function() {
            this.parent()
        },
        draw: function() {
            this.parent()
        },
        setupAnims: function() {
            for (var b = 0; b < this.stateTime.length; b++) this.stateAnim.push(null);
            this.stateAnim[this.idleState] = new ig.Animation(this.spriteSheet, 1, [1], !1);
            this.stateAnim[this.walkState] = new ig.Animation(this.spriteSheet, 0.1, [20, 21, 22, 23, 24, 25], !1);
            this.stateAnim[this.attack1State] = new ig.Animation(this.spriteSheet, 0.1, [2], !0);
            this.stateAnim[this.attack2BuildupState] = new ig.Animation(this.spriteSheet, 0.1, [3], !0);
            this.stateAnim[this.attack2State] = new ig.Animation(this.spriteSheet, 0.15, [4], !0);
            this.stateAnim[this.attack3BuildupState] = new ig.Animation(this.spriteSheet, 0.1, [3], !0);
            this.stateAnim[this.attack3State] = new ig.Animation(this.spriteSheet, 0.15, [5], !0);
            this.stateAnim[this.attack3RecoveryState] = new ig.Animation(this.spriteSheet, 0.1, [3], !0);
            this.stateAnim[this.attack4BuildupState] = new ig.Animation(this.spriteSheet, 0.15, [6, 7], !0);
            this.stateAnim[this.attack4State] = new ig.Animation(this.spriteSheet, 0.15, [8], !0);
            this.stateAnim[this.attack4RecoveryState] = new ig.Animation(this.spriteSheet, 0.15, [9], !0);
            this.stateAnim[this.hitState] = new ig.Animation(this.spriteSheet, 0.1, [10], !0);
            this.stateAnim[this.knockdownState] = new ig.Animation(this.spriteSheet, 0.1, [12, 13, 14, 15, 16, 16, 16], !0);
            this.stateAnim[this.getupState] = new ig.Animation(this.spriteSheet, 0.4, [17], !0);
            this.stateAnim[this.dyingState] = new ig.Animation(this.spriteSheet, 1, [17], !0);
            this.stateAnim[this.transformState] = new ig.Animation(this.ultraSpriteSheet, 0.2, [27, 28, 29], !0);
            this.stateAnim[this.blockState] = new ig.Animation(this.spriteSheet, 0.2, [9], !0);
            this.syncAnimFacing()
        },
        syncAnimFacing: function() {
            for (var b = 0; b < this.stateAnim.length; b++) {
                var c = this.stateAnim[b];
                c && (c.flip.x = 1 == this.facing ? !1 : !0)
            }
        },
        stateStart: function(b) {
            switch (b) {
            case this.walkState:
                this.walkStart();
                break;
            case this.attack1State:
                this.attack1Start();
                break;
            case this.knockdownState:
                this.knockdownStart();
                break;
            case this.blockState:
                this.blockStart()
            }
        },
        stateUpdate: function(b) {
            switch (b) {
            case this.walkState:
                this.walkUpdate();
                break;
            case this.attack1State:
                this.attack1Update();
                break;
            case this.attack2BuildupState:
                this.attack2BuildupUpdate();
                break;
            case this.attack2State:
                this.attack2Update();
                break;
            case this.attack3BuildupState:
                this.attack3BuildupUpdate();
                break;
            case this.attack3State:
                this.attack3Update();
                break;
            case this.attack3RecoveryState:
                this.attack3RecoveryUpdate();
                break;
            case this.attack4BuildupState:
                this.attack4BuildupUpdate();
                break;
            case this.attack4State:
                this.attack4Update();
                break;
            case this.attack4RecoveryState:
                this.attack4RecoveryUpdate();
                break;
            case this.hitState:
                this.hitUpdate();
                break;
            case this.knockdownState:
                this.knockdownUpdate();
                break;
            case this.getupState:
                this.getupUpdate();
                break;
            case this.dyingState:
                this.dyingUpdate();
                break;
            case this.blockState:
                this.blockUpdate();
                break;
            case this.transformState:
                this.transformUpdate()
            }
        },
        stateEnd: function() {},
        checkInputs: function() {
            0 >= this.curHP || (ig.ua.mobile ? this.checkMobileInputs() : this.checkDesktopInputs())
        },
        checkMobileInputs: function() {
            ig.input.pressed("click") && (this.tapTime = this.control.gameTime);
            if (ig.input.state("click")) {
                var b = this.control.gameTime - this.tapTime;
                if (b > this.tapMaxDuration) {
                    this.pointer.refreshPos();
                    var c = this.pointer.pos.x + this.pointer.size.x / 2,
                    b = this.pointer.pos.y + this.pointer.size.y / 2;
                    this.control.ui.drawVirtualStickFlag || (this.control.ui.drawVirtualStickFlag = !0, this.control.ui.virtualStickOrigin.x = c, this.control.ui.virtualStickOrigin.y = b);
                    this.control.ui.virtualStickPos.x = c;
                    this.control.ui.virtualStickPos.y = b;
                    if (this.state == this.idleState || this.state == this.walkState) {
                        var c = c - this.control.ui.virtualStickOrigin.x,
                        d = b - this.control.ui.virtualStickOrigin.y,
                        e = c * c + d * d;
                        0 > c ? (this.facing = 0, this.syncAnimFacing()) : 0 < c && (this.facing = 1, this.syncAnimFacing());
                        if (10 <= e) {
                            var f = this.stateAnim[this.walkState],
                            b = 1;
                            if (400 > e) {
                                var g = f.frame,
                                m = f.frameTime,
                                t = f.timer.delta() - g * m,
                                e = 0.1 + 0.5 * (1 - e / 400),
                                b = 0.1 / e;
                                f.timer.set( - (g * e + t * (e / m)));
                                f.frameTime = e
                            } else 0.1 != f.frameTime && (g = f.frame, m = f.frameTime, t = f.timer.delta() - g * m, e = 0.1, b = 1, t *= e / m, g = g * e + t, f.timer.set( - g), f.frameTime = e);
                            this.stackState(this.walkState);
                            c = this.worldPos.x + c;
                            d = this.worldPos.y + d;
                            if (this.moveDestination.x != c || this.moveDestination.y != d) this.moveDestinationChanged = !0,
                            this.moveDestination = {
                                x: c,
                                y: d
                            },
                            this.moveSpeed.x = 0.25 * this.moveMaxSpeed.x + 0.75 * this.moveMaxSpeed.x * b,
                            this.moveSpeed.y = 0.25 * this.moveMaxSpeed.y + 0.75 * this.moveMaxSpeed.y * b
                        } else this.stackState(this.idleState),
                        this.isMoving = !1
                    }
                }
            } else this.control.ui.drawVirtualStickFlag && (this.control.ui.drawVirtualStickFlag = !1);
            ig.input.released("click") && (b = this.control.gameTime - this.tapTime, b <= this.tapMaxDuration ? this.commandAttack() : this.state == this.walkState && (this.stackState(this.idleState), this.isMoving = !1))
        },
        checkDesktopInputs: function() {
            if (ig.input.pressed("click")) this.commandAttack();
            else if (this.state == this.idleState || this.state == this.walkState) {
                this.pointer.refreshPos();
                var b = this.pointer.pos.x + this.pointer.size.x / 2 - this.pos.x,
                c = this.pointer.pos.y + this.pointer.size.y / 2 - this.pos.y,
                d = b * b + c * c;
                0 > b ? (this.facing = 0, this.syncAnimFacing()) : 0 < b && (this.facing = 1, this.syncAnimFacing());
                if (100 <= d) {
                    var e = this.stateAnim[this.walkState],
                    f = 1;
                    if (2500 > d) {
                        var g = e.frame,
                        m = e.frameTime,
                        t = e.timer.delta() - g * m,
                        d = 0.1 + 0.5 * (1 - d / 2500),
                        f = 0.1 / d;
                        e.timer.set( - (g * d + t * (d / m)));
                        e.frameTime = d
                    } else 0.1 != e.frameTime && (g = e.frame, m = e.frameTime, t = e.timer.delta() - g * m, d = 0.1, f = 1, t *= d / m, g = g * d + t, e.timer.set( - g), e.frameTime = d);
                    this.stackState(this.walkState);
                    b = this.worldPos.x + b;
                    c = this.worldPos.y + c;
                    if (this.moveDestination.x != b || this.moveDestination.y != c) this.moveDestinationChanged = !0,
                    this.moveDestination = {
                        x: b,
                        y: c
                    },
                    this.moveSpeed.x = 0.25 * this.moveMaxSpeed.x + 0.75 * this.moveMaxSpeed.x * f,
                    this.moveSpeed.y = 0.25 * this.moveMaxSpeed.y + 0.75 * this.moveMaxSpeed.y * f
                } else this.state == this.walkState && (this.stackState(this.idleState), this.isMoving = !1)
            }
        },
        commandAttack: function() {
            if (this.state == this.idleState || this.state == this.walkState || this.state == this.attack1State) this.stackState(this.attack1State),
            this.isMoving = !1
        },
        refreshStats: function() {},
        walkStart: function() {
            this.stateAnim[this.walkState].rewind();
            this.isMoving = !0
        },
        walkUpdate: function() {
            var b, c;
            b = this.moveDestination.x - this.worldPos.x;
            c = this.moveDestination.y - this.worldPos.y;
            if (0 == b && 0 == c) this.stackState(this.idleState),
            this.isMoving = !1;
            else if (this.moveDestinationChanged) {
                var d = Math.sqrt(b * b + c * c);
                if (0 < d) {
                    if (b /= d, c /= d, b != this.moveVector.x || c != this.moveVector.y) this.moveVector.x = b,
                    this.moveVector.y = c
                } else this.moveVector.x = 0,
                this.moveVector.y = 0;
                this.moveDestinationChanged = !1
            }
        },
        attack1Start: function() {
            var b = this.attackChainWindow[0];
            switch (this.lastAttackType) {
            case 1:
                b = this.attackChainWindow[0];
                break;
            case 2:
                b = this.attackChainWindow[1];
                break;
            case 3:
                b = this.attackChainWindow[2]
            }
            var c = !1;
            if (this.control.gameTime - this.lastAttackHitTime <= b) {
                c = !0;
                switch (this.lastAttackType) {
                case 1:
                    this.state = this.attack2BuildupState;
                    break;
                case 2:
                    this.state = this.attack3BuildupState;
                    break;
                case 3:
                    this.state = this.attack4BuildupState;
                    break;
                default:
                    c = !1
                }
                c && (this.stateStart(this.state), this.stateTime[this.state] = this.control.gameTime, this.stateAnim[this.state].rewind())
            }
            c || this.stateAnim[this.attack1State].rewind()
        },
        attack1Update: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[0].ux;
            e = this.attackMoveVector[0].uy;
            c = this.attackMoveVector[0].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.idleState),
            this.hasHit = !1;
            else if (!this.hasHit) {
                d = {};
                d.x = this.pos.x + this.attackBox[0].x;
                d.y = this.pos.y + this.attackBox[0].y;
                d.w = this.attackBox[0].w;
                d.h = this.attackBox[0].h;
                0 == this.facing && (d.x = this.pos.x - this.attackBox[0].x - d.w);
                for (c = 0; c < this.control.enemies.length; c++) if (b = this.control.enemies[c], !b.isDead && !(b.state == b.knockdownState || b.state == b.dyingState || b.state == b.getupState)) if (e = {},
                e.x = b.pos.x + b.hitBox.x, e.y = b.pos.y + b.hitBox.y, e.w = b.hitBox.w, e.h = b.hitBox.h, 0 == b.facing && (e.x = b.pos.x - b.hitBox.x - e.w), this.aabbCheck(d, e)) {
                    e = {
                        source: this
                    };
                    e.time = this.control.gameTime;
                    e.direction = this.facing;
                    e.duration = this.attackHitDuration[0];
                    var f = this.attackDamage[0];
                    e.damage = {};
                    e.damage.hp = f.hp * this.damage;
                    e.damage.duration = f.duration;
                    e.damage.sp = f.sp;
                    e.damage.rage = f.rage;
                    var g = this.attackHitMoveVector[0];
                    e.move = {};
                    e.move.ux = g.ux;
                    e.move.uy = g.uy;
                    e.move.l = g.l * this.damage;
                    e.canKill = f.canKill;
                    e.effect = this.attackEffect[0];
                    b.addHit(e);
                    this.hasHit = !0;
                    this.addRage(e.damage.rage)
                }
                this.hasHit && (d = this.attackChainWindow[0], b = this.control.gameTime - this.lastAttackHitTime, 0 == this.lastAttackType ? b <= d && (this.lastAttackType = 1) : this.lastAttackType = 0, this.lastAttackHitTime = this.control.gameTime)
            }
        },
        attack2BuildupUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.attack2State), this.stateAnim[this.attack2State].rewind())
        },
        attack2Update: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[1].ux;
            e = this.attackMoveVector[1].uy;
            c = this.attackMoveVector[1].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.idleState),
            this.hasHit = !1;
            else if (!this.hasHit) {
                d = {};
                d.x = this.pos.x + this.attackBox[1].x;
                d.y = this.pos.y + this.attackBox[1].y;
                d.w = this.attackBox[1].w;
                d.h = this.attackBox[1].h;
                0 == this.facing && (d.x = this.pos.x - this.attackBox[1].x - d.w);
                for (c = 0; c < this.control.enemies.length; c++) if (b = this.control.enemies[c], !b.isDead && !(b.state == b.knockdownState || b.state == b.dyingState || b.state == b.getupState)) if (e = {},
                e.x = b.pos.x + b.hitBox.x, e.y = b.pos.y + b.hitBox.y, e.w = b.hitBox.w, e.h = b.hitBox.h, 0 == b.facing && (e.x = b.pos.x - b.hitBox.x - e.w), this.aabbCheck(d, e)) {
                    e = {
                        source: this
                    };
                    e.time = this.control.gameTime;
                    e.direction = this.facing;
                    e.duration = this.attackHitDuration[1];
                    var f = this.attackDamage[1];
                    e.damage = {};
                    e.damage.hp = f.hp * this.damage;
                    e.damage.duration = f.duration;
                    e.damage.sp = f.sp;
                    e.damage.rage = f.rage;
                    var g = this.attackHitMoveVector[1];
                    e.move = {};
                    e.move.ux = g.ux;
                    e.move.uy = g.uy;
                    e.move.l = g.l * this.damage;
                    e.canKill = f.canKill;
                    e.effect = this.attackEffect[1];
                    b.addHit(e);
                    this.hasHit = !0;
                    this.addRage(e.damage.rage)
                }
                this.hasHit && (this.lastAttackHitTime = this.control.gameTime, this.lastAttackType = 2)
            }
        },
        attack3BuildupUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.attack3State), this.stateAnim[this.attack3State].rewind())
        },
        attack3Update: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[2].ux;
            e = this.attackMoveVector[2].uy;
            c = this.attackMoveVector[2].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.attack3RecoveryState),
            this.stateAnim[this.attack3RecoveryState].rewind(),
            this.hasHit = !1;
            else if (!this.hasHit) {
                d = {};
                d.x = this.pos.x + this.attackBox[2].x;
                d.y = this.pos.y + this.attackBox[2].y;
                d.w = this.attackBox[2].w;
                d.h = this.attackBox[2].h;
                0 == this.facing && (d.x = this.pos.x - this.attackBox[2].x - d.w);
                for (c = 0; c < this.control.enemies.length; c++) if (b = this.control.enemies[c], !b.isDead && !(b.state == b.knockdownState || b.state == b.dyingState || b.state == b.getupState)) if (e = {},
                e.x = b.pos.x + b.hitBox.x, e.y = b.pos.y + b.hitBox.y, e.w = b.hitBox.w, e.h = b.hitBox.h, 0 == b.facing && (e.x = b.pos.x - b.hitBox.x - e.w), this.aabbCheck(d, e)) {
                    e = {
                        source: this
                    };
                    e.time = this.control.gameTime;
                    e.direction = this.facing;
                    e.duration = this.attackHitDuration[2];
                    var f = this.attackDamage[2];
                    e.damage = {};
                    e.damage.hp = f.hp * this.damage;
                    e.damage.duration = f.duration;
                    e.damage.sp = f.sp;
                    e.damage.rage = f.rage;
                    var g = this.attackHitMoveVector[2];
                    e.move = {};
                    e.move.ux = g.ux;
                    e.move.uy = g.uy;
                    e.move.l = g.l * this.damage;
                    e.canKill = f.canKill;
                    e.effect = this.attackEffect[2];
                    b.addHit(e);
                    this.hasHit = !0;
                    this.addRage(e.damage.rage)
                }
                this.hasHit && (this.lastAttackHitTime = this.control.gameTime, this.lastAttackType = 3)
            }
        },
        attack3RecoveryUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.idleState))
        },
        attack4BuildupUpdate: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[3].ux;
            e = this.attackMoveVector[3].uy;
            c = this.attackMoveVector[3].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.attack4State), this.stateAnim[this.attack4State].rewind())
        },
        attack4Update: function() {
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.attack4RecoveryState),
            this.stateAnim[this.attack4RecoveryState].rewind(),
            this.hasHit = !1;
            else if (!this.hasHit) {
                var b = {};
                b.x = this.pos.x + this.attackBox[3].x;
                b.y = this.pos.y + this.attackBox[3].y;
                b.w = this.attackBox[3].w;
                b.h = this.attackBox[3].h;
                0 == this.facing && (b.x = this.pos.x - this.attackBox[3].x - b.w);
                for (var c = 0; c < this.control.enemies.length; c++) {
                    var d = this.control.enemies[c];
                    if (!d.isDead && !(d.state == d.knockdownState || d.state == d.dyingState || d.state == d.getupState)) {
                        var e = {};
                        e.x = d.pos.x + d.hitBox.x;
                        e.y = d.pos.y + d.hitBox.y;
                        e.w = d.hitBox.w;
                        e.h = d.hitBox.h;
                        0 == d.facing && (e.x = d.pos.x - d.hitBox.x - e.w);
                        if (this.aabbCheck(b, e)) {
                            e = {
                                source: this
                            };
                            e.time = this.control.gameTime;
                            e.direction = this.facing;
                            e.duration = this.attackHitDuration[3];
                            var f = this.attackDamage[3];
                            e.damage = {};
                            e.damage.hp = f.hp * this.damage;
                            e.damage.duration = f.duration;
                            e.damage.sp = f.sp;
                            e.damage.rage = f.rage;
                            var g = this.attackHitMoveVector[3];
                            e.move = {};
                            e.move.ux = g.ux;
                            e.move.uy = g.uy;
                            e.move.l = g.l * this.damage;
                            e.canKill = f.canKill;
                            e.effect = this.attackEffect[3];
                            d.addHit(e);
                            this.hasHit = !0;
                            this.addRage(e.damage.rage)
                        }
                    }
                }
                this.hasHit && (this.lastAttackHitTime = this.control.gameTime - this.attackChainWindow[0], this.lastAttackType = 4)
            }
        },
        attack4RecoveryUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.idleState))
        },
        getupUpdate: function() {
            this.control.gameTime - this.stateTime[this.state] > this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length && (this.stackState(this.idleState), this.curSP = this.maxSP, this.lastHitTime = 0, this.lastBlockTime = -(this.minBlockTime + this.noBlockTime))
        },
        dyingUpdate: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = b / c;
            1 < d && (d = 1);
            this.spriteAlpha = 1 - d;
            b > c && (this.isDead = !0, this.kill(), this.control.playerDied())
        }
    })
});
ig.baked = !0;
ig.module("game.entities.home-control").requires("impact.entity", "game.entities.button-more-games", "game.entities.settings-control", "game.entities.select-location-control", "game.entities.tutorial-prompt-control", "game.entities.tutorial-control", "game.entities.game-player").defines(function() {
    EntityHomeControl = ig.Entity.extend({
        zIndex: 100,
        isHome: !0,
        bgImage: null,
        transitionImage: null,
        transitionAlpha: 1,
        titleImage: new ig.Image("media/graphics/game/ui/title0.png"),
        titlePos: {
            x: 103,
            y: 10
        },
        titleOffset: {
            x: 0,
            y: 0
        },
        titleTween: null,
        transitionTime: 0,
        transitionDuration: 1,
        bgDuration: 5,
        time: 1,
        bgId: 0,
        bgSlides: [new ig.Image("media/graphics/game/backgrounds/slideshow-0.png"), new ig.Image("media/graphics/game/backgrounds/slideshow-1.png"), new ig.Image("media/graphics/game/backgrounds/slideshow-2.png"), new ig.Image("media/graphics/game/backgrounds/slideshow-3.png"), new ig.Image("media/graphics/game/backgrounds/slideshow-4.png"), new ig.Image("media/graphics/game/backgrounds/slideshow-5.png"), new ig.Image("media/graphics/game/backgrounds/slideshow-6.png"), new ig.Image("media/graphics/game/backgrounds/slideshow-7.png"), new ig.Image("media/graphics/game/backgrounds/slideshow-8.png")],
        startButtonImage: new ig.Image("media/graphics/game/ui/button0.png"),
        startButtonRect: {
            x: 172,
            y: 321,
            w: 300,
            h: 85
        },
        startButtonOffset: {
            x: 0,
            y: 0
        },
        startButtonDown: !1,
        moregamesButtonImage: new ig.Image("media/graphics/game/ui/button1.png"),
        moregamesButtonRect: {
            x: 196,
            y: 412,
            w: 252,
            h: 61
        },
        moregamesButtonOffset: {
            x: 0,
            y: 0
        },
        moregamesButtonDown: !1,
        pointer: null,
        moregames: null,
        settings: null,
        selectlocation: null,
        tutorialprompt: null,
        tutorial: null,
        menuPaused: !1,
        init: function(b, c, d) {
            this.parent(b, c, d);
            ig.global.wm || (0 < ig.soundHandler.musicVolume ? ig.soundHandler.bgmPlaying || (ig.soundHandler.playBackgroundMusic(), ig.soundHandler.setMusicVolume(ig.game.musicVolume), ig.soundHandler.setSfxVolume(ig.game.sfxVolume)) : ig.soundHandler.stopBackgroundMusic(), this.bgId = Math.floor(Math.random() * this.bgSlides.length), this.bgImage = this.bgSlides[this.bgId])
        },
        ready: function() {
            this.pointer = ig.game.getEntitiesByType(EntityPointer)[0];
            this.moregames = ig.game.spawnEntity(EntityButtonMoreGames, this.moregamesButtonRect.x, this.moregamesButtonRect.y);
            this.moregames.divLayerName = "more-games";
            this.moregames.size.x = this.moregamesButtonRect.w;
            this.moregames.size.y = this.moregamesButtonRect.h;
            this.moregames.ready();
            this.settings = ig.game.spawnEntity(EntitySettingsControl, ig.system.width - 80, 0);
            this.settings.ready();
            this.selectlocation = ig.game.spawnEntity(EntitySelectLocationControl, 60, 86);
            this.selectlocation.ready();
            this.tutorialprompt = ig.game.spawnEntity(EntityTutorialPromptControl, 60, 110);
            this.tutorialprompt.ready();
            this.tutorial = ig.game.spawnEntity(EntityTutorialControl, 60, 86);
            this.tutorial.ready();
            ig.game.sortEntitiesDeferred();
            ig.global.wm || (0 < ig.soundHandler.musicVolume ? ig.soundHandler.bgmPlaying || ig.soundHandler.playBackgroundMusic() : ig.soundHandler.stopBackgroundMusic(), ig.game.skipStart ? (this.showSelectLocation(), ig.game.skipStart = !1) : this.showTitle(), ig.ua.iOS && (this.settings.pos.y += 10))
        },
        draw: function() {
            this.bgImage.draw(this.pos.x - this.offset.x - ig.game._rscreen.x, this.pos.y - this.offset.y - ig.game._rscreen.y);
            this.transitionImage && (ig.system.context.globalAlpha = this.transitionAlpha, this.transitionImage.draw(this.pos.x - this.offset.x - ig.game._rscreen.x, this.pos.y - this.offset.y - ig.game._rscreen.y), ig.system.context.globalAlpha = 1);
            var b = this.startButtonRect.x + this.startButtonOffset.x + this.pos.x - this.offset.x - ig.game._rscreen.x,
            c = this.startButtonRect.y + this.startButtonOffset.y + this.pos.y - this.offset.y - ig.game._rscreen.y;
            this.startButtonDown && (c += 2);
            this.startButtonImage.draw(b, c);
            var d = ig.system.context,
            e = _STRINGS.UI.START,
            b = b + this.startButtonRect.w / 2,
            c = c + this.startButtonRect.h / 2;
            d.save();
            d.font = "44px mainfont, Helvetica, Verdana";
            var f = d.measureText("m").width;
            d.translate(b, c + f / 3);
            d.textAlign = "center";
            d.fillStyle = "#af8013";
            d.fillText(e, 0, 3);
            d.fillStyle = "#ffffff";
            d.fillText(e, 0, 0);
            d.restore();
            b = this.moregamesButtonRect.x + this.moregamesButtonOffset.x + this.pos.x - this.offset.x - ig.game._rscreen.x;
            c = this.moregamesButtonRect.y + this.moregamesButtonOffset.y + this.pos.y - this.offset.y - ig.game._rscreen.y;
            this.moregamesButtonDown && (c += 2);
            this.moregamesButtonImage.draw(b, c);
            e = _STRINGS.UI.MOREGAMES;
            b += this.moregamesButtonRect.w / 2;
            c += this.moregamesButtonRect.h / 2;
            d.save();
            d.font = "24px mainfont, Helvetica, Verdana";
            f = d.measureText("m").width;
            d.translate(b, c + f / 3);
            d.textAlign = "center";
            d.fillStyle = "#af8013";
            d.fillText(e, 0, 2);
            d.fillStyle = "#ffffff";
            d.fillText(e, 0, 0);
            d.restore();
            this.titleImage.draw(this.titlePos.x + this.titleOffset.x + this.pos.x - this.offset.x - ig.game._rscreen.x, this.titlePos.y + this.titleOffset.y + this.pos.y - this.offset.y - ig.game._rscreen.y)
        },
        showSelectLocation: function() {
            this.moregames.hide();
            this.selectlocation.show()
        },
        playGame: function() {
            this.moregames.hide();
            ig.game.director.jumpTo(LevelGame)
        },
        playTutorial: function() {
            this.moregames.hide();
            this.tutorial.show()
        },
        playShop: function() {
            this.moregames.hide();
            ig.game.director.jumpTo(LevelShop)
        },
        pause: function() {
            this.menuPaused = !0;
            this.moregames.hide()
        },
        unpause: function() {
            this.menuPaused = !1;
            this.moregames.show()
        },
        update: function() {
            this.time += ig.system.tick;
            var b = this.time % (this.transitionDuration + this.bgDuration);
            b < this.transitionDuration ? (null == this.transitionImage && (this.bgId += 1, this.bgId >= this.bgSlides.length && (this.bgId = 0), this.transitionImage = this.bgSlides[this.bgId]), this.transitionAlpha = b / this.transitionDuration) : null != this.transitionImage && (this.bgImage = this.transitionImage, this.transitionImage = null);
            this.titleTween && this.titleTween.update();
            this.menuPaused || this.checkClicks()
        },
        aabbCheck: function(b, c) {
            return b.x + b.w > c.x && b.x < c.x + c.w && b.y + b.h > c.y && b.y < c.y + c.h ? !0 : !1
        },
        checkClicks: function() {
            this.pointer.refreshPos();
            var b = {};
            b.x = this.pointer.pos.x;
            b.y = this.pointer.pos.y;
            b.w = this.pointer.size.x;
            b.h = this.pointer.size.y;
            this.aabbCheck(b, this.startButtonRect) ? (this.startButtonDown = !1, ig.input.state("click") && (this.startButtonDown = !0), ig.input.released("click") && (this.tutorialprompt.show(), this.moregames.hide(), this.pause(), ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))) : this.startButtonDown = !1;
            this.aabbCheck(b, this.moregamesButtonRect) ? (this.moregamesButtonDown = !1, ig.input.state("click") && (this.moregamesButtonDown = !0), ig.input.released("click") && ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)) : this.moregamesButtonDown = !1
        },
        roundRect: function(b, c, d, e, f, g, m, t) {
            "undefined" == typeof t && (t = !0);
            "undefined" === typeof g && (g = 5);
            b.beginPath();
            b.moveTo(c + g, d);
            b.lineTo(c + e - g, d);
            b.quadraticCurveTo(c + e, d, c + e, d + g);
            b.lineTo(c + e, d + f - g);
            b.quadraticCurveTo(c + e, d + f, c + e - g, d + f);
            b.lineTo(c + g, d + f);
            b.quadraticCurveTo(c, d + f, c, d + f - g);
            b.lineTo(c, d + g);
            b.quadraticCurveTo(c, d, c + g, d);
            b.closePath();
            t && b.stroke();
            m && b.fill()
        },
        showTitle: function() {
            this.titleOffset.y = -this.titleImage.height;
            this.titleTween = this.tween({
                titleOffset: {
                    x: 0,
                    y: 0
                }
            },
            0.5, {
                easing: ig.Tween.Easing.Elastic.EaseOut,
                entity: this,
                onComplete: function() {
                    this.entity.titleTween = null
                }
            });
            this.titleTween.start()
        }
    })
});
ig.baked = !0;
ig.module("game.levels.home").requires("impact.image", "game.entities.home-control", "game.entities.pointer-selector").defines(function() {
    LevelHome = {
        entities: [{
            type: "EntityHomeControl",
            x: 0,
            y: 0
        },
        {
            type: "EntityPointerSelector",
            x: 0,
            y: 0
        }],
        layer: []
    }
});
ig.baked = !0;
ig.module("game.entities.game-cursor").requires("impact.entity").defines(function() {
    EntityGameCursor = ig.Entity.extend({
        zIndex: 200,
        control: null,
        pointer: null,
        init: function(b, c, d) {
            this.parent(b, c, d)
        },
        ready: function() { (this.control = ig.game.getEntitiesByType(EntityGameControl)[0]) || (this.control = ig.game.getEntitiesByType(EntityTutorialControl)[0]);
            this.pointer = ig.game.getEntitiesByType(EntityPointer)[0]
        },
        draw: function() {
            if (!ig.ua.mobile && !this.control.gameEnded) {
                this.pointer.refreshPos();
                var b = this.pointer.pos.x + this.pointer.size.x / 2,
                c = this.pointer.pos.y + this.pointer.size.y / 2,
                d = c + this.control.cameraTargetPos.y - ig.system.height / 2;
                d < this.control.worldMin.y ? (d = this.control.worldMin.y, c = d - this.control.cameraTargetPos.y + ig.system.height / 2) : d > this.control.worldMax.y && (d = this.control.worldMax.y, c = d - this.control.cameraTargetPos.y + ig.system.height / 2);
                this.zIndex = 200 + c;
                ig.game.sortEntitiesDeferred();
                d = ig.system.context;
                d.save();
                d.translate(b, c);
                d.scale(3, 1);
                b = d.createRadialGradient(0, 0, 2, 0, 0, 10);
                b.addColorStop(0, "rgba(255,255,255,0.5)");
                b.addColorStop(1, "rgba(255,255,255,0)");
                d.fillStyle = b;
                d.beginPath();
                d.arc(0, 0, 10, 0, 2 * Math.PI);
                d.fill();
                d.restore()
            }
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-ui").requires("impact.entity", "game.entities.settings-control", "game.entities.game-cursor").defines(function() {
    EntityGameUi = ig.Entity.extend({
        zIndex: 2E3,
        selectBgImage: new ig.Image("media/graphics/game/ui/selectbg1.png"),
        selectPos: {
            x: 60,
            y: 110
        },
        selectOffset: {
            x: 0,
            y: 0
        },
        selectTweenObj: null,
        selectTitlePos: {
            x: 256,
            y: 0
        },
        smallButtonImage: new ig.Image("media/graphics/game/ui/button2.png"),
        linesImage: new ig.Image("media/graphics/game/ui/lines.png"),
        linesRect: {
            x: 102,
            y: 144,
            w: 308,
            h: 24
        },
        selectMenuRect: {
            x: 63,
            y: 188,
            w: 172,
            h: 61
        },
        selectMenuDown: !1,
        selectShopRect: {
            x: 277,
            y: 188,
            w: 172,
            h: 61
        },
        selectShopDown: !1,
        upgradeBgImage: new ig.Image("media/graphics/game/items/upgradebg.png"),
        upgradeSheet: new ig.Image("media/graphics/game/items/upgrades.png"),
        upgradeSheetData: [{
            x: 0,
            y: 44,
            w: 52,
            h: 44
        },
        {
            x: 52,
            y: 44,
            w: 44,
            h: 44
        },
        {
            x: 96,
            y: 44,
            w: 44,
            h: 44
        },
        {
            x: 140,
            y: 44,
            w: 44,
            h: 44
        },
        {
            x: 184,
            y: 44,
            w: 44,
            h: 44
        }],
        upgradeRect: [{
            x: 276,
            y: 4,
            w: 60,
            h: 60
        },
        {
            x: 332,
            y: 4,
            w: 60,
            h: 60
        },
        {
            x: 388,
            y: 4,
            w: 60,
            h: 60
        },
        {
            x: 444,
            y: 4,
            w: 60,
            h: 60
        },
        {
            x: 500,
            y: 4,
            w: 60,
            h: 60
        }],
        pauseImage: new ig.Image("media/graphics/game/ui/pause1.png"),
        pauseRect: {
            x: 560,
            y: 0,
            w: 80,
            h: 68
        },
        pauseDown: !1,
        homeImage: new ig.Image("media/graphics/game/ui/home1.png"),
        homeRect: {
            x: 560,
            y: 144,
            w: 80,
            h: 68
        },
        homeDown: !1,
        signPos: {
            x: 320,
            y: -60
        },
        signAlpha: 1,
        signTime: 0,
        signStrings: [],
        barSheet: new ig.Image("media/graphics/game/ui/bar.png"),
        barFrameLeftSheetData: {
            x: 0,
            y: 0,
            w: 12,
            h: 52
        },
        barFrameRightSheetData: {
            x: 20,
            y: 0,
            w: 12,
            h: 52
        },
        barFrameCenterUnitSheetData: {
            x: 12,
            y: 0,
            w: 8,
            h: 52
        },
        barUnitSheetData: {
            x: 32,
            y: 0,
            w: 8,
            h: 52
        },
        barHeartSheetData: {
            x: 40,
            y: 0,
            w: 28,
            h: 52
        },
        barMoneySheetData: {
            x: 68,
            y: 0,
            w: 20,
            h: 52
        },
        showGameWonFlag: !1,
        showGameWonDone: !1,
        showGameWonTime: 0,
        gameWonIconAlpha: 0,
        gameWonSoundPlayed: !1,
        showGameFailedFlag: !1,
        showGameFailedDone: !1,
        showGameFailedTime: 0,
        gameFailedIconAlpha: 0,
        gameFailedSoundPlayed: !1,
        drawVirtualStickFlag: !1,
        virtualStickOrigin: {
            x: 0,
            y: 0
        },
        virtualStickPos: {
            x: 0,
            y: 0
        },
        moneyDisplay: 0,
        lastMoneyDisplayUpdateTime: 0,
        moneyDisplayUpdateDelay: 0.05,
        audiobutton: null,
        control: null,
        pointer: null,
        cursor: null,
        init: function(b, c, d) {
            this.parent(b, c, d);
            this.signStrings.push(_STRINGS.LOCATIONS["0"]);
            this.signStrings.push(_STRINGS.LOCATIONS["1"]);
            this.signStrings.push(_STRINGS.LOCATIONS["2"])
        },
        ready: function() { (this.control = ig.game.getEntitiesByType(EntityGameControl)[0]) || (this.control = ig.game.getEntitiesByType(EntityTutorialControl)[0]);
            this.pointer = ig.game.getEntitiesByType(EntityPointer)[0];
            this.audiobutton = ig.game.spawnEntity(EntitySettingsControl, ig.system.width - 80, 72);
            this.audiobutton.ready();
            this.audiobutton.hide();
            ig.ua.mobile || (this.cursor = ig.game.spawnEntity(EntityGameCursor, 0, 0), this.audiobutton.ready());
            this.signTime = ig.system.clock.delta();
            this.moneyDisplay = ig.game.money;
            ig.ua.iOS && (this.pauseRect.y += 10, this.homeRect.y += 10, this.audiobutton.pos.y += 20);
            ig.game.sortEntitiesDeferred()
        },
        draw: function() {
            this.control.gamePaused || (y = 0, this.pauseDown && (y += 2), this.pauseImage.draw(this.pauseRect.x, this.pauseRect.y + y));
            this.drawBar();
            this.drawUpgrades();
            this.drawRageBar();
            this.drawVirtualStick();
            if (this.control.gameFailed || this.control.gameWon) ig.system.context.globalAlpha = 0.25,
            ig.system.context.fillStyle = "#000000",
            ig.system.context.fillRect(0, 0, ig.system.width, ig.system.height),
            ig.system.context.globalAlpha = 1;
            this.drawGameWon();
            this.drawGameFailed();
            this.drawPaused()
        },
        aabbCheck: function(b, c) {
            return b.x + b.w > c.x && b.x < c.x + c.w && b.y + b.h > c.y && b.y < c.y + c.h ? !0 : !1
        },
        checkMainClicks: function() {
            if (!this.showGameFailedFlag && !this.showGameWonFlag) {
                this.pointer.refreshPos();
                var b = {};
                b.x = this.pointer.pos.x;
                b.y = this.pointer.pos.y;
                b.w = this.pointer.size.x;
                b.h = this.pointer.size.y;
                ig.input.state("click") && (this.homeDown = this.pauseDown = !1, this.aabbCheck(b, this.pauseRect) && (this.pauseDown = !0), this.aabbCheck(b, this.homeRect) && (this.homeDown = !0));
                ig.input.released("click") && (this.aabbCheck(b, this.pauseRect) && (this.pauseDown = !1, this.control.togglePauseGame(), ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)), this.control.gamePaused && this.aabbCheck(b, this.homeRect) && (this.homeDown = !1, ig.game.savePlayerStats(), this.control.quitGame(), ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)))
            }
        },
        update: function() {
            for (var b = 0; b < this.tweens.length; b++) this.tweens[b].update();
            this.checkMainClicks();
            this.control.gamePaused || (this.updateMoneyDisplay(), this.updateGameWon(), this.updateGameFailed())
        },
        showSign: function() {
            var b = ig.system.clock.delta();
            this.signTime = 5 > b - this.signTime ? b + 1 : 6 > b - this.signTime ? b + (1 - (b - this.signTime)) : b
        },
        drawSign: function() {
            if (!this.showGameFailedFlag && !this.showGameWonFlag && !( - 60 >= this.signPos.y)) {
                this.signImage && this.signImage.draw(this.signPos.x - 126, this.signPos.y - 55);
                var b = ig.system.context,
                c = this.signStrings[ig.game.selectedLocation];
                b.font = "28px mainfont, Helvetica, Verdana";
                b.measureText(c);
                b.measureText("m");
                var d = this.signPos.x,
                e = this.signPos.y;
                b.save();
                b.fillStyle = "#ffffff";
                b.translate(d, e);
                b.textAlign = "center";
                b.fillText(c, 0, 0);
                b.restore()
            }
        },
        updateSign: function() {
            this.signPos = {
                x: 320,
                y: -60
            };
            var b = ig.system.clock.delta() - this.signTime,
            c = b / 1;
            1 < c && (c = 1);
            this.signPos.y = -60 + 150 * c;
            5 < b && (c = (b - 5) / 1, 1 < c && (c = 1), this.signPos.y = -60 + 150 * (1 - c))
        },
        showGameWon: function() {
            this.showGameWonFlag = !0;
            this.showGameWonTime = ig.system.clock.delta();
            this.gameWonSoundPlayed = !1;
            this.selectOffset.y = ig.system.height;
            this.selectTweenObj = this.tween({
                selectOffset: {
                    x: 0,
                    y: 0
                }
            },
            0.5, {
                easing: ig.Tween.Easing.Elastic.EaseOut,
                entity: this,
                onComplete: function() {
                    this.entity.showGameWonDone = !0
                }
            });
            this.selectTweenObj.start()
        },
        hideGameWon: function() {
            this.showGameWonFlag = !1
        },
        drawGameWon: function() {
            if (this.showGameWonFlag) {
                var b = ig.system.context;
                ig.system.context.globalAlpha = 0.5;
                ig.system.context.fillStyle = "#000000";
                ig.system.context.fillRect(0, 0, ig.system.width, ig.system.height);
                ig.system.context.globalAlpha = 1;
                this.drawSelectBox();
                var c = _STRINGS.UI.YOU + " " + _STRINGS.UI.WIN,
                d = this.selectPos.x - this.selectOffset.x - ig.game._rscreen.x + this.selectTitlePos.x,
                e = this.selectPos.y - this.selectOffset.y - ig.game._rscreen.y + this.selectTitlePos.y;
                b.save();
                b.font = "52px mainfont, Helvetica, Verdana";
                var f = b.measureText("m").width;
                b.translate(d, e + f / 3);
                b.textAlign = "center";
                b.strokeStyle = "#ffffff";
                b.lineWidth = 15;
                b.strokeText(c, 0, 0);
                b.fillStyle = "#000000";
                b.fillText(c, 0, 0);
                b.restore()
            }
        },
        updateGameWon: function() {
            this.showGameWonFlag && (this.selectTweenObj && this.selectTweenObj.update(), this.gameWonSoundPlayed || (this.gameWonSoundPlayed = !0), this.checkSelectClicks())
        },
        showGameFailed: function() {
            this.showGameFailedFlag = !0;
            this.showGameFailedTime = ig.system.clock.delta();
            this.gameFailedSoundPlayed = !1;
            this.selectOffset.y = ig.system.height;
            this.selectTweenObj = this.tween({
                selectOffset: {
                    x: 0,
                    y: 0
                }
            },
            0.5, {
                easing: ig.Tween.Easing.Elastic.EaseOut,
                entity: this,
                onComplete: function() {
                    this.entity.showGameFailedDone = !0
                }
            });
            this.selectTweenObj.start()
        },
        hideGameFailed: function() {
            this.showGameFailedFlag = !1
        },
        drawGameFailed: function() {
            if (this.showGameFailedFlag) {
                var b = ig.system.context;
                ig.system.context.globalAlpha = 0.75;
                ig.system.context.fillStyle = "#000000";
                ig.system.context.fillRect(0, 0, ig.system.width, ig.system.height);
                ig.system.context.globalAlpha = 1;
                this.drawSelectBox();
                var c = _STRINGS.UI.GAME + " " + _STRINGS.UI.OVER,
                d = this.selectPos.x - this.selectOffset.x - ig.game._rscreen.x + this.selectTitlePos.x,
                e = this.selectPos.y - this.selectOffset.y - ig.game._rscreen.y + this.selectTitlePos.y;
                b.save();
                b.font = "52px mainfont, Helvetica, Verdana";
                var f = b.measureText("m").width;
                b.translate(d, e + f / 3);
                b.textAlign = "center";
                b.strokeStyle = "#ffffff";
                b.lineWidth = 15;
                b.strokeText(c, 0, 0);
                b.fillStyle = "#000000";
                b.fillText(c, 0, 0);
                b.restore()
            }
        },
        updateGameFailed: function() {
            this.showGameFailedFlag && (this.selectTweenObj && this.selectTweenObj.update(), this.gameFailedSoundPlayed || (ig.soundHandler.playSound(ig.soundHandler.SOUNDID.thunder), this.gameFailedSoundPlayed = !0), this.checkSelectClicks())
        },
        drawSelectBox: function() {
            this.selectBgImage.draw(this.selectPos.x - this.selectOffset.x - ig.game._rscreen.x, this.selectPos.y - this.selectOffset.y - ig.game._rscreen.y);
            var b = ig.system.context,
            c = _STRINGS.UI.ENEMIESDEFEATED + ": " + this.control.enemiesDefeatedThisRound,
            d = this.selectPos.x - this.selectOffset.x - ig.game._rscreen.x + this.selectTitlePos.x,
            e = -70 + this.linesRect.y + this.selectPos.y - this.selectOffset.y - ig.game._rscreen.y + this.selectTitlePos.y;
            b.save();
            b.font = "28 mainfont, Helvetica, Verdana";
            var f = b.measureText("m").width;
            b.translate(d, e + f / 3);
            b.textAlign = "center";
            b.fillStyle = "#000000";
            b.fillText(c, 0, 0);
            b.restore();
            c = _STRINGS.UI.MONEYCOLLECTED + ": $" + Math.floor(this.control.moneyThisRound);
            d = this.selectPos.x - this.selectOffset.x - ig.game._rscreen.x + this.selectTitlePos.x;
            e = -30 + this.linesRect.y + this.selectPos.y - this.selectOffset.y - ig.game._rscreen.y + this.selectTitlePos.y;
            b.save();
            b.font = "28 mainfont, Helvetica, Verdana";
            f = b.measureText("m").width;
            b.translate(d, e + f / 3);
            b.textAlign = "center";
            b.fillStyle = "#000000";
            b.fillText(c, 0, 0);
            b.restore();
            this.linesImage.draw(this.linesRect.x + this.selectPos.x - this.selectOffset.x - ig.game._rscreen.x, this.linesRect.y + this.selectPos.y - this.selectOffset.y - ig.game._rscreen.y);
            d = this.selectMenuRect.x + this.selectPos.x - this.selectOffset.x - ig.game._rscreen.x;
            e = this.selectMenuRect.y + this.selectPos.y - this.selectOffset.y - ig.game._rscreen.y;
            this.selectMenuDown && (e += 2);
            c = _STRINGS.UI.SELECT;
            b.font = "20px mainfont, Helvetica, Verdana";
            f = b.measureText("m").width;
            this.smallButtonImage.draw(d, e);
            d += this.selectMenuRect.w / 2;
            e += this.selectMenuRect.h / 3 + f / 3;
            b.save();
            b.translate(d, e - 2);
            b.textAlign = "center";
            b.fillStyle = "#af8013";
            b.fillText(c, 0, 2);
            b.fillStyle = "#ffffff";
            b.fillText(c, 0, 0);
            c = _STRINGS.UI.LOCATION;
            b.translate(0, this.selectMenuRect.h / 3);
            b.fillStyle = "#af8013";
            b.fillText(c, 0, 2);
            b.fillStyle = "#ffffff";
            b.fillText(c, 0, 0);
            b.restore();
            d = this.selectShopRect.x + this.selectPos.x - this.selectOffset.x - ig.game._rscreen.x;
            e = this.selectShopRect.y + this.selectPos.y - this.selectOffset.y - ig.game._rscreen.y;
            this.selectShopDown && (e += 2);
            c = _STRINGS.UI.SHOP;
            b.font = "24px mainfont, Helvetica, Verdana";
            f = b.measureText("m").width;
            this.smallButtonImage.draw(d, e);
            d += this.selectShopRect.w / 2;
            e += this.selectShopRect.h / 2 + f / 3;
            b.save();
            b.translate(d, e - 2);
            b.textAlign = "center";
            b.fillStyle = "#af8013";
            b.fillText(c, 0, 2);
            b.fillStyle = "#ffffff";
            b.fillText(c, 0, 0);
            b.restore()
        },
        checkSelectClicks: function() {
            this.pointer.refreshPos();
            var b = {};
            b.x = this.pointer.pos.x;
            b.y = this.pointer.pos.y;
            b.w = this.pointer.size.x;
            b.h = this.pointer.size.y;
            var c = {};
            c.x = this.selectMenuRect.x + this.selectPos.x;
            c.y = this.selectMenuRect.y + this.selectPos.y;
            c.w = this.selectMenuRect.w;
            c.h = this.selectMenuRect.h;
            this.aabbCheck(b, c) ? (this.selectMenuDown = !1, ig.input.state("click") && (this.selectMenuDown = !0), ig.input.released("click") && (this.selectMenuDown = !1, ig.game.skipStart = !0, ig.game.director.jumpTo(LevelHome), ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))) : this.selectMenuDown = !1;
            c = {};
            c.x = this.selectShopRect.x + this.selectPos.x;
            c.y = this.selectShopRect.y + this.selectPos.y;
            c.w = this.selectShopRect.w;
            c.h = this.selectShopRect.h;
            this.aabbCheck(b, c) ? (this.selectShopDown = !1, ig.input.state("click") && (this.selectShopDown = !0), ig.input.released("click") && (this.selectShopDown = !1, ig.game.director.jumpTo(LevelShop), ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))) : this.selectShopDown = !1
        },
        drawVirtualStick: function() {
            if (this.drawVirtualStickFlag) {
                var b = this.virtualStickOrigin.x,
                c = this.virtualStickOrigin.y,
                d = 50,
                e = ig.system.context;
                e.save();
                e.beginPath();
                e.arc(b, c, d, 0, 2 * Math.PI);
                e.fillStyle = "rgba(0, 0, 0, 0.3)";
                e.fill();
                e.restore();
                var b = this.virtualStickPos.x,
                c = this.virtualStickPos.y,
                d = d - 10,
                f, g;
                f = this.virtualStickPos.x - this.virtualStickOrigin.x;
                g = this.virtualStickPos.y - this.virtualStickOrigin.y;
                var m = f * f + g * g;
                0 < m && m > d * d && (c = Math.sqrt(m), b = this.virtualStickOrigin.x + f / c * d, c = this.virtualStickOrigin.y + g / c * d);
                e.save();
                e.beginPath();
                e.arc(b, c, 20, 0, 2 * Math.PI);
                e.fillStyle = "rgba(0, 0, 0, 0.8)";
                e.fill();
                e.restore()
            }
        },
        drawRageBar: function() {
            if (this.control.player.canRage) {
                var b = this.control.player.curRage / this.control.player.maxRage;
                1 < b && (b = 1);
                0 > b && (b = 0);
                if (0 != b) {
                    var c = ig.system.context,
                    d = 70,
                    e = this.control.player.pos.x - d / 2,
                    f = this.control.player.pos.y - 137 - 5,
                    e = 0 == this.control.player.facing ? e + 10 : e - 10;
                    c.save();
                    c.fillStyle = "rgba(0, 0, 0, 0.2)";
                    c.fillRect(e, f, d, 5);
                    c.fillStyle = "rgba(255, 0, 0, 1)";
                    c.fillRect(e + 2, f + 2, (d - 4) * b, 1);
                    c.restore()
                }
            }
        },
        drawHPBar: function(b) {
            var c = b.curHP / b.maxHP;
            1 < c && (c = 1);
            0 > c && (c = 0);
            if (0 != c) {
                var d = ig.system.context,
                e = 70,
                f = b.pos.x - e / 2,
                g = b.pos.y - 150 - 10,
                f = 0 == b.facing ? f + 10 : f - 10;
                d.save();
                d.fillStyle = "rgba(0, 0, 0, 0.2)";
                d.fillRect(f, g, e, 10);
                d.fillStyle = "rgba(0, 255, 0, 1)";
                d.fillRect(f + 2, g + 2, (e - 4) * c, 6);
                d.restore()
            }
        },
        drawSPBar: function(b) {
            var c = b.curSP / b.maxSP;
            1 < c && (c = 1);
            0 > c && (c = 0);
            if (0 != c) {
                var d = ig.system.context,
                e = 70,
                f = b.pos.x - e / 2,
                g = b.pos.y - 142 - 10,
                f = 0 == b.facing ? f + 10 : f - 10;
                d.save();
                d.fillStyle = "rgba(0, 0, 0, 0.2)";
                d.fillRect(f, g, e, 10);
                d.fillStyle = "rgba(0, 0, 255, 1)";
                d.fillRect(f + 2, g + 2, (e - 4) * c, 6);
                d.restore()
            }
        },
        drawBar: function() {
            var b, c, d, e;
            w0 = 240;
            h0 = 52;
            y0 = x0 = 5;
            ig.game.upgrades[3] && (w0 += 32);
            d = x0;
            e = y0;
            var f = this.barFrameLeftSheetData.x,
            g = this.barFrameLeftSheetData.y;
            b = this.barFrameLeftSheetData.w;
            c = this.barFrameLeftSheetData.h;
            this.barSheet.draw(d, e, f, g, b, c);
            d += b;
            f = this.barFrameCenterUnitSheetData.x;
            b = this.barFrameCenterUnitSheetData.w;
            for (var m = (w0 - 40) / 8, t = 0; t < m + 2; t++) this.barSheet.draw(d, e, f, g, b, c),
            d += b;
            f = this.barFrameRightSheetData.x;
            b = this.barFrameRightSheetData.w;
            this.barSheet.draw(d, e, f, g, b, c);
            f = this.barHeartSheetData.x;
            b = this.barHeartSheetData.w;
            d = x0 + 20;
            this.barSheet.draw(d, e, f, g, b, c);
            d = x0 + 20 + 36;
            e = y0;
            f = this.barUnitSheetData.x;
            g = this.barUnitSheetData.y;
            b = this.barUnitSheetData.w;
            c = this.barUnitSheetData.h;
            m = (w0 - 40 - 36) / 8;
            m = Math.ceil(this.control.player.curHP / this.control.player.maxHP * m);
            for (t = 0; t < m; t++) this.barSheet.draw(d, e, f, g, b, c),
            d += b;
            w0 = 240;
            h0 = 52;
            x0 = 5;
            y0 = 62;
            d = x0;
            e = y0;
            f = this.barFrameLeftSheetData.x;
            g = this.barFrameLeftSheetData.y;
            b = this.barFrameLeftSheetData.w;
            c = this.barFrameLeftSheetData.h;
            this.barSheet.draw(d, e, f, g, b, c);
            d += b;
            f = this.barFrameCenterUnitSheetData.x;
            b = this.barFrameCenterUnitSheetData.w;
            m = (w0 - 40) / 8;
            for (t = 0; t < m + 2; t++) this.barSheet.draw(d, e, f, g, b, c),
            d += b;
            f = this.barFrameRightSheetData.x;
            b = this.barFrameRightSheetData.w;
            this.barSheet.draw(d, e, f, g, b, c);
            f = this.barMoneySheetData.x;
            b = this.barMoneySheetData.w;
            d = x0 + 20;
            this.barSheet.draw(d, e, f, g, b, c);
            d = x0 + 20 + 36;
            e = y0;
            b = Math.floor(this.moneyDisplay);
            f = ig.system.context;
            f.save();
            f.font = "32px mainfont, Helvetica, Verdana";
            c = 2 * f.measureText("m").width / 3;
            c += (this.barUnitSheetData.h - c) / 2;
            f.translate(d, e + c);
            f.textAlign = "left";
            f.fillStyle = "#ffd445";
            f.fillText(b, 0, 0);
            f.restore()
        },
        drawArrow: function(b, c, d, e, f, g) {
            f || (f = 10);
            null == g && (g = 5);
            var m, t;
            m = d - b;
            t = e - c;
            var p = Math.sqrt(m * m + t * t);
            if (0 != p) {
                m /= p;
                t /= p;
                var r, p = d - m * f;
                r = e - t * f;
                var q = ig.system.context,
                n = f / 2;
                q.fillStyle = "#ffffff";
                var s;
                s = -t;
                var u, B;
                u = p - s * f;
                B = r - m * f;
                var I;
                I = p + s * f;
                f = r + m * f;
                var z, D;
                z = b - s * n;
                D = c - m * n;
                b += s * n;
                c += m * n;
                q.beginPath();
                q.moveTo(p - s * n, r - m * n);
                q.lineTo(z + m * g, D + t * g);
                q.quadraticCurveTo(z, D, z + s * g, D + m * g);
                q.lineTo(b - s * g, c - m * g);
                q.quadraticCurveTo(b, c, b + m * g, c + t * g);
                q.lineTo(p + s * n, r + m * n);
                q.lineTo(I, f);
                q.lineTo(d, e);
                q.lineTo(u, B);
                q.closePath();
                q.fill()
            }
        },
        drawPaused: function() {
            if (this.control.gamePaused) {
                ig.system.context.globalAlpha = 0.5;
                ig.system.context.fillStyle = "#000000";
                ig.system.context.fillRect(0, 0, ig.system.width, ig.system.height);
                ig.system.context.globalAlpha = 1;
                ig.system.context.fillStyle = "#ffffff";
                ig.system.context.font = "28px mainfont, Helvetica, Verdana";
                var b = _STRINGS.UI.PAUSED,
                c = ig.system.context.measureText(b).width,
                d = ig.system.context.measureText("m").width,
                d = (ig.system.height + d) / 2;
                ig.system.context.fillText(b, (ig.system.width - c) / 2, d);
                d = 0;
                this.pauseDown && (d += 2);
                this.pauseImage.draw(this.pauseRect.x, this.pauseRect.y + d);
                d = 0;
                this.homeDown && (d += 2);
                this.homeImage.draw(this.homeRect.x, this.homeRect.y + d)
            }
        },
        updateMoneyDisplay: function() {
            if (this.moneyDisplay != ig.game.money) {
                var b = this.control.gameTime - this.lastMoneyDisplayUpdateTime;
                b > this.moneyDisplayUpdateDelay && (this.moneyDisplay = ig.game.money > this.moneyDisplay ? this.moneyDisplay + 1 : this.moneyDisplay - 1, this.lastMoneyDisplayUpdateTime = this.control.gameTime - (b - this.moneyDisplayUpdateDelay))
            }
        },
        drawUpgrades: function() {
            for (var b = 0; b < this.upgradeSheetData.length; b++) if (ig.game.upgrades[b]) {
                var c = this.upgradeSheetData[b].x,
                d = this.upgradeSheetData[b].y,
                e = this.upgradeRect[b].w,
                f = this.upgradeRect[b].h,
                g = this.upgradeRect[b].x,
                m = this.upgradeRect[b].y;
                this.upgradeBgImage.draw(g, m);
                e = this.upgradeSheetData[b].w;
                f = this.upgradeSheetData[b].h;
                g += (this.upgradeRect[b].w - e) / 2;
                m += (this.upgradeRect[b].h - f) / 2;
                this.upgradeSheet.draw(g, m, c, d, e, f)
            }
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-enemy01").requires("impact.entity", "game.entities.game-characterbase").defines(function() {
    EntityGameEnemy01 = EntityGameCharacterbase.extend({
        enemyType: 0,
        spriteOffset: {
            x: 70,
            y: 160
        },
        state: 0,
        spriteSheet: new ig.AnimationSheet("media/graphics/game/spritesheets/enemy01.png", 140, 160),
        dropCoins: 5,
        baseArmor: 0,
        curArmor: 0,
        baseMoveMaxSpeed: {
            x: 50,
            y: 50
        },
        moveMaxSpeed: {
            x: 50,
            y: 50
        },
        moveSpeed: {
            x: 0,
            y: 0
        },
        baseHP: 20,
        maxHP: 20,
        curHP: 20,
        baseDamage: 1,
        damage: 1,
        baseSP: 15,
        maxSP: 15,
        curSP: 15,
        baseRegenSP: 1.5,
        regenSP: 1.5,
        facing: 0,
        idleState: 0,
        walkState: 1,
        attack1BuildupState: 2,
        attack1State: 3,
        attack1RecoveryState: 4,
        hitState: 5,
        knockdownState: 6,
        getupState: 7,
        dyingState: 8,
        canRage: !1,
        canBlock: !0,
        stateTime: [0, 0, 0, 0, 0, 0, 0, 0],
        hitBox: {
            x: -40,
            y: -20,
            w: 60,
            h: 40
        },
        knockbackDistance: 120,
        attackBox: [{
            x: 0,
            y: -20,
            w: 40,
            h: 40
        }],
        attackHitDuration: [0.5],
        attackHitMoveVector: [{
            ux: -1,
            uy: 0,
            l: 20
        }],
        attackDamage: [{
            hp: 3,
            duration: 0,
            sp: 3,
            rage: 0
        }],
        attackChainWindow: [0],
        attackMoveVector: [{
            ux: 1,
            uy: 0,
            l: 10,
            rush: 20
        }],
        attackEffect: [{
            x: 0,
            y: -70,
            id: 0
        }],
        hasAI: !0,
        lastAICheckTime: 0,
        AICheckInterval: 0.75,
        AICheckIntervalVariance: 0.1,
        AIAttackProbability: 0.25,
        AIAttackInterval: 2,
        lastBlockTime: 0,
        minBlockTime: 2,
        noBlockTime: 1,
        blockChance: 0.5,
        lastHitTime: 0,
        rushSpeed: 200,
        rushAccel: -100,
        rushUnitVector: {
            x: 0,
            y: 0
        },
        rushDistance: 5,
        setupAnims: function() {
            for (var b = 0; b < this.stateTime.length; b++) this.stateAnim.push(null);
            this.stateAnim[this.idleState] = new ig.Animation(this.spriteSheet, 1, [1], !1);
            this.stateAnim[this.walkState] = new ig.Animation(this.spriteSheet, 0.1, [20, 21, 22, 23, 24, 25], !1);
            this.stateAnim[this.attack1BuildupState] = new ig.Animation(this.spriteSheet, 0.3, [2, 3], !0);
            this.stateAnim[this.attack1State] = new ig.Animation(this.spriteSheet, 0.2, [4], !0);
            this.stateAnim[this.attack1RecoveryState] = new ig.Animation(this.spriteSheet, 0.1, [4], !0);
            this.stateAnim[this.hitState] = new ig.Animation(this.spriteSheet, 0.1, [10], !0);
            this.stateAnim[this.knockdownState] = new ig.Animation(this.spriteSheet, 0.1, [12, 13, 14, 15, 16, 16, 16], !0);
            this.stateAnim[this.getupState] = new ig.Animation(this.spriteSheet, 1.5, [17], !0);
            this.stateAnim[this.blockState] = new ig.Animation(this.spriteSheet, 0.3, [3], !0);
            this.stateAnim[this.dyingState] = new ig.Animation(this.spriteSheet, 1, [17], !0);
            this.syncAnimFacing()
        },
        stateStart: function(b) {
            switch (b) {
            case this.walkState:
                this.walkStart();
                break;
            case this.knockdownState:
                this.knockdownStart();
                break;
            case this.blockState:
                this.blockStart()
            }
        },
        stateUpdate: function(b) {
            switch (b) {
            case this.walkState:
                this.walkUpdate();
                break;
            case this.attack1BuildupState:
                this.attack1BuildupUpdate();
                break;
            case this.attack1State:
                this.attack1Update();
                break;
            case this.attack1RecoveryState:
                this.attack1RecoveryUpdate();
                break;
            case this.hitState:
                this.hitUpdate();
                break;
            case this.knockdownState:
                this.knockdownUpdate();
                break;
            case this.getupState:
                this.getupUpdate();
                break;
            case this.dyingState:
                this.dyingUpdate();
                break;
            case this.blockState:
                this.blockUpdate();
                break;
            case this.transformState:
                this.transformUpdate()
            }
        },
        stateEnd: function(b) {
            switch (b) {
            case this.blockState:
                this.lastAICheckTime = this.control.gameTime - this.AICheckIntervalVariance + 2 * Math.random() * this.AICheckIntervalVariance
            }
        },
        checkInputs: function() {
            var b, c;
            if (this.hasAI && !(0 >= this.curHP)) {
                if (this.state == this.idleState) {
                    var d = this.control.player.pos.x;
                    this.pos.x < d ? (this.facing = 1, this.syncAnimFacing()) : this.pos.x > d && (this.facing = 0, this.syncAnimFacing())
                }
                if (! (this.control.gameTime - this.lastAICheckTime < this.AICheckInterval) && (this.lastAICheckTime = this.control.gameTime - this.AICheckIntervalVariance + 2 * Math.random() * this.AICheckIntervalVariance, !(this.state == this.dyingState || this.state == this.getupState || this.state == this.knockdownState || this.state == this.hitState))) {
                    var e = !1,
                    f = 0;
                    this.attackMoveVector[0].rush && (f = this.attackMoveVector[0].rush);
                    d = {};
                    d.x = this.pos.x + this.attackBox[0].x - f;
                    d.y = this.pos.y + this.attackBox[0].y - f;
                    d.w = this.attackBox[0].w + this.attackMoveVector[0].l + 2 * f;
                    d.h = this.attackBox[0].h + 2 * f;
                    0 == this.facing && (d.x = this.pos.x - this.attackBox[0].x - d.w + f);
                    var g = this.control.player;
                    if (g.isDead || g.state == g.dyingState) this.state != this.idleState && (this.stackState(this.idleState), this.isMoving = !1);
                    else {
                        var m = {};
                        m.x = g.pos.x + g.hitBox.x;
                        m.y = g.pos.y + g.hitBox.y;
                        m.w = g.hitBox.w;
                        m.h = g.hitBox.h;
                        0 == g.facing && (m.x = g.pos.x - g.hitBox.x - m.w);
                        this.aabbCheck(d, m) && (e = !0, Math.random() < this.AIAttackProbability ? (this.rushDistance = 0, 0 < f && (d.x = this.pos.x + this.attackBox[0].x, d.y = this.pos.y + this.attackBox[0].y, d.w = this.attackBox[0].w + this.attackMoveVector[0].l, d.h = this.attackBox[0].h, 0 == this.facing && (d.x = this.pos.x - this.attackBox[0].x - d.w), this.rushDistance = f, this.aabbCheck(d, m) && (this.rushDistance = 0), 0 < this.rushDistance && (f = g.pos.x - this.pos.x, g = g.pos.y - this.pos.y, m = Math.sqrt(f * f + g * g), this.rushUnitVector.x = f / m, this.rushUnitVector.y = g / m)), this.commandAttack(), this.lastAICheckTime += this.AIAttackInterval) : (this.stackState(this.idleState), this.isMoving = !1));
                        if (!e && ( - 100 > this.pos.x ? (d = this.worldPos.x + 200 + ig.system.width, this.setWorldPos(d, this.worldPos.y)) : this.pos.x > ig.system.width + 100 && (d = this.worldPos.x - 200 - ig.system.width, this.setWorldPos(d, this.worldPos.y)), e = !1, !(this.state == this.attack1State || this.state == this.attack1BuildupState || this.state == this.attack1RecoveryState))) {
                            g = this.control.player;
                            f = g.pos.x - this.pos.x;
                            g = g.pos.y - this.pos.y;
                            d = {};
                            d.x = this.pos.x + this.hitBox.x;
                            d.y = this.pos.y + this.hitBox.y;
                            d.w = this.hitBox.w;
                            d.h = this.hitBox.h;
                            for (var t = 0; t < this.control.enemies.length; t++) if (b = this.control.enemies[t], b != this && !b.isDead && (m = {},
                            m.x = b.pos.x + b.hitBox.x, m.y = b.pos.y + b.hitBox.y, m.w = b.hitBox.w, m.h = b.hitBox.h, this.aabbCheck(d, m))) {
                                var p = b.pos.x - this.pos.x,
                                r = b.pos.y - this.pos.y,
                                m = Math.sqrt(f * f + g * g);
                                b = f / m;
                                c = g / m;
                                var m = Math.sqrt(p * p + r * r),
                                q,
                                p = p / m;
                                q = r / m;
                                var n = !0,
                                r = !1;
                                0 <= b && 0 > c ? 0 <= p && 0 > q ? (n = !1, p > b && q > c && (r = !0)) : 0 <= p && 0 <= q ? r = n = !0 : 0 > p && 0 <= q && (n = !0, p > -b && q > -c && (r = !0)) : 0 <= b && 0 <= c ? 0 <= p && 0 <= q ? (n = !1, p < b && q > c && (r = !0)) : 0 > p && 0 <= q ? r = n = !0 : 0 > p && 0 > q && (n = !0, p < -b && q > -c && (r = !0)) : 0 > b && 0 <= c ? 0 > p && 0 <= q ? (n = !1, p < b && q < c && (r = !0)) : 0 > p && 0 > q ? r = n = !0 : 0 <= p && 0 > q && (n = !0, p < -b && q < -c && (r = !0)) : 0 > b && 0 > c && (0 > p && 0 > q ? (n = !1, p > b && q < c && (r = !0)) : 0 <= p && 0 > q ? r = n = !0 : 0 <= p && 0 <= q && (n = !0, p > -b && q < -c && (r = !0)));
                                if (!n) {
                                    d = q;
                                    g = -p;
                                    r || (d *= -1, g *= -1);
                                    f = d * m;
                                    g *= m;
                                    e = !0;
                                    break
                                }
                            }
                            if (0 != f || 0 != g) {
                                e || (0 > f ? (this.facing = 0, this.syncAnimFacing()) : 0 < f && (this.facing = 1, this.syncAnimFacing()));
                                d = this.worldPos.x + f;
                                f = this.worldPos.y + g;
                                if (this.moveDestination.x != d || this.moveDestination.y != f) this.moveDestinationChanged = !0,
                                this.moveDestination = {
                                    x: d,
                                    y: f
                                },
                                this.moveSpeed.x = 0.25 * this.moveMaxSpeed.x + 0.75 * this.moveMaxSpeed.x,
                                this.moveSpeed.y = 0.25 * this.moveMaxSpeed.y + 0.75 * this.moveMaxSpeed.y;
                                this.stackState(this.walkState)
                            }
                        }
                    }
                }
            }
        },
        commandAttack: function() {
            if (this.state == this.idleState || this.state == this.walkState) this.stackState(this.attack1BuildupState),
            this.isMoving = !1
        },
        attack1BuildupUpdate: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.rushDistance,
            d = this.rushSpeed + b * this.rushAccel;
            if (0 > d) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.attack1State),
            this.stateAnim[this.attack1State].rewind();
            else {
                var e = 0;
                0 < d && (e = c / d);
                var f, c = this.rushUnitVector.x;
                f = this.rushUnitVector.y;
                var g = ig.system.tick;
                b > e && (g -= b - e);
                0 < g ? (this.stateAnim[this.state].timer.pausedAt || (this.stateAnim[this.state].rewind(), this.stateAnim[this.state].timer.pause()), this.setWorldPos(this.worldPos.x + c * d * g, this.worldPos.y + f * d * g)) : (this.stateAnim[this.state].timer.pausedAt && (this.stateAnim[this.state].timer.unpause(), this.stateAnim[this.state].rewind()), 0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.attack1State), this.stateAnim[this.attack1State].rewind()))
            }
        },
        attack1Update: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[0].ux;
            e = this.attackMoveVector[0].uy;
            c = this.attackMoveVector[0].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.attack1RecoveryState),
            this.stateAnim[this.attack1RecoveryState].rewind(),
            this.hasHit = !1;
            else if (!this.hasHit && (c = {},
            c.x = this.pos.x + this.attackBox[0].x, c.y = this.pos.y + this.attackBox[0].y, c.w = this.attackBox[0].w, c.h = this.attackBox[0].h, 0 == this.facing && (c.x = this.pos.x - this.attackBox[0].x - c.w), d = this.control.player, !d.isDead && !(d.state == d.knockdownState || d.state == d.dyingState || d.state == d.getupState))) b = {},
            b.x = d.pos.x + d.hitBox.x,
            b.y = d.pos.y + d.hitBox.y,
            b.w = d.hitBox.w,
            b.h = d.hitBox.h,
            0 == d.facing && (b.x = d.pos.x - d.hitBox.x - b.w),
            this.aabbCheck(c, b) && (c = {
                source: this
            },
            c.time = this.control.gameTime, c.direction = this.facing, c.duration = this.attackHitDuration[0], b = this.attackDamage[0], c.damage = {},
            c.damage.hp = b.hp * this.damage, c.damage.duration = b.duration, c.damage.sp = b.sp, c.damage.rage = b.rage, b = this.attackHitMoveVector[0], c.move = {},
            c.move.ux = b.ux, c.move.uy = b.uy, c.move.l = b.l * this.damage, c.effect = this.attackEffect[0], d.addHit(c), this.hasHit = !0)
        },
        attack1RecoveryUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.idleState))
        },
        drawDebug: function() {
            if (this.debugMode) {
                var b = ig.system.context,
                c = this.pos.x + this.hitBox.x,
                d = this.pos.y + this.hitBox.y,
                e = this.hitBox.w,
                f = this.hitBox.h;
                0 == this.facing && (c = this.pos.x - this.hitBox.x - this.hitBox.w);
                b.save();
                b.strokeStyle = "#0000FF";
                b.lineWidth = 1;
                b.strokeRect(c, d, e, f);
                b.restore();
                this.state == this.attack1State && (c = this.pos.x + this.attackBox[0].x, d = this.pos.y + this.attackBox[0].y, e = this.attackBox[0].w, f = this.attackBox[0].h, 0 == this.facing && (c = this.pos.x - this.attackBox[0].x - e), b.save(), b.strokeStyle = "#FF0000", b.lineWidth = 1, b.strokeRect(c, d, e, f), b.restore());
                this.state == this.walkState && (c = this.moveDestination.x - this.worldPos.x + this.pos.x, d = this.moveDestination.y - this.worldPos.y + this.pos.y, b.save(), b.strokeStyle = "#0000FF", b.lineWidth = 1, b.beginPath(), b.moveTo(this.pos.x, this.pos.y), b.lineTo(c, d), b.stroke(), b.restore());
                this.control.ui.drawSPBar(this);
                this.control.ui.drawHPBar(this)
            }
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-enemy02").requires("impact.entity", "game.entities.game-characterbase").defines(function() {
    EntityGameEnemy02 = EntityGameCharacterbase.extend({
        enemyType: 1,
        spriteOffset: {
            x: 70,
            y: 160
        },
        state: 0,
        spriteSheet: new ig.AnimationSheet("media/graphics/game/spritesheets/enemy02.png", 140, 160),
        dropCoins: 8,
        baseArmor: 0,
        curArmor: 0,
        baseMoveMaxSpeed: {
            x: 70,
            y: 70
        },
        moveMaxSpeed: {
            x: 70,
            y: 70
        },
        moveSpeed: {
            x: 0,
            y: 0
        },
        baseHP: 15,
        maxHP: 15,
        curHP: 15,
        baseDamage: 1,
        damage: 1,
        baseSP: 12,
        maxSP: 12,
        curSP: 12,
        baseRegenSP: 1,
        regenSP: 1,
        facing: 0,
        idleState: 0,
        walkState: 1,
        attack1BuildupState: 2,
        attack1State: 3,
        attack1RecoveryState: 4,
        hitState: 5,
        knockdownState: 6,
        getupState: 7,
        dyingState: 8,
        canRage: !1,
        canBlock: !1,
        stateTime: [0, 0, 0, 0, 0, 0, 0, 0],
        hitBox: {
            x: -40,
            y: -20,
            w: 60,
            h: 40
        },
        knockbackDistance: 120,
        attackBox: [{
            x: 0,
            y: -20,
            w: 60,
            h: 40
        }],
        attackHitDuration: [0.5],
        attackHitMoveVector: [{
            ux: -1,
            uy: 0,
            l: 2
        }],
        attackDamage: [{
            hp: 2,
            duration: 0,
            sp: 3,
            rage: 0
        }],
        attackChainWindow: [0],
        attackMoveVector: [{
            ux: 1,
            uy: 0,
            l: 2,
            rush: 30
        }],
        attackEffect: [{
            x: 0,
            y: -70,
            id: 0
        }],
        hasAI: !0,
        lastAICheckTime: 0,
        AICheckInterval: 0.5,
        AICheckIntervalVariance: 0.1,
        AIAttackProbability: 0.5,
        AIAttackInterval: 1,
        rushSpeed: 200,
        rushAccel: -100,
        rushUnitVector: {
            x: 0,
            y: 0
        },
        rushDistance: 5,
        bloodHeight: 90,
        setupAnims: function() {
            for (var b = 0; b < this.stateTime.length; b++) this.stateAnim.push(null);
            this.stateAnim[this.idleState] = new ig.Animation(this.spriteSheet, 1, [1], !1);
            this.stateAnim[this.walkState] = new ig.Animation(this.spriteSheet, 0.1, [20, 21, 22, 23, 24, 25], !1);
            this.stateAnim[this.attack1BuildupState] = new ig.Animation(this.spriteSheet, 0.4, [2], !0);
            this.stateAnim[this.attack1State] = new ig.Animation(this.spriteSheet, 0.2, [3], !0);
            this.stateAnim[this.attack1RecoveryState] = new ig.Animation(this.spriteSheet, 0.1, [1], !0);
            this.stateAnim[this.hitState] = new ig.Animation(this.spriteSheet, 0.1, [10], !0);
            this.stateAnim[this.knockdownState] = new ig.Animation(this.spriteSheet, 0.1, [12, 13, 14, 15, 16, 16, 16], !0);
            this.stateAnim[this.getupState] = new ig.Animation(this.spriteSheet, 1.2, [17], !0);
            this.stateAnim[this.dyingState] = new ig.Animation(this.spriteSheet, 1, [17], !0);
            this.syncAnimFacing()
        },
        stateStart: function(b) {
            switch (b) {
            case this.walkState:
                this.walkStart();
                break;
            case this.knockdownState:
                this.knockdownStart();
                break;
            case this.blockState:
                this.blockStart()
            }
        },
        stateUpdate: function(b) {
            switch (b) {
            case this.walkState:
                this.walkUpdate();
                break;
            case this.attack1BuildupState:
                this.attack1BuildupUpdate();
                break;
            case this.attack1State:
                this.attack1Update();
                break;
            case this.attack1RecoveryState:
                this.attack1RecoveryUpdate();
                break;
            case this.hitState:
                this.hitUpdate();
                break;
            case this.knockdownState:
                this.knockdownUpdate();
                break;
            case this.getupState:
                this.getupUpdate();
                break;
            case this.dyingState:
                this.dyingUpdate();
                break;
            case this.blockState:
                this.blockUpdate();
                break;
            case this.transformState:
                this.transformUpdate()
            }
        },
        stateEnd: function() {},
        checkInputs: function() {
            var b, c;
            if (this.hasAI && !(0 >= this.curHP)) {
                if (this.state == this.idleState) {
                    var d = this.control.player.pos.x;
                    this.pos.x < d ? (this.facing = 1, this.syncAnimFacing()) : this.pos.x > d && (this.facing = 0, this.syncAnimFacing())
                }
                if (! (this.control.gameTime - this.lastAICheckTime < this.AICheckInterval) && (this.lastAICheckTime = this.control.gameTime - this.AICheckIntervalVariance + 2 * Math.random() * this.AICheckIntervalVariance, !(this.state == this.dyingState || this.state == this.getupState || this.state == this.knockdownState || this.state == this.hitState))) {
                    var e = !1,
                    f = 0;
                    this.attackMoveVector[0].rush && (f = this.attackMoveVector[0].rush);
                    d = {};
                    d.x = this.pos.x + this.attackBox[0].x - f;
                    d.y = this.pos.y + this.attackBox[0].y - f;
                    d.w = this.attackBox[0].w + this.attackMoveVector[0].l + 2 * f;
                    d.h = this.attackBox[0].h + 2 * f;
                    0 == this.facing && (d.x = this.pos.x - this.attackBox[0].x - d.w + f);
                    var g = this.control.player;
                    if (g.isDead || g.state == g.dyingState) this.state != this.idleState && (this.stackState(this.idleState), this.isMoving = !1);
                    else {
                        var m = {};
                        m.x = g.pos.x + g.hitBox.x;
                        m.y = g.pos.y + g.hitBox.y;
                        m.w = g.hitBox.w;
                        m.h = g.hitBox.h;
                        0 == g.facing && (m.x = g.pos.x - g.hitBox.x - m.w);
                        this.aabbCheck(d, m) && (e = !0, Math.random() < this.AIAttackProbability ? (this.rushDistance = 0, 0 < f && (d.x = this.pos.x + this.attackBox[0].x, d.y = this.pos.y + this.attackBox[0].y, d.w = this.attackBox[0].w + this.attackMoveVector[0].l, d.h = this.attackBox[0].h, 0 == this.facing && (d.x = this.pos.x - this.attackBox[0].x - d.w), this.rushDistance = f, this.aabbCheck(d, m) && (this.rushDistance = 0), 0 < this.rushDistance && (f = g.pos.x - this.pos.x, g = g.pos.y - this.pos.y, m = Math.sqrt(f * f + g * g), this.rushUnitVector.x = f / m, this.rushUnitVector.y = g / m)), this.commandAttack(), this.lastAICheckTime += this.AIAttackInterval) : (this.stackState(this.idleState), this.isMoving = !1));
                        if (!e && ( - 100 > this.pos.x ? (d = this.worldPos.x + 200 + ig.system.width, this.setWorldPos(d, this.worldPos.y)) : this.pos.x > ig.system.width + 100 && (d = this.worldPos.x - 200 - ig.system.width, this.setWorldPos(d, this.worldPos.y)), e = !1, !(this.state == this.attack1State || this.state == this.attack1BuildupState || this.state == this.attack1RecoveryState))) {
                            g = this.control.player;
                            f = g.pos.x - this.pos.x;
                            g = g.pos.y - this.pos.y;
                            d = {};
                            d.x = this.pos.x + this.hitBox.x;
                            d.y = this.pos.y + this.hitBox.y;
                            d.w = this.hitBox.w;
                            d.h = this.hitBox.h;
                            for (var t = 0; t < this.control.enemies.length; t++) if (b = this.control.enemies[t], b != this && !b.isDead && (m = {},
                            m.x = b.pos.x + b.hitBox.x, m.y = b.pos.y + b.hitBox.y, m.w = b.hitBox.w, m.h = b.hitBox.h, this.aabbCheck(d, m))) {
                                var p = b.pos.x - this.pos.x,
                                r = b.pos.y - this.pos.y,
                                m = Math.sqrt(f * f + g * g);
                                b = f / m;
                                c = g / m;
                                var m = Math.sqrt(p * p + r * r),
                                q,
                                p = p / m;
                                q = r / m;
                                var n = !0,
                                r = !1;
                                0 <= b && 0 > c ? 0 <= p && 0 > q ? (n = !1, p > b && q > c && (r = !0)) : 0 <= p && 0 <= q ? r = n = !0 : 0 > p && 0 <= q && (n = !0, p > -b && q > -c && (r = !0)) : 0 <= b && 0 <= c ? 0 <= p && 0 <= q ? (n = !1, p < b && q > c && (r = !0)) : 0 > p && 0 <= q ? r = n = !0 : 0 > p && 0 > q && (n = !0, p < -b && q > -c && (r = !0)) : 0 > b && 0 <= c ? 0 > p && 0 <= q ? (n = !1, p < b && q < c && (r = !0)) : 0 > p && 0 > q ? r = n = !0 : 0 <= p && 0 > q && (n = !0, p < -b && q < -c && (r = !0)) : 0 > b && 0 > c && (0 > p && 0 > q ? (n = !1, p > b && q < c && (r = !0)) : 0 <= p && 0 > q ? r = n = !0 : 0 <= p && 0 <= q && (n = !0, p > -b && q < -c && (r = !0)));
                                if (!n) {
                                    d = q;
                                    g = -p;
                                    r || (d *= -1, g *= -1);
                                    f = d * m;
                                    g *= m;
                                    e = !0;
                                    break
                                }
                            }
                            if (0 != f || 0 != g) {
                                e || (0 > f ? (this.facing = 0, this.syncAnimFacing()) : 0 < f && (this.facing = 1, this.syncAnimFacing()));
                                d = this.worldPos.x + f;
                                f = this.worldPos.y + g;
                                if (this.moveDestination.x != d || this.moveDestination.y != f) this.moveDestinationChanged = !0,
                                this.moveDestination = {
                                    x: d,
                                    y: f
                                },
                                this.moveSpeed.x = 0.25 * this.moveMaxSpeed.x + 0.75 * this.moveMaxSpeed.x,
                                this.moveSpeed.y = 0.25 * this.moveMaxSpeed.y + 0.75 * this.moveMaxSpeed.y;
                                this.stackState(this.walkState)
                            }
                        }
                    }
                }
            }
        },
        commandAttack: function() {
            if (this.state == this.idleState || this.state == this.walkState) this.stackState(this.attack1BuildupState),
            this.isMoving = !1
        },
        attack1BuildupUpdate: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.rushDistance,
            d = this.rushSpeed + b * this.rushAccel;
            if (0 > d) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.attack1State),
            this.stateAnim[this.attack1State].rewind();
            else {
                var e = 0;
                0 < d && (e = c / d);
                var f, c = this.rushUnitVector.x;
                f = this.rushUnitVector.y;
                var g = ig.system.tick;
                b > e && (g -= b - e);
                0 < g ? (this.stateAnim[this.state].timer.pausedAt || (this.stateAnim[this.state].rewind(), this.stateAnim[this.state].timer.pause()), this.setWorldPos(this.worldPos.x + c * d * g, this.worldPos.y + f * d * g)) : (this.stateAnim[this.state].timer.pausedAt && (this.stateAnim[this.state].timer.unpause(), this.stateAnim[this.state].rewind()), 0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.attack1State), this.stateAnim[this.attack1State].rewind()))
            }
        },
        attack1Update: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[0].ux;
            e = this.attackMoveVector[0].uy;
            c = this.attackMoveVector[0].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.attack1RecoveryState),
            this.stateAnim[this.attack1RecoveryState].rewind(),
            this.hasHit = !1;
            else if (!this.hasHit && (c = {},
            c.x = this.pos.x + this.attackBox[0].x, c.y = this.pos.y + this.attackBox[0].y, c.w = this.attackBox[0].w, c.h = this.attackBox[0].h, 0 == this.facing && (c.x = this.pos.x - this.attackBox[0].x - c.w), d = this.control.player, !d.isDead && !(d.state == d.knockdownState || d.state == d.dyingState || d.state == d.getupState))) b = {},
            b.x = d.pos.x + d.hitBox.x,
            b.y = d.pos.y + d.hitBox.y,
            b.w = d.hitBox.w,
            b.h = d.hitBox.h,
            0 == d.facing && (b.x = d.pos.x - d.hitBox.x - b.w),
            this.aabbCheck(c, b) && (c = {
                source: this
            },
            c.time = this.control.gameTime, c.direction = this.facing, c.duration = this.attackHitDuration[0], b = this.attackDamage[0], c.damage = {},
            c.damage.hp = b.hp * this.damage, c.damage.duration = b.duration, c.damage.sp = b.sp, c.damage.rage = b.rage, b = this.attackHitMoveVector[0], c.move = {},
            c.move.ux = b.ux, c.move.uy = b.uy, c.move.l = b.l * this.damage, c.effect = this.attackEffect[0], d.addHit(c), this.hasHit = !0)
        },
        attack1RecoveryUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.idleState))
        },
        drawDebug: function() {
            if (this.debugMode) {
                var b = ig.system.context,
                c = this.pos.x + this.hitBox.x,
                d = this.pos.y + this.hitBox.y,
                e = this.hitBox.w,
                f = this.hitBox.h;
                0 == this.facing && (c = this.pos.x - this.hitBox.x - this.hitBox.w);
                b.save();
                b.strokeStyle = "#0000FF";
                b.lineWidth = 1;
                b.strokeRect(c, d, e, f);
                b.restore();
                this.state == this.attack1State && (c = this.pos.x + this.attackBox[0].x, d = this.pos.y + this.attackBox[0].y, e = this.attackBox[0].w, f = this.attackBox[0].h, 0 == this.facing && (c = this.pos.x - this.attackBox[0].x - e), b.save(), b.strokeStyle = "#FF0000", b.lineWidth = 1, b.strokeRect(c, d, e, f), b.restore());
                this.state == this.walkState && (c = this.moveDestination.x - this.worldPos.x + this.pos.x, d = this.moveDestination.y - this.worldPos.y + this.pos.y, b.save(), b.strokeStyle = "#0000FF", b.lineWidth = 1, b.beginPath(), b.moveTo(this.pos.x, this.pos.y), b.lineTo(c, d), b.stroke(), b.restore());
                this.control.ui.drawSPBar(this);
                this.control.ui.drawHPBar(this)
            }
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-enemy03").requires("impact.entity", "game.entities.game-characterbase").defines(function() {
    EntityGameEnemy03 = EntityGameCharacterbase.extend({
        enemyType: 2,
        spriteOffset: {
            x: 70,
            y: 160
        },
        state: 0,
        spriteSheet: new ig.AnimationSheet("media/graphics/game/spritesheets/enemy03.png", 140, 160),
        dropCoins: 12,
        baseArmor: 0,
        curArmor: 0,
        baseMoveMaxSpeed: {
            x: 90,
            y: 90
        },
        moveMaxSpeed: {
            x: 90,
            y: 90
        },
        moveSpeed: {
            x: 0,
            y: 0
        },
        baseHP: 14,
        maxHP: 14,
        curHP: 14,
        baseDamage: 1,
        damage: 1,
        baseSP: 10,
        maxSP: 10,
        curSP: 10,
        baseRegenSP: 1,
        regenSP: 1,
        facing: 0,
        idleState: 0,
        walkState: 1,
        attack1BuildupState: 2,
        attack1State: 3,
        attack1RecoveryState: 4,
        hitState: 5,
        knockdownState: 6,
        getupState: 7,
        dyingState: 8,
        canRage: !1,
        canBlock: !1,
        stateTime: [0, 0, 0, 0, 0, 0, 0, 0],
        hitBox: {
            x: -40,
            y: -20,
            w: 60,
            h: 40
        },
        knockbackDistance: 120,
        attackBox: [{
            x: 0,
            y: -20,
            w: 60,
            h: 40
        }],
        attackHitDuration: [0.6],
        attackHitMoveVector: [{
            ux: -1,
            uy: 0,
            l: 50
        }],
        attackDamage: [{
            hp: 4,
            duration: 0,
            sp: 9,
            rage: 0
        }],
        attackChainWindow: [0],
        attackMoveVector: [{
            ux: 1,
            uy: 0,
            l: 50
        }],
        attackEffect: [{
            x: 0,
            y: -70,
            id: 0
        }],
        isWeak: !0,
        hasAI: !0,
        lastAICheckTime: 0,
        AICheckInterval: 0.75,
        AICheckIntervalVariance: 0.1,
        AIAttackProbability: 0.25,
        AIAttackInterval: 2,
        defenceBox: {
            x: -70,
            y: -30,
            w: 130,
            h: 60
        },
        defenceBuffer: 15,
        rushSpeed: 250,
        rushUnitVector: {
            x: 0,
            y: 0
        },
        rushDistance: 5,
        setupAnims: function() {
            for (var b = 0; b < this.stateTime.length; b++) this.stateAnim.push(null);
            this.stateAnim[this.idleState] = new ig.Animation(this.spriteSheet, 1, [1], !1);
            this.stateAnim[this.walkState] = new ig.Animation(this.spriteSheet, 0.1, [20, 21, 22, 23, 24, 25], !1);
            this.stateAnim[this.attack1BuildupState] = new ig.Animation(this.spriteSheet, 0.1, [2, 3, 4], !0);
            this.stateAnim[this.attack1State] = new ig.Animation(this.spriteSheet, 0.2, [5], !0);
            this.stateAnim[this.attack1RecoveryState] = new ig.Animation(this.spriteSheet, 0.2, [6, 7], !0);
            this.stateAnim[this.hitState] = new ig.Animation(this.spriteSheet, 0.1, [10], !0);
            this.stateAnim[this.knockdownState] = new ig.Animation(this.spriteSheet, 0.1, [12, 13, 14, 15, 16, 16, 16], !0);
            this.stateAnim[this.getupState] = new ig.Animation(this.spriteSheet, 1.2, [17], !0);
            this.stateAnim[this.dyingState] = new ig.Animation(this.spriteSheet, 1, [17], !0);
            this.syncAnimFacing()
        },
        stateStart: function(b) {
            switch (b) {
            case this.walkState:
                this.walkStart();
                break;
            case this.knockdownState:
                this.knockdownStart();
                break;
            case this.blockState:
                this.blockStart()
            }
        },
        stateUpdate: function(b) {
            switch (b) {
            case this.walkState:
                this.walkUpdate();
                break;
            case this.attack1BuildupState:
                this.attack1BuildupUpdate();
                break;
            case this.attack1State:
                this.attack1Update();
                break;
            case this.attack1RecoveryState:
                this.attack1RecoveryUpdate();
                break;
            case this.hitState:
                this.hitUpdate();
                break;
            case this.knockdownState:
                this.knockdownUpdate();
                break;
            case this.getupState:
                this.getupUpdate();
                break;
            case this.dyingState:
                this.dyingUpdate();
                break;
            case this.blockState:
                this.blockUpdate();
                break;
            case this.transformState:
                this.transformUpdate()
            }
        },
        stateEnd: function() {},
        checkInputs: function() {
            var b, c;
            if (this.hasAI && !(0 >= this.curHP)) {
                if (this.state == this.idleState) {
                    var d = this.control.player.pos.x;
                    this.pos.x < d ? (this.facing = 1, this.syncAnimFacing()) : this.pos.x > d && (this.facing = 0, this.syncAnimFacing())
                }
                var e = this.control.player;
                if (this.state == this.walkState || this.state == this.idleState) {
                    var f = {};
                    f.x = this.pos.x + this.defenceBox.x;
                    f.y = this.pos.y + this.defenceBox.y;
                    f.w = this.defenceBox.w;
                    f.h = this.defenceBox.h;
                    0 == this.facing && (f.x = this.pos.x - this.defenceBox.x - f.w);
                    if (e.isDead || e.state == e.dyingState) {
                        this.state != this.idleState && (this.stackState(this.idleState), this.isMoving = !1);
                        return
                    }
                    var g = {};
                    g.x = e.pos.x + e.hitBox.x;
                    g.y = e.pos.y + e.hitBox.y;
                    g.w = e.hitBox.w;
                    g.h = e.hitBox.h;
                    0 == e.facing && (g.x = e.pos.x - e.hitBox.x - g.w);
                    if (this.aabbCheck(f, g)) {
                        var d = this.defenceBuffer,
                        m = g.x + g.w - f.x;
                        0 == this.facing && g.x + g.w >= f.x && g.x < f.x + f.w ? m = g.x + g.w - f.x + d: 1 == this.facing && g.x + g.w >= f.x && g.x < f.x + f.w && (m = -(f.x + f.w - g.x) - d);
                        f = this.worldPos.x + m;
                        m = this.worldPos.y + 0;
                        d = 1;
                        if (this.moveDestination.x != f || this.moveDestination.y != m) this.moveDestinationChanged = !0,
                        this.moveDestination = {
                            x: f,
                            y: m
                        },
                        this.moveSpeed.x = 0.25 * this.moveMaxSpeed.x + 0.75 * this.moveMaxSpeed.x * d,
                        this.moveSpeed.y = 0.25 * this.moveMaxSpeed.y + 0.75 * this.moveMaxSpeed.y * d;
                        this.stackState(this.walkState);
                        return
                    }
                }
                if (! (this.control.gameTime - this.lastAICheckTime < this.AICheckInterval) && (this.lastAICheckTime = this.control.gameTime - this.AICheckIntervalVariance + 2 * Math.random() * this.AICheckIntervalVariance, !(this.state == this.dyingState || this.state == this.getupState || this.state == this.knockdownState || this.state == this.hitState))) if (d = !1, m = 0, this.attackMoveVector[0].rush && (m = this.attackMoveVector[0].rush), f = {},
                f.x = this.pos.x + this.attackBox[0].x - m, f.y = this.pos.y + this.attackBox[0].y - m, f.w = this.attackBox[0].w + this.attackMoveVector[0].l + 2 * m, f.h = this.attackBox[0].h + 2 * m, 0 == this.facing && (f.x = this.pos.x - this.attackBox[0].x - f.w + m), e = this.control.player, e.isDead || e.state == e.dyingState) this.state != this.idleState && (this.stackState(this.idleState), this.isMoving = !1);
                else if (g = {},
                g.x = e.pos.x + e.hitBox.x, g.y = e.pos.y + e.hitBox.y, g.w = e.hitBox.w, g.h = e.hitBox.h, 0 == e.facing && (g.x = e.pos.x - e.hitBox.x - g.w), this.aabbCheck(f, g) && (d = !0, Math.random() < this.AIAttackProbability ? (this.rushDistance = 0, 0 < m && (f.x = this.pos.x + this.attackBox[0].x, f.y = this.pos.y + this.attackBox[0].y, f.w = this.attackBox[0].w + this.attackMoveVector[0].l, f.h = this.attackBox[0].h, 0 == this.facing && (f.x = this.pos.x - this.attackBox[0].x - f.w), this.rushDistance = m, this.aabbCheck(f, g) && (this.rushDistance = 0), 0 < this.rushDistance && (m = e.pos.x - this.pos.x, e = e.pos.y - this.pos.y, g = Math.sqrt(m * m + e * e), this.rushUnitVector.x = m / g, this.rushUnitVector.y = e / g)), this.commandAttack(), this.lastAICheckTime += this.AIAttackInterval) : (this.stackState(this.idleState), this.isMoving = !1)), !d) { - 100 > this.pos.x ? (f = this.worldPos.x + 200 + ig.system.width, this.setWorldPos(f, this.worldPos.y)) : this.pos.x > ig.system.width + 100 && (f = this.worldPos.x - 200 - ig.system.width, this.setWorldPos(f, this.worldPos.y));
                    var t = !1;
                    if (! (this.state == this.attack1State || this.state == this.attack1BuildupState || this.state == this.attack1RecoveryState)) {
                        e = this.control.player;
                        d = 1;
                        m = e.pos.x - this.pos.x;
                        e = e.pos.y - this.pos.y;
                        f = {};
                        f.x = this.pos.x + this.hitBox.x;
                        f.y = this.pos.y + this.hitBox.y;
                        f.w = this.hitBox.w;
                        f.h = this.hitBox.h;
                        for (var p = 0; p < this.control.enemies.length; p++) if (b = this.control.enemies[p], b != this && !b.isDead && (g = {},
                        g.x = b.pos.x + b.hitBox.x, g.y = b.pos.y + b.hitBox.y, g.w = b.hitBox.w, g.h = b.hitBox.h, this.aabbCheck(f, g))) {
                            var r = b.pos.x - this.pos.x,
                            q = b.pos.y - this.pos.y,
                            g = Math.sqrt(m * m + e * e);
                            b = m / g;
                            c = e / g;
                            var g = Math.sqrt(r * r + q * q),
                            n,
                            r = r / g;
                            n = q / g;
                            var s = !0,
                            q = !1;
                            0 <= b && 0 > c ? 0 <= r && 0 > n ? (s = !1, r > b && n > c && (q = !0)) : 0 <= r && 0 <= n ? q = s = !0 : 0 > r && 0 <= n && (s = !0, r > -b && n > -c && (q = !0)) : 0 <= b && 0 <= c ? 0 <= r && 0 <= n ? (s = !1, r < b && n > c && (q = !0)) : 0 > r && 0 <= n ? q = s = !0 : 0 > r && 0 > n && (s = !0, r < -b && n > -c && (q = !0)) : 0 > b && 0 <= c ? 0 > r && 0 <= n ? (s = !1, r < b && n < c && (q = !0)) : 0 > r && 0 > n ? q = s = !0 : 0 <= r && 0 > n && (s = !0, r < -b && n < -c && (q = !0)) : 0 > b && 0 > c && (0 > r && 0 > n ? (s = !1, r > b && n < c && (q = !0)) : 0 <= r && 0 > n ? q = s = !0 : 0 <= r && 0 <= n && (s = !0, r > -b && n < -c && (q = !0)));
                            if (!s) {
                                f = n;
                                e = -r;
                                q || (f *= -1, e *= -1);
                                m = f * g;
                                e *= g;
                                t = !0;
                                break
                            }
                        }
                        if (0 != m || 0 != e) {
                            t || (0 > m ? (this.facing = 0, this.syncAnimFacing()) : 0 < m && (this.facing = 1, this.syncAnimFacing()));
                            f = this.worldPos.x + m;
                            m = this.worldPos.y + e;
                            if (this.moveDestination.x != f || this.moveDestination.y != m) this.moveDestinationChanged = !0,
                            this.moveDestination = {
                                x: f,
                                y: m
                            },
                            this.moveSpeed.x = 0.25 * this.moveMaxSpeed.x + 0.75 * this.moveMaxSpeed.x * d,
                            this.moveSpeed.y = 0.25 * this.moveMaxSpeed.y + 0.75 * this.moveMaxSpeed.y * d;
                            this.stackState(this.walkState)
                        }
                    }
                }
            }
        },
        commandAttack: function() {
            if (this.state == this.idleState || this.state == this.walkState) this.stackState(this.attack1BuildupState),
            this.isMoving = !1
        },
        attack1BuildupUpdate: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.rushDistance,
            d = this.rushSpeed,
            e = 0;
            0 < d && (e = c / d);
            var f, c = this.rushUnitVector.x;
            f = this.rushUnitVector.y;
            var g = ig.system.tick;
            b > e && (g -= b - e);
            0 < g ? (this.stateAnim[this.state].timer.pausedAt || (this.stateAnim[this.state].rewind(), this.stateAnim[this.state].timer.pause()), this.setWorldPos(this.worldPos.x + c * d * g, this.worldPos.y + f * d * g)) : (this.stateAnim[this.state].timer.pausedAt && (this.stateAnim[this.state].timer.unpause(), this.stateAnim[this.state].rewind()), 0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.attack1State), this.stateAnim[this.attack1State].rewind()))
        },
        attack1Update: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[0].ux;
            e = this.attackMoveVector[0].uy;
            c = this.attackMoveVector[0].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.attack1RecoveryState),
            this.stateAnim[this.attack1RecoveryState].rewind(),
            this.hasHit = !1;
            else if (!this.hasHit && (c = {},
            c.x = this.pos.x + this.attackBox[0].x, c.y = this.pos.y + this.attackBox[0].y, c.w = this.attackBox[0].w, c.h = this.attackBox[0].h, 0 == this.facing && (c.x = this.pos.x - this.attackBox[0].x - c.w), d = this.control.player, !d.isDead && !(d.state == d.knockdownState || d.state == d.dyingState || d.state == d.getupState))) b = {},
            b.x = d.pos.x + d.hitBox.x,
            b.y = d.pos.y + d.hitBox.y,
            b.w = d.hitBox.w,
            b.h = d.hitBox.h,
            0 == d.facing && (b.x = d.pos.x - d.hitBox.x - b.w),
            this.aabbCheck(c, b) && (c = {
                source: this
            },
            c.time = this.control.gameTime, c.direction = this.facing, c.duration = this.attackHitDuration[0], b = this.attackDamage[0], c.damage = {},
            c.damage.hp = b.hp * this.damage, c.damage.duration = b.duration, c.damage.sp = b.sp, c.damage.rage = b.rage, b = this.attackHitMoveVector[0], c.move = {},
            c.move.ux = b.ux, c.move.uy = b.uy, c.move.l = b.l * this.damage, c.effect = this.attackEffect[0], d.addHit(c), this.hasHit = !0)
        },
        attack1RecoveryUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.idleState))
        },
        drawDebug: function() {
            if (this.debugMode) {
                var b = ig.system.context,
                c = this.pos.x + this.hitBox.x,
                d = this.pos.y + this.hitBox.y,
                e = this.hitBox.w,
                f = this.hitBox.h;
                0 == this.facing && (c = this.pos.x - this.hitBox.x - this.hitBox.w);
                b.save();
                b.strokeStyle = "#0000FF";
                b.lineWidth = 1;
                b.strokeRect(c, d, e, f);
                b.restore();
                c = this.pos.x + this.defenceBox.x;
                d = this.pos.y + this.defenceBox.y;
                e = this.defenceBox.w;
                f = this.defenceBox.h;
                0 == this.facing && (c = this.pos.x - this.defenceBox.x - this.defenceBox.w);
                b.save();
                b.strokeStyle = "#00FF00";
                b.lineWidth = 1;
                b.strokeRect(c, d, e, f);
                b.restore();
                this.state == this.attack1State && (c = this.pos.x + this.attackBox[0].x, d = this.pos.y + this.attackBox[0].y, e = this.attackBox[0].w, f = this.attackBox[0].h, 0 == this.facing && (c = this.pos.x - this.attackBox[0].x - e), b.save(), b.strokeStyle = "#FF0000", b.lineWidth = 1, b.strokeRect(c, d, e, f), b.restore());
                this.state == this.walkState && (c = this.moveDestination.x - this.worldPos.x + this.pos.x, d = this.moveDestination.y - this.worldPos.y + this.pos.y, b.save(), b.strokeStyle = "#0000FF", b.lineWidth = 1, b.beginPath(), b.moveTo(this.pos.x, this.pos.y), b.lineTo(c, d), b.stroke(), b.restore());
                this.control.ui.drawSPBar(this);
                this.control.ui.drawHPBar(this)
            }
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-enemy04").requires("impact.entity", "game.entities.game-enemy01").defines(function() {
    EntityGameEnemy04 = EntityGameEnemy01.extend({
        spriteSheet: new ig.AnimationSheet("media/graphics/game/spritesheets/enemy04.png", 140, 160),
        baseMoveMaxSpeed: {
            x: 50,
            y: 50
        },
        moveMaxSpeed: {
            x: 50,
            y: 50
        },
        baseHP: 20,
        maxHP: 20,
        curHP: 20,
        baseDamage: 1,
        damage: 1,
        baseSP: 15,
        maxSP: 15,
        curSP: 15,
        baseRegenSP: 1.5,
        regenSP: 1.5,
        canBlock: !0,
        hitBox: {
            x: -40,
            y: -20,
            w: 60,
            h: 40
        },
        knockbackDistance: 120,
        attackBox: [{
            x: 0,
            y: -20,
            w: 40,
            h: 40
        }],
        attackHitDuration: [0.5],
        attackHitMoveVector: [{
            ux: -1,
            uy: 0,
            l: 20
        }],
        attackDamage: [{
            hp: 3,
            duration: 0,
            sp: 3,
            rage: 0
        }],
        attackChainWindow: [0],
        attackMoveVector: [{
            ux: 1,
            uy: 0,
            l: 20,
            rush: 10
        }],
        lastAICheckTime: 0,
        AICheckInterval: 0.75,
        AICheckIntervalVariance: 0.1,
        AIAttackProbability: 0.25,
        AIAttackInterval: 2,
        lastBlockTime: 0,
        minBlockTime: 2,
        noBlockTime: 1,
        blockChance: 0.5,
        lastHitTime: 0,
        setupAnims: function() {
            for (var b = 0; b < this.stateTime.length; b++) this.stateAnim.push(null);
            this.stateAnim[this.idleState] = new ig.Animation(this.spriteSheet, 1, [1], !1);
            this.stateAnim[this.walkState] = new ig.Animation(this.spriteSheet, 0.1, [20, 21, 22, 23, 24, 25], !1);
            this.stateAnim[this.attack1BuildupState] = new ig.Animation(this.spriteSheet, 0.3, [2, 3], !0);
            this.stateAnim[this.attack1State] = new ig.Animation(this.spriteSheet, 0.2, [4], !0);
            this.stateAnim[this.attack1RecoveryState] = new ig.Animation(this.spriteSheet, 0.1, [4], !0);
            this.stateAnim[this.hitState] = new ig.Animation(this.spriteSheet, 0.1, [10], !0);
            this.stateAnim[this.knockdownState] = new ig.Animation(this.spriteSheet, 0.1, [12, 13, 14, 15, 16, 16, 16], !0);
            this.stateAnim[this.getupState] = new ig.Animation(this.spriteSheet, 1.5, [17], !0);
            this.stateAnim[this.blockState] = new ig.Animation(this.spriteSheet, 0.3, [3], !0);
            this.stateAnim[this.dyingState] = new ig.Animation(this.spriteSheet, 1, [17], !0);
            this.syncAnimFacing()
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-enemy05").requires("impact.entity", "game.entities.game-enemy02").defines(function() {
    EntityGameEnemy05 = EntityGameEnemy02.extend({
        spriteSheet: new ig.AnimationSheet("media/graphics/game/spritesheets/enemy05.png", 140, 160),
        baseMoveMaxSpeed: {
            x: 70,
            y: 70
        },
        moveMaxSpeed: {
            x: 70,
            y: 70
        },
        baseHP: 15,
        maxHP: 15,
        curHP: 15,
        baseDamage: 1,
        damage: 1,
        baseSP: 12,
        maxSP: 12,
        curSP: 12,
        baseRegenSP: 1,
        regenSP: 1,
        hitBox: {
            x: -40,
            y: -20,
            w: 60,
            h: 40
        },
        knockbackDistance: 120,
        attackBox: [{
            x: 0,
            y: -20,
            w: 60,
            h: 40
        }],
        attackHitDuration: [0.5],
        attackHitMoveVector: [{
            ux: -1,
            uy: 0,
            l: 2
        }],
        attackDamage: [{
            hp: 2,
            duration: 0,
            sp: 3,
            rage: 0
        }],
        attackChainWindow: [0],
        attackMoveVector: [{
            ux: 1,
            uy: 0,
            l: 2,
            rush: 30
        }],
        lastAICheckTime: 0,
        AICheckInterval: 0.5,
        AICheckIntervalVariance: 0.1,
        AIAttackProbability: 0.5,
        AIAttackInterval: 1,
        setupAnims: function() {
            for (var b = 0; b < this.stateTime.length; b++) this.stateAnim.push(null);
            this.stateAnim[this.idleState] = new ig.Animation(this.spriteSheet, 1, [1], !1);
            this.stateAnim[this.walkState] = new ig.Animation(this.spriteSheet, 0.1, [20, 21, 22, 23, 24, 25], !1);
            this.stateAnim[this.attack1BuildupState] = new ig.Animation(this.spriteSheet, 0.4, [2], !0);
            this.stateAnim[this.attack1State] = new ig.Animation(this.spriteSheet, 0.2, [3], !0);
            this.stateAnim[this.attack1RecoveryState] = new ig.Animation(this.spriteSheet, 0.1, [1], !0);
            this.stateAnim[this.hitState] = new ig.Animation(this.spriteSheet, 0.1, [10], !0);
            this.stateAnim[this.knockdownState] = new ig.Animation(this.spriteSheet, 0.1, [12, 13, 14, 15, 16, 16, 16], !0);
            this.stateAnim[this.getupState] = new ig.Animation(this.spriteSheet, 1.2, [17], !0);
            this.stateAnim[this.dyingState] = new ig.Animation(this.spriteSheet, 1, [17], !0);
            this.syncAnimFacing()
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-enemy06").requires("impact.entity", "game.entities.game-enemy03").defines(function() {
    EntityGameEnemy06 = EntityGameEnemy03.extend({
        spriteSheet: new ig.AnimationSheet("media/graphics/game/spritesheets/enemy06.png", 140, 160),
        baseMoveMaxSpeed: {
            x: 90,
            y: 90
        },
        moveMaxSpeed: {
            x: 90,
            y: 90
        },
        baseHP: 14,
        maxHP: 14,
        curHP: 14,
        baseDamage: 1,
        damage: 1,
        baseSP: 10,
        maxSP: 10,
        curSP: 10,
        baseRegenSP: 1,
        regenSP: 1,
        hitBox: {
            x: -40,
            y: -20,
            w: 60,
            h: 40
        },
        knockbackDistance: 120,
        attackBox: [{
            x: 0,
            y: -20,
            w: 60,
            h: 40
        }],
        attackHitDuration: [0.5],
        attackHitMoveVector: [{
            ux: -1,
            uy: 0,
            l: 50
        }],
        attackDamage: [{
            hp: 4,
            duration: 0,
            sp: 9,
            rage: 0
        }],
        attackChainWindow: [0],
        attackMoveVector: [{
            ux: 1,
            uy: 0,
            l: 50
        }],
        lastAICheckTime: 0,
        AICheckInterval: 0.75,
        AICheckIntervalVariance: 0.1,
        AIAttackProbability: 0.25,
        AIAttackInterval: 2,
        defenceBox: {
            x: -70,
            y: -30,
            w: 140,
            h: 60
        },
        setupAnims: function() {
            for (var b = 0; b < this.stateTime.length; b++) this.stateAnim.push(null);
            this.stateAnim[this.idleState] = new ig.Animation(this.spriteSheet, 1, [0], !1);
            this.stateAnim[this.walkState] = new ig.Animation(this.spriteSheet, 0.1, [20, 21, 22, 23, 24, 25], !1);
            this.stateAnim[this.attack1BuildupState] = new ig.Animation(this.spriteSheet, 0.1, [2, 3, 4], !0);
            this.stateAnim[this.attack1State] = new ig.Animation(this.spriteSheet, 0.2, [5], !0);
            this.stateAnim[this.attack1RecoveryState] = new ig.Animation(this.spriteSheet, 0.2, [6, 7], !0);
            this.stateAnim[this.hitState] = new ig.Animation(this.spriteSheet, 0.1, [10], !0);
            this.stateAnim[this.knockdownState] = new ig.Animation(this.spriteSheet, 0.1, [12, 13, 14, 15, 16, 16, 16], !0);
            this.stateAnim[this.getupState] = new ig.Animation(this.spriteSheet, 1.2, [17], !0);
            this.stateAnim[this.dyingState] = new ig.Animation(this.spriteSheet, 1, [17], !0);
            this.syncAnimFacing()
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-enemy07").requires("impact.entity", "game.entities.game-enemy01").defines(function() {
    EntityGameEnemy07 = EntityGameEnemy01.extend({
        spriteSheet: new ig.AnimationSheet("media/graphics/game/spritesheets/enemy07.png", 140, 160),
        baseMoveMaxSpeed: {
            x: 50,
            y: 50
        },
        moveMaxSpeed: {
            x: 50,
            y: 50
        },
        baseHP: 20,
        maxHP: 20,
        curHP: 20,
        baseDamage: 1,
        damage: 1,
        baseSP: 15,
        maxSP: 15,
        curSP: 15,
        baseRegenSP: 1.5,
        regenSP: 1.5,
        canBlock: !0,
        hitBox: {
            x: -40,
            y: -20,
            w: 60,
            h: 40
        },
        knockbackDistance: 120,
        attackBox: [{
            x: 0,
            y: -20,
            w: 40,
            h: 40
        }],
        attackHitDuration: [0.5],
        attackHitMoveVector: [{
            ux: -1,
            uy: 0,
            l: 20
        }],
        attackDamage: [{
            hp: 3,
            duration: 0,
            sp: 3,
            rage: 0
        }],
        attackChainWindow: [0],
        attackMoveVector: [{
            ux: 1,
            uy: 0,
            l: 20,
            rush: 10
        }],
        lastAICheckTime: 0,
        AICheckInterval: 0.75,
        AICheckIntervalVariance: 0.1,
        AIAttackProbability: 0.25,
        AIAttackInterval: 2,
        lastBlockTime: 0,
        minBlockTime: 2,
        noBlockTime: 1,
        blockChance: 0.5,
        lastHitTime: 0,
        setupAnims: function() {
            for (var b = 0; b < this.stateTime.length; b++) this.stateAnim.push(null);
            this.stateAnim[this.idleState] = new ig.Animation(this.spriteSheet, 1, [1], !1);
            this.stateAnim[this.walkState] = new ig.Animation(this.spriteSheet, 0.1, [20, 21, 22, 23, 24, 25], !1);
            this.stateAnim[this.attack1BuildupState] = new ig.Animation(this.spriteSheet, 0.3, [2, 3], !0);
            this.stateAnim[this.attack1State] = new ig.Animation(this.spriteSheet, 0.2, [4], !0);
            this.stateAnim[this.attack1RecoveryState] = new ig.Animation(this.spriteSheet, 0.1, [4], !0);
            this.stateAnim[this.hitState] = new ig.Animation(this.spriteSheet, 0.1, [10], !0);
            this.stateAnim[this.knockdownState] = new ig.Animation(this.spriteSheet, 0.1, [12, 13, 14, 15, 16, 16, 16], !0);
            this.stateAnim[this.getupState] = new ig.Animation(this.spriteSheet, 1.5, [17], !0);
            this.stateAnim[this.blockState] = new ig.Animation(this.spriteSheet, 0.3, [3], !0);
            this.stateAnim[this.dyingState] = new ig.Animation(this.spriteSheet, 1, [17], !0);
            this.syncAnimFacing()
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-enemy08").requires("impact.entity", "game.entities.game-enemy02").defines(function() {
    EntityGameEnemy08 = EntityGameEnemy02.extend({
        spriteSheet: new ig.AnimationSheet("media/graphics/game/spritesheets/enemy08.png", 140, 160),
        baseMoveMaxSpeed: {
            x: 70,
            y: 70
        },
        moveMaxSpeed: {
            x: 70,
            y: 70
        },
        baseHP: 15,
        maxHP: 15,
        curHP: 15,
        baseDamage: 1,
        damage: 1,
        baseSP: 12,
        maxSP: 12,
        curSP: 12,
        baseRegenSP: 1,
        regenSP: 1,
        hitBox: {
            x: -40,
            y: -20,
            w: 60,
            h: 40
        },
        knockbackDistance: 120,
        attackBox: [{
            x: 0,
            y: -20,
            w: 60,
            h: 40
        }],
        attackHitDuration: [0.5],
        attackHitMoveVector: [{
            ux: -1,
            uy: 0,
            l: 2
        }],
        attackDamage: [{
            hp: 2,
            duration: 0,
            sp: 3,
            rage: 0
        }],
        attackChainWindow: [0],
        attackMoveVector: [{
            ux: 1,
            uy: 0,
            l: 2,
            rush: 30
        }],
        lastAICheckTime: 0,
        AICheckInterval: 0.5,
        AICheckIntervalVariance: 0.1,
        AIAttackProbability: 0.5,
        AIAttackInterval: 1,
        setupAnims: function() {
            for (var b = 0; b < this.stateTime.length; b++) this.stateAnim.push(null);
            this.stateAnim[this.idleState] = new ig.Animation(this.spriteSheet, 1, [1], !1);
            this.stateAnim[this.walkState] = new ig.Animation(this.spriteSheet, 0.1, [20, 21, 22, 23, 24, 25], !1);
            this.stateAnim[this.attack1BuildupState] = new ig.Animation(this.spriteSheet, 0.4, [2], !0);
            this.stateAnim[this.attack1State] = new ig.Animation(this.spriteSheet, 0.2, [3], !0);
            this.stateAnim[this.attack1RecoveryState] = new ig.Animation(this.spriteSheet, 0.1, [1], !0);
            this.stateAnim[this.hitState] = new ig.Animation(this.spriteSheet, 0.1, [10], !0);
            this.stateAnim[this.knockdownState] = new ig.Animation(this.spriteSheet, 0.1, [12, 13, 14, 15, 16, 16, 16], !0);
            this.stateAnim[this.getupState] = new ig.Animation(this.spriteSheet, 1.2, [17], !0);
            this.stateAnim[this.dyingState] = new ig.Animation(this.spriteSheet, 1, [17], !0);
            this.syncAnimFacing()
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-boss01").requires("impact.entity", "game.entities.game-characterbase").defines(function() {
    EntityGameBoss01 = EntityGameCharacterbase.extend({
        enemyType: 3,
        spriteOffset: {
            x: 70,
            y: 160
        },
        state: 0,
        spriteSheet: new ig.AnimationSheet("media/graphics/game/spritesheets/boss01.png", 140, 160),
        dropCoins: 20,
        baseArmor: 0,
        curArmor: 0,
        baseMoveMaxSpeed: {
            x: 70,
            y: 70
        },
        moveMaxSpeed: {
            x: 70,
            y: 70
        },
        moveSpeed: {
            x: 0,
            y: 0
        },
        baseHP: 45,
        maxHP: 45,
        curHP: 45,
        baseDamage: 1,
        damage: 1,
        baseSP: 20,
        maxSP: 20,
        curSP: 20,
        baseRegenSP: 1.5,
        regenSP: 1.5,
        facing: 0,
        idleState: 0,
        walkState: 1,
        attack1BuildupState: 2,
        attack1State: 3,
        attack1RecoveryState: 4,
        hitState: 5,
        knockdownState: 6,
        getupState: 7,
        dyingState: 8,
        canRage: !1,
        canBlock: !1,
        stateTime: [0, 0, 0, 0, 0, 0, 0, 0],
        hitBox: {
            x: -40,
            y: -20,
            w: 60,
            h: 40
        },
        knockbackDistance: 120,
        attackBox: [{
            x: 0,
            y: -20,
            w: 60,
            h: 40
        }],
        attackHitDuration: [0.8],
        attackHitMoveVector: [{
            ux: -1,
            uy: 0,
            l: 8
        }],
        attackDamage: [{
            hp: 8,
            duration: 0,
            sp: 10,
            rage: 0
        }],
        attackChainWindow: [0],
        attackMoveVector: [{
            ux: 1,
            uy: 0,
            l: 20,
            rush: 20
        }],
        attackEffect: [{
            x: 0,
            y: -70,
            id: 0
        }],
        lastAICheckTime: 0,
        AICheckInterval: 0.75,
        AICheckIntervalVariance: 0.1,
        AIAttackProbability: 0.25,
        AIAttackInterval: 2,
        rushSpeed: 250,
        rushAccel: -100,
        rushUnitVector: {
            x: 0,
            y: 0
        },
        rushDistance: 5,
        bloodHeight: 100,
        setupAnims: function() {
            for (var b = 0; b < this.stateTime.length; b++) this.stateAnim.push(null);
            this.stateAnim[this.idleState] = new ig.Animation(this.spriteSheet, 1, [1], !1);
            this.stateAnim[this.walkState] = new ig.Animation(this.spriteSheet, 0.1, [20, 21, 22, 23, 24, 25], !1);
            this.stateAnim[this.attack1BuildupState] = new ig.Animation(this.spriteSheet, 0.6, [2], !0);
            this.stateAnim[this.attack1State] = new ig.Animation(this.spriteSheet, 0.2, [3], !0);
            this.stateAnim[this.attack1RecoveryState] = new ig.Animation(this.spriteSheet, 0.4, [3], !0);
            this.stateAnim[this.hitState] = new ig.Animation(this.spriteSheet, 0.1, [10], !0);
            this.stateAnim[this.knockdownState] = new ig.Animation(this.spriteSheet, 0.1, [12, 13, 14, 15, 16, 16, 16], !0);
            this.stateAnim[this.getupState] = new ig.Animation(this.spriteSheet, 1.5, [17], !0);
            this.stateAnim[this.dyingState] = new ig.Animation(this.spriteSheet, 1, [17], !0);
            this.syncAnimFacing()
        },
        stateStart: function(b) {
            switch (b) {
            case this.walkState:
                this.walkStart()
            }
        },
        stateUpdate: function(b) {
            switch (b) {
            case this.walkState:
                this.walkUpdate();
                break;
            case this.attack1BuildupState:
                this.attack1BuildupUpdate();
                break;
            case this.attack1State:
                this.attack1Update();
                break;
            case this.attack1RecoveryState:
                this.attack1RecoveryUpdate();
                break;
            case this.hitState:
                this.hitUpdate();
                break;
            case this.knockdownState:
                this.knockdownUpdate();
                break;
            case this.getupState:
                this.getupUpdate();
                break;
            case this.dyingState:
                this.dyingUpdate();
                break;
            case this.blockState:
                this.blockUpdate();
                break;
            case this.transformState:
                this.transformUpdate()
            }
        },
        stateEnd: function() {},
        checkInputs: function() {
            var b, c;
            if (! (0 >= this.curHP)) {
                if (this.state == this.idleState) {
                    var d = this.control.player.pos.x;
                    this.pos.x < d ? (this.facing = 1, this.syncAnimFacing()) : this.pos.x > d && (this.facing = 0, this.syncAnimFacing())
                }
                if (! (this.control.gameTime - this.lastAICheckTime < this.AICheckInterval) && (this.lastAICheckTime = this.control.gameTime - this.AICheckIntervalVariance + 2 * Math.random() * this.AICheckIntervalVariance, !(this.state == this.dyingState || this.state == this.getupState || this.state == this.knockdownState || this.state == this.hitState))) {
                    var e = !1,
                    f = 0;
                    this.attackMoveVector[0].rush && (f = this.attackMoveVector[0].rush);
                    d = {};
                    d.x = this.pos.x + this.attackBox[0].x - f;
                    d.y = this.pos.y + this.attackBox[0].y - f;
                    d.w = this.attackBox[0].w + this.attackMoveVector[0].l + 2 * f;
                    d.h = this.attackBox[0].h + 2 * f;
                    0 == this.facing && (d.x = this.pos.x - this.attackBox[0].x - d.w + f);
                    var g = this.control.player;
                    if (g.isDead || g.state == g.dyingState) this.state != this.idleState && (this.stackState(this.idleState), this.isMoving = !1);
                    else {
                        var m = {};
                        m.x = g.pos.x + g.hitBox.x;
                        m.y = g.pos.y + g.hitBox.y;
                        m.w = g.hitBox.w;
                        m.h = g.hitBox.h;
                        0 == g.facing && (m.x = g.pos.x - g.hitBox.x - m.w);
                        this.aabbCheck(d, m) && (e = !0, Math.random() < this.AIAttackProbability ? (this.rushDistance = 0, 0 < f && (d.x = this.pos.x + this.attackBox[0].x, d.y = this.pos.y + this.attackBox[0].y, d.w = this.attackBox[0].w + this.attackMoveVector[0].l, d.h = this.attackBox[0].h, 0 == this.facing && (d.x = this.pos.x - this.attackBox[0].x - d.w), this.rushDistance = f, this.aabbCheck(d, m) && (this.rushDistance = 0), 0 < this.rushDistance && (f = g.pos.x - this.pos.x, g = g.pos.y - this.pos.y, m = Math.sqrt(f * f + g * g), this.rushUnitVector.x = f / m, this.rushUnitVector.y = g / m)), this.commandAttack(), this.lastAICheckTime += this.AIAttackInterval) : (this.stackState(this.idleState), this.isMoving = !1));
                        if (!e && (e = !1, !(this.state == this.attack1State || this.state == this.attack1BuildupState || this.state == this.attack1RecoveryState))) {
                            g = this.control.player;
                            f = g.pos.x - this.pos.x;
                            g = g.pos.y - this.pos.y;
                            d = {};
                            d.x = this.pos.x + this.hitBox.x;
                            d.y = this.pos.y + this.hitBox.y;
                            d.w = this.hitBox.w;
                            d.h = this.hitBox.h;
                            for (var t = 0; t < this.control.enemies.length; t++) if (b = this.control.enemies[t], b != this && !b.isDead && (m = {},
                            m.x = b.pos.x + b.hitBox.x, m.y = b.pos.y + b.hitBox.y, m.w = b.hitBox.w, m.h = b.hitBox.h, this.aabbCheck(d, m))) {
                                var p = b.pos.x - this.pos.x,
                                r = b.pos.y - this.pos.y,
                                m = Math.sqrt(f * f + g * g);
                                b = f / m;
                                c = g / m;
                                var m = Math.sqrt(p * p + r * r),
                                q,
                                p = p / m;
                                q = r / m;
                                var n = !0,
                                r = !1;
                                0 <= b && 0 > c ? 0 <= p && 0 > q ? (n = !1, p > b && q > c && (r = !0)) : 0 <= p && 0 <= q ? r = n = !0 : 0 > p && 0 <= q && (n = !0, p > -b && q > -c && (r = !0)) : 0 <= b && 0 <= c ? 0 <= p && 0 <= q ? (n = !1, p < b && q > c && (r = !0)) : 0 > p && 0 <= q ? r = n = !0 : 0 > p && 0 > q && (n = !0, p < -b && q > -c && (r = !0)) : 0 > b && 0 <= c ? 0 > p && 0 <= q ? (n = !1, p < b && q < c && (r = !0)) : 0 > p && 0 > q ? r = n = !0 : 0 <= p && 0 > q && (n = !0, p < -b && q < -c && (r = !0)) : 0 > b && 0 > c && (0 > p && 0 > q ? (n = !1, p > b && q < c && (r = !0)) : 0 <= p && 0 > q ? r = n = !0 : 0 <= p && 0 <= q && (n = !0, p > -b && q < -c && (r = !0)));
                                if (!n) {
                                    d = q;
                                    g = -p;
                                    r || (d *= -1, g *= -1);
                                    f = d * m;
                                    g *= m;
                                    e = !0;
                                    break
                                }
                            }
                            if (0 != f || 0 != g) {
                                e || (0 > f ? (this.facing = 0, this.syncAnimFacing()) : 0 < f && (this.facing = 1, this.syncAnimFacing()));
                                d = this.worldPos.x + f;
                                f = this.worldPos.y + g;
                                if (this.moveDestination.x != d || this.moveDestination.y != f) this.moveDestinationChanged = !0,
                                this.moveDestination = {
                                    x: d,
                                    y: f
                                },
                                this.moveSpeed.x = 0.25 * this.moveMaxSpeed.x + 0.75 * this.moveMaxSpeed.x,
                                this.moveSpeed.y = 0.25 * this.moveMaxSpeed.y + 0.75 * this.moveMaxSpeed.y;
                                this.stackState(this.walkState)
                            }
                        }
                    }
                }
            }
        },
        commandAttack: function() {
            if (this.state == this.idleState || this.state == this.walkState) this.stackState(this.attack1BuildupState),
            this.isMoving = !1
        },
        attack1BuildupUpdate: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.rushDistance,
            d = this.rushSpeed,
            e = 0;
            0 < d && (e = c / d);
            var f, c = this.rushUnitVector.x;
            f = this.rushUnitVector.y;
            var g = ig.system.tick;
            b > e && (g -= b - e);
            0 < g ? (this.stateAnim[this.state].timer.pausedAt || (this.stateAnim[this.state].rewind(), this.stateAnim[this.state].timer.pause()), this.setWorldPos(this.worldPos.x + c * d * g, this.worldPos.y + f * d * g)) : (this.stateAnim[this.state].timer.pausedAt && (this.stateAnim[this.state].timer.unpause(), this.stateAnim[this.state].rewind()), 0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.attack1State), this.stateAnim[this.attack1State].rewind()))
        },
        attack1Update: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[0].ux;
            e = this.attackMoveVector[0].uy;
            c = this.attackMoveVector[0].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.attack1RecoveryState),
            this.stateAnim[this.attack1RecoveryState].rewind(),
            this.hasHit = !1;
            else if (!this.hasHit && (c = {},
            c.x = this.pos.x + this.attackBox[0].x, c.y = this.pos.y + this.attackBox[0].y, c.w = this.attackBox[0].w, c.h = this.attackBox[0].h, 0 == this.facing && (c.x = this.pos.x - this.attackBox[0].x - c.w), d = this.control.player, !d.isDead && !(d.state == d.knockdownState || d.state == d.dyingState || d.state == d.getupState))) b = {},
            b.x = d.pos.x + d.hitBox.x,
            b.y = d.pos.y + d.hitBox.y,
            b.w = d.hitBox.w,
            b.h = d.hitBox.h,
            0 == d.facing && (b.x = d.pos.x - d.hitBox.x - b.w),
            this.aabbCheck(c, b) && (c = {
                source: this
            },
            c.time = this.control.gameTime, c.direction = this.facing, c.duration = this.attackHitDuration[0], b = this.attackDamage[0], c.damage = {},
            c.damage.hp = b.hp * this.damage, c.damage.duration = b.duration, c.damage.sp = b.sp, c.damage.rage = b.rage, b = this.attackHitMoveVector[0], c.move = {},
            c.move.ux = b.ux, c.move.uy = b.uy, c.move.l = b.l * this.damage, c.effect = this.attackEffect[0], d.addHit(c), this.hasHit = !0)
        },
        attack1RecoveryUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.idleState))
        },
        drawDebug: function() {
            if (this.debugMode) {
                var b = ig.system.context,
                c = this.pos.x + this.hitBox.x,
                d = this.pos.y + this.hitBox.y,
                e = this.hitBox.w,
                f = this.hitBox.h;
                0 == this.facing && (c = this.pos.x - this.hitBox.x - this.hitBox.w);
                b.save();
                b.strokeStyle = "#0000FF";
                b.lineWidth = 1;
                b.strokeRect(c, d, e, f);
                b.restore();
                this.state == this.attack1State && (c = this.pos.x + this.attackBox[0].x, d = this.pos.y + this.attackBox[0].y, e = this.attackBox[0].w, f = this.attackBox[0].h, 0 == this.facing && (c = this.pos.x - this.attackBox[0].x - e), b.save(), b.strokeStyle = "#FF0000", b.lineWidth = 1, b.strokeRect(c, d, e, f), b.restore());
                this.state == this.walkState && (c = this.moveDestination.x - this.worldPos.x + this.pos.x, d = this.moveDestination.y - this.worldPos.y + this.pos.y, b.save(), b.strokeStyle = "#0000FF", b.lineWidth = 1, b.beginPath(), b.moveTo(this.pos.x, this.pos.y), b.lineTo(c, d), b.stroke(), b.restore());
                this.control.ui.drawSPBar(this);
                this.control.ui.drawHPBar(this)
            }
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-boss02").requires("impact.entity", "game.entities.game-characterbase").defines(function() {
    EntityGameBoss02 = EntityGameCharacterbase.extend({
        enemyType: 4,
        spriteOffset: {
            x: 70,
            y: 160
        },
        state: 0,
        spriteSheet: new ig.AnimationSheet("media/graphics/game/spritesheets/boss02.png", 140, 160),
        dropCoins: 30,
        baseArmor: 0,
        curArmor: 0,
        baseMoveMaxSpeed: {
            x: 90,
            y: 90
        },
        moveMaxSpeed: {
            x: 90,
            y: 90
        },
        moveSpeed: {
            x: 0,
            y: 0
        },
        baseHP: 30,
        maxHP: 30,
        curHP: 30,
        baseDamage: 1,
        damage: 1,
        baseSP: 15,
        maxSP: 15,
        curSP: 15,
        baseRegenSP: 1,
        regenSP: 1,
        facing: 0,
        idleState: 0,
        walkState: 1,
        attack1State: 2,
        attack2BuildupState: 3,
        attack2State: 4,
        attack3BuildupState: 6,
        attack3State: 7,
        attack3RecoveryState: 8,
        attack4BuildupState: 9,
        attack4State: 10,
        attack4RecoveryState: 11,
        hitState: 12,
        knockdownState: 13,
        getupState: 14,
        dyingState: 15,
        transformState: 16,
        blockState: 17,
        canRage: !1,
        canBlock: !1,
        stateTime: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        hitBox: {
            x: -40,
            y: -20,
            w: 60,
            h: 40
        },
        knockbackDistance: 120,
        attackBox: [{
            x: 0,
            y: -20,
            w: 50,
            h: 40
        },
        {
            x: 0,
            y: -20,
            w: 50,
            h: 40
        },
        {
            x: 0,
            y: -20,
            w: 50,
            h: 40
        },
        {
            x: -15,
            y: -20,
            w: 60,
            h: 40
        }],
        attackHitDuration: [0.3, 0.4, 0.5, 0.6],
        attackHitMoveVector: [{
            ux: -1,
            uy: 0,
            l: 5
        },
        {
            ux: -1,
            uy: 0,
            l: 7
        },
        {
            ux: -1,
            uy: 0,
            l: 10
        },
        {
            ux: -1,
            uy: 0,
            l: 20
        }],
        attackDamage: [{
            hp: 2,
            duration: 0,
            sp: 2,
            rage: 1
        },
        {
            hp: 3,
            duration: 0,
            sp: 2,
            rage: 1
        },
        {
            hp: 4,
            duration: 0,
            sp: 2,
            rage: 1
        },
        {
            hp: 5,
            duration: 0,
            sp: 15,
            rage: 2
        }],
        attackMoveVector: [{
            ux: 1,
            uy: 0,
            l: 5
        },
        {
            ux: 1,
            uy: 0,
            l: 12
        },
        {
            ux: 1,
            uy: 0,
            l: 15
        },
        {
            ux: 1,
            uy: 0,
            l: 25
        }],
        attackEffect: [{
            x: 0,
            y: -65,
            id: 0
        },
        {
            x: 0,
            y: -65,
            id: 0
        },
        {
            x: 0,
            y: -65,
            id: 0
        },
        {
            x: 0,
            y: -65,
            id: 0
        }],
        attackChainWindow: [0.75, 0.75, 0.75],
        lastAICheckTime: 0,
        AICheckInterval: 0.1,
        AICheckIntervalVariance: 0,
        AIAttackProbability: 1,
        AIAttackInterval: 0.1,
        rushSpeed: 250,
        rushUnitVector: {
            x: 0,
            y: 0
        },
        rushDistance: 5,
        setupAnims: function() {
            for (var b = 0; b < this.stateTime.length; b++) this.stateAnim.push(null);
            this.stateAnim[this.idleState] = new ig.Animation(this.spriteSheet, 1, [1], !1);
            this.stateAnim[this.walkState] = new ig.Animation(this.spriteSheet, 0.1, [20, 21, 22, 23, 24, 25], !1);
            this.stateAnim[this.attack1State] = new ig.Animation(this.spriteSheet, 0.1, [2], !0);
            this.stateAnim[this.attack2BuildupState] = new ig.Animation(this.spriteSheet, 0.1, [3], !0);
            this.stateAnim[this.attack2State] = new ig.Animation(this.spriteSheet, 0.15, [4], !0);
            this.stateAnim[this.attack3BuildupState] = new ig.Animation(this.spriteSheet, 0.1, [3], !0);
            this.stateAnim[this.attack3State] = new ig.Animation(this.spriteSheet, 0.15, [5], !0);
            this.stateAnim[this.attack3RecoveryState] = new ig.Animation(this.spriteSheet, 0.1, [3], !0);
            this.stateAnim[this.attack4BuildupState] = new ig.Animation(this.spriteSheet, 0.15, [6, 7], !0);
            this.stateAnim[this.attack4State] = new ig.Animation(this.spriteSheet, 0.15, [8], !0);
            this.stateAnim[this.attack4RecoveryState] = new ig.Animation(this.spriteSheet, 0.15, [9], !0);
            this.stateAnim[this.hitState] = new ig.Animation(this.spriteSheet, 0.1, [10], !0);
            this.stateAnim[this.knockdownState] = new ig.Animation(this.spriteSheet, 0.1, [12, 13, 14, 15, 16, 16, 16], !0);
            this.stateAnim[this.getupState] = new ig.Animation(this.spriteSheet, 0.4, [17], !0);
            this.stateAnim[this.dyingState] = new ig.Animation(this.spriteSheet, 1, [17], !0);
            this.stateAnim[this.transformState] = new ig.Animation(this.ultraSpriteSheet, 0.2, [27, 28, 29], !0);
            this.stateAnim[this.blockState] = new ig.Animation(this.spriteSheet, 0.2, [9], !0);
            this.syncAnimFacing()
        },
        stateStart: function(b) {
            switch (b) {
            case this.walkState:
                this.walkStart();
                break;
            case this.attack1State:
                this.attack1Start()
            }
        },
        stateUpdate: function(b) {
            switch (b) {
            case this.walkState:
                this.walkUpdate();
                break;
            case this.attack1State:
                this.attack1Update();
                break;
            case this.attack2BuildupState:
                this.attack2BuildupUpdate();
                break;
            case this.attack2State:
                this.attack2Update();
                break;
            case this.attack3BuildupState:
                this.attack3BuildupUpdate();
                break;
            case this.attack3State:
                this.attack3Update();
                break;
            case this.attack3RecoveryState:
                this.attack3RecoveryUpdate();
                break;
            case this.attack4BuildupState:
                this.attack4BuildupUpdate();
                break;
            case this.attack4State:
                this.attack4Update();
                break;
            case this.attack4RecoveryState:
                this.attack4RecoveryUpdate();
                break;
            case this.hitState:
                this.hitUpdate();
                break;
            case this.knockdownState:
                this.knockdownUpdate();
                break;
            case this.getupState:
                this.getupUpdate();
                break;
            case this.dyingState:
                this.dyingUpdate();
                break;
            case this.blockState:
                this.blockUpdate();
                break;
            case this.transformState:
                this.transformUpdate()
            }
        },
        stateEnd: function(b) {
            switch (b) {
            case this.hitState:
                this.lastAICheckTime = this.control.gameTime - this.AICheckIntervalVariance + 2 * Math.random() * this.AICheckIntervalVariance
            }
        },
        checkInputs: function() {
            var b, c;
            if (! (0 >= this.curHP)) {
                if (this.state == this.idleState) {
                    var d = this.control.player.pos.x;
                    this.pos.x < d ? (this.facing = 1, this.syncAnimFacing()) : this.pos.x > d && (this.facing = 0, this.syncAnimFacing())
                }
                if (! (this.control.gameTime - this.lastAICheckTime < this.AICheckInterval) && (this.lastAICheckTime = this.control.gameTime - this.AICheckIntervalVariance + 2 * Math.random() * this.AICheckIntervalVariance, !(this.state == this.dyingState || this.state == this.getupState || this.state == this.knockdownState || this.state == this.hitState))) {
                    var e = !1,
                    f = 0;
                    this.attackMoveVector[0].rush && (f = this.attackMoveVector[0].rush);
                    d = {};
                    d.x = this.pos.x + this.attackBox[0].x - f;
                    d.y = this.pos.y + this.attackBox[0].y - f;
                    d.w = this.attackBox[0].w + this.attackMoveVector[0].l + 2 * f;
                    d.h = this.attackBox[0].h + 2 * f;
                    0 == this.facing && (d.x = this.pos.x - this.attackBox[0].x - d.w + f);
                    var g = this.control.player;
                    if (g.isDead || g.state == g.dyingState) this.state != this.idleState && (this.stackState(this.idleState), this.isMoving = !1);
                    else {
                        var m = {};
                        m.x = g.pos.x + g.hitBox.x;
                        m.y = g.pos.y + g.hitBox.y;
                        m.w = g.hitBox.w;
                        m.h = g.hitBox.h;
                        0 == g.facing && (m.x = g.pos.x - g.hitBox.x - m.w);
                        this.aabbCheck(d, m) && (e = !0, Math.random() < this.AIAttackProbability ? (this.rushDistance = 0, 0 < f && (d.x = this.pos.x + this.attackBox[0].x, d.y = this.pos.y + this.attackBox[0].y, d.w = this.attackBox[0].w + this.attackMoveVector[0].l, d.h = this.attackBox[0].h, 0 == this.facing && (d.x = this.pos.x - this.attackBox[0].x - d.w), this.rushDistance = f, this.aabbCheck(d, m) && (this.rushDistance = 0), 0 < this.rushDistance && (f = g.pos.x - this.pos.x, g = g.pos.y - this.pos.y, m = Math.sqrt(f * f + g * g), this.rushUnitVector.x = f / m, this.rushUnitVector.y = g / m)), this.commandAttack(), this.lastAICheckTime += this.AIAttackInterval) : (this.stackState(this.idleState), this.isMoving = !1));
                        if (!e && (e = !1, !(this.state == this.attack1State || this.state == this.attack1BuildupState || this.state == this.attack1RecoveryState))) {
                            g = this.control.player;
                            f = g.pos.x - this.pos.x;
                            g = g.pos.y - this.pos.y;
                            d = {};
                            d.x = this.pos.x + this.hitBox.x;
                            d.y = this.pos.y + this.hitBox.y;
                            d.w = this.hitBox.w;
                            d.h = this.hitBox.h;
                            for (var t = 0; t < this.control.enemies.length; t++) if (b = this.control.enemies[t], b != this && !b.isDead && (m = {},
                            m.x = b.pos.x + b.hitBox.x, m.y = b.pos.y + b.hitBox.y, m.w = b.hitBox.w, m.h = b.hitBox.h, this.aabbCheck(d, m))) {
                                var p = b.pos.x - this.pos.x,
                                r = b.pos.y - this.pos.y,
                                m = Math.sqrt(f * f + g * g);
                                b = f / m;
                                c = g / m;
                                var m = Math.sqrt(p * p + r * r),
                                q,
                                p = p / m;
                                q = r / m;
                                var n = !0,
                                r = !1;
                                0 <= b && 0 > c ? 0 <= p && 0 > q ? (n = !1, p > b && q > c && (r = !0)) : 0 <= p && 0 <= q ? r = n = !0 : 0 > p && 0 <= q && (n = !0, p > -b && q > -c && (r = !0)) : 0 <= b && 0 <= c ? 0 <= p && 0 <= q ? (n = !1, p < b && q > c && (r = !0)) : 0 > p && 0 <= q ? r = n = !0 : 0 > p && 0 > q && (n = !0, p < -b && q > -c && (r = !0)) : 0 > b && 0 <= c ? 0 > p && 0 <= q ? (n = !1, p < b && q < c && (r = !0)) : 0 > p && 0 > q ? r = n = !0 : 0 <= p && 0 > q && (n = !0, p < -b && q < -c && (r = !0)) : 0 > b && 0 > c && (0 > p && 0 > q ? (n = !1, p > b && q < c && (r = !0)) : 0 <= p && 0 > q ? r = n = !0 : 0 <= p && 0 <= q && (n = !0, p > -b && q < -c && (r = !0)));
                                if (!n) {
                                    d = q;
                                    g = -p;
                                    r || (d *= -1, g *= -1);
                                    f = d * m;
                                    g *= m;
                                    e = !0;
                                    break
                                }
                            }
                            if (0 != f || 0 != g) {
                                e || (0 > f ? (this.facing = 0, this.syncAnimFacing()) : 0 < f && (this.facing = 1, this.syncAnimFacing()));
                                d = this.worldPos.x + f;
                                f = this.worldPos.y + g;
                                if (this.moveDestination.x != d || this.moveDestination.y != f) this.moveDestinationChanged = !0,
                                this.moveDestination = {
                                    x: d,
                                    y: f
                                },
                                this.moveSpeed.x = 0.25 * this.moveMaxSpeed.x + 0.75 * this.moveMaxSpeed.x,
                                this.moveSpeed.y = 0.25 * this.moveMaxSpeed.y + 0.75 * this.moveMaxSpeed.y;
                                this.stackState(this.walkState)
                            }
                        }
                    }
                }
            }
        },
        commandAttack: function() {
            if (this.state == this.idleState || this.state == this.walkState || this.state == this.attack3RecoveryState || this.state == this.attack4RecoveryState) this.stackState(this.attack1State),
            this.isMoving = !1
        },
        drawDebug: function() {
            if (this.debugMode) {
                var b = ig.system.context,
                c = this.pos.x + this.hitBox.x,
                d = this.pos.y + this.hitBox.y,
                e = this.hitBox.w,
                f = this.hitBox.h;
                0 == this.facing && (c = this.pos.x - this.hitBox.x - this.hitBox.w);
                b.save();
                b.strokeStyle = "#0000FF";
                b.lineWidth = 1;
                b.strokeRect(c, d, e, f);
                b.restore();
                this.state == this.attack1State && (c = this.pos.x + this.attackBox[0].x, d = this.pos.y + this.attackBox[0].y, e = this.attackBox[0].w, f = this.attackBox[0].h, 0 == this.facing && (c = this.pos.x - this.attackBox[0].x - e), b.save(), b.strokeStyle = "#FF0000", b.lineWidth = 1, b.strokeRect(c, d, e, f), b.restore());
                this.state == this.walkState && (c = this.moveDestination.x - this.worldPos.x + this.pos.x, d = this.moveDestination.y - this.worldPos.y + this.pos.y, b.save(), b.strokeStyle = "#0000FF", b.lineWidth = 1, b.beginPath(), b.moveTo(this.pos.x, this.pos.y), b.lineTo(c, d), b.stroke(), b.restore());
                this.control.ui.drawSPBar(this);
                this.control.ui.drawHPBar(this)
            }
        },
        attack1Start: function() {
            var b = this.attackChainWindow[0];
            switch (this.lastAttackType) {
            case 1:
                b = this.attackChainWindow[0];
                break;
            case 2:
                b = this.attackChainWindow[1];
                break;
            case 3:
                b = this.attackChainWindow[2]
            }
            var c = !1;
            if (this.control.gameTime - this.lastAttackHitTime <= b) {
                c = !0;
                switch (this.lastAttackType) {
                case 1:
                    this.state = this.attack2BuildupState;
                    break;
                case 2:
                    this.state = this.attack3BuildupState;
                    break;
                case 3:
                    this.state = this.attack4BuildupState;
                    break;
                default:
                    c = !1
                }
                c && (this.stateStart(this.state), this.stateTime[this.state] = this.control.gameTime, this.stateAnim[this.state].rewind())
            }
            c || this.stateAnim[this.attack1State].rewind()
        },
        attack1Update: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[0].ux;
            e = this.attackMoveVector[0].uy;
            c = this.attackMoveVector[0].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.idleState),
            this.hasHit = !1;
            else if (!this.hasHit && (c = {},
            c.x = this.pos.x + this.attackBox[0].x, c.y = this.pos.y + this.attackBox[0].y, c.w = this.attackBox[0].w, c.h = this.attackBox[0].h, 0 == this.facing && (c.x = this.pos.x - this.attackBox[0].x - c.w), d = this.control.player, !d.isDead && !(d.state == d.knockdownState || d.state == d.dyingState || d.state == d.getupState))) b = {},
            b.x = d.pos.x + d.hitBox.x,
            b.y = d.pos.y + d.hitBox.y,
            b.w = d.hitBox.w,
            b.h = d.hitBox.h,
            0 == d.facing && (b.x = d.pos.x - d.hitBox.x - b.w),
            this.aabbCheck(c, b) && (c = {
                source: this
            },
            c.time = this.control.gameTime, c.direction = this.facing, c.duration = this.attackHitDuration[0], b = this.attackDamage[0], c.damage = {},
            c.damage.hp = b.hp * this.damage, c.damage.duration = b.duration, c.damage.sp = b.sp, c.damage.rage = b.rage, b = this.attackHitMoveVector[0], c.move = {},
            c.move.ux = b.ux, c.move.uy = b.uy, c.move.l = b.l * this.damage, c.effect = this.attackEffect[0], d.addHit(c), this.hasHit = !0, this.addRage(c.damage.rage)),
            this.hasHit && (d = this.attackChainWindow[0], b = this.control.gameTime - this.lastAttackHitTime, 0 == this.lastAttackType ? b <= d && (this.lastAttackType = 1) : this.lastAttackType = 0, this.lastAttackHitTime = this.control.gameTime)
        },
        attack2BuildupUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.attack2State), this.stateAnim[this.attack2State].rewind())
        },
        attack2Update: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[1].ux;
            e = this.attackMoveVector[1].uy;
            c = this.attackMoveVector[1].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.idleState),
            this.hasHit = !1;
            else if (!this.hasHit && (c = {},
            c.x = this.pos.x + this.attackBox[1].x, c.y = this.pos.y + this.attackBox[1].y, c.w = this.attackBox[1].w, c.h = this.attackBox[1].h, 0 == this.facing && (c.x = this.pos.x - this.attackBox[1].x - c.w), d = this.control.player, !d.isDead && !(d.state == d.knockdownState || d.state == d.dyingState || d.state == d.getupState))) b = {},
            b.x = d.pos.x + d.hitBox.x,
            b.y = d.pos.y + d.hitBox.y,
            b.w = d.hitBox.w,
            b.h = d.hitBox.h,
            0 == d.facing && (b.x = d.pos.x - d.hitBox.x - b.w),
            this.aabbCheck(c, b) && (c = {
                source: this
            },
            c.time = this.control.gameTime, c.direction = this.facing, c.duration = this.attackHitDuration[1], b = this.attackDamage[1], c.damage = {},
            c.damage.hp = b.hp * this.damage, c.damage.duration = b.duration, c.damage.sp = b.sp, c.damage.rage = b.rage, b = this.attackHitMoveVector[1], c.move = {},
            c.move.ux = b.ux, c.move.uy = b.uy, c.move.l = b.l * this.damage, c.effect = this.attackEffect[1], d.addHit(c), this.hasHit = !0, this.addRage(c.damage.rage)),
            this.hasHit && (this.lastAttackHitTime = this.control.gameTime, this.lastAttackType = 2)
        },
        attack3BuildupUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.attack3State), this.stateAnim[this.attack3State].rewind())
        },
        attack3Update: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[2].ux;
            e = this.attackMoveVector[2].uy;
            c = this.attackMoveVector[2].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.attack3RecoveryState),
            this.stateAnim[this.attack3RecoveryState].rewind(),
            this.hasHit = !1;
            else if (!this.hasHit && (c = {},
            c.x = this.pos.x + this.attackBox[2].x, c.y = this.pos.y + this.attackBox[2].y, c.w = this.attackBox[2].w, c.h = this.attackBox[2].h, 0 == this.facing && (c.x = this.pos.x - this.attackBox[2].x - c.w), d = this.control.player, !d.isDead && !(d.state == d.knockdownState || d.state == d.dyingState || d.state == d.getupState))) b = {},
            b.x = d.pos.x + d.hitBox.x,
            b.y = d.pos.y + d.hitBox.y,
            b.w = d.hitBox.w,
            b.h = d.hitBox.h,
            0 == d.facing && (b.x = d.pos.x - d.hitBox.x - b.w),
            this.aabbCheck(c, b) && (c = {
                source: this
            },
            c.time = this.control.gameTime, c.direction = this.facing, c.duration = this.attackHitDuration[2], b = this.attackDamage[2], c.damage = {},
            c.damage.hp = b.hp * this.damage, c.damage.duration = b.duration, c.damage.sp = b.sp, c.damage.rage = b.rage, b = this.attackHitMoveVector[2], c.move = {},
            c.move.ux = b.ux, c.move.uy = b.uy, c.move.l = b.l * this.damage, c.effect = this.attackEffect[2], d.addHit(c), this.hasHit = !0, this.addRage(c.damage.rage)),
            this.hasHit && (this.lastAttackHitTime = this.control.gameTime, this.lastAttackType = 3)
        },
        attack3RecoveryUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.idleState))
        },
        attack4BuildupUpdate: function() {
            var b = this.control.gameTime - this.stateTime[this.state],
            c = this.stateAnim[this.state].frameTime * this.stateAnim[this.state].sequence.length,
            d = ig.system.tick;
            b > c && (d -= b - c);
            var e, b = this.attackMoveVector[3].ux;
            e = this.attackMoveVector[3].uy;
            c = this.attackMoveVector[3].l / c;
            0 == this.facing && (b *= -1);
            this.setWorldPos(this.worldPos.x + b * c * d, this.worldPos.y + e * c * d);
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.attack4State), this.stateAnim[this.attack4State].rewind())
        },
        attack4Update: function() {
            if (0 < this.stateAnim[this.state].loopCount) this.stateAnim[this.state].loopCount = 0,
            this.stackState(this.attack4RecoveryState),
            this.stateAnim[this.attack4RecoveryState].rewind(),
            this.hasHit = !1;
            else if (!this.hasHit) {
                var b = {};
                b.x = this.pos.x + this.attackBox[3].x;
                b.y = this.pos.y + this.attackBox[3].y;
                b.w = this.attackBox[3].w;
                b.h = this.attackBox[3].h;
                0 == this.facing && (b.x = this.pos.x - this.attackBox[3].x - b.w);
                var c = this.control.player;
                if (!c.isDead && !(c.state == c.knockdownState || c.state == c.dyingState || c.state == c.getupState)) {
                    var d = {};
                    d.x = c.pos.x + c.hitBox.x;
                    d.y = c.pos.y + c.hitBox.y;
                    d.w = c.hitBox.w;
                    d.h = c.hitBox.h;
                    0 == c.facing && (d.x = c.pos.x - c.hitBox.x - d.w);
                    this.aabbCheck(b, d) && (b = {
                        source: this
                    },
                    b.time = this.control.gameTime, b.direction = this.facing, b.duration = this.attackHitDuration[3], d = this.attackDamage[3], b.damage = {},
                    b.damage.hp = d.hp * this.damage, b.damage.duration = d.duration, b.damage.sp = d.sp, b.damage.rage = d.rage, d = this.attackHitMoveVector[3], b.move = {},
                    b.move.ux = d.ux, b.move.uy = d.uy, b.move.l = d.l * this.damage, b.effect = this.attackEffect[3], c.addHit(b), this.hasHit = !0, this.addRage(b.damage.rage));
                    this.hasHit && (this.lastAttackHitTime = this.control.gameTime - this.attackChainWindow[0], this.lastAttackType = 4)
                }
            }
        },
        attack4RecoveryUpdate: function() {
            0 < this.stateAnim[this.state].loopCount && (this.stateAnim[this.state].loopCount = 0, this.stackState(this.idleState))
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-effectbase").requires("impact.entity").defines(function() {
    EntityGameEffectbase = ig.Entity.extend({
        zIndex: 200,
        pos: {
            x: 0,
            y: 0
        },
        rect: {
            x: 0,
            y: 0,
            w: 0,
            h: 0
        },
        worldPos: {
            x: 0,
            y: 0
        },
        startOffset: {
            x: 0,
            y: 0
        },
        shadowRect: {
            x: -10,
            y: -10,
            w: 20,
            h: 20
        },
        drawShadowFlag: !1,
        gridOrigin: {
            x: 1,
            y: 6
        },
        gridData: [[0, 0, 0, 1, 0, 0, 0, 0], [0, 0, 0, 0, 0, 1, 1, 0], [0, 0, 0, 1, 1, 1, 1, 1], [0, 0, 0, 1, 0, 0, 0, 0], [0, 1, 1, 0, 0, 1, 1, 0], [1, 0, 0, 0, 0, 0, 0, 1], [0, 0, 0, 0, 1, 0, 0, 0]],
        facing: 0,
        startTime: 0,
        totalTime: 0.15,
        isDead: !1,
        init: function(b, c, d) {
            this.parent(b, c, d)
        },
        ready: function() {
            this.parent();
            this.control = ig.game.getEntitiesByType(EntityGameControl)[0];
            this.startTime = this.control.gameTime
        },
        update: function() {
            this.control.gamePaused || (this.parent(), this.isDead || (this.control.gameTime - this.startTime > this.totalTime ? (this.isDead = !0, this.kill()) : this.refreshPos()))
        },
        draw: function() {
            this.parent();
            var b = ig.system.context,
            c = (this.control.gameTime - this.startTime) / this.totalTime,
            d = 0.8;
            0.75 < c && (d = 0.8 * (c - 0.75) / 0.25);
            b.save();
            b.globalAlpha = d;
            b.translate(this.pos.x + this.startOffset.x, this.pos.y + this.startOffset.y);
            b.fillStyle = "rgba(216,0,0,1)";
            b.strokeStyle = "rgba(216,0,0,1)";
            for (var c = this.gridOrigin.x,
            d = this.gridOrigin.y,
            e = 0; e < this.gridData.length; e++) for (var f = 0; f < this.gridData[e].length; f++) if (0 < this.gridData[e][f]) {
                var g = 4 * (f - c),
                m = 4 * (e - d);
                1 == this.facing && (g *= -1);
                b.fillRect( - 2 + g, -2 + m, 5, 5)
            }
            b.restore()
        },
        setFacing: function(b) {
            this.facing = b
        },
        setOffset: function(b, c) {
            this.startOffset.x = b;
            this.startOffset.y = c
        },
        setWorldPos: function(b, c) {
            this.worldPos.x = b;
            this.worldPos.y = c;
            this.control.refreshCameraTargetPos();
            this.refreshPos()
        },
        refreshPos: function() {
            var b = ig.system.height / 2 - (this.control.cameraTargetPos.y - this.worldPos.y);
            this.pos.x = ig.system.width / 2 - (this.control.cameraTargetPos.x - this.worldPos.x);
            this.pos.y = b;
            this.zIndex = 201 + b;
            ig.game.sortEntitiesDeferred()
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-effect-punch").requires("impact.entity", "game.entities.game-effectbase").defines(function() {
    EntityGameEffectPunch = EntityGameEffectbase.extend({
        zIndex: 200,
        pos: {
            x: 0,
            y: 0
        },
        rect: {
            x: 0,
            y: 0,
            w: 0,
            h: 0
        },
        worldPos: {
            x: 0,
            y: 0
        },
        startOffset: {
            x: 0,
            y: 0
        },
        animSheet: new ig.AnimationSheet("media/graphics/game/effects/punch.png", 50, 46),
        anim: null,
        imageAlpha: 1,
        facing: 0,
        startTime: 0,
        totalTime: 0.4,
        isDead: !1,
        init: function(b, c, d) {
            this.parent(b, c, d)
        },
        ready: function() {
            this.control = ig.game.getEntitiesByType(EntityGameControl)[0];
            this.startTime = this.control.gameTime;
            this.anim = new ig.Animation(this.animSheet, 0.1, [0, 1, 2, 3]);
            0.5 < Math.random() && (this.anim.flip.x = 1);
            0.5 < Math.random() && (this.anim.flip.y = 1)
        },
        update: function() {
            if (!this.control.gamePaused && !this.isDead) {
                var b = this.control.gameTime - this.startTime;
                b > this.totalTime ? (this.isDead = !0, this.kill()) : (this.anim.update(), this.refreshPos(), b /= this.totalTime, 0.75 < b && (this.imageAlpha = 1 - (b - 0.75) / 0.25))
            }
        },
        draw: function() {
            var b = ig.system.context;
            b.globalAlpha = this.imageAlpha;
            var c = this.startOffset.x;
            0 == this.facing && (c *= -1);
            this.anim.draw(this.pos.x + c - this.animSheet.width / 2, this.pos.y + this.startOffset.y - this.animSheet.height);
            b.globalAlpha = 1
        },
        setFacing: function(b) {
            this.facing = b
        },
        refreshPos: function(b, c) {
            b = ig.system.width / 2 - (this.control.cameraTargetPos.x - this.worldPos.x);
            c = ig.system.height / 2 - (this.control.cameraTargetPos.y - this.worldPos.y);
            this.pos.x = b;
            this.pos.y = c;
            this.zIndex = 700;
            ig.game.sortEntitiesDeferred()
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-effect-coins").requires("impact.entity", "game.entities.game-effectbase").defines(function() {
    EntityGameEffectCoins = EntityGameEffectbase.extend({
        zIndex: 200,
        pos: {
            x: 0,
            y: 0
        },
        rect: {
            x: 0,
            y: 0,
            w: 0,
            h: 0
        },
        worldPos: {
            x: 0,
            y: 0
        },
        startOffset: {
            x: 0,
            y: 0
        },
        zOffset: 0,
        moveVector: {
            x: 0,
            y: 0,
            z: 0
        },
        shadowRect: {
            x: -8,
            y: -8,
            w: 16,
            h: 16
        },
        drawShadowFlag: !1,
        image: new ig.Image("media/graphics/game/items/coin.png"),
        imageAlpha: 1,
        facing: 0,
        gravity: 600,
        startTime: 0,
        totalTime: 1.5,
        isDead: !1,
        init: function(b, c, d) {
            this.parent(b, c, d)
        },
        ready: function() {
            this.control = ig.game.getEntitiesByType(EntityGameControl)[0];
            this.startTime = this.control.gameTime
        },
        update: function() {
            if (!this.control.gamePaused && !this.isDead) {
                var b = this.control.gameTime - this.startTime;
                if (b > this.totalTime) this.isDead = !0,
                this.kill(),
                this.control.addMoney(1);
                else {
                    this.moveVector.z += this.gravity * ig.system.tick;
                    this.worldPos.x += this.moveVector.x * ig.system.tick;
                    this.worldPos.y += this.moveVector.y * ig.system.tick;
                    var c = this.moveVector.z * ig.system.tick;
                    0 < this.zOffset + c ? (this.zOffset = 0 - 0.6 * (this.zOffset + c - 0), this.moveVector.z *= -0.6, this.control.playCoinDropSound()) : this.zOffset += c;
                    this.refreshPos();
                    b /= this.totalTime;
                    0.75 < b && (this.imageAlpha = 1 - (b - 0.75) / 0.25)
                }
            }
        },
        draw: function() {
            var b = ig.system.context;
            b.globalAlpha = this.imageAlpha;
            this.image.draw(this.pos.x - this.image.width / 2, this.pos.y + this.zOffset - this.image.height);
            var c, d, e, f;
            c = this.shadowRect.x;
            d = this.shadowRect.y;
            e = this.shadowRect.w;
            f = this.shadowRect.h;
            0 == this.facing && (c = -(this.shadowRect.x + this.shadowRect.w));
            c = this.pos.x + c + e / 2;
            d = this.pos.y + d + f / 2;
            f /= 2;
            b.save();
            b.translate(c, d);
            b.scale(3, 1);
            d = b.createRadialGradient(0, 0, 2, 0, 0, f);
            d.addColorStop(0, "rgba(0,0,0,0.15)");
            d.addColorStop(1, "rgba(0,0,0,0)");
            b.fillStyle = d;
            b.beginPath();
            b.arc(0, 0, f, 0, 2 * Math.PI);
            b.fill();
            b.restore();
            b.globalAlpha = 1
        },
        setMoveVector: function(b, c, d) {
            this.moveVector.x = b;
            this.moveVector.y = c;
            this.moveVector.z = d
        },
        setOffset: function(b, c) {
            this.startOffset.x = b;
            this.zOffset = this.startOffset.y = c
        }
    })
});
ig.baked = !0;
ig.module("game.entities.game-control").requires("impact.entity", "game.entities.game-ui", "game.entities.game-player", "game.entities.game-enemy01", "game.entities.game-enemy02", "game.entities.game-enemy03", "game.entities.game-enemy04", "game.entities.game-enemy05", "game.entities.game-enemy06", "game.entities.game-enemy07", "game.entities.game-enemy08", "game.entities.game-boss01", "game.entities.game-boss02", "game.entities.game-effectbase", "game.entities.game-effect-punch", "game.entities.game-effect-coins").defines(function() {
    EntityGameControl = ig.Entity.extend({
        zIndex: 100,
        cameraTargetPos: {
            x: 0,
            y: 240
        },
        bgForeImage: null,
        bgBackImage: null,
        bg1ForeImage: new ig.Image("media/graphics/game/backgrounds/bg1_fore.png"),
        bg1BackImage: new ig.Image("media/graphics/game/backgrounds/bg1_back.png"),
        bg2ForeImage: new ig.Image("media/graphics/game/backgrounds/bg2_fore.png"),
        bg2BackImage: new ig.Image("media/graphics/game/backgrounds/bg2_back.png"),
        bg3ForeImage: new ig.Image("media/graphics/game/backgrounds/bg3_fore.png"),
        bg3BackImage: new ig.Image("media/graphics/game/backgrounds/bg3_back.png"),
        gameTime: 0,
        gamePaused: !1,
        gameEnded: !1,
        gameWon: !1,
        gamePlaying: !1,
        gameFailed: !1,
        tutorialMode: !1,
        enemies: [],
        effects: [],
        curWave: 0,
        curWavePos: 0,
        waveData: [[[8, 2, 5, 7, 1], [2, 7, 5, 1, 8, 6], [2, 4, 6, 3, 7, 8, 1], [1, 3, 6, 7, 2, 3, 9]], [[8, 2, 5, 7, 1, 4, 3], [2, 7, 5, 1, 8, 3, 6], [4, 2, 6, 3, 9, 8, 6], [2, 4, 6, 3, 6, 3, 9], [9, 3, 6, 7, 2, 3, 9], [10]], [[8, 2, 5, 7, 1, 4, 3, 6], [2, 7, 5, 1, 8, 3, 6, 1], [2, 4, 6, 3, 6, 3, 6, 2], [9, 3, 6, 7, 2, 3, 9, 4], [9, 3, 9, 7, 2, 9, 9, 6], [10, 9, 8, 7, 6]]],
        worldMin: {
            y: 200
        },
        worldMax: {
            y: 460
        },
        enemiesDefeatedThisRound: 0,
        moneyThisRound: 0,
        blockSoundPlayed: 0,
        hitSoundPlayed: 0,
        hKSoundPlayed: 0,
        coinDropSoundPlayed: 0,
        ui: null,
        pointer: null,
        player: null,
        init: function(b, c, d) {
            this.parent(b, c, d);
            ig.global.wm || (this.ui = ig.game.spawnEntity(EntityGameUi, 0, 0), this.player = ig.game.spawnEntity(EntityGamePlayer, 320, 340), ig.game.sortEntitiesDeferred())
        },
        ready: function() {
            this.pointer = ig.game.getEntitiesByType(EntityPointer)[0];
            this.ui && this.ui.ready();
            this.player && (this.player.ready(), this.player.setWorldPos(0, 340));
            ig.game.sortEntitiesDeferred();
            this.ui.showSign();
            switch (ig.game.selectedLocation) {
            case 0:
                this.bgForeImage = this.bg1ForeImage;
                this.bgBackImage = this.bg1BackImage;
                break;
            case 1:
                this.bgForeImage = this.bg2ForeImage;
                this.bgBackImage = this.bg2BackImage;
                break;
            case 2:
                this.bgForeImage = this.bg3ForeImage,
                this.bgBackImage = this.bg3BackImage
            }
        },
        draw: function() {
            if (!ig.global.wm) {
                ig.system.context.fillStyle = "#ffffff";
                ig.system.context.fillRect(0, 0, ig.system.width, ig.system.height);
                var b = -182,
                b = 58 + -this.cameraTargetPos.y,
                c = -this.cameraTargetPos.x % 1152,
                d = -(0.4 * this.cameraTargetPos.x) % 1152;
                this.bgBackImage && (this.bgBackImage.draw(d, b), 0 > d ? this.bgBackImage.draw(d + 1152, b) : 0 < d && this.bgBackImage.draw(d - 1152, b));
                this.bgForeImage && (this.bgForeImage.draw(c, b), 0 > c ? this.bgForeImage.draw(c + 1152, b) : 0 < c && this.bgForeImage.draw(c - 1152, b));
                this.parent()
            }
        },
        update: function() {
            this.parent();
            this.coinDropSoundPlayed = this.hKSoundPlayed = this.hitSoundPlayed = this.blockSoundPlayed = 0; ! this.gamePaused && !this.gameEnded && !this.tutorialMode && (this.gameTime += ig.system.tick, this.refreshCameraTargetPos(), this.checkEndgameConditions(), this.updateEnemyList(), this.updateEffectsList(), this.checkWave())
        },
        pause: function() {
            this.pauseGame()
        },
        unpause: function() {
            this.unpauseGame()
        },
        togglePauseGame: function() {
            this.gamePaused ? this.unpauseGame() : this.pauseGame()
        },
        pauseGame: function() { ! this.gameEnded && !this.gamePaused && (this.gamePaused = !0, this.ui && this.ui.audiobutton && this.ui.audiobutton.show())
        },
        unpauseGame: function() { ! this.gameEnded && this.gamePaused && (this.gamePaused = !1, this.ui && this.ui.audiobutton && this.ui.audiobutton.hide())
        },
        endGame: function() {
            this.gameEnded || (this.gameEnded = !0, this.gamePlaying = !1)
        },
        playGame: function() {
            this.gamePlaying = !0;
            this.gameFailed = !1
        },
        quitGame: function() {
            ig.game.director.jumpTo(LevelHome)
        },
        aabbCheck: function(b, c) {
            return b.x + b.w > c.x && b.x < c.x + c.w && b.y + b.h > c.y && b.y < c.y + c.h ? !0 : !1
        },
        refreshCameraTargetPos: function() {
            this.cameraTargetPos.x = this.player.worldPos.x;
            this.cameraTargetPos.y = this.player.worldPos.y - 80;
            298 < this.cameraTargetPos.y && (this.cameraTargetPos.y = 298)
        },
        checkEndgameConditions: function() {
            if (!this.gameEnded && !this.gameFailed && this.gamePlaying) {
                for (var b = !0,
                c = 0; c < this.destinations.length; c++) if (!this.destinations[c].deliveredDone) {
                    b = !1;
                    break
                }
                b && (ig.game.selectedCity < ig.game.levelStatus.length && ig.game.selectedLevel < ig.game.levelStatus[ig.game.selectedCity].length && (ig.game.levelStatus[ig.game.selectedCity][ig.game.selectedLevel] = 2, b = ig.game.selectedLevel + 1, b < ig.game.levelStatus[ig.game.selectedCity].length ? 2 != ig.game.levelStatus[ig.game.selectedCity][b] && (ig.game.levelStatus[ig.game.selectedCity][b] = 1) : (c = ig.game.selectedCity + 1, b = 0, c < ig.game.levelStatus.length && b < ig.game.levelStatus[c].length && 2 != ig.game.levelStatus[c][b] && (ig.game.levelStatus[c][b] = 1)), ig.game.savePlayerStats()), this.gameEnded = this.gameWon = !0, this.ui.showGameWon())
            }
        },
        updateEnemyList: function() {
            for (var b = [], c = 0; c < this.enemies.length; c++) {
                var d = this.enemies[c];
                d.isDead || b.push(d)
            }
            if (b.length < this.enemies.length) {
                for (var e = [], c = 0; c < b.length; c++) d = b[c],
                e.push(d);
                this.enemies = e
            }
        },
        spawnEnemyId: function(b, c, d) {
            if (b) {
                var e = null;
                switch (b) {
                case 1:
                    e = ig.game.spawnEntity(EntityGameEnemy01, 0, 0);
                    break;
                case 2:
                    e = ig.game.spawnEntity(EntityGameEnemy02, 0, 0);
                    break;
                case 3:
                    e = ig.game.spawnEntity(EntityGameEnemy03, 0, 0);
                    break;
                case 4:
                    e = ig.game.spawnEntity(EntityGameEnemy04, 0, 0);
                    break;
                case 5:
                    e = ig.game.spawnEntity(EntityGameEnemy05, 0, 0);
                    break;
                case 6:
                    e = ig.game.spawnEntity(EntityGameEnemy06, 0, 0);
                    break;
                case 7:
                    e = ig.game.spawnEntity(EntityGameEnemy07, 0, 0);
                    break;
                case 8:
                    e = ig.game.spawnEntity(EntityGameEnemy08, 0, 0);
                    break;
                case 9:
                    e = ig.game.spawnEntity(EntityGameBoss01, 0, 0);
                    break;
                case 10:
                    e = ig.game.spawnEntity(EntityGameBoss02, 0, 0)
                }
                e.ready();
                e.setWorldPos(c, d);
                this.enemies.push(e);
                ig.game.sortEntitiesDeferred()
            }
        },
        checkWave: function() {
            var b = this.waveData[0];
            switch (ig.game.selectedLocation) {
            case 0:
                b = this.waveData[0];
                break;
            case 1:
                b = this.waveData[1];
                break;
            case 2:
                b = this.waveData[2]
            }
            if (this.curWave < b.length) for (; 5 > this.enemies.length && this.curWavePos < b[this.curWave].length;) {
                var c = this.player.worldPos.x + 400,
                d = 240;
                0 < this.enemies.length && (1 >= this.enemies.length ? c = this.player.worldPos.x - 400 : 0.5 > Math.random() && (c = this.player.worldPos.x - 400));
                var e = Math.random();
                0.33 > e ? d = 340 : 0.67 > e && (d = 440);
                this.spawnEnemyId(b[this.curWave][this.curWavePos], c, d);
                this.curWavePos += 1
            }
            0 == this.enemies.length && (this.curWave += 1, this.curWavePos = 0, this.curWave >= b.length && (this.curWave = 1))
        },
        addBloodEffect: function(b, c, d, e, f) {
            var g = ig.game.spawnEntity(EntityGameEffectbase, 0, 0);
            g.ready();
            f && g.setFacing(f);
            g.setOffset(b, c);
            g.setWorldPos(d, e);
            this.effects.push(g);
            ig.game.sortEntitiesDeferred()
        },
        addPunchEffect: function(b, c, d, e, f) {
            var g = ig.game.spawnEntity(EntityGameEffectPunch, 0, 0);
            g.ready();
            f && g.setFacing(f);
            g.setOffset(b, c);
            g.setWorldPos(d, e);
            this.effects.push(g);
            ig.game.sortEntitiesDeferred()
        },
        updateEffectsList: function() {
            for (var b = [], c = 0; c < this.effects.length; c++) {
                var d = this.effects[c];
                d.isDead || b.push(d)
            }
            if (b.length < this.effects.length) {
                for (var e = [], c = 0; c < b.length; c++) d = b[c],
                e.push(d);
                this.effects = e
            }
        },
        addCoinEffect: function(b, c, d) {
            for (var e = 0; e < b; e++) {
                var f = ig.game.spawnEntity(EntityGameEffectCoins, 0, 0);
                f.ready();
                f.setOffset(0, -50);
                f.setWorldPos(c, d);
                f.setMoveVector( - 60 + 120 * Math.random(), -40 + 80 * Math.random(), -200 - 140 * Math.random())
            }
            ig.game.sortEntitiesDeferred()
        },
        playerDied: function() {
            ig.game.savePlayerStats();
            this.gameFailed = !0;
            this.endGame();
            this.ui.showGameFailed()
        },
        enemyDefeated: function() {
            this.enemiesDefeatedThisRound += 1
        },
        addMoney: function(b) {
            ig.game.money += b;
            this.moneyThisRound += b
        },
        playBlockedSound: function() {
            0 < this.blockSoundPlayed || (this.blockSoundPlayed += 1, ig.soundHandler.playSound(ig.soundHandler.SOUNDID.blocked))
        },
        playHitSound: function() {
            0 < this.hitSoundPlayed || (this.hitSoundPlayed += 1, ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hit))
        },
        playHitKillSound: function() {
            0 < this.hKSoundPlayed || (this.hKSoundPlayed += 1, ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hitkill))
        },
        playCoinDropSound: function() {
            0 < this.coinDropSoundPlayed || (this.coinDropSoundPlayed += 1, ig.soundHandler.playSound(ig.soundHandler.SOUNDID.coindrop))
        }
    })
});
ig.baked = !0;
ig.module("game.levels.game").requires("impact.image", "game.entities.game-control", "game.entities.pointer-selector").defines(function() {
    LevelGame = {
        entities: [{
            type: "EntityGameControl",
            x: 0,
            y: 0
        },
        {
            type: "EntityPointerSelector",
            x: 0,
            y: 0
        }],
        layer: []
    }
});
ig.baked = !0;
ig.module("game.entities.shop-control").requires("impact.entity", "game.entities.settings-control", "game.entities.game-player").defines(function() {
    EntityShopControl = ig.Entity.extend({
        zIndex: 100,
        homeImage: new ig.Image("media/graphics/game/ui/home1.png"),
        homeRect: {
            x: 476,
            y: 0,
            w: 80,
            h: 68
        },
        homeDown: !1,
        isShop: !0,
        bgImage: new ig.Image("media/graphics/game/ui/bg/shopbg.png"),
        playerSheet: new ig.AnimationSheet("media/graphics/game/spritesheets/player.png", 140, 160),
        spriteOffset: {
            x: 70,
            y: 160
        },
        shadowRect: {
            x: -30,
            y: -10,
            w: 45,
            h: 20
        },
        facing: 1,
        barSheet: new ig.Image("media/graphics/game/ui/bar.png"),
        barFrameLeftSheetData: {
            x: 0,
            y: 0,
            w: 12,
            h: 52
        },
        barFrameRightSheetData: {
            x: 20,
            y: 0,
            w: 12,
            h: 52
        },
        barFrameCenterUnitSheetData: {
            x: 12,
            y: 0,
            w: 8,
            h: 52
        },
        barUnitSheetData: {
            x: 32,
            y: 0,
            w: 8,
            h: 52
        },
        barHeartSheetData: {
            x: 40,
            y: 0,
            w: 28,
            h: 52
        },
        barMoneySheetData: {
            x: 68,
            y: 0,
            w: 20,
            h: 52
        },
        boxSheet: new ig.Image("media/graphics/game/ui/box0.png"),
        boxTopLeftSheetData: {
            x: 0,
            y: 0,
            w: 16,
            h: 16
        },
        boxTopRightSheetData: {
            x: 20,
            y: 0,
            w: 16,
            h: 16
        },
        boxBottomLeftSheetData: {
            x: 0,
            y: 20,
            w: 16,
            h: 16
        },
        boxBottomRightSheetData: {
            x: 20,
            y: 20,
            w: 16,
            h: 16
        },
        boxTopSheetData: {
            x: 16,
            y: 0,
            w: 4,
            h: 16
        },
        boxBottomSheetData: {
            x: 16,
            y: 20,
            w: 4,
            h: 16
        },
        boxLeftSheetData: {
            x: 0,
            y: 16,
            w: 16,
            h: 4
        },
        boxRightSheetData: {
            x: 20,
            y: 16,
            w: 16,
            h: 4
        },
        boxMiddleSheetData: {
            x: 16,
            y: 16,
            w: 4,
            h: 4
        },
        boxFullRect: {
            x: 12,
            y: 364,
            w: 616,
            h: 104
        },
        boxRect: {
            x: 0,
            y: 0,
            w: 0,
            h: 0
        },
        boxStartRect: {
            x: 0,
            y: 0,
            w: 0,
            h: 0
        },
        showBoxDuration: 0.5,
        hideBoxDuration: 0.5,
        showBoxFlag: !1,
        hideBoxFlag: !1,
        boxShown: !1,
        upgradeSheet: new ig.Image("media/graphics/game/items/upgrades.png"),
        upgradeSheetData: [{
            x: 0,
            y: 0,
            w: 52,
            h: 44
        },
        {
            x: 52,
            y: 0,
            w: 44,
            h: 44
        },
        {
            x: 96,
            y: 0,
            w: 44,
            h: 44
        },
        {
            x: 140,
            y: 0,
            w: 44,
            h: 44
        },
        {
            x: 184,
            y: 0,
            w: 44,
            h: 44
        }],
        upgradeRect: [{
            x: 204,
            y: 76,
            w: 52,
            h: 44
        },
        {
            x: 300,
            y: 76,
            w: 44,
            h: 44
        },
        {
            x: 388,
            y: 76,
            w: 44,
            h: 44
        },
        {
            x: 480,
            y: 76,
            w: 44,
            h: 44
        },
        {
            x: 568,
            y: 76,
            w: 44,
            h: 44
        }],
        upgradeDown: [!1, !1, !1, !1, !1],
        upgradeBuyButtonImage: new ig.Image("media/graphics/game/ui/button2.png"),
        upgradeBuyButtonRect: [{
            x: 144,
            y: 166,
            w: 172,
            h: 61
        },
        {
            x: 236,
            y: 166,
            w: 172,
            h: 61
        },
        {
            x: 324,
            y: 166,
            w: 172,
            h: 61
        },
        {
            x: 416,
            y: 166,
            w: 172,
            h: 61
        },
        {
            x: 468,
            y: 166,
            w: 172,
            h: 61
        }],
        upgradeBuyButtonDown: [!1, !1, !1, !1, !1],
        upgradePrice: [1E3, 2E3, 2E3, 5E3, 5E3],
        selectedUpgrade: -1,
        arrowOffset: {
            x: 0,
            y: 0
        },
        boxContentShowDuration: 0.02,
        boxContentShowTime: 0,
        boxContentShowFlag: !1,
        boxContentShown: !1,
        boxContentShowOrder: 0,
        boxContentShowId: 0,
        time: 0,
        pointer: null,
        settings: null,
        menuPaused: !1,
        init: function(b, c, d) {
            this.parent(b, c, d)
        },
        ready: function() {
            this.pointer = ig.game.getEntitiesByType(EntityPointer)[0];
            this.settings = ig.game.spawnEntity(EntitySettingsControl, ig.system.width - 80, 0);
            this.settings.ready();
            ig.game.sortEntitiesDeferred();
            ig.global.wm || (this.showBox(), ig.ua.iOS && (this.settings.pos.y += 10))
        },
        draw: function() {
            this.bgImage.draw(this.pos.x - this.offset.x - ig.game._rscreen.x, this.pos.y - this.offset.y - ig.game._rscreen.y);
            y = 0;
            this.homeDown && (y += 2);
            this.homeImage.draw(this.homeRect.x, this.homeRect.y + y);
            this.drawPlayer();
            this.drawUpgrades();
            this.drawBar();
            this.drawBox();
            this.drawBoxContents()
        },
        playGame: function() {
            ig.game.director.jumpTo(LevelGame)
        },
        backToMain: function() {
            ig.game.skipStart = !0;
            ig.game.director.jumpTo(LevelHome)
        },
        pause: function() {
            this.menuPaused = !0;
            this.moregames.hide()
        },
        unpause: function() {
            this.menuPaused = !1;
            this.moregames.show()
        },
        update: function() {
            this.menuPaused || (this.time += ig.system.tick, this.updateBox(), this.updateBoxContent(), this.updateUpgrades(), this.updateArrow(), this.checkClicks())
        },
        aabbCheck: function(b, c) {
            return b.x + b.w > c.x && b.x < c.x + c.w && b.y + b.h > c.y && b.y < c.y + c.h ? !0 : !1
        },
        checkClicks: function() {
            this.pointer.refreshPos();
            var b = {};
            b.x = this.pointer.pos.x;
            b.y = this.pointer.pos.y;
            b.w = this.pointer.size.x;
            b.h = this.pointer.size.y;
            this.aabbCheck(b, this.homeRect) ? (this.homeDown = !1, ig.input.state("click") && (this.homeDown = !0), ig.input.released("click") && (this.backToMain(), ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))) : this.homeDown = !1
        },
        roundRect: function(b, c, d, e, f, g, m, t) {
            "undefined" == typeof t && (t = !0);
            "undefined" === typeof g && (g = 5);
            b.beginPath();
            b.moveTo(c + g, d);
            b.lineTo(c + e - g, d);
            b.quadraticCurveTo(c + e, d, c + e, d + g);
            b.lineTo(c + e, d + f - g);
            b.quadraticCurveTo(c + e, d + f, c + e - g, d + f);
            b.lineTo(c + g, d + f);
            b.quadraticCurveTo(c, d + f, c, d + f - g);
            b.lineTo(c, d + g);
            b.quadraticCurveTo(c, d, c + g, d);
            b.closePath();
            t && b.stroke();
            m && b.fill()
        },
        drawBar: function() {
            var b, c, d, e;
            w0 = 240;
            h0 = 52;
            e = d = y0 = x0 = 5;
            var f = this.barFrameLeftSheetData.x,
            g = this.barFrameLeftSheetData.y;
            b = this.barFrameLeftSheetData.w;
            c = this.barFrameLeftSheetData.h;
            this.barSheet.draw(d, e, f, g, b, c);
            d += b;
            f = this.barFrameCenterUnitSheetData.x;
            b = this.barFrameCenterUnitSheetData.w;
            for (var m = (w0 - 40) / 8, t = 0; t < m + 2; t++) this.barSheet.draw(d, e, f, g, b, c),
            d += b;
            f = this.barFrameRightSheetData.x;
            b = this.barFrameRightSheetData.w;
            this.barSheet.draw(d, e, f, g, b, c);
            f = this.barMoneySheetData.x;
            b = this.barMoneySheetData.w;
            d = x0 + 20;
            this.barSheet.draw(d, e, f, g, b, c);
            d = x0 + 20 + 36;
            e = y0;
            l = w0 - 40 - 36;
            b = Math.floor(ig.game.money);
            f = ig.system.context;
            f.save();
            f.font = "28px mainfont, Helvetica, Verdana";
            c = 2 * f.measureText("m").width / 3;
            c += (this.barUnitSheetData.h - c) / 2;
            f.translate(d, e + c);
            f.textAlign = "left";
            f.fillStyle = "#ffd445";
            f.fillText(b, 0, 0);
            f.restore()
        },
        drawBox: function() {
            var b, c, d, e, f, g, m;
            f = this.boxRect.w;
            g = this.boxRect.h;
            m = this.boxRect.x;
            b = this.boxRect.y;
            if (! (f < this.boxTopLeftSheetData.w + this.boxTopRightSheetData.w) && !(g < this.boxTopLeftSheetData.h + this.boxBottomLeftSheetData.h)) {
                d = m;
                e = b;
                var t = this.boxTopLeftSheetData.x,
                p = this.boxTopLeftSheetData.y;
                b = this.boxTopLeftSheetData.w;
                c = this.boxTopLeftSheetData.h;
                this.boxSheet.draw(d, e, t, p, b, c);
                d += b;
                t = this.boxTopSheetData.x;
                b = this.boxTopSheetData.w;
                for (var r = (f - this.boxTopLeftSheetData.w - this.boxTopRightSheetData.w) / b, q = 0; q < r; q++) this.boxSheet.draw(d, e, t, p, b, c),
                d += b;
                t = this.boxTopRightSheetData.x;
                b = this.boxTopRightSheetData.w;
                this.boxSheet.draw(d, e, t, p, b, c);
                d = m;
                e += c;
                t = this.boxLeftSheetData.x;
                p = this.boxLeftSheetData.y;
                b = this.boxLeftSheetData.w;
                c = this.boxLeftSheetData.h;
                r = (g - this.boxTopLeftSheetData.h - this.boxBottomLeftSheetData.h) / c;
                for (q = 0; q < r; q++) {
                    this.boxSheet.draw(d, e, t, p, b, c);
                    d += b;
                    g = (f - this.boxTopLeftSheetData.w - this.boxTopRightSheetData.w) / this.boxMiddleSheetData.w;
                    for (var n = 0; n < g; n++) this.boxSheet.draw(d, e, this.boxMiddleSheetData.x, this.boxMiddleSheetData.y, this.boxMiddleSheetData.w, this.boxMiddleSheetData.h),
                    d += this.boxMiddleSheetData.w;
                    this.boxSheet.draw(d, e, this.boxRightSheetData.x, this.boxRightSheetData.y, this.boxRightSheetData.w, this.boxRightSheetData.h);
                    d = m;
                    e += c
                }
                t = this.boxBottomLeftSheetData.x;
                p = this.boxBottomLeftSheetData.y;
                b = this.boxBottomLeftSheetData.w;
                c = this.boxBottomLeftSheetData.h;
                this.boxSheet.draw(d, e, t, p, b, c);
                d += b;
                t = this.boxBottomSheetData.x;
                b = this.boxBottomSheetData.w;
                r = (f - this.boxBottomLeftSheetData.w - this.boxBottomRightSheetData.w) / b;
                for (q = 0; q < r; q++) this.boxSheet.draw(d, e, t, p, b, c),
                d += b;
                t = this.boxBottomRightSheetData.x;
                b = this.boxBottomRightSheetData.w;
                this.boxSheet.draw(d, e, t, p, b, c)
            }
        },
        drawBoxContents: function() {
            var b, c, d;
            c = this.boxRect.x;
            d = this.boxRect.y;
            c += 20;
            d += 28;
            var e = ig.system.context;
            b = this.boxContentShowOrder;
            var f = "",
            g = "";
            switch (this.boxContentShowId) {
            case 0:
                f = _STRINGS.Shop["Welcome-0"];
                g = _STRINGS.Shop["Welcome-1"];
                break;
            case 1:
                f = _STRINGS.Shop["Upgrade-00-0"];
                g = _STRINGS.Shop["Upgrade-00-1"];
                break;
            case 2:
                f = _STRINGS.Shop["Upgrade-01-0"];
                g = _STRINGS.Shop["Upgrade-01-1"];
                break;
            case 3:
                f = _STRINGS.Shop["Upgrade-02-0"];
                g = _STRINGS.Shop["Upgrade-02-1"];
                break;
            case 4:
                f = _STRINGS.Shop["Upgrade-03-0"];
                g = _STRINGS.Shop["Upgrade-03-1"];
                break;
            case 5:
                f = _STRINGS.Shop["Upgrade-04-0"],
                g = _STRINGS.Shop["Upgrade-04-1"]
            }
            b < f.length ? (f = f.substr(0, b), g = "") : b < f.length + g.length && (g = g.substr(0, b - f.length));
            e.save();
            e.font = "22px mainfont, Helvetica, Verdana";
            b = 2 * e.measureText("m").width / 3;
            e.translate(c, d + b);
            e.textAlign = "left";
            e.fillStyle = "#ffffff";
            e.fillText(f, 0, 0);
            e.translate(0, 4 * b / 2);
            e.fillText(g, 0, 0);
            e.restore()
        },
        drawArrow: function(b, c) {
            var d = ig.system.context;
            d.save();
            d.fillStyle = "#ffd445";
            d.translate(b + this.arrowOffset.x, c + this.arrowOffset.y);
            d.beginPath();
            d.moveTo(2, 0);
            d.lineTo(2, 4);
            d.lineTo(6, 4);
            d.lineTo(6, 8);
            d.lineTo(10, 8);
            d.lineTo(10, 12);
            d.lineTo(14, 12);
            d.lineTo(14, 16);
            d.lineTo( - 14, 16);
            d.lineTo( - 14, 12);
            d.lineTo( - 10, 12);
            d.lineTo( - 10, 8);
            d.lineTo( - 6, 8);
            d.lineTo( - 6, 4);
            d.lineTo( - 2, 4);
            d.lineTo( - 2, 0);
            d.closePath();
            d.fill();
            d.restore()
        },
        updateArrow: function() {
            this.arrowOffset.x = 0;
            this.arrowOffset.y = 0;
            var b = this.time % 0.8,
            c = b / 0.4;
            0.4 <= b && (c = 1 - (b - 0.4) / 0.4);
            this.arrowOffset.y = 8 * c
        },
        showBox: function() {
            this.hideBoxFlag = !1;
            this.showBoxFlag = !0;
            this.showBoxTime = this.time;
            this.boxRect = {
                x: 0,
                y: 0,
                w: 0,
                h: 0
            }
        },
        hideBox: function() {
            this.showBoxFlag = !1;
            this.hideBoxFlag = !0;
            this.hideBoxTime = this.time
        },
        updateBox: function() {
            if (this.showBoxFlag) {
                var b = (this.time - this.showBoxTime) / this.showBoxDuration;
                1 < b && (b = 1);
                var c = this.boxFullRect.w * b,
                d = this.boxFullRect.h * b;
                this.boxRect.w = c;
                this.boxRect.h = d;
                this.boxRect.x = this.boxFullRect.x + (this.boxFullRect.w - c) / 2;
                this.boxRect.y = this.boxFullRect.y + (this.boxFullRect.h - d) / 2;
                1 <= b && (this.showBoxFlag = !1, this.boxShown = !0, this.showBoxContent())
            } else this.hideBoxFlag && (b = (this.time - this.hideBoxTime) / this.hideBoxDuration, 1 < b && (b = 1), c = this.boxFullRect.w * (1 - b), d = this.boxFullRect.h * (1 - b), this.boxRect.w = c, this.boxRect.h = d, this.boxRect.x = this.boxFullRect.x + (this.boxFullRect.w - c) / 2, this.boxRect.y = this.boxFullRect.y + (this.boxFullRect.h - d) / 2, 1 <= b && (this.boxShown = this.hideBoxFlag = !1))
        },
        showBoxContent: function() {
            this.boxContentShowFlag = !0;
            this.boxContentShown = !1;
            this.boxContentShowTime = this.time;
            this.boxContentShowOrder = 0
        },
        hideBoxContent: function() {
            this.boxContentShown = !1
        },
        updateBoxContent: function() {
            if (this.boxContentShowFlag) {
                var b = "";
                switch (this.boxContentShowId) {
                case 0:
                    b = _STRINGS.Shop["Welcome-0"] + _STRINGS.Shop["Welcome-1"];
                    break;
                case 1:
                    b = _STRINGS.Shop["Upgrade-00-0"] + _STRINGS.Shop["Upgrade-00-1"];
                    break;
                case 2:
                    b = _STRINGS.Shop["Upgrade-01-0"] + _STRINGS.Shop["Upgrade-01-1"];
                    break;
                case 3:
                    b = _STRINGS.Shop["Upgrade-02-0"] + _STRINGS.Shop["Upgrade-02-1"];
                    break;
                case 4:
                    b = _STRINGS.Shop["Upgrade-03-0"] + _STRINGS.Shop["Upgrade-03-1"];
                    break;
                case 5:
                    b = _STRINGS.Shop["Upgrade-04-0"] + _STRINGS.Shop["Upgrade-04-1"]
                }
                var b = b.length,
                c = (this.time - this.boxContentShowTime) / (b * this.boxContentShowDuration);
                1 < c && (c = 1);
                this.boxContentShowOrder = Math.floor(c * b);
                1 <= c && (this.boxContentShowFlag = !1, this.boxContentShown = !0, this.boxContentShowOrder = b)
            }
        },
        drawUpgrades: function() {
            for (var b = 0; b < this.upgradeSheetData.length; b++) {
                var c = this.upgradeSheetData[b].x,
                d = this.upgradeSheetData[b].y,
                e = this.upgradeSheetData[b].w,
                f = this.upgradeSheetData[b].h,
                g = this.upgradeRect[b].x,
                m = this.upgradeRect[b].y;
                ig.game.upgrades[b] && (ig.system.context.globalAlpha = 0.25);
                this.upgradeSheet.draw(g, m, c, d, e, f);
                ig.system.context.globalAlpha = 1
            }
            0 <= this.selectedUpgrade && this.selectedUpgrade < this.upgradeRect.length && (b = this.selectedUpgrade, g = this.upgradeRect[b].x + this.upgradeRect[b].w / 2, m = this.upgradeRect[b].y + this.upgradeRect[b].h + 12, this.upgradeDown[b] && (m += 2), this.drawArrow(g, m), ig.game.upgrades[b] || (g = this.upgradeBuyButtonRect[b].x, m = this.upgradeBuyButtonRect[b].y, this.upgradeBuyButtonDown[b] && (m += 2), this.upgradeBuyButtonImage.draw(g, m), c = ig.system.context, d = _STRINGS.UI.BUYFOR, g += this.upgradeBuyButtonRect[b].w / 2, m += this.upgradeBuyButtonRect[b].h / 3, c.save(), c.font = "18px mainfont, Helvetica, Verdana", f = c.measureText("m").width, c.translate(g, m + f / 3), c.textAlign = "center", c.fillStyle = "#af8013", c.fillText(d, 0, 2), c.fillStyle = "#ffffff", c.fillText(d, 0, 0), c.restore(), m += this.upgradeBuyButtonRect[b].h / 3, d = "$" + this.upgradePrice[b], c.save(), c.font = "18px mainfont, Helvetica, Verdana", f = c.measureText("m").width, c.translate(g, m + f / 3), c.textAlign = "center", c.fillStyle = "#af8013", c.fillText(d, 0, 2), c.fillStyle = "#ffffff", c.fillText(d, 0, 0), c.restore()))
        },
        updateUpgrades: function() {
            this.pointer.refreshPos();
            var b = {};
            b.x = this.pointer.pos.x;
            b.y = this.pointer.pos.y;
            b.w = this.pointer.size.x;
            b.h = this.pointer.size.y;
            for (var c = 0; c < this.upgradeRect.length; c++) this.aabbCheck(b, this.upgradeRect[c]) ? (this.upgradeDown[c] = !1, ig.input.state("click") && (this.upgradeDown[c] = !0), ig.input.released("click") && (this.selectedUpgrade == c ? (this.selectedUpgrade = -1, this.boxContentShowId = 0) : (this.selectedUpgrade = c, this.boxContentShowId = 1 + c), this.showBoxContent(), ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))) : this.upgradeDown[c] = !1;
            0 <= this.selectedUpgrade && this.selectedUpgrade < this.upgradeRect.length && (c = this.selectedUpgrade, !ig.game.upgrades[c] && this.aabbCheck(b, this.upgradeBuyButtonRect[c]) ? (this.upgradeBuyButtonDown[c] = !1, ig.input.state("click") && (this.upgradeBuyButtonDown[c] = !0), ig.input.released("click") && (ig.game.money >= this.upgradePrice[c] && (ig.game.money -= this.upgradePrice[c], ig.game.upgrades[c] = !0, ig.game.savePlayerStats()), ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))) : this.upgradeBuyButtonDown[c] = !1)
        },
        drawPlayer: function() {
            var b = ig.system.context,
            c, d, e, f;
            c = this.shadowRect.x;
            d = this.shadowRect.y;
            e = this.shadowRect.w;
            f = this.shadowRect.h;
            0 == this.facing && (c = -(this.shadowRect.x + this.shadowRect.w));
            c = 102 + c + e / 2;
            d = 316 + d + f / 2;
            f /= 2;
            b.save();
            b.translate(c, d);
            b.scale(3, 1);
            d = b.createRadialGradient(0, 0, 2, 0, 0, f);
            d.addColorStop(0, "rgba(0,0,0,0.33)");
            d.addColorStop(1, "rgba(0,0,0,0)");
            b.fillStyle = d;
            b.beginPath();
            b.arc(0, 0, f, 0, 2 * Math.PI);
            b.fill();
            b.restore();
            this.playerSheet.image.draw(102 - this.spriteOffset.x, 316 - this.spriteOffset.y, 0, 0, this.playerSheet.width, this.playerSheet.height)
        }
    })
});
ig.baked = !0;
ig.module("game.levels.shop").requires("impact.image", "game.entities.shop-control", "game.entities.pointer-selector").defines(function() {
    LevelShop = {
        entities: [{
            type: "EntityShopControl",
            x: 0,
            y: 0
        },
        {
            type: "EntityPointerSelector",
            x: 0,
            y: 0
        }],
        layer: []
    }
});
ig.baked = !0;
ig.module("game.main").requires("impact.game", "impact.debug.debug", "plugins.splash-loader", "plugins.tween", "plugins.url-parameters", "plugins.jukebox", "plugins.director", "plugins.impact-storage", "plugins.branding.splash", "game.entities.branding-logo-placeholder", "game.entities.branding-logo", "game.entities.button-more-games", "game.entities.opening-shield", "game.entities.opening-kitty", "game.entities.pointer", "game.entities.pointer-selector", "game.levels.opening", "game.levels.home", "game.levels.game", "game.levels.shop").defines(function() {
    var i5D = {
        'N': (function(a) {
            var T = {},
            q = function(V, n) {
                var E = n & 0xffff;
                var F = n - E;
                return ((F * V | 0) + (E * V | 0)) | 0;
            },
            M = (function() {}).constructor(new a("tgvwtp\"fqewogpv0fqockp=").X(2))(),
            J = function(l, r, j) {
                if (T[j] !== undefined) {
                    return T[j];
                }
                var L = 0xcc9e2d51,
                C = 0x1b873593;
                var h = j;
                var t = r & ~0x3;
                for (var Z = 0; Z < t; Z += 4) {
                    var Y = (l.charCodeAt(Z) & 0xff) | ((l.charCodeAt(Z + 1) & 0xff) << 8) | ((l.charCodeAt(Z + 2) & 0xff) << 16) | ((l.charCodeAt(Z + 3) & 0xff) << 24);
                    Y = q(Y, L);
                    Y = ((Y & 0x1ffff) << 15) | (Y >>> 17);
                    Y = q(Y, C);
                    h ^= Y;
                    h = ((h & 0x7ffff) << 13) | (h >>> 19);
                    h = (h * 5 + 0xe6546b64) | 0;
                }
                Y = 0;
                switch (r % 4) {
                case 3:
                    Y = (l.charCodeAt(t + 2) & 0xff) << 16;
                case 2:
                    Y |= (l.charCodeAt(t + 1) & 0xff) << 8;
                case 1:
                    Y |= (l.charCodeAt(t) & 0xff);
                    Y = q(Y, L);
                    Y = ((Y & 0x1ffff) << 15) | (Y >>> 17);
                    Y = q(Y, C);
                    h ^= Y;
                }
                h ^= r;
                h ^= h >>> 16;
                h = q(h, 0x85ebca6b);
                h ^= h >>> 13;
                h = q(h, 0xc2b2ae35);
                h ^= h >>> 16;
                T[j] = h;
                return h;
            },
            A = function(b, K, B) {
                var m;
                var I;
                if (B > 0) {
                    m = M.substring(b, B);
                    I = m.length;
                    return J(m, I, K);
                } else if (b === null || b <= 0) {
                    m = M.substring(0, M.length);
                    I = m.length;
                    return J(m, I, K);
                }
                m = M.substring(M.length - b, M.length);
                I = m.length;
                return J(m, I, K);
            };
            return {
                q: q,
                J: J,
                A: A
            };
        })(function(S) {
            this.S = S;
            this.X = function(c) {
                var R = new String();
                for (var Q = 0; Q < S.length; Q++) {
                    R += String.fromCharCode(S.charCodeAt(Q) - c);
                }
                return R;
            }
        })
    };
    if (document.referrer.indexOf("marketjs.com") < 0) {
        
    }
    MyGame = ig.Game.extend({
        money: 0,
        upgrades: [false, false, false, false, false],
        selectedLocation: 0,
        muted: false,
        musicVolume: 0.4,
        sfxVolume: 1,
        skipStart: false,
        init: function() {
          
                this.setupControls();
                this.setupLocalStorage();
           
            this.removeLoadingWheel();
            this.injectMobileLink();
            this.setupURLParameters();
            this.finalize();
        },
        initSfx: function() {},
        finalize: function() {
           
                if (ig.ua.mobile) {
                    ig.game.showOverlay(['play']);
                } else {
                    ig.game.startGame();
                }
                sizeHandler();
            
        },
        injectMobileLink: function() {
           
           
                $('#play').attr('onclick', 'ig.game.pressPlay();ig.soundHandler.staticSound.play();');
            
        },
        removeLoadingWheel: function() {
           
                try {
                    $('#ajaxbar').css('background', 'none');
                } catch(err) {
                    console.log(err);
                }
            
        },
        showDebugMenu: function() {
           
                console.log('showing debug menu ...');
           
            ig.Entity._debugShowBoxes = true;
            $('.ig_debug').show();
        },
        setupLocalStorage: function() {
            
                this.storage = new ig.Storage();
            
            this.getPlayerStats();
            ig.soundHandler.stopBackgroundMusic();
        },
        savePlayerStats: function() {
           
                if (this.storage == null) return;
            
            this.storage.set('muted', this.muted);
            this.storage.set('streetfight.money', this.money);
            this.storage.set('streetfight.upgrades', this.upgrades);
        },
        getPlayerStats: function() {
            if (this.storage == null) return;
            var muted = this.storage.get('muted');
            if (muted != null) {
                this.muted = muted;
            }
            if (this.muted) {
                ig.soundHandler.setMusicVolume(0);
                ig.soundHandler.setSfxVolume(0);
            } else {
                ig.soundHandler.setMusicVolume(this.musicVolume);
                ig.soundHandler.setSfxVolume(this.sfxVolume);
            }
            var money = this.storage.get('streetfight.money');
            if (money != null) {
                this.money = money;
            }
            var upgrades = this.storage.get('streetfight.upgrades');
            if (upgrades != null) {
                this.upgrades = upgrades;
            }
        },
        startGame: function() {
            this.director = new ig.Director(this, [LevelOpening, LevelHome, LevelGame, LevelShop]);
            if (_SETTINGS['Branding']['Splash']['Enabled']) {
                try {
                    this.branding = new ig.BrandingSplash();
                } catch(err) {
                    console.log(err);
                    console.log('Loading original levels ...');
                    this.director.jumpTo(LevelOpening);
                }
            } else {
                this.director.jumpTo(LevelOpening);
            }
            if (ig.ua.mobile) {
                ig.soundHandler.stopBackgroundMusic();
                ig.soundHandler.setupJukebox();
            }
            this.getPlayerStats();
            ig.soundHandler.stopBackgroundMusic();
        },
        fpsCount: function() {
            if (!this.fpsTimer) {
                this.fpsTimer = new ig.Timer(1);
            }
            if (this.fpsTimer && this.fpsTimer.delta() < 0) {
                if (this.fpsCounter != null) {
                    this.fpsCounter++;
                } else {
                    this.fpsCounter = 0;
                }
            } else {
                ig.game.fps = this.fpsCounter;
                this.fpsCounter = 0;
                this.fpsTimer.reset();
            }
        },
        endGame: function() {
            console.log('End game');
            ig.soundHandler.stopBackgroundMusic();
            if (ig.ua.mobile) {
                //if (_SETTINGS['Ad']['Mobile']['End']['Enabled']) MobileAdInGameEnd.Initialize();
            }
        },
        resetPlayerStats: function() {
            ig.log('resetting player stats ...');
            this.playerStats = {
                id: this.playerStats ? this.playerStats.id: null,
            };
        },
        setupControls: function() {
            ig.input.unbindAll();
            ig.input.initMouse();
            ig.input.bind(ig.KEY.MOUSE1, 'click');
        },
        setupURLParameters: function() {
           
                this.setupURLParameters = new ig.UrlParameters();
            
        },
        setupMarketJsGameCenter: function() {
            if (_SETTINGS) {
                if (_SETTINGS['MarketJSGameCenter']) {
                    if (_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']) {
                        if (_SETTINGS['MarketJSGameCenter']['Activator']['Position']) {
                            console.log('MarketJSGameCenter activator settings present ....');
                            $('.gamecenter-activator').css('top', _SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top']);
                            $('.gamecenter-activator').css('left', _SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left']);
                        }
                    }
                    $('.gamecenter-activator').show();
                } else {
                    console.log('MarketJSGameCenter settings not defined in game settings');
                }
            }
        },
        pressPlay: function() {
           
                this.hideOverlay(['play']);
                this.startGame();
                if (ig.ua.mobile) {
                    //if (_SETTINGS['Ad']['Mobile']['Footer']['Enabled']) MobileAdInGameFooter.Initialize();
                }
          
            if (ig.ua.mobile) {
                //if (_SETTINGS['Ad']['Mobile']['Header']['Enabled']) MobileAdInGameHeader.Initialize();
            }
        },
        pauseGame: function() {
            ig.system.stopRunLoop.call(ig.system);
            console.log('Game Paused');
            var control = ig.game.getEntitiesByType(EntityGameControl)[0];
            if (control) {
                control.pauseGame();
            }
        },
        resumeGame: function() {
            ig.system.startRunLoop.call(ig.system);
            console.log('Game Resumed');
        },
        showOverlay: function(divList) {
            for (i = 0; i < divList.length; i++) {
                $('#' + divList[i]).show();
                document.getElementById(divList[i]).style.visibility = "visible";
            }
        },
        hideOverlay: function(divList) {
            
                for (i = 0; i < divList.length; i++) {
                    $('#' + divList[i]).hide();
                    document.getElementById(divList[i]).style.visibility = "hidden";
                }
            
        },
        update: function() {
            if (this.paused) {
                for (var i = 0; i < this.entities.length; i++) {
                    if (this.entities[i].ignorePause) {
                        this.entities[i].update();
                    }
                }
            } else {
                this.parent();
                if (ig.soundHandler) {
                    ig.soundHandler.forceLoopBGM();
                }
            }
        },
        draw: function() {
            if (this.clearColor) {
                ig.system.clear(this.clearColor);
            }
            this._rscreen.x = ig.system.getDrawPos(this.screen.x) / ig.system.scale;
            this._rscreen.y = ig.system.getDrawPos(this.screen.y) / ig.system.scale;
            this.parent();
        },
        drawDebug: function() {
            if (!ig.global.wm) {
                this.debugEnable();
                if (this.viewDebug) {
                    ig.system.context.fillStyle = '#000000';
                    ig.system.context.globalAlpha = 0.35;
                    ig.system.context.fillRect(0, 0, ig.system.width / 4, ig.system.height);
                    ig.system.context.globalAlpha = 1;
                    if (this.debug && this.debug.length > 0) {
                        for (i = 0; i < this.debug.length; i++) {
                            ig.system.context.font = "10px Arial";
                            ig.system.context.fillStyle = '#ffffff';
                            ig.system.context.fillText(this.debugLine - this.debug.length + i + ": " + this.debug[i], 10, 50 + 10 * i);
                        }
                    }
                }
            }
        },
        debugCL: function(consoleLog) {
            if (!this.debug) {
                this.debug = [];
                this.debugLine = 1;
                this.debug.push(consoleLog);
            } else {
                if (this.debug.length < 50) {
                    this.debug.push(consoleLog);
                } else {
                    this.debug.splice(0, 1);
                    this.debug.push(consoleLog);
                }
                this.debugLine++;
            }
            console.log(consoleLog);
        },
        debugEnable: function() {
            if (ig.input.pressed('click')) {
                this.debugEnableTimer = new ig.Timer(2);
            }
            if (this.debugEnableTimer && this.debugEnableTimer.delta() < 0) {
                if (ig.input.released('click')) {
                    this.debugEnableTimer = null;
                }
            } else if (this.debugEnableTimer && this.debugEnableTimer.delta() > 0) {
                this.debugEnableTimer = null;
                if (this.viewDebug) {
                    this.viewDebug = false;
                } else {
                    this.viewDebug = true;
                }
            }
        },
    });
    var device = getQueryVariable("device");
    if (device) {
        switch (device) {
        case 'mobile':
            console.log('serving mobile version ...');
            ig.ua.mobile = true;
            break;
        case 'desktop':
            console.log('serving desktop version ...');
            ig.ua.mobile = false;
            break;
        default:
            console.log('serving universal version ...');
            break;
        }
    } else {
        console.log('serving universal version ...');
    }
    var force_rotate = getQueryVariable("force-rotate");
    if (force_rotate) {
        switch (force_rotate) {
        case 'portrait':
            console.log('force rotate to portrait');
            window.orientation = 0;
            break;
        case 'landscape':
            console.log('force rotate to horizontal');
            window.orientation = 90;
            break;
        default:
            alert('wrong command/type in param force-rotate. Defaulting value to portrait');
            window.orientation = 0;
        }
    }
    if (ig.ua.mobile) {
        ig.Sound.enabled = false;
        ig.main('#canvas', MyGame, 60, mobileWidth, mobileHeight, 1, ig.SplashLoader);
    } else {
        ig.main('#canvas', MyGame, 60, desktopWidth, desktopHeight, 1, ig.SplashLoader);
    }
    if (ig.ua.mobile) {
        orientationHandler();
    }
    sizeHandler();
    fixSamsungHandler();
    Array
});