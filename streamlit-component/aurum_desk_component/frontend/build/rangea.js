// \0rolldown/runtime.js
var e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), t = /* @__PURE__ */ e(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, ee || (ee = !0, T());
			else {
				var t = n(l);
				t !== null && ie(x, t.startTime - e);
			}
		}
	}
	var ee = !1, S = -1, te = 5, C = -1;
	function ne() {
		return g ? !0 : !(e.unstable_now() - C < te);
	}
	function w() {
		if (g = !1, ee) {
			var t = e.unstable_now();
			C = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(S), S = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && ne());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && ie(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? T() : ee = !1;
			}
		}
	}
	var T;
	if (typeof y == "function") T = function() {
		y(w);
	};
	else if (typeof MessageChannel < "u") {
		var E = new MessageChannel(), re = E.port2;
		E.port1.onmessage = w, T = function() {
			re.postMessage(null);
		};
	} else T = function() {
		_(w, 0);
	};
	function ie(t, n) {
		S = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : te = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(S), S = -1) : h = !0, ie(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, ee || (ee = !0, T()))), r;
	}, e.unstable_shouldYield = ne, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), n = /* @__PURE__ */ e(((e, n) => {
	n.exports = t();
})), r = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator;
	function h(e) {
		return typeof e != "object" || !e ? null : (e = m && e[m] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function b() {}
	b.prototype = y.prototype;
	function x(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var ee = x.prototype = new b();
	ee.constructor = x, _(ee, y.prototype), ee.isPureReactComponent = !0;
	var S = Array.isArray;
	function te() {}
	var C = {
		H: null,
		A: null,
		T: null,
		S: null
	}, ne = Object.prototype.hasOwnProperty;
	function w(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function T(e, t) {
		return w(e.type, t, e.props);
	}
	function E(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function re(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var ie = /\/+/g;
	function ae(e, t) {
		return typeof e == "object" && e && e.key != null ? re("" + e.key) : t.toString(36);
	}
	function oe(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(te, te) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function se(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, se(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + ae(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(ie, "$&/") + "/"), se(o, r, i, "", function(e) {
			return e;
		})) : o != null && (E(o) && (o = T(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(ie, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + ae(a, u), c += se(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + ae(a, u++), c += se(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return se(oe(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function ce(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return se(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function le(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var ue = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function de(e) {
		var t = C.T, n = {};
		n.types = t === null ? null : t.types, C.T = n;
		try {
			var r = e(), i = C.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(te, ue);
		} catch (e) {
			ue(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), C.T = t;
		}
	}
	function fe(e) {
		var t = C.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else de(fe.bind(null, e));
	}
	var pe = {
		map: ce,
		forEach: function(e, t, n) {
			ce(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return ce(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return ce(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!E(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = pe, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = C, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return C.H.useMemoCache(e);
		}
	}, e.addTransitionType = fe, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !ne.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return w(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) ne.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return w(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = E, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: le
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = de, e.unstable_useCacheRefresh = function() {
		return C.H.useCacheRefresh();
	}, e.use = function(e) {
		return C.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return C.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return C.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return C.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return C.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return C.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return C.H.useEffectEvent(e);
	}, e.useId = function() {
		return C.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return C.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return C.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return C.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return C.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return C.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return C.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return C.H.useRef(e);
	}, e.useState = function(e) {
		return C.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return C.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return C.H.useTransition();
	}, e.version = "19.3.1";
})), i = /* @__PURE__ */ e(((e, t) => {
	t.exports = r();
})), a = /* @__PURE__ */ e(((e) => {
	var t = i();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var a = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, o = Symbol.for("react.portal"), s = Symbol.for("react.recoverable"), c = Symbol.for("react.optimistic_key");
	function l(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: o,
			key: r == null ? null : r === c ? c : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var u = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function d(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, e.browser = function(e) {
		return {
			$$typeof: s,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return l(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = u.T, n = a.p;
		try {
			if (u.T = null, a.p = 2, e) return e();
		} finally {
			u.T = t, a.p = n, a.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, a.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && a.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = d(n, t.crossOrigin), i = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? a.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o
			}) : n === "script" && a.d.X(e, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = d(t.as, t.crossOrigin);
					a.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? a.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = d(n, t.crossOrigin);
			a.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = d(t.as, t.crossOrigin);
				a.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else a.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		a.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return u.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return u.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), o = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = a();
})), s = /* @__PURE__ */ e(((e) => {
	var t = n(), r = i(), a = o();
	function s(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function c(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function l(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function u(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function d(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function f(e) {
		if (l(e) !== e) throw Error(s(188));
	}
	function p(e) {
		var t = e.alternate;
		if (!t) {
			if (t = l(e), t === null) throw Error(s(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var i = n.return;
			if (i === null) break;
			var a = i.alternate;
			if (a === null) {
				if (r = i.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (i.child === a.child) {
				for (a = i.child; a;) {
					if (a === n) return f(i), e;
					if (a === r) return f(i), t;
					a = a.sibling;
				}
				throw Error(s(188));
			}
			if (n.return !== r.return) n = i, r = a;
			else {
				for (var o = !1, c = i.child; c;) {
					if (c === n) {
						o = !0, n = i, r = a;
						break;
					}
					if (c === r) {
						o = !0, r = i, n = a;
						break;
					}
					c = c.sibling;
				}
				if (!o) {
					for (c = a.child; c;) {
						if (c === n) {
							o = !0, n = a, r = i;
							break;
						}
						if (c === r) {
							o = !0, r = a, n = i;
							break;
						}
						c = c.sibling;
					}
					if (!o) throw Error(s(189));
				}
			}
			if (n.alternate !== r) throw Error(s(190));
		}
		if (n.tag !== 3) throw Error(s(188));
		return n.stateNode.current === n ? e : t;
	}
	function m(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = m(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function h(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function g(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function _(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function v(e) {
		var t = [null, null], n = g(e);
		return n === null || y(t, e, n.child, { foundSelf: !1 }), t;
	}
	function y(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && y(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function b(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(s(559));
		}
	}
	var x = null, ee = null;
	function S(e, t, n) {
		return e === n || e === t && (x = e, !0);
	}
	function te(e, t, n) {
		return e === n ? (ee = e, !1) : e === t && (ee !== null && (x = e), !0);
	}
	function C(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function ne(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var w = Object.assign, T = Symbol.for("react.element"), E = Symbol.for("react.transitional.element"), re = Symbol.for("react.portal"), ie = Symbol.for("react.fragment"), ae = Symbol.for("react.strict_mode"), oe = Symbol.for("react.profiler"), se = Symbol.for("react.consumer"), ce = Symbol.for("react.context"), le = Symbol.for("react.forward_ref"), ue = Symbol.for("react.suspense"), de = Symbol.for("react.suspense_list"), fe = Symbol.for("react.memo"), pe = Symbol.for("react.lazy"), me = Symbol.for("react.activity"), he = Symbol.for("react.legacy_hidden"), ge = Symbol.for("react.memo_cache_sentinel"), _e = Symbol.for("react.view_transition"), ve = Symbol.for("react.recoverable"), ye = Symbol.iterator;
	function D(e) {
		return typeof e != "object" || !e ? null : (e = ye && e[ye] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var be = Symbol.for("react.client.reference");
	function xe(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === be ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case ie: return "Fragment";
			case oe: return "Profiler";
			case ae: return "StrictMode";
			case ue: return "Suspense";
			case de: return "SuspenseList";
			case me: return "Activity";
			case _e: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case re: return "Portal";
			case ce: return e.displayName || "Context";
			case se: return (e._context.displayName || "Context") + ".Consumer";
			case le:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case fe: return t = e.displayName || null, t === null ? xe(e.type) || "Memo" : t;
			case pe:
				t = e._payload, e = e._init;
				try {
					return xe(e(t));
				} catch {}
		}
		return null;
	}
	var Se = Array.isArray, O = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, k = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ce = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, we = [], Te = -1;
	function Ee(e) {
		return { current: e };
	}
	function De(e) {
		0 > Te || (e.current = we[Te], we[Te] = null, Te--);
	}
	function A(e, t) {
		Te++, we[Te] = e.current, e.current = t;
	}
	var Oe = Ee(null), j = Ee(null), ke = Ee(null), Ae = Ee(null);
	function je(e, t) {
		switch (A(ke, t), A(j, e), A(Oe, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = up(t), e = dp(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		De(Oe), A(Oe, e);
	}
	function Me() {
		De(Oe), De(j), De(ke);
	}
	function Ne(e) {
		var t = e.memoizedState;
		t !== null && (sh._currentValue = t.memoizedState, A(Ae, e)), t = Oe.current;
		var n = dp(t, e.type);
		t !== n && (A(j, e), A(Oe, n));
	}
	function Pe(e) {
		j.current === e && (De(Oe), De(j)), Ae.current === e && (De(Ae), sh._currentValue = Ce);
	}
	var Fe, Ie;
	function Le(e) {
		if (Fe === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Fe = t && t[1] || "", Ie = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Fe + e + Ie;
	}
	var Re = !1;
	function ze(e, t) {
		if (!e || Re) return "";
		Re = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Re = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Le(n) : "";
	}
	function Be(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Le(e.type);
			case 16: return Le("Lazy");
			case 13: return e.child !== t && t !== null ? Le("Suspense Fallback") : Le("Suspense");
			case 19: return Le("SuspenseList");
			case 0:
			case 15: return ze(e.type, !1);
			case 11: return ze(e.type.render, !1);
			case 1: return ze(e.type, !0);
			case 31: return Le("Activity");
			case 30: return Le("ViewTransition");
			default: return "";
		}
	}
	function Ve(e) {
		try {
			var t = "", n = null;
			do
				t += Be(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var M = Object.prototype.hasOwnProperty, He = t.unstable_scheduleCallback, N = t.unstable_cancelCallback, Ue = t.unstable_shouldYield, P = t.unstable_requestPaint, F = t.unstable_now, I = t.unstable_getCurrentPriorityLevel, We = t.unstable_ImmediatePriority, Ge = t.unstable_UserBlockingPriority, Ke = t.unstable_NormalPriority, qe = t.unstable_LowPriority, Je = t.unstable_IdlePriority, Ye = t.log, Xe = t.unstable_setDisableYieldValue, Ze = null, Qe = null;
	function $e(e) {
		if (typeof Ye == "function" && Xe(e), Qe && typeof Qe.setStrictMode == "function") try {
			Qe.setStrictMode(Ze, e);
		} catch {}
	}
	var et = Math.clz32 ? Math.clz32 : rt, tt = Math.log, nt = Math.LN2;
	function rt(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (tt(e) / nt | 0) | 0;
	}
	var it = 256, at = 262144, ot = 4194304;
	function st(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function ct(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = st(n))) : i = st(o) : i = st(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = st(n))) : i = st(o)) : i = st(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function lt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function ut(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - et(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function dt(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function ft() {
		var e = ot;
		return ot <<= 1, !(ot & 62914560) && (ot = 4194304), e;
	}
	function pt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function mt(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function ht(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - et(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && gt(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function gt(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - et(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function _t(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - et(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function vt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : yt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function yt(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function bt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function xt() {
		var e = k.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Ch(e.type)) : e;
	}
	function St(e, t) {
		var n = k.p;
		try {
			return k.p = e, t();
		} finally {
			k.p = n;
		}
	}
	var Ct = Math.random().toString(36).slice(2), wt = "__reactFiber$" + Ct, Tt = "__reactProps$" + Ct, Et = "__reactContainer$" + Ct, Dt = "__reactEvents$" + Ct, Ot = "__reactListeners$" + Ct, kt = "__reactHandles$" + Ct, At = "__reactResources$" + Ct, jt = "__reactMarker$" + Ct, Mt = "__reactLoad$" + Ct;
	function Nt(e) {
		delete e[wt], delete e[Tt], delete e[Ot], delete e[kt];
	}
	function Pt(e) {
		var t;
		if (t = e[wt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[Et] || n[wt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fm(e); e !== null;) {
					if (n = e[wt]) return n;
					e = fm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Ft(e) {
		if (e = e[wt] || e[Et]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function It(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(s(33));
	}
	function Lt(e) {
		var t = e[At];
		return t ||= e[At] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Rt(e) {
		e[jt] = !0;
	}
	function zt(e) {
		e[Mt] = void 0;
	}
	var Bt = /* @__PURE__ */ new Set(), Vt = {};
	function Ht(e, t) {
		Ut(e, t), Ut(e + "Capture", t);
	}
	function Ut(e, t) {
		for (Vt[e] = t, e = 0; e < t.length; e++) Bt.add(t[e]);
	}
	var Wt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Gt = {}, Kt = {};
	function qt(e) {
		return M.call(Kt, e) ? !0 : M.call(Gt, e) ? !1 : Wt.test(e) ? Kt[e] = !0 : (Gt[e] = !0, !1);
	}
	var L = !1;
	function Jt() {
		var e = L;
		return L = !1, e;
	}
	function Yt(e, t, n) {
		if (qt(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function Xt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function Zt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function Qt(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function $t(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function en(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function tn(e) {
		if (!e._valueTracker) {
			var t = $t(e) ? "checked" : "value";
			e._valueTracker = en(e, t, "" + e[t]);
		}
	}
	function nn(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = $t(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var rn = /[\n"\\]/g;
	function an(e) {
		return e.replace(rn, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function on(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Qt(t)) : e.value !== "" + Qt(t) && (e.value = "" + Qt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : cn(e, Qt(n)) : o === "number" && e.value == t ? cn(e, Qt(e.value)) : cn(e, Qt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Qt(s) : e.removeAttribute("name");
	}
	function sn(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				tn(e);
				return;
			}
			n = n == null ? "" : "" + Qt(n), t = t == null ? n : "" + Qt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), tn(e);
	}
	function cn(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function ln(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Qt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function un(e, t, n) {
		t != null && (t = "" + Qt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Qt(n);
	}
	function dn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(s(92));
				if (Se(r)) {
					if (1 < r.length) throw Error(s(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Qt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), tn(e);
	}
	function fn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var pn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function mn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || pn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function hn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(s(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", L = !0);
			for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && (mn(e, i, r), L = !0);
		} else for (var a in t) t.hasOwnProperty(a) && mn(e, a, t[a]);
	}
	function gn(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var _n = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), vn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function yn(e) {
		return vn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function bn() {}
	var xn = null;
	function Sn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Cn = null, wn = null;
	function Tn(e) {
		var t = Ft(e);
		if (t && (e = t.stateNode)) {
			var n = e[Tt] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (on(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + an("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var i = r[Tt] || null;
								if (!i) throw Error(s(90));
								on(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && nn(r);
					}
					break;
				case "textarea":
					un(e, n.value, n.defaultValue);
					break;
				case "select": t = n.value, t != null && ln(e, !!n.multiple, t, !1);
			}
		}
	}
	var En = !1;
	function Dn(e, t, n) {
		if (En) return e(t, n);
		En = !0;
		try {
			return e(t);
		} finally {
			if (En = !1, (Cn !== null || wn !== null) && (zd(), Cn && (t = Cn, e = wn, wn = Cn = null, Tn(t), e))) for (t = 0; t < e.length; t++) Tn(e[t]);
		}
	}
	function On(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Tt] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(s(231, t, typeof n));
		return n;
	}
	var kn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, An = !1;
	if (kn) try {
		var jn = {};
		Object.defineProperty(jn, "passive", { get: function() {
			An = !0;
		} }), window.addEventListener("test", jn, jn), window.removeEventListener("test", jn, jn);
	} catch {
		An = !1;
	}
	var Mn = null, Nn = null, Pn = null;
	function Fn() {
		if (Pn) return Pn;
		var e, t = Nn, n = t.length, r, i = "value" in Mn ? Mn.value : Mn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Pn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function In(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Ln() {
		return !0;
	}
	function Rn() {
		return !1;
	}
	function zn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Ln : Rn, this.isPropagationStopped = Rn, this;
		}
		return w(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Ln);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Ln);
			},
			persist: function() {},
			isPersistent: Ln
		}), t;
	}
	var Bn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Vn = zn(Bn), Hn = w({}, Bn, {
		view: 0,
		detail: 0
	}), Un = zn(Hn), Wn, Gn, Kn, qn = w({}, Hn, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: ir,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Kn && (Kn && e.type === "mousemove" ? (Wn = e.screenX - Kn.screenX, Gn = e.screenY - Kn.screenY) : Gn = Wn = 0, Kn = e), Wn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Gn;
		}
	}), Jn = zn(qn), Yn = zn(w({}, qn, { dataTransfer: 0 })), Xn = zn(w({}, Hn, { relatedTarget: 0 })), Zn = zn(w({}, Bn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Qn = zn(w({}, Bn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), $n = zn(w({}, Bn, { data: 0 })), er = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, tr = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, nr = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function rr(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = nr[e]) ? !!t[e] : !1;
	}
	function ir() {
		return rr;
	}
	var ar = zn(w({}, Hn, {
		key: function(e) {
			if (e.key) {
				var t = er[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = In(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? tr[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: ir,
		charCode: function(e) {
			return e.type === "keypress" ? In(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? In(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), or = zn(w({}, qn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), sr = zn(w({}, Bn, { submitter: 0 })), cr = zn(w({}, Hn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: ir
	})), lr = zn(w({}, Bn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), ur = zn(w({}, qn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), dr = zn(w({}, Bn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), fr = [
		9,
		13,
		27,
		32
	], pr = kn && "CompositionEvent" in window, mr = null;
	kn && "documentMode" in document && (mr = document.documentMode);
	var hr = kn && "TextEvent" in window && !mr, gr = kn && (!pr || mr && 8 < mr && 11 >= mr), _r = " ", vr = !1;
	function yr(e, t) {
		switch (e) {
			case "keyup": return fr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function br(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var xr = !1;
	function Sr(e, t) {
		switch (e) {
			case "compositionend": return br(t);
			case "keypress": return t.which === 32 ? (vr = !0, _r) : null;
			case "textInput": return e = t.data, e === _r && vr ? null : e;
			default: return null;
		}
	}
	function Cr(e, t) {
		if (xr) return e === "compositionend" || !pr && yr(e, t) ? (e = Fn(), Pn = Nn = Mn = null, xr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return gr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var wr = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function Tr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!wr[e.type] : t === "textarea";
	}
	function Er(e, t, n, r) {
		Cn ? wn ? wn.push(r) : wn = [r] : Cn = r, t = Jf(t, "onChange"), 0 < t.length && (n = new Vn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Dr = null, Or = null;
	function kr(e) {
		Vf(e, 0);
	}
	function Ar(e) {
		if (nn(It(e))) return e;
	}
	function jr(e, t) {
		if (e === "change") return t;
	}
	var Mr = !1;
	if (kn) {
		var Nr;
		if (kn) {
			var Pr = "oninput" in document;
			if (!Pr) {
				var Fr = document.createElement("div");
				Fr.setAttribute("oninput", "return;"), Pr = typeof Fr.oninput == "function";
			}
			Nr = Pr;
		} else Nr = !1;
		Mr = Nr && (!document.documentMode || 9 < document.documentMode);
	}
	function Ir() {
		Dr && (Dr.detachEvent("onpropertychange", Lr), Or = Dr = null);
	}
	function Lr(e) {
		if (e.propertyName === "value" && Ar(Or)) {
			var t = [];
			Er(t, Or, e, Sn(e)), Dn(kr, t);
		}
	}
	function Rr(e, t, n) {
		e === "focusin" ? (Ir(), Dr = t, Or = n, Dr.attachEvent("onpropertychange", Lr)) : e === "focusout" && Ir();
	}
	function zr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ar(Or);
	}
	function Br(e, t) {
		if (e === "click") return Ar(t);
	}
	function Vr(e, t) {
		if (e === "input" || e === "change") return Ar(t);
	}
	function Hr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Ur = typeof Object.is == "function" ? Object.is : Hr;
	function Wr(e, t) {
		if (Ur(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!M.call(t, i) || !Ur(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Gr(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function Kr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function qr(e, t) {
		var n = Kr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = Kr(n);
		}
	}
	function Jr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Jr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Yr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Gr(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Gr(e.document);
		}
		return t;
	}
	function Xr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Zr = kn && "documentMode" in document && 11 >= document.documentMode, Qr = null, $r = null, ei = null, ti = !1;
	function ni(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		ti || Qr == null || Qr !== Gr(r) || (r = Qr, "selectionStart" in r && Xr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), ei && Wr(ei, r) || (ei = r, r = Jf($r, "onSelect"), 0 < r.length && (t = new Vn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Qr)));
	}
	function ri(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var ii = {
		animationend: ri("Animation", "AnimationEnd"),
		animationiteration: ri("Animation", "AnimationIteration"),
		animationstart: ri("Animation", "AnimationStart"),
		transitionrun: ri("Transition", "TransitionRun"),
		transitionstart: ri("Transition", "TransitionStart"),
		transitioncancel: ri("Transition", "TransitionCancel"),
		transitionend: ri("Transition", "TransitionEnd")
	}, ai = {}, oi = {};
	kn && (oi = document.createElement("div").style, "AnimationEvent" in window || (delete ii.animationend.animation, delete ii.animationiteration.animation, delete ii.animationstart.animation), "TransitionEvent" in window || delete ii.transitionend.transition);
	function si(e) {
		if (ai[e]) return ai[e];
		if (!ii[e]) return e;
		var t = ii[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in oi) return ai[e] = t[n];
		return e;
	}
	var ci = si("animationend"), li = si("animationiteration"), ui = si("animationstart"), di = si("transitionrun"), fi = si("transitionstart"), pi = si("transitioncancel"), mi = si("transitionend"), hi = /* @__PURE__ */ new Map(), gi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	gi.push("scrollEnd");
	function _i(e, t) {
		hi.set(e, t), Ht(t, [e]);
	}
	var vi = 0;
	function yi(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = bd.identifierPrefix;
		var n = vi++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function bi(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = Od;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function xi(e, t) {
		return e = bi(e), t = bi(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var Si = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, Ci = [], wi = 0, Ti = 0;
	function Ei() {
		for (var e = wi, t = Ti = wi = 0; t < e;) {
			var n = Ci[t];
			Ci[t++] = null;
			var r = Ci[t];
			Ci[t++] = null;
			var i = Ci[t];
			Ci[t++] = null;
			var a = Ci[t];
			if (Ci[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Ai(n, i, a);
		}
	}
	function Di(e, t, n, r) {
		Ci[wi++] = e, Ci[wi++] = t, Ci[wi++] = n, Ci[wi++] = r, Ti |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Oi(e, t, n, r) {
		return Di(e, t, n, r), ji(e);
	}
	function ki(e, t) {
		return Di(e, null, null, t), ji(e);
	}
	function Ai(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - et(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function ji(e) {
		if (50 < kd) throw kd = 0, Ad = null, Error(s(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Mi = {};
	function Ni(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Pi(e, t, n, r) {
		return new Ni(e, t, n, r);
	}
	function Fi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Ii(e, t) {
		var n = e.alternate;
		return n === null ? (n = Pi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Li(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Ri(e, t, n, r, i, a) {
		var o = 0;
		if (r = e, typeof r == "function") Fi(r) && (o = 1);
		else if (typeof r == "string") o = qm(e, n, Oe.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case me: return e = Pi(31, n, t, i), e.elementType = me, e.lanes = a, e;
			case ie: return zi(n.children, i, a, t);
			case ae:
				o = 8, i |= 24;
				break;
			case oe: return e = Pi(12, n, t, i | 2), e.elementType = oe, e.lanes = a, e;
			case ue: return e = Pi(13, n, t, i), e.elementType = ue, e.lanes = a, e;
			case de: return e = Pi(19, n, t, i), e.elementType = de, e.lanes = a, e;
			case he:
			case _e: return e = i | 32, e = Pi(30, n, t, e), e.elementType = _e, e.lanes = a, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case ce:
						o = 10;
						break e;
					case se:
						o = 9;
						break e;
					case le:
						o = 11;
						break e;
					case fe:
						o = 14;
						break e;
					case pe:
						o = 16, r = null;
						break e;
				}
				o = 29, n = Error(s(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Pi(o, n, t, i), t.elementType = e, t.type = r, t.lanes = a, t;
	}
	function zi(e, t, n, r) {
		return e = Pi(7, e, r, t), e.lanes = n, e;
	}
	function Bi(e, t, n) {
		return e = Pi(6, e, null, t), e.lanes = n, e;
	}
	function Vi(e) {
		var t = Pi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Hi(e, t, n) {
		return t = Pi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Ui = /* @__PURE__ */ new WeakMap();
	function Wi(e, t) {
		if (typeof e == "object" && e) {
			var n = Ui.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Ve(t)
			}, Ui.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Ve(t)
		};
	}
	var Gi = [], Ki = 0, qi = null, Ji = 0, Yi = [], Xi = 0, Zi = null, Qi = 1, $i = "";
	function ea(e, t) {
		Gi[Ki++] = Ji, Gi[Ki++] = qi, qi = e, Ji = t;
	}
	function ta(e, t, n) {
		Yi[Xi++] = Qi, Yi[Xi++] = $i, Yi[Xi++] = Zi, Zi = e;
		var r = Qi;
		e = $i;
		var i = 32 - et(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - et(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Qi = 1 << 32 - et(t) + i | n << i | r, $i = a + e;
		} else Qi = 1 << a | n << i | r, $i = e;
	}
	function na(e) {
		e.return !== null && (ea(e, 1), ta(e, 1, 0));
	}
	function ra(e) {
		for (; e === qi;) qi = Gi[--Ki], Gi[Ki] = null, Ji = Gi[--Ki], Gi[Ki] = null;
		for (; e === Zi;) Zi = Yi[--Xi], Yi[Xi] = null, $i = Yi[--Xi], Yi[Xi] = null, Qi = Yi[--Xi], Yi[Xi] = null;
	}
	function ia(e, t) {
		Yi[Xi++] = Qi, Yi[Xi++] = $i, Yi[Xi++] = Zi, Qi = t.id, $i = t.overflow, Zi = e;
	}
	var aa = null, R = null, z = !1, oa = null, sa = !1, ca = Error(s(519));
	function la(e) {
		throw ha(Wi(Error(s(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), ca;
	}
	function ua(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[wt] = e, t[Tt] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < zf.length; n++) Q(zf[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), sn(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), dn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || ep(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = bn), t = !0) : t = !1, t || la(e, !0);
	}
	function da(e) {
		for (aa = e.return; aa;) switch (aa.tag) {
			case 5:
			case 31:
			case 13:
				sa = !1;
				return;
			case 27:
			case 3:
				sa = !0;
				return;
			default: aa = aa.return;
		}
	}
	function fa(e) {
		if (e !== aa) return !1;
		if (!z) return da(e), z = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || pp(e.type, e.memoizedProps)), n = !n), n && R && la(e), da(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(317));
			R = dm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(317));
			R = dm(e);
		} else t === 27 ? (t = R, Sp(e.type) ? (e = um, um = null, R = e) : R = t) : R = aa ? lm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function pa() {
		R = aa = null, z = !1;
	}
	function ma() {
		var e = oa;
		return e !== null && (fd === null ? fd = e : fd.push.apply(fd, e), oa = null), e;
	}
	function ha(e) {
		oa === null ? oa = [e] : oa.push(e);
	}
	var ga = Ee(null), _a = null, va = null;
	function ya(e, t, n) {
		A(ga, t._currentValue), t._currentValue = n;
	}
	function ba(e) {
		e._currentValue = ga.current, De(ga);
	}
	function xa(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Sa(e, t, n, r) {
		var i = e.child;
		for (i !== null && (i.return = e); i !== null;) {
			var a = i.dependencies;
			if (a !== null) {
				var o = i.child;
				a = a.firstContext;
				e: for (; a !== null;) {
					var c = a;
					a = i;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						a.lanes |= n, c = a.alternate, c !== null && (c.lanes |= n), xa(a.return, n, e), r || (o = null);
						break e;
					}
					a = c.next;
				}
			} else if (i.tag === 18) {
				if (o = i.return, o === null) throw Error(s(341));
				o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), xa(o, n, e), o = null;
			} else i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, o = i.alternate, o !== null && (o.lanes |= n), xa(i.return, n, e), o = i.child, o = o === null ? null : o.sibling) : o = i.child;
			if (o !== null) o.return = i;
			else for (o = i; o !== null;) {
				if (o === e) {
					o = null;
					break;
				}
				if (i = o.sibling, i !== null) {
					i.return = o.return, o = i;
					break;
				}
				o = o.return;
			}
			i = o;
		}
	}
	function Ca(e, t, n, r) {
		e = null;
		for (var i = t, a = !1; i !== null;) {
			if (!a) {
				if (i.flags & 524288) a = !0;
				else if (i.flags & 262144) break;
			}
			if (i.tag === 10) {
				var o = i.alternate;
				if (o === null) throw Error(s(387));
				if (o = o.memoizedProps, o !== null) {
					var c = i.type;
					Ur(i.pendingProps.value, o.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (i === Ae.current) {
				if (o = i.alternate, o === null) throw Error(s(387));
				o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [sh] : e.push(sh));
			}
			i = i.return;
		}
		return e !== null && Sa(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function wa(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Ur(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Ta(e) {
		_a = e, va = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Ea(e) {
		return Oa(_a, e);
	}
	function Da(e, t) {
		return _a === null && Ta(e), Oa(e, t);
	}
	function Oa(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, va === null) {
			if (e === null) throw Error(s(308));
			va = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else va = va.next = t;
		return n;
	}
	var ka = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, Aa = t.unstable_scheduleCallback, ja = t.unstable_NormalPriority, Ma = {
		$$typeof: ce,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Na() {
		return {
			controller: new ka(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Pa(e) {
		e.refCount--, e.refCount === 0 && Aa(ja, function() {
			e.controller.abort();
		});
	}
	function Fa(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Ia = null;
	function La(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Ra = null, za = 0, Ba = 0, Va = null;
	function Ha(e, t) {
		if (Ra === null) {
			var n = Ra = [];
			za = 0, Ba = Pf(), Va = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return za++, t.then(B, B), t;
	}
	function B() {
		if (--za === 0 && (Ia = null, Ra !== null)) {
			Va !== null && (Va.status = "fulfilled");
			var e = Ra;
			Ra = null, Ba = 0, Va = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Ua(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Wa = O.S;
	O.S = function(e, t) {
		if (hd = F(), typeof t == "object" && t && typeof t.then == "function" && Ha(e, t), Ia !== null) for (var n = bf; n !== null;) Fa(n, Ia), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = bf; r !== null;) Fa(r, n), r = r.next;
			if (Ba !== 0) {
				r = Ia, r === null && (r = Ia = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Wa !== null && Wa(e, t);
	};
	var Ga = Ee(null);
	function Ka() {
		var e = Ga.current;
		return e === null ? q.pooledCache : e;
	}
	function qa(e, t) {
		t === null ? A(Ga, Ga.current) : A(Ga, t.pool);
	}
	function Ja() {
		var e = Ka();
		return e === null ? null : {
			parent: Ma._currentValue,
			pool: e
		};
	}
	var Ya = Error(s(460)), Xa = Error(s(474)), Za = Error(s(542)), Qa = { then: function() {} };
	function $a(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function eo(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(bn, bn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, V(e), e === void 0 && !("reason" in t) ? Error(s(600)) : e;
			default:
				if (typeof t.status == "string") t.then(bn, bn);
				else {
					if (e = q, e !== null && 100 < e.shellSuspendCounter) throw Error(s(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, V(e), e;
				}
				throw no = t, Ya;
		}
	}
	function to(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (no = e, Ya) : e;
		}
	}
	var no = null;
	function ro() {
		if (no === null) throw Error(s(459));
		var e = no;
		return no = null, e;
	}
	function V(e) {
		if (e === Ya || e === Za) throw Error(s(483));
	}
	var io = null, ao = 0;
	function oo(e) {
		var t = ao;
		return ao += 1, io === null && (io = []), eo(io, e, t);
	}
	function so(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function co(e, t) {
		throw t.$$typeof === T ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function lo(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function i(e, t) {
			return e = Ii(e, t), e.index = 0, e.sibling = null, e;
		}
		function a(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function o(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Bi(n, e.mode, r), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === ie ? (e = d(e, t, n.props.children, r, n.key), so(e, n), e) : t !== null && (t.elementType === a || typeof a == "object" && a && a.$$typeof === pe && to(a) === t.type) ? (t = i(t, n.props), so(t, n), t.return = e, t) : (t = Ri(n.type, n.key, n.props, null, e.mode, r), so(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Hi(n, e.mode, r), t.return = e, t) : (t = i(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, a) {
			return t === null || t.tag !== 7 ? (t = zi(n, e.mode, r, a), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Bi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case E: return n = Ri(t.type, t.key, t.props, null, e.mode, n), so(n, t), n.return = e, n;
					case re: return t = Hi(t, e.mode, n), t.return = e, t;
					case pe: return t = to(t), f(e, t, n);
				}
				if (Se(t) || D(t)) return t = zi(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, oo(t), n);
				if (t.$$typeof === ce) return f(e, Da(e, t), n);
				co(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case E: return n.key === i ? l(e, t, n, r) : null;
					case re: return n.key === i ? u(e, t, n, r) : null;
					case pe: return n = to(n), p(e, t, n, r);
				}
				if (Se(n) || D(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, oo(n), r);
				if (n.$$typeof === ce) return p(e, t, Da(e, n), r);
				co(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case E: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case re: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case pe: return r = to(r), m(e, t, n, r, i);
				}
				if (Se(r) || D(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, oo(r), i);
				if (r.$$typeof === ce) return m(e, t, n, Da(t, r), i);
				co(t, r);
			}
			return null;
		}
		function h(i, o, s, c) {
			for (var l = null, u = null, d = o, h = o = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), o = a(_, o, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), z && ea(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (o = a(d, o, h), u === null ? l = d : u.sibling = d, u = d);
				return z && ea(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), o = a(g, o, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), z && ea(i, h), l;
		}
		function g(i, o, c, l) {
			if (c == null) throw Error(s(151));
			for (var u = null, d = null, h = o, g = o = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(i, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(i, h), o = a(y, o, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(i, h), z && ea(i, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(i, v.value, l), v !== null && (o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
				return z && ea(i, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, i, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(i, e);
			}), z && ea(i, g), u;
		}
		function _(e, r, a, c) {
			if (typeof a == "object" && a && a.type === ie && a.key === null && a.props.ref === void 0 && (a = a.props.children), typeof a == "object" && a) {
				switch (a.$$typeof) {
					case E:
						e: {
							for (var l = a.key; r !== null;) {
								if (r.key === l) {
									if (l = a.type, l === ie) {
										if (r.tag === 7) {
											n(e, r.sibling), c = i(r, a.props.children), so(c, a), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === pe && to(l) === r.type) {
										n(e, r.sibling), c = i(r, a.props), so(c, a), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							a.type === ie ? (c = zi(a.props.children, e.mode, c, a.key), so(c, a), c.return = e, e = c) : (c = Ri(a.type, a.key, a.props, null, e.mode, c), so(c, a), c.return = e, e = c);
						}
						return o(e);
					case re:
						e: {
							for (l = a.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === a.containerInfo && r.stateNode.implementation === a.implementation) {
										n(e, r.sibling), c = i(r, a.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Hi(a, e.mode, c), c.return = e, e = c;
						}
						return o(e);
					case pe: return a = to(a), _(e, r, a, c);
				}
				if (Se(a)) return h(e, r, a, c);
				if (D(a)) {
					if (l = D(a), typeof l != "function") throw Error(s(150));
					return a = l.call(a), g(e, r, a, c);
				}
				if (typeof a.then == "function") return _(e, r, oo(a), c);
				if (a.$$typeof === ce) return _(e, r, Da(e, a), c);
				co(e, a);
			}
			return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (a = "" + a, r !== null && r.tag === 6 ? (n(e, r.sibling), c = i(r, a), c.return = e, e = c) : (n(e, r), c = Bi(a, e.mode, c), c.return = e, e = c), o(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				ao = 0;
				var i = _(e, t, n, r);
				return io = null, i;
			} catch (t) {
				if (t === Ya || t === Za) throw t;
				var a = Pi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var uo = lo(!0), fo = lo(!1), po = !1;
	function mo(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function ho(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function go(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function _o(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, K & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ji(e), Ai(e, null, n), t;
		}
		return Di(e, r, t, n), ji(e);
	}
	function vo(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, _t(e, n);
		}
	}
	function yo(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var bo = !1;
	function xo() {
		if (bo) {
			var e = Va;
			if (e !== null) throw e;
		}
	}
	function So(e, t, n, r) {
		bo = !1;
		var i = e.updateQueue;
		po = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Y & f) === f : (r & f) === f) {
					f !== 0 && f === Ba && (bo = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break e;
								d = w({}, d, f);
								break e;
							case 2: po = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), od |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Co(e, t) {
		if (typeof e != "function") throw Error(s(191, e));
		e.call(t);
	}
	function wo(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Co(n[e], t);
	}
	var To = Ee(null), Eo = Ee(0);
	function Do(e, t) {
		e = id, A(Eo, e), A(To, t), id = e | t.baseLanes;
	}
	function Oo() {
		A(Eo, id), A(To, To.current);
	}
	function ko() {
		id = Eo.current, De(To), De(Eo);
	}
	var Ao = Ee(null), jo = null;
	function Mo(e) {
		var t = e.alternate;
		A(Lo, Lo.current & 1), A(Ao, e), jo === null && (t === null || To.current !== null || t.memoizedState !== null) && (jo = e);
	}
	function No(e) {
		A(Lo, Lo.current), A(Ao, e), jo === null && (jo = e);
	}
	function Po(e) {
		e.tag === 22 ? (A(Lo, Lo.current), A(Ao, e), jo === null && (jo = e)) : Fo();
	}
	function Fo() {
		A(Lo, Lo.current), A(Ao, Ao.current);
	}
	function Io(e) {
		De(Ao), jo === e && (jo = null), De(Lo);
	}
	var Lo = Ee(0);
	function Ro(e, t) {
		A(Ao, Ao.current), A(Lo, t);
	}
	function zo(e) {
		De(Lo), De(Ao), jo === e && (jo = null);
	}
	function Bo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || om(n) || sm(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Vo = 0, H = null, U = null, Ho = null, Uo = !1, Wo = !1, Go = !1, Ko = 0, qo = 0, Jo = null, Yo = 0;
	function Xo() {
		throw Error(s(321));
	}
	function Zo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Ur(e[n], t[n])) return !1;
		return !0;
	}
	function Qo(e, t, n, r, i, a) {
		return Vo = a, H = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, O.H = e === null || e.memoizedState === null ? hc : gc, Go = !1, a = n(r, i), Go = !1, Wo && (a = es(t, n, r, i)), $o(e), a;
	}
	function $o(e) {
		O.H = mc;
		var t = U !== null && U.next !== null;
		if (Vo = 0, Ho = U = H = null, Uo = !1, qo = 0, Jo = null, t) throw Error(s(300));
		e === null || Nc || (e = e.dependencies, e !== null && wa(e) && (Nc = !0));
	}
	function es(e, t, n, r) {
		H = e;
		var i = 0;
		do {
			if (Wo && (Jo = null), qo = 0, Wo = !1, 25 <= i) throw Error(s(301));
			if (i += 1, Ho = U = null, e.updateQueue != null) {
				var a = e.updateQueue;
				a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
			}
			O.H = _c, a = t(n, r);
		} while (Wo);
		return a;
	}
	function ts() {
		var e = O.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? cs(t) : t, e = e.useState()[0], (U === null ? null : U.memoizedState) !== e && (H.flags |= 1024), t;
	}
	function ns() {
		var e = Ko !== 0;
		return Ko = 0, e;
	}
	function rs(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function is(e) {
		if (Uo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Uo = !1;
		}
		Vo = 0, Ho = U = H = null, Wo = !1, qo = Ko = 0, Jo = null;
	}
	function as() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Ho === null ? H.memoizedState = Ho = e : Ho = Ho.next = e, Ho;
	}
	function os() {
		if (U === null) {
			var e = H.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = U.next;
		var t = Ho === null ? H.memoizedState : Ho.next;
		if (t !== null) Ho = t, U = e;
		else {
			if (e === null) throw H.alternate === null ? Error(s(467)) : Error(s(310));
			U = e, e = {
				memoizedState: U.memoizedState,
				baseState: U.baseState,
				baseQueue: U.baseQueue,
				queue: U.queue,
				next: null
			}, Ho === null ? H.memoizedState = Ho = e : Ho = Ho.next = e;
		}
		return Ho;
	}
	function ss() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function cs(e) {
		var t = qo;
		return qo += 1, Jo === null && (Jo = []), e = eo(Jo, e, t), t = H, (Ho === null ? t.memoizedState : Ho.next) === null && (t = t.alternate, O.H = t === null || t.memoizedState === null ? hc : gc), e;
	}
	function ls(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return cs(e);
			if (e.$$typeof === ve) return;
			if (e.$$typeof === ce) return Ea(e);
		}
		throw Error(s(438, String(e)));
	}
	function us(e) {
		var t = null, n = H.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = H.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = ss(), H.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ge;
		return t.index++, n;
	}
	function ds(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function fs(e) {
		return ps(os(), U, e);
	}
	function ps(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(s(311));
		r.lastRenderedReducer = n;
		var i = e.baseQueue, a = r.pending;
		if (a !== null) {
			if (i !== null) {
				var o = i.next;
				i.next = a.next, a.next = o;
			}
			t.baseQueue = i = a, r.pending = null;
		}
		if (a = e.baseState, i === null) e.memoizedState = a;
		else {
			t = i.next;
			var c = o = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Vo & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Ba && (d = !0);
					else if ((Vo & p) === p) {
						u = u.next, p === Ba && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, o = a) : l = l.next = f, H.lanes |= p, od |= p;
					f = u.action, Go && n(a, f), a = u.hasEagerState ? u.eagerState : n(a, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, o = a) : l = l.next = p, H.lanes |= f, od |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? o = a : l.next = c, !Ur(a, e.memoizedState) && (Nc = !0, d && (n = Va, n !== null))) throw n;
			e.memoizedState = a, e.baseState = o, e.baseQueue = l, r.lastRenderedState = a;
		}
		return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function ms(e) {
		var t = os(), n = t.queue;
		if (n === null) throw Error(s(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, a = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var o = i = i.next;
			do
				a = e(a, o.action), o = o.next;
			while (o !== i);
			Ur(a, t.memoizedState) || (Nc = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
		}
		return [a, r];
	}
	function hs(e, t, n) {
		var r = H, i = os(), a = z;
		if (a) {
			if (n === void 0) throw Error(s(407));
			n = n();
		} else n = t();
		var o = !Ur((U || i).memoizedState, n);
		if (o && (i.memoizedState = n, Nc = !0), i = i.queue, Bs(vs.bind(null, r, i, e), [e]), e = i.getSnapshot !== t || o || Ho !== null && !!(Ho.memoizedState.tag & 1), Fs(e ? 9 : 8, { destroy: void 0 }, _s.bind(null, r, i, n, t), null), e) {
			if (r.flags |= 2048, q === null) throw Error(s(349));
			a || Vo & 127 || gs(r, t, n);
		}
		return n;
	}
	function gs(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = H.updateQueue, t === null ? (t = ss(), H.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function _s(e, t, n, r) {
		t.value = n, t.getSnapshot = r, ys(t) && bs(e);
	}
	function vs(e, t, n) {
		return n(function() {
			ys(t) && bs(e);
		});
	}
	function ys(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Ur(e, n);
		} catch {
			return !0;
		}
	}
	function bs(e) {
		var t = ki(e, 2);
		t !== null && Pd(t, e, 2);
	}
	function xs(e) {
		var t = as();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Go) {
				$e(!0);
				try {
					n();
				} finally {
					$e(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ds,
			lastRenderedState: e
		}, t;
	}
	function Ss(e, t, n, r) {
		return e.baseState = n, ps(e, U, typeof r == "function" ? r : ds);
	}
	function Cs(e, t, n, r, i) {
		if (dc(e)) throw Error(s(485));
		if (e = t.action, e !== null) {
			var a = {
				payload: i,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					a.listeners.push(e);
				}
			};
			O.T === null ? a.isTransition = !1 : n(!0), r(a), n = t.pending, n === null ? (a.next = t.pending = a, ws(t, a)) : (a.next = n.next, t.pending = n.next = a);
		}
	}
	function ws(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = O.T, o = {};
			o.types = a === null ? null : a.types, O.T = o;
			try {
				var s = n(i, r), c = O.S;
				c !== null && c(o, s), Ts(e, t, s);
			} catch (n) {
				Ds(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), O.T = a;
			}
		} else try {
			a = n(i, r), Ts(e, t, a);
		} catch (n) {
			Ds(e, t, n);
		}
	}
	function Ts(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Es(e, t, n);
		}, function(n) {
			return Ds(e, t, n);
		}) : Es(e, t, n);
	}
	function Es(e, t, n) {
		t.status = "fulfilled", t.value = n, Os(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, ws(e, n)));
	}
	function Ds(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Os(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Os(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function ks(e, t) {
		return t;
	}
	function As(e, t) {
		if (z) {
			var n = q.formState;
			if (n !== null) {
				e: {
					var r = H;
					if (z) {
						if (R) {
							t: {
								for (var i = R, a = sa; i.nodeType !== 8;) if (!a || (i = lm(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								R = lm(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						la(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = as(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ks,
			lastRenderedState: t
		}, n.queue = r, n = cc.bind(null, H, r), r.dispatch = n, r = xs(!1), a = uc.bind(null, H, !1, r.queue), r = as(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Cs.bind(null, H, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function js(e) {
		return Ms(os(), U, e);
	}
	function Ms(e, t, n) {
		if (t = ps(e, t, ks)[0], e = fs(ds)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = cs(t);
		} catch (e) {
			throw e === Ya ? Za : e;
		}
		else r = t;
		t = os();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (H.flags |= 2048, Fs(9, { destroy: void 0 }, Ns.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Ns(e, t) {
		e.action = t;
	}
	function Ps(e) {
		var t = os(), n = U;
		if (n !== null) return Ms(t, n, e);
		os(), t = t.memoizedState, n = os();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Fs(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = H.updateQueue, t === null && (t = ss(), H.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Is() {
		return os().memoizedState;
	}
	function Ls(e, t, n, r) {
		var i = as();
		H.flags |= e, i.memoizedState = Fs(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Rs(e, t, n, r) {
		var i = os();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		U !== null && r !== null && Zo(r, U.memoizedState.deps) ? i.memoizedState = Fs(t, a, n, r) : (H.flags |= e, i.memoizedState = Fs(1 | t, a, n, r));
	}
	function zs(e, t) {
		Ls(8390656, 8, e, t);
	}
	function Bs(e, t) {
		Rs(2048, 8, e, t);
	}
	function Vs(e) {
		H.flags |= 4;
		var t = H.updateQueue;
		if (t === null) t = ss(), H.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Hs(e) {
		var t = os().memoizedState;
		return Vs({
			ref: t,
			nextImpl: e
		}), function() {
			if (K & 2) throw Error(s(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Us(e, t) {
		return Rs(4, 2, e, t);
	}
	function Ws(e, t) {
		return Rs(4, 4, e, t);
	}
	function Gs(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function Ks(e, t, n) {
		n = n == null ? null : n.concat([e]), Rs(4, 4, Gs.bind(null, t, e), n);
	}
	function qs() {}
	function Js(e, t) {
		var n = os();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Zo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Ys(e, t) {
		var n = os();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Zo(t, r[1])) return r[0];
		if (r = e(), Go) {
			$e(!0);
			try {
				e();
			} finally {
				$e(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Xs(e, t, n) {
		return n === void 0 || Vo & 0x40000000 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Md(), H.lanes |= e, od |= e, n);
	}
	function Zs(e, t, n, r) {
		return Ur(n, t) ? n : To.current === null ? !(Vo & 106) || Vo & 0x40000000 && !(Y & 261930) ? (Nc = !0, e.memoizedState = n) : (e = Md(), H.lanes |= e, od |= e, t) : (e = Xs(e, n, r), Ur(e, t) || (Nc = !0), e);
	}
	function Qs(e, t, n, r, i) {
		var a = k.p;
		k.p = a !== 0 && 8 > a ? a : 8;
		var o = O.T, s = {};
		s.types = o === null ? null : o.types, O.T = s, uc(e, !1, t, n);
		try {
			var c = i(), l = O.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? lc(e, t, Ua(c, r), jd(e)) : lc(e, t, r, jd(e));
		} catch (n) {
			lc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, jd());
		} finally {
			k.p = a, o !== null && s.types !== null && (o.types = s.types), O.T = o;
		}
	}
	function $s() {}
	function ec(e, t, n, r) {
		if (e.tag !== 5) throw Error(s(476));
		Qs(e, tc(e).queue, t, Ce, n === null ? $s : function() {
			return nc(e), n(r);
		});
	}
	function tc(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: Ce,
			baseState: Ce,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ds,
				lastRenderedState: Ce
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ds,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function nc(e) {
		var t = tc(e);
		t.next === null && (t = e.alternate.memoizedState), lc(e, t.next.queue, {}, jd());
	}
	function rc() {
		return Ea(sh);
	}
	function ic() {
		return os().memoizedState;
	}
	function ac() {
		return os().memoizedState;
	}
	function oc(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = jd();
					e = go(n);
					var r = _o(t, e, n);
					r !== null && (Pd(r, t, n), vo(r, t, n)), t = { cache: Na() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function sc(e, t, n) {
		var r = jd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, dc(e) ? fc(t, n) : (n = Oi(e, t, n, r), n !== null && (Pd(n, e, r), pc(n, t, r)));
	}
	function cc(e, t, n) {
		lc(e, t, n, jd());
	}
	function lc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (dc(e)) fc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Ur(s, o)) return Di(e, t, i, 0), q === null && Ei(), !1;
			} catch {}
			if (n = Oi(e, t, i, r), n !== null) return Pd(n, e, r), pc(n, t, r), !0;
		}
		return !1;
	}
	function uc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Pf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, dc(e)) {
			if (t) throw Error(s(479));
		} else t = Oi(e, n, r, 2), t !== null && Pd(t, e, 2);
	}
	function dc(e) {
		var t = e.alternate;
		return e === H || t !== null && t === H;
	}
	function fc(e, t) {
		Wo = Uo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function pc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, _t(e, n);
		}
	}
	var mc = {
		readContext: Ea,
		use: ls,
		useCallback: Xo,
		useContext: Xo,
		useEffect: Xo,
		useImperativeHandle: Xo,
		useLayoutEffect: Xo,
		useInsertionEffect: Xo,
		useMemo: Xo,
		useReducer: Xo,
		useRef: Xo,
		useState: Xo,
		useDebugValue: Xo,
		useDeferredValue: Xo,
		useTransition: Xo,
		useSyncExternalStore: Xo,
		useId: Xo,
		useHostTransitionStatus: Xo,
		useFormState: Xo,
		useActionState: Xo,
		useOptimistic: Xo,
		useMemoCache: Xo,
		useCacheRefresh: Xo,
		useEffectEvent: Xo
	}, hc = {
		readContext: Ea,
		use: ls,
		useCallback: function(e, t) {
			return as().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Ea,
		useEffect: zs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Ls(4194308, 4, Gs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Ls(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Ls(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = as();
			t = t === void 0 ? null : t;
			var r = e();
			if (Go) {
				$e(!0);
				try {
					e();
				} finally {
					$e(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = as();
			if (n !== void 0) {
				var i = n(t);
				if (Go) {
					$e(!0);
					try {
						n(t);
					} finally {
						$e(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = sc.bind(null, H, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = as();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = xs(e);
			var t = e.queue, n = cc.bind(null, H, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: qs,
		useDeferredValue: function(e, t) {
			return Xs(as(), e, t);
		},
		useTransition: function() {
			var e = xs(!1);
			return e = Qs.bind(null, H, e.queue, !0, !1), as().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = H, i = as();
			if (z) {
				if (n === void 0) throw Error(s(407));
				n = n();
			} else {
				if (n = t(), q === null) throw Error(s(349));
				Y & 127 || gs(r, t, n);
			}
			i.memoizedState = n;
			var a = {
				value: n,
				getSnapshot: t
			};
			return i.queue = a, zs(vs.bind(null, r, a, e), [e]), r.flags |= 2048, Fs(9, { destroy: void 0 }, _s.bind(null, r, a, n, t), null), n;
		},
		useId: function() {
			var e = as(), t = q.identifierPrefix;
			if (z) {
				var n = $i, r = Qi;
				n = (r & ~(1 << 32 - et(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Ko++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Yo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: rc,
		useFormState: As,
		useActionState: As,
		useOptimistic: function(e) {
			var t = as();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = uc.bind(null, H, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: us,
		useCacheRefresh: function() {
			return as().memoizedState = oc.bind(null, H);
		},
		useEffectEvent: function(e) {
			var t = as(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (K & 2) throw Error(s(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, gc = {
		readContext: Ea,
		use: ls,
		useCallback: Js,
		useContext: Ea,
		useEffect: Bs,
		useImperativeHandle: Ks,
		useInsertionEffect: Us,
		useLayoutEffect: Ws,
		useMemo: Ys,
		useReducer: fs,
		useRef: Is,
		useState: function() {
			return fs(ds);
		},
		useDebugValue: qs,
		useDeferredValue: function(e, t) {
			return Zs(os(), U.memoizedState, e, t);
		},
		useTransition: function() {
			var e = fs(ds)[0], t = os().memoizedState;
			return [typeof e == "boolean" ? e : cs(e), t];
		},
		useSyncExternalStore: hs,
		useId: ic,
		useHostTransitionStatus: rc,
		useFormState: js,
		useActionState: js,
		useOptimistic: function(e, t) {
			return Ss(os(), U, e, t);
		},
		useMemoCache: us,
		useCacheRefresh: ac,
		useEffectEvent: Hs
	}, _c = {
		readContext: Ea,
		use: ls,
		useCallback: Js,
		useContext: Ea,
		useEffect: Bs,
		useImperativeHandle: Ks,
		useInsertionEffect: Us,
		useLayoutEffect: Ws,
		useMemo: Ys,
		useReducer: ms,
		useRef: Is,
		useState: function() {
			return ms(ds);
		},
		useDebugValue: qs,
		useDeferredValue: function(e, t) {
			var n = os();
			return U === null ? Xs(n, e, t) : Zs(n, U.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ms(ds)[0], t = os().memoizedState;
			return [typeof e == "boolean" ? e : cs(e), t];
		},
		useSyncExternalStore: hs,
		useId: ic,
		useHostTransitionStatus: rc,
		useFormState: Ps,
		useActionState: Ps,
		useOptimistic: function(e, t) {
			var n = os();
			return U === null ? (n.baseState = e, [e, n.queue.dispatch]) : Ss(n, U, e, t);
		},
		useMemoCache: us,
		useCacheRefresh: ac,
		useEffectEvent: Hs
	};
	function vc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : w({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var yc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = jd(), i = go(r);
			i.payload = t, n != null && (i.callback = n), t = _o(e, i, r), t !== null && (Pd(t, e, r), vo(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = jd(), i = go(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = _o(e, i, r), t !== null && (Pd(t, e, r), vo(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = jd(), r = go(n);
			r.tag = 2, t != null && (r.callback = t), t = _o(e, r, n), t !== null && (Pd(t, e, n), vo(t, e, n));
		}
	};
	function bc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Wr(n, r) || !Wr(i, a) : !0;
	}
	function xc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && yc.enqueueReplaceState(t, t.state, null);
	}
	function Sc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = w({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Cc(e) {
		Si(e);
	}
	function wc(e) {
		console.error(e);
	}
	function Tc(e) {
		Si(e);
	}
	function Ec(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Dc(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Oc(e, t, n) {
		return n = go(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Ec(e, t);
		}, n;
	}
	function kc(e) {
		return e = go(e), e.tag = 3, e;
	}
	function Ac(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Dc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Dc(t, n, r), typeof i != "function" && (vd === null ? vd = /* @__PURE__ */ new Set([this]) : vd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function jc(e, t, n, r, i) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && Ca(t, n, i, !0), n = Ao.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return jo === null ? Kd() : n.alternate === null && ad === 0 && (ad = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === Qa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), mf(e, r, i)), !1;
					case 22: return n.flags |= 65536, r === Qa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), mf(e, r, i)), !1;
				}
				throw Error(s(435, n.tag));
			}
			return mf(e, r, i), Kd(), !1;
		}
		if (z) return t = Ao.current, t === null ? (r !== ca && (t = Error(s(423), { cause: r }), ha(Wi(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = Wi(r, n), i = Oc(e.stateNode, r, i), yo(e, i), ad !== 4 && (ad = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== ca && (e = Error(s(422), { cause: r }), ha(Wi(e, n)))), !1;
		var a = Error(s(520), { cause: r });
		if (a = Wi(a, n), dd === null ? dd = [a] : dd.push(a), ad !== 4 && (ad = 2), t === null) return !0;
		r = Wi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Oc(n.stateNode, r, e), yo(n, e), !1;
				case 1:
					if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (vd === null || !vd.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = kc(i), Ac(i, e, n, r), yo(n, i), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Mc = Error(s(461)), Nc = !1;
	function Pc(e, t, n, r) {
		t.child = e === null ? fo(t, null, n, r) : uo(t, e.child, n, r);
	}
	function Fc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Ta(t), r = Qo(e, t, n, o, a, i), s = ns(), e !== null && !Nc ? (rs(e, t, i), ll(e, t, i)) : (z && s && na(t), t.flags |= 1, Pc(e, t, r, i), t.child);
	}
	function Ic(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Fi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Lc(e, t, a, r, i)) : (e = Ri(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !ul(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Wr : n, n(o, r) && e.ref === t.ref) return ll(e, t, i);
		}
		return t.flags |= 1, e = Ii(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Lc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Wr(a, r) && e.ref === t.ref) {
				if (Nc = !1, t.pendingProps = r = a, ul(e, i)) e.flags & 131072 && (Nc = !0);
				else return t.lanes = e.lanes, ll(e, t, i);
			}
		}
		return Gc(e, t, n, r, i);
	}
	function Rc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return Bc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && qa(t, a === null ? null : a.cachePool), a === null ? Oo() : Do(t, a), Po(t);
			else return r = t.lanes = 536870912, Bc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && qa(t, null), Oo(), Fo()) : (qa(t, a.cachePool), Do(t, a), Fo(), t.memoizedState = null);
		return Pc(e, t, i, n), t.child;
	}
	function zc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Bc(e, t, n, r, i) {
		var a = Ka();
		return a = a === null ? null : {
			parent: Ma._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && qa(t, null), Oo(), Po(t), e !== null && Ca(e, t, r, !0), t.childLanes = i, null;
	}
	function Vc(e, t) {
		return t = el({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Hc(e, t, n) {
		return uo(t, e.child, null, n), e = Vc(t, t.pendingProps), e.flags |= 2, Io(t), t.memoizedState = null, e;
	}
	function Uc(e, t, n) {
		var r = t.pendingProps, i = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (z) {
				if (r.mode === "hidden") return e = Vc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, zc(null, e);
				if (No(t), (e = R) ? (e = am(e, sa), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Zi === null ? null : {
						id: Qi,
						overflow: $i
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Vi(e), n.return = t, t.child = n, aa = t, R = null)) : e = null, e === null) throw la(t);
				return t.lanes = 536870912, null;
			}
			return Vc(t, r);
		}
		var a = e.memoizedState;
		if (a !== null) {
			var o = a.dehydrated;
			if (No(t), i) {
				if (t.flags & 256) t.flags &= -257, t = Hc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(s(558));
			} else if (Nc || Ca(e, t, n, !1), i = (n & e.childLanes) !== 0, Nc || i) {
				if (To.current === null) {
					if (r = q, r !== null && (o = vt(r, n), o !== 0 && o !== a.retryLane)) throw a.retryLane = o, ki(e, o), Pd(r, e, o), Mc;
					Kd();
				}
				t = Hc(e, t, n);
			} else e = a.treeContext, R = lm(o.nextSibling), aa = t, z = !0, oa = null, sa = !1, e !== null && ia(t, e), t = Vc(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Ii(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Wc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(s(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Gc(e, t, n, r, i) {
		return Ta(t), n = Qo(e, t, n, r, void 0, i), r = ns(), e !== null && !Nc ? (rs(e, t, i), ll(e, t, i)) : (z && r && na(t), t.flags |= 1, Pc(e, t, n, i), t.child);
	}
	function Kc(e, t, n, r, i, a) {
		return Ta(t), t.updateQueue = null, n = es(t, r, n, i), $o(e), r = ns(), e !== null && !Nc ? (rs(e, t, a), ll(e, t, a)) : (z && r && na(t), t.flags |= 1, Pc(e, t, n, a), t.child);
	}
	function qc(e, t, n, r, i) {
		if (Ta(t), t.stateNode === null) {
			var a = Mi, o = n.contextType;
			typeof o == "object" && o && (a = Ea(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = yc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, mo(t), o = n.contextType, a.context = typeof o == "object" && o ? Ea(o) : Mi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (vc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && yc.enqueueReplaceState(a, a.state, null), So(t, r, a, i), xo(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Sc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Mi, typeof u == "object" && u && (o = Ea(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && xc(t, a, r, o), po = !1;
			var f = t.memoizedState;
			a.state = f, So(t, r, a, i), xo(), l = t.memoizedState, s || f !== l || po ? (typeof d == "function" && (vc(t, n, d, r), l = t.memoizedState), (c = po || bc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, ho(e, t), o = t.memoizedProps, u = Sc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Mi, typeof l == "object" && l && (c = Ea(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && xc(t, a, r, c), po = !1, f = t.memoizedState, a.state = f, So(t, r, a, i), xo();
			var p = t.memoizedState;
			o !== d || f !== p || po || e !== null && e.dependencies !== null && wa(e.dependencies) ? (typeof s == "function" && (vc(t, n, s, r), p = t.memoizedState), (u = po || bc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && wa(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Wc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = uo(t, e.child, null, i), t.child = uo(t, null, n, i)) : Pc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = ll(e, t, i), e;
	}
	function Jc(e, t, n, r) {
		return pa(), t.flags |= 256, Pc(e, t, n, r), t.child;
	}
	var Yc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Xc(e) {
		return {
			baseLanes: e,
			cachePool: Ja()
		};
	}
	function Zc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= ld), e;
	}
	function Qc(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Lo.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (z) {
				if (i ? Mo(t) : Fo(), (e = R) ? (e = am(e, sa), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Zi === null ? null : {
						id: Qi,
						overflow: $i
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Vi(e), n.return = t, t.child = n, aa = t, R = null)) : e = null, e === null) throw la(t);
				return t.lanes = sm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Fo(), i = t.mode, a = el({
				mode: "hidden",
				children: a
			}, i), r = zi(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Xc(n), r.childLanes = Zc(e, o, n), t.memoizedState = Yc, zc(null, r)) : (Mo(t), $c(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return nl(e, t, a, o, r, c, s, n);
		}
		return i ? (Fo(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Ii(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = zi(i, a, n, null), i.flags |= 2) : i = Ii(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, zc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Xc(n) : (a = i.cachePool, a === null ? a = Ja() : (s = Ma._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Zc(e, o, n), t.memoizedState = Yc, zc(e.child, r)) : (Mo(t), n = e.child, e = n.sibling, n = Ii(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function $c(e, t) {
		return t = el({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function el(e, t) {
		return e = Pi(22, e, null, t), e.lanes = 0, e;
	}
	function tl(e, t, n) {
		return uo(t, e.child, null, n), e = $c(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function nl(e, t, n, r, i, a, o, c) {
		if (n) return t.flags & 256 ? (Mo(t), t.flags &= -257, tl(e, t, c)) : t.memoizedState === null ? (Fo(), a = i.fallback, o = t.mode, i = el({
			mode: "visible",
			children: i.children
		}, o), a = zi(a, o, c, null), a.flags |= 2, i.return = t, a.return = t, i.sibling = a, t.child = i, uo(t, e.child, null, c), i = t.child, i.memoizedState = Xc(c), i.childLanes = Zc(e, r, c), t.memoizedState = Yc, zc(null, i)) : (Fo(), t.child = e.child, t.flags |= 128, null);
		if (Mo(t), sm(a)) {
			if (r = a.nextSibling && a.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (i = Error(s(419)), i.stack = "", i.digest = r, ha({
				value: i,
				source: null,
				stack: null
			})), tl(e, t, c);
		}
		if (Nc || Ca(e, t, c, !1), r = (c & e.childLanes) !== 0, Nc || r) {
			if (To.current !== null) return tl(e, t, c);
			if (r = q, r !== null && (i = vt(r, c), i !== 0 && i !== o.retryLane)) throw o.retryLane = i, ki(e, i), Pd(r, e, i), Mc;
			return om(a) || Kd(), tl(e, t, c);
		}
		return om(a) ? (t.flags |= 192, t.child = e.child, null) : (e = o.treeContext, R = lm(a.nextSibling), aa = t, z = !0, oa = null, sa = !1, e !== null && ia(t, e), t = $c(t, i.children), t.flags |= 0x8001000, t);
	}
	function rl(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), xa(e.return, t, n);
	}
	function il(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Bo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function al(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function ol(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function sl(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Lo.current;
		if (t.flags & 128) return Ro(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Ro(t, o), i === "backwards" && e !== null ? (ol(e), Pc(e, t, r, n), ol(e)) : Pc(e, t, r, n), r = z ? Ji : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && rl(e, n, t);
			else if (e.tag === 19) rl(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				n = il(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, ol(t)), al(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Bo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				al(t, !0, n, null, a, r);
				break;
			case "together":
				al(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = il(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), al(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function cl(e, t, n) {
		var r = t.pendingProps;
		return ya(t, t.type, r.value), Pc(e, t, r.children, n), t.child;
	}
	function ll(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), od |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (Ca(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(s(153));
		if (t.child !== null) {
			for (e = t.child, n = Ii(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Ii(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function ul(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && wa(e)));
	}
	function dl(e, t, n) {
		switch (t.tag) {
			case 3:
				je(t, t.stateNode.containerInfo), ya(t, Ma, e.memoizedState.cache), pa();
				break;
			case 27:
			case 5:
				Ne(t);
				break;
			case 4:
				je(t, t.stateNode.containerInfo);
				break;
			case 10:
				ya(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, No(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Mo(t), t.flags |= 128, null;
					r = Ca(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? Qc(e, t, n) : (Mo(t), e = ll(e, t, n), e === null ? null : e.sibling);
				}
				Mo(t);
				break;
			case 19:
				if (t.flags & 128) return sl(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (Ca(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return sl(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Ro(t, Lo.current), r) break;
				return null;
			case 22: return t.lanes = 0, Rc(e, t, n, t.pendingProps);
			case 24: ya(t, Ma, e.memoizedState.cache);
		}
		return ll(e, t, n);
	}
	function fl(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Nc = !0;
			else {
				if (!ul(e, n) && !(t.flags & 128)) return Nc = !1, dl(e, t, n);
				Nc = !!(e.flags & 131072);
			}
		} else Nc = !1, z && t.flags & 1048576 && ta(t, Ji, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = to(t.elementType), t.type = e, typeof e == "function") Fi(e) ? (r = Sc(e, r), t.tag = 1, t = qc(null, t, e, r, n)) : (t.tag = 0, t = Gc(null, t, e, r, n));
					else {
						if (e != null) {
							var i = e.$$typeof;
							if (i === le) {
								t.tag = 11, t = Fc(null, t, e, r, n);
								break e;
							}
							if (i === fe) {
								t.tag = 14, t = Ic(null, t, e, r, n);
								break e;
							}
							if (i === ce) {
								t.tag = 10, t.type = e, t = cl(null, t, n);
								break e;
							}
						}
						throw t = xe(e) || e, Error(s(306, t, ""));
					}
				}
				return t;
			case 0: return Gc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, i = Sc(r, t.pendingProps), qc(e, t, r, i, n);
			case 3:
				e: {
					if (je(t, t.stateNode.containerInfo), e === null) throw Error(s(387));
					r = t.pendingProps;
					var a = t.memoizedState;
					i = a.element, ho(e, t), So(t, r, null, n);
					var o = t.memoizedState;
					if (r = o.cache, ya(t, Ma, r), r !== a.cache && Sa(t, [Ma], n, !0), xo(), r = o.element, a.isDehydrated) {
						if (a = {
							element: r,
							isDehydrated: !1,
							cache: o.cache
						}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
							t = Jc(e, t, r, n);
							break e;
						}
						if (r !== i) {
							i = Wi(Error(s(424)), t), ha(i), t = Jc(e, t, r, n);
							break e;
						}
						for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, R = lm(e.firstChild), aa = t, z = !0, oa = null, sa = !0, n = fo(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (pa(), r === i) {
							t = ll(e, t, n);
							break e;
						}
						Pc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Wc(e, t), e === null ? (n = Nm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : z || (t.stateNode = fp(t.type, t.pendingProps, ke.current, t)) : t.memoizedState = Nm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Ne(t), e === null && z && (r = t.stateNode = hm(t.type, t.pendingProps, ke.current), aa = t, sa = !0, i = R, Sp(t.type) ? (um = i, R = lm(r.firstChild)) : R = i), Pc(e, t, t.pendingProps.children, n), Wc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && z && ((i = r = R) && (r = rm(r, t.type, t.pendingProps, sa), r === null ? i = !1 : (t.stateNode = r, aa = t, R = lm(r.firstChild), sa = !1, i = !0)), i || la(t)), Ne(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, pp(i, a) ? r = null : o !== null && pp(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = Qo(e, t, ts, null, null, n), sh._currentValue = i), Wc(e, t), Pc(e, t, r, n), t.child;
			case 6: return e === null && z && ((e = n = R) && (n = im(n, t.pendingProps, sa), n === null ? e = !1 : (t.stateNode = n, aa = t, R = null, e = !0)), e || la(t)), null;
			case 13: return Qc(e, t, n);
			case 4: return je(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = uo(t, null, r, n) : Pc(e, t, r, n), t.child;
			case 11: return Fc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Wc(e, t), Pc(e, t, r, n), t.child;
			case 8:
			case 12: return Pc(e, t, t.pendingProps.children, n), t.child;
			case 10: return cl(e, t, n);
			case 9: return i = t.type._context, r = t.pendingProps.children, Ta(t), i = Ea(i), r = r(i), t.flags |= 1, Pc(e, t, r, n), t.child;
			case 14: return Ic(e, t, t.type, t.pendingProps, n);
			case 15: return Lc(e, t, t.type, t.pendingProps, n);
			case 19: return sl(e, t, n);
			case 31: return Uc(e, t, n);
			case 22: return Rc(e, t, n, t.pendingProps);
			case 24: return Ta(t), r = Ea(Ma), e === null ? (i = Ka(), i === null && (i = q, a = Na(), i.pooledCache = a, a.refCount++, a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
				parent: r,
				cache: i
			}, mo(t), ya(t, Ma, i)) : ((e.lanes & n) !== 0 && (ho(e, t), So(t, null, null, n), xo()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, ya(t, Ma, r), r !== i.cache && Sa(t, [Ma], n, !0)) : (i = {
				parent: r,
				cache: r
			}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), ya(t, Ma, r))), Pc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : z && na(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Wc(e, t), Pc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(s(156, t.tag));
	}
	function pl(e) {
		e.flags |= 4;
	}
	function ml(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Jm(t, r) : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Ud()) e.flags |= 8192;
				else throw no = Qa, Xa;
			}
		} else e.flags &= -16777217;
	}
	function hl(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Ym(t)) {
			if (Ud()) e.flags |= 8192;
			else throw no = Qa, Xa;
		}
	}
	function gl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : ft(), e.lanes |= t, ud |= t);
	}
	function _l(e, t) {
		if (!z) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function W(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function vl(e, t, n) {
		var r = t.pendingProps;
		switch (ra(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return W(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), ba(Ma), Me(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (fa(t) ? pl(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ma())), W(t), null;
			case 26:
				var i = t.type, a = t.memoizedState;
				return e === null ? (pl(t), a === null ? (W(t), ml(t, i, null, r, n)) : (W(t), hl(t, a))) : a ? a === e.memoizedState ? (W(t), t.flags &= -16777217) : (pl(t), W(t), hl(t, a)) : (e = e.memoizedProps, e !== r && pl(t), W(t), ml(t, i, e, r, n)), null;
			case 27:
				if (Pe(t), n = ke.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(s(166));
						return W(t), t.subtreeFlags &= -33554433, null;
					}
					e = Oe.current, fa(t) ? ua(t, e) : (e = hm(i, r, n), t.stateNode = e, pl(t));
				}
				return W(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Pe(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(s(166));
						return W(t), t.subtreeFlags &= -33554433, null;
					}
					if (a = Oe.current, fa(t)) ua(t, a);
					else {
						var o = lp(ke.current);
						switch (a) {
							case 1:
								a = o.createElementNS("http://www.w3.org/2000/svg", i);
								break;
							case 2:
								a = o.createElementNS("http://www.w3.org/1998/Math/MathML", i);
								break;
							default: switch (i) {
								case "svg":
									a = o.createElementNS("http://www.w3.org/2000/svg", i);
									break;
								case "math":
									a = o.createElementNS("http://www.w3.org/1998/Math/MathML", i);
									break;
								case "script":
									a = o.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild);
									break;
								case "select":
									a = typeof r.is == "string" ? o.createElement("select", { is: r.is }) : o.createElement("select"), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
									break;
								default: a = typeof r.is == "string" ? o.createElement(i, { is: r.is }) : o.createElement(i);
							}
						}
						a[wt] = t, a[Tt] = r;
						e: for (o = t.child; o !== null;) {
							if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
							else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
								o.child.return = o, o = o.child;
								continue;
							}
							if (o === t) break;
							for (; o.sibling === null;) {
								if (o.return === null || o.return === t) break e;
								o = o.return;
							}
							o.sibling.return = o.return, o = o.sibling;
						}
						switch (t.stateNode = a, np(a, i, r), i) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && pl(t);
					}
				}
				return W(t), t.subtreeFlags &= -33554433, ml(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
					if (e = ke.current, fa(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, i = aa, i !== null) switch (i.tag) {
							case 27:
							case 5: r = i.memoizedProps;
						}
						e[wt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || ep(e.nodeValue, n)), e || la(t, !0);
					} else e = lp(e).createTextNode(r), e[wt] = t, t.stateNode = e;
				}
				return W(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = fa(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(s(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(557));
							e[wt] = t;
						} else pa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						W(t), e = !1;
					} else n = ma(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Io(t), t) : (Io(t), null);
					if (t.flags & 128) throw Error(s(558));
				}
				return W(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (i = fa(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!i) throw Error(s(318));
							if (i = t.memoizedState, i = i === null ? null : i.dehydrated, !i) throw Error(s(317));
							i[wt] = t;
						} else pa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						W(t), i = !1;
					} else i = ma(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
					if (!i) return t.flags & 256 ? (Io(t), t) : (Io(t), null);
				}
				return Io(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), gl(t, t.updateQueue), W(t), null);
			case 4: return Me(), e === null && Wf(t.stateNode.containerInfo), t.flags |= 67108864, W(t), null;
			case 10: return ba(t.type), W(t), null;
			case 19:
				if (zo(t), r = t.memoizedState, r === null) return W(t), null;
				if (i = !!(t.flags & 128), a = r.rendering, a === null) {
					if (i) _l(r, !1);
					else {
						if (ad !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (a = Bo(e), a !== null) {
								for (t.flags |= 128, _l(r, !1), e = a.updateQueue, t.updateQueue = e, gl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Li(n, e), n = n.sibling;
								return Ro(t, Lo.current & 1 | 2), z && ea(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && F() > gd && (t.flags |= 128, i = !0, _l(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!i) {
						if (e = Bo(a), e !== null) {
							if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, gl(t, e), _l(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !a.alternate && !z) return W(t), null;
						} else 2 * F() - r.renderingStartTime > gd && n !== 536870912 && (t.flags |= 128, i = !0, _l(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (a.sibling = t.child, t.child = a) : (e = r.last, e === null ? t.child = a : e.sibling = a, r.last = a);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = F(), e.sibling = null, a = Lo.current, a = i ? a & 1 | 2 : a & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || z ? Ro(t, a) : (n = a, A(Ao, t), A(Lo, n), jo === null && (jo = t)), z && ea(t, r.treeForkCount), e;
				}
				return W(t), null;
			case 22:
			case 23: return Io(t), ko(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (W(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : W(t), n = t.updateQueue, n !== null && gl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && De(Ga), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), ba(Ma), W(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, W(t), null;
		}
		throw Error(s(156, t.tag));
	}
	function yl(e, t) {
		switch (ra(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return ba(Ma), Me(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Pe(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Io(t), t.alternate === null) throw Error(s(340));
					pa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Io(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(s(340));
					pa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return zo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Me(), null;
			case 10: return ba(t.type), null;
			case 22:
			case 23: return Io(t), ko(), e !== null && De(Ga), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return ba(Ma), null;
			default: return null;
		}
	}
	function bl(e, t) {
		switch (ra(t), t.tag) {
			case 3:
				ba(Ma), Me();
				break;
			case 26:
			case 27:
			case 5:
				Pe(t);
				break;
			case 4:
				Me();
				break;
			case 31:
				t.memoizedState !== null && Io(t);
				break;
			case 13:
				Io(t);
				break;
			case 19:
				zo(t);
				break;
			case 10:
				ba(t.type);
				break;
			case 22:
			case 23:
				Io(t), ko(), e !== null && De(Ga);
				break;
			case 24: ba(Ma);
		}
	}
	function xl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Sl(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Cl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				wo(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function wl(e, t, n) {
		n.props = Sc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function Tl(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = yi(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Fp(e);
							h(e.child, !1, Qp, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function El(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function Dl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
	}
	function Ol(e) {
		for (var t = e.return; t !== null && (jl(t) && em(e.stateNode, t.stateNode), !Al(t));) t = t.return;
	}
	function kl(e) {
		for (var t = e.return; t !== null && (jl(t) && tm(e.stateNode, t.stateNode), !Al(t));) t = t.return;
	}
	function Al(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function jl(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Ml(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Nl(e, t, n) {
		try {
			var r = e.stateNode;
			ip(r, e.type, n, t), r[Tt] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Pl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Sp(e.type) || e.tag === 4;
	}
	function Fl(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Pl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Sp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Il(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = bn)), Dl(e, r), L = !0;
		else if (i !== 4 && (i === 27 && (Dl(e, r), r = null, Sp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Il(e, t, n, r), e = e.sibling; e !== null;) Il(e, t, n, r), e = e.sibling;
	}
	function Ll(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Dl(e, r), L = !0;
		else if (i !== 4 && (i === 27 && (Dl(e, r), r = null, Sp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Ll(e, t, n, r), e = e.sibling; e !== null;) Ll(e, t, n, r), e = e.sibling;
	}
	function Rl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			np(t, r, n), t[wt] = e, t[Tt] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var zl = !1, Bl = null;
	function Vl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (zl = !0);
	}
	var Hl = null;
	function Ul() {
		var e = Hl;
		return Hl = null, e;
	}
	var Wl = 0;
	function Gl(e, t, n, r, i) {
		return Wl = 0, Kl(e.child, t, n, r, i);
	}
	function Kl(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Op(o);
					r.push(s), s.view && (a = !0);
				} else a || Op(o).view && (a = !0);
				zl = !0, Tp(o, Wl === 0 ? t : t + "_" + Wl, n), Wl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Kl(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function ql(e, t) {
		for (; e !== null;) e.tag === 5 ? Ep(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || ql(e.child, t), e = e.sibling;
	}
	function Jl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Jl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(s(544));
				var n = t.name;
				t = xi(t.default, t.share), t !== "none" && (Gl(e, n, t, null, !1) || ql(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Yl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = yi(r, n), a = xi(r.default, n.paired ? r.share : r.enter);
			a === "none" ? Jl(e) : Gl(e, i, a, null, !1) ? (Jl(e), n.paired || t || Nd(e, r.onEnter)) : ql(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Yl(e, t), e = e.sibling;
		else Jl(e);
	}
	function Xl(e) {
		if (Bl !== null && Bl.size !== 0) {
			var t = Bl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = xi(n.default, n.share);
								if (a !== "none" && (Gl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Nd(e, n.onShare)) : ql(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Xl(e);
				}
				e = e.sibling;
			}
		}
	}
	function Zl(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = yi(t, e.stateNode), r = Bl === null ? void 0 : Bl.get(n), i = xi(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Gl(e, n, i, null, !1) ? r === void 0 ? Nd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Bl.delete(n), Nd(e, t.onShare)) : ql(e.child, !1)), Bl !== null && Xl(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Zl(e), e = e.sibling;
		else Bl !== null && Xl(e);
	}
	function Ql(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = yi(t, e.stateNode);
				t = xi(t.default, t.update), e.flags &= -5, t !== "none" && Gl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && Ql(e);
			e = e.sibling;
		}
	}
	function $l(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, ql(e.child, !1));
				}
				$l(e);
			}
			e = e.sibling;
		}
	}
	function eu(e) {
		if (e.tag === 30) e.stateNode.paired = null, ql(e.child, !1), $l(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) eu(e), e = e.sibling;
		else $l(e);
	}
	function tu(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? ql(e.child, !1) : e.subtreeFlags & 33554432 && tu(e), e = e.sibling;
	}
	function nu(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Wl < a.length) {
					var l = a[Wl], u = Op(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && Tp(c, Wl === 0 ? n : n + "_" + Wl, i), s && e.flags & 4 || (Hl === null && (Hl = []), Hl.push(c, Wl === 0 ? r : r + "_" + Wl, t.memoizedProps)), Wl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : nu(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function ru(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = yi(n, r), a = xi(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(kp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Wl = 0, i = nu(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Nd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && ru(e, t);
			e = e.sibling;
		}
	}
	var iu = !1, G = !1, au = !1, ou = !1, su = typeof WeakSet == "function" ? WeakSet : Set, cu = null, lu = !1, uu = !1, du = !1, fu = !1;
	function pu(e, t, n) {
		if (e = e.containerInfo, sp = gh, e = Yr(e), Xr(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (cp = {
			focusedElem: e,
			selectionRange: r
		}, gh = !1, n = (n & 335544064) === n, cu = t, t = n ? 9270 : 1024; cu !== null;) {
			if (e = cu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Zl(r[a]);
			if (e.alternate === null && e.flags & 2) n && Vl(e), mu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Zl(r), mu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Vl(e), mu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, cu = r) : (n && Ql(e), mu(n));
			}
		}
		Bl = null;
	}
	function mu(e) {
		for (; cu !== null;) {
			var t = cu, n = e, r = t.alternate, i = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (i & 1024 && r !== null) {
						n = void 0, i = r.memoizedProps, r = r.memoizedState;
						var a = t.stateNode;
						try {
							var o = Sc(t.type, i);
							n = a.getSnapshotBeforeUpdate(o, r), a.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (i & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) nm(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								nm(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = yi(r.memoizedProps, r.stateNode), i = t.memoizedProps, i = xi(i.default, i.update), i !== "none" && Gl(r, n, i, r.memoizedState = [], !0));
					break;
				default: if (i & 1024) throw Error(s(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, cu = r;
				break;
			}
			cu = t.return;
		}
	}
	function hu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Fu(e, n), r & 4 && xl(5, n);
				break;
			case 1:
				if (Fu(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = Sc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && Cl(n), r & 512 && Tl(n, n.return);
				break;
			case 3:
				if (Fu(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						wo(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Rl(n);
			case 26:
			case 5:
				Fu(e, n), t === null && r & 4 && Ml(n), r & 512 && Tl(n, n.return);
				break;
			case 12:
				Fu(e, n);
				break;
			case 31:
				Fu(e, n), r & 4 && wu(e, n);
				break;
			case 13:
				Fu(e, n), r & 4 && Tu(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = _f.bind(null, n), cm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || iu, !r) {
					var a = t !== null && t.memoizedState !== null || G;
					t = iu, i = G, iu = r, (G = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Lu(e, n, r)) : Fu(e, n), iu = t, G = i;
				}
				break;
			case 30:
				Fu(e, n), r & 512 && Tl(n, n.return);
				break;
			case 7: r & 512 && Tl(n, n.return);
			default: Fu(e, n);
		}
	}
	function gu(e, t) {
		for (e = e.child; e !== null;) _u(e, t), e = e.sibling;
	}
	function _u(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					Z(e, e.return, t);
				}
				vu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, L = !0;
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? wp(s, !0) : wp(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && gu(e, t);
				break;
			default: gu(e, t);
		}
	}
	function vu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						_u(n, r);
						break e;
					case 22:
						n.memoizedState === null && vu(n, r);
						break e;
					default: vu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function yu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, yu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Nt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var bu = null, xu = !1;
	function Su(e, t, n) {
		for (n = n.child; n !== null;) Cu(e, t, n), n = n.sibling;
	}
	function Cu(e, t, n) {
		if (Qe && typeof Qe.onCommitFiberUnmount == "function") try {
			Qe.onCommitFiberUnmount(Ze, n);
		} catch {}
		switch (n.tag) {
			case 26:
				G || El(n, t), Su(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !G && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				G || El(n, t), kl(n);
				var r = bu, i = xu;
				Sp(n.type) && (bu = n.stateNode, xu = !1), Su(e, t, n), gm(n.stateNode, n.type, n.memoizedProps), bu = r, xu = i;
				break;
			case 5: G || El(n, t), kl(n);
			case 6:
				if (n.tag === 6 && kl(n), r = bu, i = xu, bu = null, Su(e, t, n), bu = r, xu = i, bu !== null) {
					if (xu) try {
						(bu.nodeType === 9 ? bu.body : bu.nodeName === "HTML" ? bu.ownerDocument.body : bu).removeChild(n.stateNode), L = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						bu.removeChild(n.stateNode), L = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				bu !== null && (xu ? (e = bu, Cp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Hh(e)) : Cp(bu, n.stateNode));
				break;
			case 4:
				r = bu, i = xu, bu = n.stateNode.containerInfo, xu = !0, Su(e, t, n), bu = r, xu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Sl(2, n, t), G || Sl(4, n, t), Su(e, t, n);
				break;
			case 1:
				G || (El(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && wl(n, t, r)), Su(e, t, n);
				break;
			case 21:
				Su(e, t, n);
				break;
			case 22:
				G = (r = G) || n.memoizedState !== null, Su(e, t, n), G = r;
				break;
			case 30:
				El(n, t), Su(e, t, n);
				break;
			case 7:
				G || El(n, t), Su(e, t, n);
				break;
			default: Su(e, t, n);
		}
	}
	function wu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Hh(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function Tu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Hh(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Eu(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new su()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new su()), t;
			default: throw Error(s(435, e.tag));
		}
	}
	function Du(e, t) {
		var n = Eu(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = vf.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Ou(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var i = 0; i < r.length; i++) {
			var a = r[i], o = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Sp(l.type)) {
							bu = l.stateNode, xu = !1;
							break e;
						}
						break;
					case 5:
						bu = l.stateNode, xu = !1;
						break e;
					case 3:
					case 4:
						bu = l.stateNode.containerInfo, xu = !0;
						break e;
				}
				l = l.return;
			}
			if (bu === null) throw Error(s(160));
			Cu(o, c, a), bu = null, xu = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Au(t, e, n), t = t.sibling;
	}
	var ku = null;
	function Au(e, t, n) {
		var r = e.alternate, i = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (i & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var a = 0; a < r.length; a++) {
					var o = r[a];
					o.ref.impl = o.nextImpl;
				}
				Ou(t, e, n), ju(e), i & 4 && (Sl(3, e, e.return), xl(3, e), Sl(5, e, e.return));
				break;
			case 1:
				Ou(t, e, n), ju(e), i & 512 && (G || r === null || El(r, r.return)), i & 64 && iu && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (a = ku, Ou(t, e, n), ju(e), i & 512 && (G || r === null || El(r, r.return)), i & 4) {
					if (i = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (iu) e.stateNode = fp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, i = a.ownerDocument || a;
										t: switch (t) {
											case "title":
												r = i.getElementsByTagName("title")[0], (!r || r[jt] || r[wt] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = i.createElement(t), i.head.insertBefore(r, i.querySelector("head > title"))), np(r, t, n), r[wt] = e, Rt(r), t = r;
												break e;
											case "link":
												if (a = Gm("link", "href", i).get(t + (n.href || ""))) {
													for (o = 0; o < a.length; o++) if (r = a[o], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														a.splice(o, 1);
														break t;
													}
												}
												r = i.createElement(t), np(r, t, n), i.head.appendChild(r);
												break;
											case "meta":
												if (a = Gm("meta", "content", i).get(t + (n.content || ""))) {
													for (o = 0; o < a.length; o++) if (r = a[o], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														a.splice(o, 1);
														break t;
													}
												}
												r = i.createElement(t), np(r, t, n), i.head.appendChild(r);
												break;
											default: throw Error(s(468, t));
										}
										r[wt] = e, Rt(r), t = r;
									}
									e.stateNode = t;
								}
							} else iu || Km(a, e.type, e.stateNode);
						} else e.stateNode = Bm(a, n, e.memoizedProps);
					} else i === n ? n === null && e.stateNode !== null && Nl(e, e.memoizedProps, r.memoizedProps) : (i === null ? (t = r.stateNode, t === null || G || t.parentNode.removeChild(t)) : i.count--, n === null ? iu || Km(a, e.type, e.stateNode) : Bm(a, n, e.memoizedProps));
				}
				break;
			case 27:
				Ou(t, e, n), ju(e), i & 512 && (G || r === null || El(r, r.return)), r !== null && i & 4 && Nl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (a = au, au = !1, Ou(t, e, n), au = a, ju(e), i & 512 && (G || r === null || El(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						fn(t, ""), L = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				i & 4 && e.stateNode != null && (t = e.memoizedProps, Nl(e, t, r === null ? t : r.memoizedProps)), i & 1024 && (ou = !0);
				break;
			case 6:
				if (Ou(t, e, n), ju(e), i & 4) {
					if (e.stateNode === null) throw Error(s(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, L = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (L = !1, Wm = null, a = ku, ku = bm(t.containerInfo), Ou(t, e, n), ku = a, ju(e), i & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Hh(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				ou && (ou = !1, Mu(e)), L = !1;
				break;
			case 4:
				i = au, au = iu, r = Jt(), a = ku, ku = bm(e.stateNode.containerInfo), Ou(t, e, n), ju(e), ku = a, L && uu && (du = !0), L = r, au = i;
				break;
			case 12:
				Ou(t, e, n), ju(e);
				break;
			case 31:
				Ou(t, e, n), ju(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
				break;
			case 13:
				Ou(t, e, n), ju(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (md = F()), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
				break;
			case 22:
				a = e.memoizedState !== null, o = r !== null && r.memoizedState !== null;
				var c = iu, l = G, u = au;
				iu = c || a, au = u || a, G = l || o, Ou(t, e, n), G = l, au = u, iu = c, ju(e), i & 8192 && (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, !a || r === null || o || iu || G || (t = o || G, n = iu, r = G, iu = a || iu, G = t, Iu(e, 2), iu = n, G = r), !a && au || gu(e, a)), i & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Du(e, n))));
				break;
			case 19:
				Ou(t, e, n), ju(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
				break;
			case 30:
				i & 512 && (G || r === null || El(r, r.return)), i = Jt(), a = uu, o = (n & 335544064) === n, c = e.memoizedProps, uu = o && xi(c.default, c.update) !== "none", Ou(t, e, n), ju(e), o && r !== null && L && (e.flags |= 4), uu = a, L = i;
				break;
			case 21: break;
			case 7: i & 512 && (G || r === null || El(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Ou(t, e, n), ju(e);
		}
	}
	function ju(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Pl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var i = e.return; i !== null;) {
					if (jl(i)) {
						var a = i.stateNode;
						r === null ? r = [a] : r.push(a);
					}
					if (Al(i)) break;
					i = i.return;
				}
				var o = r;
				if (n == null) throw Error(s(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Ll(e, Fl(e), c, o);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (fn(l, ""), n.flags &= -33), Ll(e, Fl(e), l, o);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Il(e, Fl(e), u, o);
						break;
					default: throw Error(s(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Mu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Mu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, gh = !0, t.reset(), gh = !1), e = e.sibling;
		}
	}
	function Nu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Pu(t, e), t = t.sibling;
		else ru(t, !1);
	}
	function Pu(e, t) {
		var n = e.alternate;
		if (n === null) Yl(e, !1);
		else switch (e.tag) {
			case 3:
				if (fu = lu = !1, Ul(), Nu(t, e), !lu && !du) {
					if (e = Hl, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Ep(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), fu = !0;
				}
				Hl = null;
				break;
			case 5:
				Nu(t, e);
				break;
			case 4:
				r = lu, lu = !1, Nu(t, e), lu && (du = !0), lu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Nu(t, e) : Yl(e, !1));
				break;
			case 30:
				r = lu, i = Ul(), lu = !1, Nu(t, e), lu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = yi(a, o), o = yi(n.memoizedProps, o);
				var s = xi(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Wl = 0, t = nu(e, n, t, o, s, a, !0), Wl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Nd(e, e.memoizedProps.onUpdate), Hl = i) : i !== null && (i.push.apply(i, Hl), Hl = i), lu = e.flags & 32 ? !0 : r;
				break;
			default: Nu(t, e);
		}
	}
	function Fu(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) hu(e, t.alternate, t), t = t.sibling;
	}
	function Iu(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Sl(4, n, n.return), Iu(n, r);
					break;
				case 1:
					El(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && wl(n, n.return, i), Iu(n, r);
					break;
				case 27: r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					El(n, n.return), n.tag !== 5 && n.tag !== 27 || kl(n), Iu(n, r);
					break;
				case 6:
					kl(n);
					break;
				case 26:
					El(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || G || i.parentNode.removeChild(i), Iu(n, r);
					break;
				case 22:
					n.memoizedState === null && Iu(n, r);
					break;
				case 30:
					El(n, n.return), Iu(n, r);
					break;
				case 7: El(n, n.return);
				default: Iu(n, r);
			}
			e = e.sibling;
		}
	}
	function Lu(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Lu(i, a, n), xl(4, a);
					break;
				case 1:
					if (Lu(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) Co(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && Cl(a), Tl(a, a.return);
					break;
				case 27: n & 2 && Rl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Ol(a), Lu(i, a, n), s && r === null && o & 4 && Ml(a), Tl(a, a.return);
					break;
				case 6:
					Ol(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || iu || Km(bm(c.ownerDocument), a.type, c), Lu(i, a, n), s && r === null && o & 4 && Ml(a), Tl(a, a.return);
					break;
				case 12:
					Lu(i, a, n);
					break;
				case 31:
					Lu(i, a, n), s && o & 4 && wu(i, a);
					break;
				case 13:
					Lu(i, a, n), s && o & 4 && Tu(i, a);
					break;
				case 22:
					a.memoizedState === null && Lu(i, a, n), Tl(a, a.return);
					break;
				case 30:
					Lu(i, a, n), Tl(a, a.return);
					break;
				case 7: Tl(a, a.return);
				default: Lu(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Ru(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Pa(n));
	}
	function zu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Pa(e));
	}
	function Bu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Vu(e, t, n, r), t = t.sibling;
		else i && tu(t);
	}
	function Vu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && eu(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Bu(e, t, n, r), a & 2048 && xl(9, t);
				break;
			case 1:
				Bu(e, t, n, r);
				break;
			case 3:
				Bu(e, t, n, r), i && fu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Pa(a)));
				break;
			case 12:
				if (a & 2048) {
					Bu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else Bu(e, t, n, r);
				break;
			case 31:
			case 13:
				Bu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && eu(t), o._visibility & 2 ? Bu(e, t, n, r) : (o._visibility |= 2, Hu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && eu(s), o._visibility & 2 ? Bu(e, t, n, r) : Uu(e, t)), a & 2048 && Ru(s, t);
				break;
			case 24:
				Bu(e, t, n, r), a & 2048 && zu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (ql(a.child, !0), ql(t.child, !0))), Bu(e, t, n, r);
				break;
			default: Bu(e, t, n, r);
		}
	}
	function Hu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Hu(a, o, s, c, i), xl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Hu(a, o, s, c, i)) : u._visibility & 2 ? Hu(a, o, s, c, i) : Uu(a, o), i && l & 2048 && Ru(o.alternate, o);
					break;
				case 24:
					Hu(a, o, s, c, i), i && l & 2048 && zu(o.alternate, o);
					break;
				default: Hu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Uu(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Uu(n, r), i & 2048 && Ru(r.alternate, r);
					break;
				case 24:
					Uu(n, r), i & 2048 && zu(r.alternate, r);
					break;
				default: Uu(n, r);
			}
			t = t.sibling;
		}
	}
	var Wu = 8192;
	function Gu(e, t, n) {
		if (e.subtreeFlags & Wu) for (e = e.child; e !== null;) Ku(e, t, n), e = e.sibling;
	}
	function Ku(e, t, n) {
		switch (e.tag) {
			case 26:
				Gu(e, t, n), e.flags & Wu && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Zm(n, e)) : Qm(n, ku, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Gu(e, t, n), e.flags & Wu && (e = e.stateNode, (t & 335544128) === t && Zm(n, e));
				break;
			case 3:
			case 4:
				var r = ku;
				ku = bm(e.stateNode.containerInfo), Gu(e, t, n), ku = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Wu, Wu = 16777216, Gu(e, t, n), Wu = r) : Gu(e, t, n));
				break;
			case 30:
				if ((e.flags & Wu) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Bl === null && (Bl = /* @__PURE__ */ new Map()), Bl.set(r, i);
				}
				Gu(e, t, n);
				break;
			default: Gu(e, t, n);
		}
	}
	function qu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Ju(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				cu = r, Zu(r, e);
			}
			qu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Yu(e), e = e.sibling;
	}
	function Yu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Ju(e), e.flags & 2048 && Sl(9, e, e.return);
				break;
			case 3:
			case 12:
				Ju(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Xu(e)) : Ju(e);
				break;
			default: Ju(e);
		}
	}
	function Xu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				cu = r, Zu(r, e);
			}
			qu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Sl(8, t, t.return), Xu(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Xu(t));
					break;
				default: Xu(t);
			}
			e = e.sibling;
		}
	}
	function Zu(e, t) {
		for (; cu !== null;) {
			var n = cu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Sl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Pa(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, cu = r;
			else for (n = e; cu !== null;) {
				r = cu;
				var i = r.sibling, a = r.return;
				if (yu(r), r === n) {
					cu = null;
					break;
				}
				if (i !== null) {
					i.return = a, cu = i;
					break;
				}
				cu = a;
			}
		}
	}
	var Qu = {
		getCacheForType: function(e) {
			var t = Ea(Ma), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Ea(Ma).controller.signal;
		}
	}, $u = typeof WeakMap == "function" ? WeakMap : Map, K = 0, q = null, J = null, Y = 0, X = 0, ed = null, td = !1, nd = !1, rd = !1, id = 0, ad = 0, od = 0, sd = 0, cd = 0, ld = 0, ud = 0, dd = null, fd = null, pd = !1, md = 0, hd = 0, gd = 1e400, _d = null, vd = null, yd = 0, bd = null, xd = null, Sd = 0, Cd = 0, wd = null, Td = null, Ed = null, Dd = null, Od = null, kd = 0, Ad = null;
	function jd() {
		return K & 2 && Y !== 0 ? Y & -Y : O.T === null ? xt() : Pf();
	}
	function Md() {
		if (ld === 0) {
			if (!(Y & 536870912) || z) {
				var e = at;
				at <<= 1, !(at & 3932160) && (at = 262144), ld = e;
			} else ld = 536870912;
		}
		return e = Ao.current, e !== null && (e.flags |= 32), ld;
	}
	function Nd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Pp(yi(e.memoizedProps, n))), Dd === null && (Dd = []), Dd.push(t.bind(null, r));
		}
	}
	function Pd(e, t, n) {
		(e === q && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (Vd(e, 0), Rd(e, Y, ld, !1)), mt(e, n), K & 2 && e === q || (e === q && (!(K & 2) && (sd |= n), ad === 4 && Rd(e, Y, ld, !1)), Ef(e));
	}
	function Fd(e, t, n) {
		if (K & 6) throw Error(s(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || lt(e, t), i = r ? Yd(e, t) : qd(e, t, !0), a = r;
		do {
			if (i === 0) {
				nd && !r && Rd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, a && !Ld(n)) i = qd(e, t, !1), a = !1;
			else {
				if (i === 2) {
					if (a = t, e.errorRecoveryDisabledLanes & a) var o = 0;
					else o = e.pendingLanes & -536870913, o = o === 0 ? o & 536870912 ? 536870912 : 0 : o;
					if (o !== 0) {
						t = o;
						e: {
							var c = e;
							i = dd;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Vd(c, o).flags |= 256), o = qd(c, o, !1), o !== 2 && o !== 6) {
								if (rd && !l) {
									c.errorRecoveryDisabledLanes |= a, sd |= a, i = 4;
									break e;
								}
								a = fd, fd = i, a !== null && (fd === null ? fd = a : fd.push.apply(fd, a));
							}
							i = o;
						}
						if (a = !1, i !== 2) continue;
					}
				}
				if (i === 1) {
					Vd(e, 0), Rd(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, a = i, a) {
						case 0:
						case 1: throw Error(s(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Rd(r, t, ld, !td);
							break e;
						case 2:
							fd = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(s(329));
					}
					if ((t & 62914560) === t && (i = md + 300 - F(), 10 < i)) {
						if (Rd(r, t, ld, !td), ct(r, 0, !0) !== 0) break e;
						Sd = t, r.timeoutHandle = gp(Id.bind(null, r, n, fd, _d, pd, t, ld, sd, ud, td, a, "Throttled", -0, 0), i);
						break e;
					}
					Id(r, n, fd, _d, pd, t, ld, sd, ud, td, a, null, -0, 0);
				}
				break;
			}
		} while (1);
		Ef(e);
	}
	function Id(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: bn
		}, Bl = null, Ku(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = nh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? md - F() : (a & 4194048) === a ? hd - F() : 0, m = eh(d, m), m !== null) ? (Sd = a, e.cancelPendingCommit = m(nf.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Rd(e, a, o, !l)) : nf(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Ld(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Ur(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function Rd(e, t, n, r) {
		t = ut(e, t), t &= ~cd, t &= ~sd, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - et(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && gt(e, n, t);
	}
	function zd() {
		return K & 6 ? !0 : (Df(0, !1), !1);
	}
	function Bd() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, va = _a = null, is(e), io = null, ao = 0, e = J;
			for (; e !== null;) bl(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function Vd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, _p(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Sd = 0, Bd(), q = e, J = n = Ii(e.current, null), Y = t, X = 0, ed = null, td = !1, nd = lt(e, t), rd = !1, ud = ld = cd = sd = od = ad = 0, fd = dd = null, pd = !1, id = ut(e, t), Ei(), n;
	}
	function Hd(e, t) {
		H = null, O.H = mc, t === Ya || t === Za ? (t = ro(), X = 3) : t === Xa ? (t = ro(), X = 4) : X = t === Mc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, ed = t, J === null && (ad = 1, Ec(e, Wi(t, e.current)));
	}
	function Ud() {
		var e = Ao.current;
		return e === null ? !0 : (Y & 4194048) === Y ? jo === null : (Y & 62914560) === Y || Y & 536870912 ? e === jo : !1;
	}
	function Wd() {
		var e = O.H;
		return O.H = mc, e === null ? mc : e;
	}
	function Gd() {
		var e = O.A;
		return O.A = Qu, e;
	}
	function Kd() {
		ad = 4, td || (Y & 4194048) !== Y && Ao.current !== null || (nd = !0), !(od & 0x7ffffff) && !(sd & 0x7ffffff) || q === null || Rd(q, Y, ld, !1);
	}
	function qd(e, t, n) {
		var r = K;
		K |= 2;
		var i = Wd(), a = Gd();
		(q !== e || Y !== t) && (_d = null, Vd(e, t)), t = !1;
		var o = ad;
		e: do
			try {
				if (X !== 0 && J !== null) {
					var s = J, c = ed;
					switch (X) {
						case 8:
							Bd(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							Ao.current === null && (t = !0);
							var l = X;
							if (X = 0, ed = null, $d(e, s, c, l), n && nd) {
								o = 0;
								break e;
							}
							break;
						default: l = X, X = 0, ed = null, $d(e, s, c, l);
					}
				}
				Jd(), o = ad;
				break;
			} catch (t) {
				Hd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, va = _a = null, K = r, O.H = i, O.A = a, J === null && (q = null, Y = 0, Ei()), o;
	}
	function Jd() {
		for (; J !== null;) Zd(J);
	}
	function Yd(e, t) {
		var n = K;
		K |= 2;
		var r = Wd(), i = Gd();
		q !== e || Y !== t ? (_d = null, gd = F() + 500, Vd(e, t)) : nd = lt(e, t);
		e: do
			try {
				if (X !== 0 && J !== null) {
					t = J;
					var a = ed;
					t: switch (X) {
						case 1:
							X = 0, ed = null, $d(e, t, a, 1);
							break;
						case 2:
						case 9:
							if ($a(a)) {
								X = 0, ed = null, Qd(t);
								break;
							}
							t = function() {
								X !== 2 && X !== 9 || q !== e || (X = 7), Ef(e);
							}, a.then(t, t);
							break e;
						case 3:
							X = 7;
							break e;
						case 4:
							X = 5;
							break e;
						case 7:
							$a(a) ? (X = 0, ed = null, Qd(t)) : (X = 0, ed = null, $d(e, t, a, 7));
							break;
						case 5:
							var o = null;
							switch (J.tag) {
								case 26: o = J.memoizedState;
								case 5:
								case 27:
									var c = J;
									if (o ? Ym(o) : c.stateNode.complete) {
										X = 0, ed = null;
										var l = c.sibling;
										if (l !== null) J = l;
										else {
											var u = c.return;
											u === null ? J = null : (J = u, ef(u));
										}
										break t;
									}
							}
							X = 0, ed = null, $d(e, t, a, 5);
							break;
						case 6:
							X = 0, ed = null, $d(e, t, a, 6);
							break;
						case 8:
							Bd(), ad = 6;
							break e;
						default: throw Error(s(462));
					}
				}
				Xd();
				break;
			} catch (t) {
				Hd(e, t);
			}
		while (1);
		return va = _a = null, O.H = r, O.A = i, K = n, J === null ? (q = null, Y = 0, Ei(), ad) : 0;
	}
	function Xd() {
		for (; J !== null && !Ue();) Zd(J);
	}
	function Zd(e) {
		var t = fl(e.alternate, e, id);
		e.memoizedProps = e.pendingProps, t === null ? ef(e) : J = t;
	}
	function Qd(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Kc(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = Kc(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5:
				is(t);
				var r = t;
				r === aa && (z ? (da(r), r.tag === 5 && r.stateNode != null && (R = r.stateNode)) : (da(r), z = !0));
			default: bl(n, t), t = J = Li(t, id), t = fl(n, t, id);
		}
		e.memoizedProps = e.pendingProps, t === null ? ef(e) : J = t;
	}
	function $d(e, t, n, r) {
		va = _a = null, is(t), io = null, ao = 0;
		var i = t.return;
		try {
			if (jc(e, i, t, n, Y)) {
				ad = 1, Ec(e, Wi(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			ad = 1, Ec(e, Wi(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (z || r === 1 ? e = !0 : nd || Y & 536870912 ? e = !1 : (td = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Ao.current, r !== null && r.tag === 13 && (r.flags |= 16384))), tf(t, e)) : ef(t);
	}
	function ef(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				tf(t, td);
				return;
			}
			e = t.return;
			var n = vl(t.alternate, t, id);
			if (n !== null) {
				J = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				J = t;
				return;
			}
			J = t = e;
		} while (t !== null);
		ad === 0 && (ad = 5);
	}
	function tf(e, t) {
		do {
			var n = yl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, J = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				J = e;
				return;
			}
			J = e = n;
		} while (e !== null);
		ad = 6, J = null;
	}
	function nf(e, t, n, r, i, a, o, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			df();
		while (yd !== 0);
		if (K & 6) throw Error(s(327));
		if (t !== null) {
			if (t === e.current) throw Error(s(177));
			e === q && (J = q = null, Y = 0), xd = t, bd = e, Sd = n, wd = i, Td = r, rf(e, t, n, o, c, l, f);
		}
	}
	function rf(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (Cd = s, s |= Ti, ht(e, n, s, r, i, a), Dd = null, (n & 335544064) === n ? (Od = La(e), r = 10262) : (Od = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, yf(Ke, function() {
			return ff(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), zl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = O.T, O.T = null, i = k.p, k.p = 2, a = K, K |= 4;
			try {
				pu(e, t, n);
			} finally {
				K = a, k.p = i, O.T = r;
			}
		}
		yd = 1, zl ? Ed = Mp(o, e.containerInfo, Od, sf, cf, of, lf, ff, af, null, null) : (sf(), cf(), lf());
	}
	function af(e) {
		yd !== 0 && (0, bd.onRecoverableError)(e, { componentStack: null });
	}
	function of() {
		yd === 3 && (yd = 0, Pu(xd, bd), yd = 4);
	}
	function sf() {
		if (yd === 1) {
			yd = 0;
			var e = bd, t = xd, n = Sd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = O.T, O.T = null;
				var i = k.p;
				k.p = 2;
				var a = K;
				K |= 4;
				try {
					uu = du = !1, Au(t, e, n), n = cp;
					var o = Yr(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Jr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Xr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = qr(s, h), v = qr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					gh = !!sp, cp = sp = null;
				} finally {
					K = a, k.p = i, O.T = r;
				}
			}
			e.current = t, yd = 2;
		}
	}
	function cf() {
		if (yd === 2) {
			yd = 0;
			var e = bd, t = xd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = O.T, O.T = null;
				var r = k.p;
				k.p = 2;
				var i = K;
				K |= 4;
				try {
					hu(e, t.alternate, t);
				} finally {
					K = i, k.p = r, O.T = n;
				}
			}
			yd = 3;
		}
	}
	function lf() {
		if (yd === 4 || yd === 3) {
			yd = 0;
			var e = Ed;
			Ed = null, P();
			var t = bd, n = xd, r = Sd, i = Td, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? yd = 5 : (yd = 0, xd = bd = null, uf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (vd = null), bt(r), n = n.stateNode, Qe && typeof Qe.onCommitFiberRoot == "function") try {
				Qe.onCommitFiberRoot(Ze, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = O.T, a = k.p, k.p = 2, O.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					O.T = n, k.p = a;
				}
			}
			if (i = Dd, o = Od, Od = null, i !== null && (Dd = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			Sd & 3 && df(), Ef(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Ad ? kd++ : (kd = 0, Ad = t) : (kd = 0, Ad = null), Df(0, !1);
		}
	}
	function uf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Pa(t)));
	}
	function df() {
		return Ed !== null && (Ed.skipTransition(), Ed = null), sf(), cf(), lf(), ff();
	}
	function ff() {
		if (yd !== 5) return !1;
		var e = bd, t = Cd;
		Cd = 0;
		var n = bt(Sd), r = O.T, i = k.p;
		try {
			k.p = 32 > n ? 32 : n, O.T = null, n = wd, wd = null;
			var a = bd, o = Sd;
			if (yd = 0, xd = bd = null, Sd = 0, K & 6) throw Error(s(331));
			var c = K;
			if (K |= 4, Yu(a.current), Vu(a, a.current, o, n), K = c, Df(0, !1), Qe && typeof Qe.onPostCommitFiberRoot == "function") try {
				Qe.onPostCommitFiberRoot(Ze, a);
			} catch {}
			return !0;
		} finally {
			k.p = i, O.T = r, uf(e, t);
		}
	}
	function pf(e, t, n) {
		t = Wi(n, t), t = Oc(e.stateNode, t, 2), e = _o(e, t, 2), e !== null && (mt(e, 2), Ef(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) pf(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				pf(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (vd === null || !vd.has(r))) {
					e = Wi(n, e), n = kc(2), r = _o(t, n, 2), r !== null && (Ac(n, r, t, e), mt(r, 2), Ef(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function mf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new $u();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (rd = !0, i.add(n), e = hf.bind(null, e, t, n), t.then(e, e));
	}
	function hf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, q === e && (Y & n) === n && (ad === 4 || ad === 3 && (Y & 62914560) === Y && 300 > F() - md ? K & 2 ? cd |= n : Vd(e, 0) : cd |= n, ud === Y && (ud = 0)), Ef(e);
	}
	function gf(e, t) {
		t === 0 && (t = ft()), e = ki(e, t), e !== null && (mt(e, t), Ef(e));
	}
	function _f(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), gf(e, n);
	}
	function vf(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, i = e.memoizedState;
				i !== null && (n = i.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(s(314));
		}
		r !== null && r.delete(t), gf(e, n);
	}
	function yf(e, t) {
		return He(e, t);
	}
	var bf = null, xf = null, Sf = !1, Cf = !1, wf = !1, Tf = 0;
	function Ef(e) {
		e !== xf && e.next === null && (xf === null ? bf = xf = e : xf = xf.next = e), Cf = !0, Sf || (Sf = !0, Nf());
	}
	function Df(e, t) {
		if (!wf && Cf) {
			wf = !0;
			do
				for (var n = !1, r = bf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - et(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Mf(r, a));
						} else a = Y, a = ct(r, r === q ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || lt(r, a) || (n = !0, Mf(r, a));
					}
					r = r.next;
				}
			while (n);
			wf = !1;
		}
	}
	function Of() {
		kf();
	}
	function kf() {
		Cf = Sf = !1;
		var e = 0;
		Tf !== 0 && hp() && (e = Tf);
		for (var t = F(), n = null, r = bf; r !== null;) {
			var i = r.next, a = Af(r, t);
			a === 0 ? (r.next = null, n === null ? bf = i : n.next = i, i === null && (xf = n)) : (n = r, (e !== 0 || a & 3) && (Cf = !0)), r = i;
		}
		yd !== 0 && yd !== 5 || Df(e, !1), Tf !== 0 && (Tf = 0);
	}
	function Af(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - et(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = dt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = q, n = Y, n = ct(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && N(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || lt(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && N(r), bt(n)) {
				case 2:
				case 8:
					n = Ge;
					break;
				case 32:
					n = Ke;
					break;
				case 268435456:
					n = Je;
					break;
				default: n = Ke;
			}
			return r = jf.bind(null, e), n = He(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && N(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function jf(e, t) {
		if (yd !== 0 && yd !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (df() && e.callbackNode !== n) return null;
		var r = Y;
		return r = ct(e, e === q ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Fd(e, r, t), Af(e, F()), e.callbackNode != null && e.callbackNode === n ? jf.bind(null, e) : null);
	}
	function Mf(e, t) {
		if (df()) return null;
		Fd(e, t, !0);
	}
	function Nf() {
		bp(function() {
			K & 6 ? He(We, Of) : kf();
		});
	}
	function Pf() {
		if (Tf === 0) {
			var e = Ba;
			e === 0 && (e = it, it <<= 1, !(it & 261888) && (it = 256)), Tf = e;
		}
		return Tf;
	}
	function Ff(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : yn(e);
	}
	function If(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Ff((i[Tt] || null).action), o = r.submitter;
			o && (t = (t = o[Tt] || null) ? Ff(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Vn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Tf !== 0) {
								var e = new FormData(i, o);
								ec(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), ec(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var Lf = 0; Lf < gi.length; Lf++) {
		var Rf = gi[Lf];
		_i(Rf.toLowerCase(), "on" + (Rf[0].toUpperCase() + Rf.slice(1)));
	}
	_i(ci, "onAnimationEnd"), _i(li, "onAnimationIteration"), _i(ui, "onAnimationStart"), _i("dblclick", "onDoubleClick"), _i("focusin", "onFocus"), _i("focusout", "onBlur"), _i(di, "onTransitionRun"), _i(fi, "onTransitionStart"), _i(pi, "onTransitionCancel"), _i(mi, "onTransitionEnd"), Ut("onMouseEnter", ["mouseout", "mouseover"]), Ut("onMouseLeave", ["mouseout", "mouseover"]), Ut("onPointerEnter", ["pointerout", "pointerover"]), Ut("onPointerLeave", ["pointerout", "pointerover"]), Ht("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Ht("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Ht("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Ht("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Ht("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Ht("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var zf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Bf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(zf));
	function Vf(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Si(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Si(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[Dt];
		n === void 0 && (n = t[Dt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Gf(t, e, 2, !1), n.add(r));
	}
	function Hf(e, t, n) {
		var r = 0;
		t && (r |= 4), Gf(n, e, r, t);
	}
	var Uf = "_reactListening" + Math.random().toString(36).slice(2);
	function Wf(e) {
		if (!e[Uf]) {
			e[Uf] = !0, Bt.forEach(function(t) {
				t !== "selectionchange" && (Bf.has(t) || Hf(t, !1, e), Hf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Uf] || (t[Uf] = !0, Hf("selectionchange", !1, t));
		}
	}
	function Gf(e, t, n, r) {
		switch (Ch(t)) {
			case 2:
				var i = _h;
				break;
			case 8:
				i = vh;
				break;
			default: i = yh;
		}
		n = i.bind(null, t, n, e), i = void 0, !An || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Kf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var c = o.tag;
					if ((c === 3 || c === 4) && o.stateNode.containerInfo === i) return;
					o = o.return;
				}
				for (; s !== null;) {
					if (o = Pt(s), o === null) return;
					if (c = o.tag, c === 5 || c === 6 || c === 26 || c === 27) {
						r = a = o;
						continue e;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		Dn(function() {
			var r = a, i = Sn(n), o = [];
			e: {
				var s = hi.get(e);
				if (s !== void 0) {
					var c = Vn, u = e;
					switch (e) {
						case "keypress": if (In(n) === 0) break e;
						case "keydown":
						case "keyup":
							c = ar;
							break;
						case "focusin":
							u = "focus", c = Xn;
							break;
						case "focusout":
							u = "blur", c = Xn;
							break;
						case "beforeblur":
						case "afterblur":
							c = Xn;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							c = Jn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							c = Yn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							c = cr;
							break;
						case ci:
						case li:
						case ui:
							c = Zn;
							break;
						case mi:
							c = lr;
							break;
						case "scroll":
						case "scrollend":
							c = Un;
							break;
						case "wheel":
							c = ur;
							break;
						case "copy":
						case "cut":
						case "paste":
							c = Qn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							c = or;
							break;
						case "submit":
							c = sr;
							break;
						case "toggle":
						case "beforetoggle": c = dr;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? s === null ? null : s + "Capture" : s;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = On(m, p), g != null && d.push(qf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (s = new c(s, u, null, n, i), o.push({
						event: s,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (c = e === "mouseover" || e === "pointerover", s = e === "mouseout" || e === "pointerout", c && n !== xn && (u = n.relatedTarget || n.fromElement) && (Pt(u) || u[Et])) break e;
					(s || c) && (u = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, s ? (c = n.relatedTarget || n.toElement, s = r, c = c ? Pt(c) : null, c !== null && (f = l(c), d = c.tag, c !== f || d !== 5 && d !== 27 && d !== 6) && (c = null)) : (s = null, c = r), s !== c && (d = Jn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = or, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = s == null ? u : It(s), h = c == null ? u : It(c), u = new d(g, m + "leave", s, n, i), u.target = f, u.relatedTarget = h, g = null, Pt(i) === r && (d = new d(p, m + "enter", c, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = s && c ? ne(s, c, Yf) : null, s !== null && Xf(o, u, s, d, !1), c !== null && f !== null && Xf(o, f, c, d, !0)));
				}
				e: {
					if (s = r ? It(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === "select" || c === "input" && s.type === "file") var _ = jr;
					else if (Tr(s)) {
						if (Mr) _ = Vr;
						else {
							_ = zr;
							var v = Rr;
						}
					} else c = s.nodeName, !c || c.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && gn(r.elementType) && (_ = jr) : _ = Br;
					if (_ &&= _(e, r)) {
						Er(o, _, n, i);
						break e;
					}
					v && v(e, s, r);
				}
				switch (v = r ? It(r) : window, e) {
					case "focusin":
						(Tr(v) || v.contentEditable === "true") && (Qr = v, $r = r, ei = null);
						break;
					case "focusout":
						ei = $r = Qr = null;
						break;
					case "mousedown":
						ti = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						ti = !1, ni(o, n, i);
						break;
					case "selectionchange": if (Zr) break;
					case "keydown":
					case "keyup": ni(o, n, i);
				}
				var y;
				if (pr) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else xr ? yr(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (gr && n.locale !== "ko" && (xr || b !== "onCompositionStart" ? b === "onCompositionEnd" && xr && (y = Fn()) : (Mn = i, Nn = "value" in Mn ? Mn.value : Mn.textContent, xr = !0)), v = Jf(r, b), 0 < v.length && (b = new $n(b, e, null, n, i), o.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = br(n), y !== null && (b.data = y)))), (y = hr ? Sr(e, n) : Cr(e, n)) && (b = Jf(r, "onBeforeInput"), 0 < b.length && (v = new $n("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: v,
					listeners: b
				}), v.data = y)), If(o, e, r, n, i);
			}
			Vf(o, t);
		});
	}
	function qf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Jf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = On(e, n), i != null && r.unshift(qf(e, i, a)), i = On(e, t), i != null && r.push(qf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Yf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Xf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = On(n, a), l != null && o.unshift(qf(n, l, c))) : i || (l = On(n, a), l != null && o.push(qf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Zf = /\r\n?/g, Qf = /\u0000|\uFFFD/g;
	function $f(e) {
		return (typeof e == "string" ? e : "" + e).replace(Zf, "\n").replace(Qf, "");
	}
	function ep(e, t) {
		return t = $f(t), $f(e) === t;
	}
	function $(e, t, n, r, i, a) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || fn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && fn(e, "" + r);
				else return;
				break;
			case "className":
				Xt(e, "class", r);
				break;
			case "tabIndex":
				Xt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Xt(e, n, r);
				break;
			case "style":
				hn(e, r, a);
				return;
			case "data": if (t !== "object") {
				Xt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = yn(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof a == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", i.name, i, null), $(e, t, "formEncType", i.formEncType, i, null), $(e, t, "formMethod", i.formMethod, i, null), $(e, t, "formTarget", i.formTarget, i, null)) : ($(e, t, "encType", i.encType, i, null), $(e, t, "method", i.method, i, null), $(e, t, "target", i.target, i, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = yn(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = bn);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(s(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(s(60));
						a?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = yn(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), Yt(e, "popover", r);
				break;
			case "xlinkActuate":
				Zt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Zt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Zt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Zt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Zt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Zt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Zt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Zt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Zt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Yt(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = _n.get(n) || n, Yt(e, n, r);
			else return;
		}
		L = !0;
	}
	function tp(e, t, n, r, i, a) {
		switch (n) {
			case "style":
				hn(e, r, a);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(s(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(s(60));
						a?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") fn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") fn(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = bn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!Vt.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), a = n.slice(2, i ? n.length - 7 : void 0), t = e[Tt] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(a, t, i), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(a, r, i);
						break e;
					}
					L = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Yt(e, n, r);
				}
				return;
		}
		L = !0;
	}
	function np(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, i = !1, a;
				for (a in n) if (n.hasOwnProperty(a)) {
					var o = n[a];
					if (o != null) switch (a) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							i = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(s(137, t));
						default: $(e, t, a, o, n, null);
					}
				}
				i && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = a = o = i = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							i = d;
							break;
						case "type":
							o = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							a = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(s(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				sn(e, a, c, l, u, o, i, !1);
				return;
			case "select":
				for (i in Q("invalid", e), r = o = a = null, n) if (n.hasOwnProperty(i) && (c = n[i], c != null)) switch (i) {
					case "value":
						a = c;
						break;
					case "defaultValue":
						o = c;
						break;
					case "multiple": r = c;
					default: $(e, t, i, c, n, null);
				}
				t = a, n = o, e.multiple = !!r, t == null ? n != null && ln(e, !!r, n, !0) : ln(e, !!r, t, !1);
				return;
			case "textarea":
				for (o in Q("invalid", e), a = i = r = null, n) if (n.hasOwnProperty(o) && (c = n[o], c != null)) switch (o) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						i = c;
						break;
					case "children":
						a = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(s(91));
						break;
					default: $(e, t, o, c, n, null);
				}
				dn(e, r, i, a);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l], r != null) && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : $(e, t, l, r, n, null));
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < zf.length; r++) Q(zf[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(s(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (gn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && tp(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && $(e, t, c, r, n, null));
	}
	var rp = {};
	function ip(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var i = null, a = null, o = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (L = !0), a = m;
							break;
						case "name":
							m !== f && (L = !0), i = m;
							break;
						case "checked":
							m !== f && (L = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (L = !0), d = m;
							break;
						case "value":
							m !== f && (L = !0), o = m;
							break;
						case "defaultValue":
							m !== f && (L = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(s(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				on(e, o, c, l, u, d, a, i);
				return;
			case "select":
				for (a in m = o = c = p = null, n) if (l = n[a], n.hasOwnProperty(a) && l != null) switch (a) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(a) || $(e, t, a, null, r, l);
				}
				for (i in r) if (a = r[i], l = n[i], r.hasOwnProperty(i) && (a != null || l != null)) switch (i) {
					case "value":
						a !== l && (L = !0), p = a;
						break;
					case "defaultValue":
						a !== l && (L = !0), c = a;
						break;
					case "multiple": a !== l && (L = !0), o = a;
					default: a !== l && $(e, t, i, a, r, l);
				}
				t = c, n = o, r = m, p == null ? !!r != !!n && (t == null ? ln(e, !!n, n ? [] : "", !1) : ln(e, !!n, t, !0)) : ln(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (i = n[c], n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: $(e, t, c, null, r, i);
				}
				for (o in r) if (i = r[o], a = n[o], r.hasOwnProperty(o) && (i != null || a != null)) switch (o) {
					case "value":
						i !== a && (L = !0), p = i;
						break;
					case "defaultValue":
						i !== a && (L = !0), m = i;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (i != null) throw Error(s(91));
						break;
					default: i !== a && $(e, t, o, i, r, a);
				}
				un(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (L = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : $(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(s(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (gn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && tp(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || tp(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function ap(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function op() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && ap(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && ap(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var sp = null, cp = null;
	function lp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function up(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function dp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function fp(e, t, n, r) {
		return n = lp(n).createElement(e), n[wt] = r, n[Tt] = t, np(n, e, t), Rt(n), n;
	}
	function pp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var mp = null;
	function hp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== mp && (mp = e, !0) : (mp = null, !1);
	}
	var gp = typeof setTimeout == "function" ? setTimeout : void 0, _p = typeof clearTimeout == "function" ? clearTimeout : void 0, vp = typeof Promise == "function" ? Promise : void 0, yp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : gp, bp = typeof queueMicrotask == "function" ? queueMicrotask : vp === void 0 ? gp : function(e) {
		return vp.resolve(null).then(e).catch(xp);
	};
	function xp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Sp(e) {
		return e === "head";
	}
	function Cp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Hh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") _m(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, _m(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[jt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && _m(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Hh(t);
	}
	function wp(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function Tp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Ep(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Dp(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Op(e) {
		return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function kp(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Dp(t, n, e);
	}
	function Ap(e) {
		return e.documentElement.clientHeight;
	}
	function jp(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Mp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Ap(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Xm(f), u > $m) {
									s.length = o;
									break;
								}
								f = new Promise(jp.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Np(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Np.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : w({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Np.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Np.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Pp(e) {
		return {
			name: e,
			group: new Np("group", e),
			imagePair: new Np("image-pair", e),
			old: new Np("old", e),
			new: new Np("new", e)
		};
	}
	function Fp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Fp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Bp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Rp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), h(this._fragmentFiber.child, !1, Ip, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Ip(e, t, n, r) {
		return b(e).addEventListener(t, n, r), !1;
	}
	Fp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Bp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Rp(i.optionsOrUseCapture), h(this._fragmentFiber.child, !1, Lp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Lp(e, t, n, r) {
		return b(e).removeEventListener(t, n, r), !1;
	}
	function Rp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function zp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function Bp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = zp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Fp.prototype.dispatchEvent = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return !0;
		t = b(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Fp.prototype.focus = function(e) {
		h(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
	};
	function Vp(e, t) {
		return e.tag !== 6 && (e = b(e), pm(e, t));
	}
	Fp.prototype.focusLast = function(e) {
		var t = [];
		h(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
	};
	function Hp(e, t) {
		return t.push(e), !1;
	}
	Fp.prototype.blur = function() {
		var e = g(this._fragmentFiber);
		e !== null && (e = b(e), e = lp(e).activeElement, e !== null && h(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
	};
	function Up(e, t) {
		return e.tag !== 6 && (e = b(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Fp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(this._fragmentFiber.child, !1, Wp, e, void 0, void 0);
	};
	function Wp(e, t) {
		return e.tag === 6 || (e = b(e), t.observe(e)), !1;
	}
	Fp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), h(this._fragmentFiber.child, !1, Gp, e, void 0, void 0);
			for (var n = t = 0; n < Kp.length; n++) {
				var r = Kp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Kp[t++] = r;
			}
			Kp.length = t;
		}
	};
	function Gp(e, t) {
		return e.tag === 6 || (e = b(e), t.unobserve(e)), !1;
	}
	var Kp = [], qp = !1;
	function Jp(e, t, n) {
		Kp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), qp || (qp = !0, mm(function() {
			qp = !1;
			var e = Kp;
			Kp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Fp.prototype.getClientRects = function() {
		var e = [];
		return h(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e;
	};
	function Yp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = b(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Fp.prototype.getRootNode = function(e) {
		var t = g(this._fragmentFiber);
		return t === null ? this : b(t).getRootNode(e);
	}, Fp.prototype.compareDocumentPosition = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		h(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
		var r = b(t);
		if (n.length === 0) {
			if (n = r, _(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = v(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = b(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = b(n[0]), i = b(n[n.length - 1]);
		var a = _(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Xp(e, t, n, r, i) {
		var a = Pt(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) e: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break e;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			e: {
				for (a = t, t = g(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break e;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = ne(n, a, C), t === null ? t = !1 : (h(t, !0, S, a, n), a = x, x = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = ne(r, a, C), t === null ? t = !1 : (h(t, !0, te, a, r), a = x, ee = x = null, t = a !== null)), t) : !1;
	}
	function Zp(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Fp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(s(566));
		var t = [];
		h(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = v(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = b(r), Zp(e, n);
				return;
			}
			if (r = b(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var i = t[r];
			i.tag === 6 ? (i = b(i), Zp(i, n)) : b(i).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function Qp(e, t) {
		return e = b(e), $p(e, t), !1;
	}
	function $p(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function em(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Kp.length; i++) {
				var a = Kp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Kp[r++] = a);
			}
			Kp.length = r, n.observe(e);
		}), $p(e, t));
	}
	function tm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? Jp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function nm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					nm(n), Nt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function rm(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[jt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = lm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function im(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function am(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function om(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function sm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function cm(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function lm(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var um = null;
	function dm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return lm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function fm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function pm(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function mm(e) {
		yp(function() {
			yp(function(t) {
				return e(t);
			});
		});
	}
	function hm(e, t, n) {
		switch (t = lp(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(s(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(s(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(s(454));
				return e;
			default: throw Error(s(451));
		}
	}
	function gm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, rp, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === bn && (e.onclick = null), Nt(e);
	}
	function _m(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Nt(e);
	}
	var vm = /* @__PURE__ */ new Map(), ym = /* @__PURE__ */ new Set();
	function bm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var xm = k.d;
	k.d = {
		f: Sm,
		r: Cm,
		D: Em,
		C: Dm,
		L: Om,
		m: km,
		X: jm,
		S: Am,
		M: Mm
	};
	function Sm() {
		var e = xm.f(), t = zd();
		return e || t;
	}
	function Cm(e) {
		var t = Ft(e);
		t !== null && t.tag === 5 && t.type === "form" ? nc(t) : xm.r(e);
	}
	var wm = typeof document > "u" ? null : document;
	function Tm(e, t, n) {
		var r = wm;
		if (r && typeof t == "string" && t) {
			var i = an(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), ym.has(i) || (ym.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), np(t, "link", e), Rt(t), r.head.appendChild(t)));
		}
	}
	function Em(e) {
		xm.D(e), Tm("dns-prefetch", e, null);
	}
	function Dm(e, t) {
		xm.C(e, t), Tm("preconnect", e, t);
	}
	function Om(e, t, n) {
		xm.L(e, t, n);
		var r = wm;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + an(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + an(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + an(n.imageSizes) + "\"]")) : i += "[href=\"" + an(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Pm(e);
					break;
				case "script": a = Rm(e);
			}
			if (!(vm.has(a) || (e = w({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), vm.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Fm(a)) || t === "script" && r.querySelector(zm(a))))) {
				var o = r.createElement("link");
				np(o, "link", e), t === "style" && (o[Mt] = !0, o.onload = o.onerror = function() {
					zt(o);
				}), Rt(o), r.head.appendChild(o);
			}
		}
	}
	function km(e, t) {
		xm.m(e, t);
		var n = wm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + an(r) + "\"][href=\"" + an(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Rm(e);
			}
			if (!vm.has(a) && (e = w({
				rel: "modulepreload",
				href: e
			}, t), vm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(zm(a))) return;
				}
				r = n.createElement("link"), np(r, "link", e), Rt(r), n.head.appendChild(r);
			}
		}
	}
	function Am(e, t, n) {
		xm.S(e, t, n);
		var r = wm;
		if (r && e) {
			var i = Lt(r).hoistableStyles, a = Pm(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Fm(a))) s.loading = 5;
				else {
					e = w({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = vm.get(a)) && Hm(e, n);
					var c = o = r.createElement("link");
					Rt(c), np(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Vm(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function jm(e, t) {
		xm.X(e, t);
		var n = wm;
		if (n && e) {
			var r = Lt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = w({
				src: e,
				async: !0
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), Rt(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Mm(e, t) {
		xm.M(e, t);
		var n = wm;
		if (n && e) {
			var r = Lt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = w({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), Rt(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Nm(e, t, n, r) {
		var i = (i = ke.current) ? bm(i) : null;
		if (!i) throw Error(s(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Pm(n.href), t = Lt(i).hoistableStyles, r = t.get(n), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Pm(n.href);
					var a = Lt(i).hoistableStyles, o = a.get(e);
					if (o || (i = i.ownerDocument || i, o = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, a.set(e, o), (a = i.querySelector(Fm(e))) ? a._p || (o.instance = a, o.state.loading = 5) : (a = vm.get(e), a || (a = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, vm.set(e, a)), Lm(i, e, a, o.state))), t && r === null) throw Error(s(528, ""));
					return o;
				}
				if (t && r !== null) throw Error(s(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Rm(n), t = Lt(i).hoistableScripts, r = t.get(n), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(s(444, e));
		}
	}
	function Pm(e) {
		return "href=\"" + an(e) + "\"";
	}
	function Fm(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Im(e) {
		return w({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Lm(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[Mt]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[Mt] = !0, t.onload = t.onerror = zt.bind(null, t), np(t, "link", n), Rt(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Rm(e) {
		return "[src=\"" + an(e) + "\"]";
	}
	function zm(e) {
		return "script[async]" + e;
	}
	function Bm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + an(n.href) + "\"]");
				if (r) return t.instance = r, Rt(r), r;
				var i = w({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Rt(r), np(r, "style", i), Vm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				i = Pm(n.href);
				var a = e.querySelector(Fm(i));
				if (a) return t.state.loading |= 4, t.instance = a, Rt(a), a;
				r = Im(n), (i = vm.get(i)) && Hm(r, i), a = (e.ownerDocument || e).createElement("link"), Rt(a);
				var o = a;
				return o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), np(a, "link", r), t.state.loading |= 4, Vm(a, n.precedence, e), t.instance = a;
			case "script": return a = Rm(n.src), (i = e.querySelector(zm(a))) ? (t.instance = i, Rt(i), i) : (r = n, (i = vm.get(a)) && (r = w({}, n), Um(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), Rt(i), np(i, "link", r), e.head.appendChild(i), t.instance = i);
			case "void": return null;
			default: throw Error(s(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Vm(r, n.precedence, e));
		return t.instance;
	}
	function Vm(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Hm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Um(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Wm = null;
	function Gm(e, t, n) {
		if (Wm === null) {
			var r = /* @__PURE__ */ new Map(), i = Wm = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Wm, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[jt] || a[wt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Km(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function qm(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Jm(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function Ym(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Xm(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function Zm(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Xm(t), e.suspenseyImages.push(t)), e = rh.bind(e), t.decode().then(e, e));
	}
	function Qm(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Pm(r.href), a = t.querySelector(Fm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = nh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Rt(a);
					return;
				}
				a = t.ownerDocument || t, r = Im(r), (i = vm.get(i)) && Hm(r, i), a = a.createElement("link"), Rt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), np(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = nh.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var $m = 0;
	function eh(e, t) {
		return e.stylesheets && e.count === 0 && ah(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && ah(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > $m ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function th(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) ah(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function nh() {
		this.count--, th(this);
	}
	function rh() {
		this.imgCount--, th(this);
	}
	var ih = null;
	function ah(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, ih = /* @__PURE__ */ new Map(), t.forEach(oh, e), ih = null, nh.call(e));
	}
	function oh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = ih.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), ih.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = nh.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var sh = {
		$$typeof: ce,
		Provider: null,
		Consumer: null,
		_currentValue: Ce,
		_currentValue2: Ce,
		_threadCount: 0
	};
	function ch(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = pt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = pt(0), this.hiddenUpdates = pt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ch(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Pi(3, null, null, t), e.current = a, a.stateNode = e, t = Na(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, mo(a), e;
	}
	function uh(e) {
		return e ? (e = Mi, e) : Mi;
	}
	function dh(e, t, n, r, i, a) {
		i = uh(i), r.context === null ? r.context = i : r.pendingContext = i, r = go(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = _o(e, r, t), n !== null && (Pd(n, e, t), vo(n, e, t));
	}
	function fh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ph(e, t) {
		fh(e, t), (e = e.alternate) && fh(e, t);
	}
	function mh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = ki(e, 67108864);
			t !== null && Pd(t, e, 67108864), ph(e, 67108864);
		}
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = jd();
			t = yt(t);
			var n = ki(e, t);
			n !== null && Pd(n, e, t), ph(e, t);
		}
	}
	var gh = !0;
	function _h(e, t, n, r) {
		var i = O.T;
		O.T = null;
		var a = k.p;
		try {
			k.p = 2, yh(e, t, n, r);
		} finally {
			k.p = a, O.T = i;
		}
	}
	function vh(e, t, n, r) {
		var i = O.T;
		O.T = null;
		var a = k.p;
		try {
			k.p = 8, yh(e, t, n, r);
		} finally {
			k.p = a, O.T = i;
		}
	}
	function yh(e, t, n, r) {
		if (gh) {
			var i = bh(r);
			if (i === null) Kf(e, t, r, xh, n), Mh(e, r);
			else if (Ph(i, e, t, n, r)) r.stopPropagation();
			else if (Mh(e, r), t & 4 && -1 < jh.indexOf(e)) {
				for (; i !== null;) {
					var a = Ft(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = st(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - et(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Ef(a), !(K & 6) && (gd = F() + 500, Df(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = ki(a, 2), s !== null && Pd(s, a, 2), zd(), ph(a, 2);
					}
					if (a = bh(r), a === null && Kf(e, t, r, xh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Kf(e, t, r, null, n);
		}
	}
	function bh(e) {
		return e = Sn(e), Sh(e);
	}
	var xh = null;
	function Sh(e) {
		if (xh = null, e = Pt(e), e !== null) {
			var t = l(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = u(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = d(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return xh = e, null;
	}
	function Ch(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (I()) {
				case We: return 2;
				case Ge: return 8;
				case Ke:
				case qe: return 32;
				case Je: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var wh = !1, Th = null, Eh = null, Dh = null, Oh = /* @__PURE__ */ new Map(), kh = /* @__PURE__ */ new Map(), Ah = [], jh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Mh(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Th = null;
				break;
			case "dragenter":
			case "dragleave":
				Eh = null;
				break;
			case "mouseover":
			case "mouseout":
				Dh = null;
				break;
			case "pointerover":
			case "pointerout":
				Oh.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": kh.delete(t.pointerId);
		}
	}
	function Nh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Ft(t), t !== null && mh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ph(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Th = Nh(Th, e, t, n, r, i), !0;
			case "dragenter": return Eh = Nh(Eh, e, t, n, r, i), !0;
			case "mouseover": return Dh = Nh(Dh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Fh(e) {
		var t = Pt(e.target);
		if (t !== null) {
			var n = l(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = u(n), t !== null) {
						e.blockedOn = t, St(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = d(n), t !== null) {
						e.blockedOn = t, St(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Ih(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = bh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				xn = r, n.target.dispatchEvent(r), xn = null;
			} else return t = Ft(n), t !== null && mh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Lh(e, t, n) {
		Ih(e) && n.delete(t);
	}
	function Rh() {
		wh = !1, Th !== null && Ih(Th) && (Th = null), Eh !== null && Ih(Eh) && (Eh = null), Dh !== null && Ih(Dh) && (Dh = null), Oh.forEach(Lh), kh.forEach(Lh);
	}
	function zh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, wh || (wh = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
	}
	var Bh = null;
	function Vh(e) {
		Bh !== e && (Bh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Bh === e && (Bh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (Sh(r || n) === null) continue;
					break;
				}
				var a = Ft(n);
				a !== null && (e.splice(t, 3), t -= 3, ec(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Hh(e) {
		function t(t) {
			return zh(t, e);
		}
		Th !== null && zh(Th, e), Eh !== null && zh(Eh, e), Dh !== null && zh(Dh, e), Oh.forEach(t), kh.forEach(t);
		for (var n = 0; n < Ah.length; n++) {
			var r = Ah[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Ah.length && (n = Ah[0], n.blockedOn === null);) Fh(n), n.blockedOn === null && Ah.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Tt] || null;
			if (typeof a == "function") o || Vh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Tt] || null) s = o.formAction;
					else if (Sh(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Vh(n);
			}
		}
	}
	function Uh() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Wh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.render = Wh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(s(409));
		dh(t.current, jd(), e, t, null, null);
	}, Gh.prototype.unmount = Wh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			dh(e.current, 2, null, e, null, null), zd(), t[Et] = null;
		}
	};
	function Gh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = xt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
			Ah.splice(n, 0, e), n === 0 && Fh(e);
		}
	};
	var Kh = r.version;
	if (Kh !== "19.3.1") throw Error(s(527, Kh, "19.3.1"));
	k.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
		return e = p(t), e = e === null ? null : m(e), e = e === null ? null : e.stateNode, e;
	};
	var qh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: O,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Jh.isDisabled && Jh.supportsFiber) try {
			Ze = Jh.inject(qh), Qe = Jh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!c(e)) throw Error(s(299));
		var n = !1, r = "", i = Cc, a = wc, o = Tc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = lh(e, 1, !1, null, null, n, r, null, i, a, o, Uh), e[Et] = t.current, Wf(e), new Wh(t);
	};
})), c = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = s();
})), l = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), u = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), d = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
}, f = i(), p = (0, f.forwardRef)(({ color: e = "currentColor", size: t = 24, strokeWidth: n = 2, absoluteStrokeWidth: r, className: i = "", children: a, iconNode: o, ...s }, c) => (0, f.createElement)("svg", {
	ref: c,
	...d,
	width: t,
	height: t,
	stroke: e,
	strokeWidth: r ? Number(n) * 24 / Number(t) : n,
	className: u("lucide", i),
	...s
}, [...o.map(([e, t]) => (0, f.createElement)(e, t)), ...Array.isArray(a) ? a : [a]])), m = (e, t) => {
	let n = (0, f.forwardRef)(({ className: n, ...r }, i) => (0, f.createElement)(p, {
		ref: i,
		iconNode: t,
		className: u(`lucide-${l(e)}`, n),
		...r
	}));
	return n.displayName = `${e}`, n;
}, h = m("Activity", [["path", {
	d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
	key: "169zse"
}]]), g = m("AlignHorizontalSpaceAround", [
	["rect", {
		width: "6",
		height: "10",
		x: "9",
		y: "7",
		rx: "2",
		key: "yn7j0q"
	}],
	["path", {
		d: "M4 22V2",
		key: "tsjzd3"
	}],
	["path", {
		d: "M20 22V2",
		key: "1bnhr8"
	}]
]), _ = m("ArrowUpRight", [["path", {
	d: "M7 7h10v10",
	key: "1tivn9"
}], ["path", {
	d: "M7 17 17 7",
	key: "1vkiza"
}]]), v = m("Bell", [["path", {
	d: "M10.268 21a2 2 0 0 0 3.464 0",
	key: "vwvbt9"
}], ["path", {
	d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
	key: "11g9vi"
}]]), y = m("CalendarDays", [
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "4",
		rx: "2",
		key: "1hopcy"
	}],
	["path", {
		d: "M3 10h18",
		key: "8toen8"
	}],
	["path", {
		d: "M8 14h.01",
		key: "6423bh"
	}],
	["path", {
		d: "M12 14h.01",
		key: "1etili"
	}],
	["path", {
		d: "M16 14h.01",
		key: "1gbofw"
	}],
	["path", {
		d: "M8 18h.01",
		key: "lrp35t"
	}],
	["path", {
		d: "M12 18h.01",
		key: "mhygvu"
	}],
	["path", {
		d: "M16 18h.01",
		key: "kzsmim"
	}]
]), b = m("ChartLine", [["path", {
	d: "M3 3v16a2 2 0 0 0 2 2h16",
	key: "c24i48"
}], ["path", {
	d: "m19 9-5 5-4-4-3 3",
	key: "2osh9i"
}]]), x = m("ChartNoAxesCombined", [
	["path", {
		d: "M12 16v5",
		key: "zza2cw"
	}],
	["path", {
		d: "M16 14v7",
		key: "1g90b9"
	}],
	["path", {
		d: "M20 10v11",
		key: "1iqoj0"
	}],
	["path", {
		d: "m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15",
		key: "1fw8x9"
	}],
	["path", {
		d: "M4 18v3",
		key: "1yp0dc"
	}],
	["path", {
		d: "M8 14v7",
		key: "n3cwzv"
	}]
]), ee = m("Check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]), S = m("ChevronDown", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]), te = m("ChevronRight", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]), C = m("ChevronsUpDown", [["path", {
	d: "m7 15 5 5 5-5",
	key: "1hf1tw"
}], ["path", {
	d: "m7 9 5-5 5 5",
	key: "sgt6xg"
}]]), ne = m("CircleAlert", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "8",
		y2: "12",
		key: "1pkeuh"
	}],
	["line", {
		x1: "12",
		x2: "12.01",
		y1: "16",
		y2: "16",
		key: "4dfq90"
	}]
]), w = m("CircleHelp", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
		key: "1u773s"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]), T = m("Copy", [["rect", {
	width: "14",
	height: "14",
	x: "8",
	y: "8",
	rx: "2",
	ry: "2",
	key: "17jyea"
}], ["path", {
	d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
	key: "zix9uf"
}]]), E = m("Crosshair", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["line", {
		x1: "22",
		x2: "18",
		y1: "12",
		y2: "12",
		key: "l9bcsi"
	}],
	["line", {
		x1: "6",
		x2: "2",
		y1: "12",
		y2: "12",
		key: "13hhkx"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "6",
		y2: "2",
		key: "10w3f3"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "22",
		y2: "18",
		key: "15g9kq"
	}]
]), re = m("Database", [
	["ellipse", {
		cx: "12",
		cy: "5",
		rx: "9",
		ry: "3",
		key: "msslwz"
	}],
	["path", {
		d: "M3 5V19A9 3 0 0 0 21 19V5",
		key: "1wlel7"
	}],
	["path", {
		d: "M3 12A9 3 0 0 0 21 12",
		key: "mv7ke4"
	}]
]), ie = m("Download", [
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["polyline", {
		points: "7 10 12 15 17 10",
		key: "2ggqvy"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "15",
		y2: "3",
		key: "1vk2je"
	}]
]), ae = m("EyeOff", [
	["path", {
		d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
		key: "ct8e1f"
	}],
	["path", {
		d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
		key: "151rxh"
	}],
	["path", {
		d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
		key: "13bj9a"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}]
]), oe = m("Eye", [["path", {
	d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
	key: "1nclc0"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]), se = m("FolderOpen", [["path", {
	d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
	key: "usdka0"
}]]), ce = m("Layers", [
	["path", {
		d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
		key: "zw3jo"
	}],
	["path", {
		d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
		key: "1wduqc"
	}],
	["path", {
		d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
		key: "kqbvx6"
	}]
]), le = m("LockOpen", [["rect", {
	width: "18",
	height: "11",
	x: "3",
	y: "11",
	rx: "2",
	ry: "2",
	key: "1w4ew1"
}], ["path", {
	d: "M7 11V7a5 5 0 0 1 9.9-1",
	key: "1mm8w8"
}]]), ue = m("Lock", [["rect", {
	width: "18",
	height: "11",
	x: "3",
	y: "11",
	rx: "2",
	ry: "2",
	key: "1w4ew1"
}], ["path", {
	d: "M7 11V7a5 5 0 0 1 10 0v4",
	key: "fwvmzm"
}]]), de = m("Minus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}]]), fe = m("MoveHorizontal", [
	["path", {
		d: "m18 8 4 4-4 4",
		key: "1ak13k"
	}],
	["path", {
		d: "M2 12h20",
		key: "9i4pu4"
	}],
	["path", {
		d: "m6 8-4 4 4 4",
		key: "15zrgr"
	}]
]), pe = m("MoveRight", [["path", {
	d: "M18 8L22 12L18 16",
	key: "1r0oui"
}], ["path", {
	d: "M2 12H22",
	key: "1m8cig"
}]]), me = m("MoveVertical", [
	["path", {
		d: "M12 2v20",
		key: "t6zp3m"
	}],
	["path", {
		d: "m8 18 4 4 4-4",
		key: "bh5tu3"
	}],
	["path", {
		d: "m8 6 4-4 4 4",
		key: "ybng9g"
	}]
]), he = m("PanelRightClose", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}],
	["path", {
		d: "M15 3v18",
		key: "14nvp0"
	}],
	["path", {
		d: "m8 9 3 3-3 3",
		key: "12hl5m"
	}]
]), ge = m("PanelRightOpen", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}],
	["path", {
		d: "M15 3v18",
		key: "14nvp0"
	}],
	["path", {
		d: "m10 15-3-3 3-3",
		key: "1pgupc"
	}]
]), _e = m("Pencil", [["path", {
	d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
	key: "1a8usu"
}], ["path", {
	d: "m15 5 4 4",
	key: "1mk7zo"
}]]), ve = m("Plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]), ye = m("Redo2", [["path", {
	d: "m15 14 5-5-5-5",
	key: "12vg1m"
}], ["path", {
	d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",
	key: "6uklza"
}]]), D = m("RotateCcw", [["path", {
	d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
	key: "1357e3"
}], ["path", {
	d: "M3 3v5h5",
	key: "1xhq8a"
}]]), be = m("ScanLine", [
	["path", {
		d: "M3 7V5a2 2 0 0 1 2-2h2",
		key: "aa7l1z"
	}],
	["path", {
		d: "M17 3h2a2 2 0 0 1 2 2v2",
		key: "4qcy5o"
	}],
	["path", {
		d: "M21 17v2a2 2 0 0 1-2 2h-2",
		key: "6vwrx8"
	}],
	["path", {
		d: "M7 21H5a2 2 0 0 1-2-2v-2",
		key: "ioqczr"
	}],
	["path", {
		d: "M7 12h10",
		key: "b7w52i"
	}]
]), xe = m("Settings2", [
	["path", {
		d: "M20 7h-9",
		key: "3s1dr2"
	}],
	["path", {
		d: "M14 17H5",
		key: "gfn3mx"
	}],
	["circle", {
		cx: "17",
		cy: "17",
		r: "3",
		key: "18b49y"
	}],
	["circle", {
		cx: "7",
		cy: "7",
		r: "3",
		key: "dfmy0x"
	}]
]), Se = m("SlidersHorizontal", [
	["line", {
		x1: "21",
		x2: "14",
		y1: "4",
		y2: "4",
		key: "obuewd"
	}],
	["line", {
		x1: "10",
		x2: "3",
		y1: "4",
		y2: "4",
		key: "1q6298"
	}],
	["line", {
		x1: "21",
		x2: "12",
		y1: "12",
		y2: "12",
		key: "1iu8h1"
	}],
	["line", {
		x1: "8",
		x2: "3",
		y1: "12",
		y2: "12",
		key: "ntss68"
	}],
	["line", {
		x1: "21",
		x2: "16",
		y1: "20",
		y2: "20",
		key: "14d8ph"
	}],
	["line", {
		x1: "12",
		x2: "3",
		y1: "20",
		y2: "20",
		key: "m0wm8r"
	}],
	["line", {
		x1: "14",
		x2: "14",
		y1: "2",
		y2: "6",
		key: "14e1ph"
	}],
	["line", {
		x1: "8",
		x2: "8",
		y1: "10",
		y2: "14",
		key: "1i6ji0"
	}],
	["line", {
		x1: "16",
		x2: "16",
		y1: "18",
		y2: "22",
		key: "1lctlv"
	}]
]), O = m("Square", [["rect", {
	width: "18",
	height: "18",
	x: "3",
	y: "3",
	rx: "2",
	key: "afitv7"
}]]), k = m("Trash2", [
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",
		key: "4alrt4"
	}],
	["path", {
		d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",
		key: "v07s0e"
	}],
	["line", {
		x1: "10",
		x2: "10",
		y1: "11",
		y2: "17",
		key: "1uufr5"
	}],
	["line", {
		x1: "14",
		x2: "14",
		y1: "11",
		y2: "17",
		key: "xtxkd"
	}]
]), Ce = m("TrendingDown", [["polyline", {
	points: "22 17 13.5 8.5 8.5 13.5 2 7",
	key: "1r2t7k"
}], ["polyline", {
	points: "16 17 22 17 22 11",
	key: "11uiuu"
}]]), we = m("TrendingUp", [["polyline", {
	points: "22 7 13.5 15.5 8.5 10.5 2 17",
	key: "126l90"
}], ["polyline", {
	points: "16 7 22 7 22 13",
	key: "kwv8wd"
}]]), Te = m("Type", [
	["polyline", {
		points: "4 7 4 4 20 4 20 7",
		key: "1nosan"
	}],
	["line", {
		x1: "9",
		x2: "15",
		y1: "20",
		y2: "20",
		key: "swin9y"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "4",
		y2: "20",
		key: "1tx1rr"
	}]
]), Ee = m("Undo2", [["path", {
	d: "M9 14 4 9l5-5",
	key: "102s5s"
}], ["path", {
	d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",
	key: "f3b9sd"
}]]), De = m("Upload", [
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["polyline", {
		points: "17 8 12 3 7 8",
		key: "t8dd8p"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "3",
		y2: "15",
		key: "widbto"
	}]
]), A = m("X", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]), Oe = c();
function j(e) {
	var t = e.width, n = e.height;
	if (t < 0) throw Error("Negative width is not allowed for Size");
	if (n < 0) throw Error("Negative height is not allowed for Size");
	return {
		width: t,
		height: n
	};
}
function ke(e, t) {
	return e.width === t.width && e.height === t.height;
}
// node_modules/fancy-canvas/device-pixel-ratio.mjs
var Ae = function() {
	function e(e) {
		var t = this;
		this._resolutionListener = function() {
			return t._onResolutionChanged();
		}, this._resolutionMediaQueryList = null, this._observers = [], this._window = e, this._installResolutionListener();
	}
	return e.prototype.dispose = function() {
		this._uninstallResolutionListener(), this._window = null;
	}, Object.defineProperty(e.prototype, "value", {
		get: function() {
			return this._window.devicePixelRatio;
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.subscribe = function(e) {
		var t = this, n = { next: e };
		return this._observers.push(n), { unsubscribe: function() {
			t._observers = t._observers.filter(function(e) {
				return e !== n;
			});
		} };
	}, e.prototype._installResolutionListener = function() {
		if (this._resolutionMediaQueryList !== null) throw Error("Resolution listener is already installed");
		var e = this._window.devicePixelRatio;
		this._resolutionMediaQueryList = this._window.matchMedia(`all and (resolution: ${e}dppx)`), this._resolutionMediaQueryList.addListener(this._resolutionListener);
	}, e.prototype._uninstallResolutionListener = function() {
		this._resolutionMediaQueryList !== null && (this._resolutionMediaQueryList.removeListener(this._resolutionListener), this._resolutionMediaQueryList = null);
	}, e.prototype._reinstallResolutionListener = function() {
		this._uninstallResolutionListener(), this._installResolutionListener();
	}, e.prototype._onResolutionChanged = function() {
		var e = this;
		this._observers.forEach(function(t) {
			return t.next(e._window.devicePixelRatio);
		}), this._reinstallResolutionListener();
	}, e;
}();
function je(e) {
	return new Ae(e);
}
// node_modules/fancy-canvas/canvas-element-bitmap-size.mjs
var Me = function() {
	function e(e, t, n) {
		this._canvasElement = null, this._bitmapSizeChangedListeners = [], this._suggestedBitmapSize = null, this._suggestedBitmapSizeChangedListeners = [], this._devicePixelRatioObservable = null, this._canvasElementResizeObserver = null, this._canvasElement = e, this._canvasElementClientSize = j({
			width: this._canvasElement.clientWidth,
			height: this._canvasElement.clientHeight
		}), this._transformBitmapSize = t ?? (function(e) {
			return e;
		}), this._allowResizeObserver = n?.allowResizeObserver ?? !0, this._chooseAndInitObserver();
	}
	return e.prototype.dispose = function() {
		var e, t;
		if (this._canvasElement === null) throw Error("Object is disposed");
		(e = this._canvasElementResizeObserver) == null || e.disconnect(), this._canvasElementResizeObserver = null, (t = this._devicePixelRatioObservable) == null || t.dispose(), this._devicePixelRatioObservable = null, this._suggestedBitmapSizeChangedListeners.length = 0, this._bitmapSizeChangedListeners.length = 0, this._canvasElement = null;
	}, Object.defineProperty(e.prototype, "canvasElement", {
		get: function() {
			if (this._canvasElement === null) throw Error("Object is disposed");
			return this._canvasElement;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "canvasElementClientSize", {
		get: function() {
			return this._canvasElementClientSize;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "bitmapSize", {
		get: function() {
			return j({
				width: this.canvasElement.width,
				height: this.canvasElement.height
			});
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.resizeCanvasElement = function(e) {
		this._canvasElementClientSize = j(e), this.canvasElement.style.width = `${this._canvasElementClientSize.width}px`, this.canvasElement.style.height = `${this._canvasElementClientSize.height}px`, this._invalidateBitmapSize();
	}, e.prototype.subscribeBitmapSizeChanged = function(e) {
		this._bitmapSizeChangedListeners.push(e);
	}, e.prototype.unsubscribeBitmapSizeChanged = function(e) {
		this._bitmapSizeChangedListeners = this._bitmapSizeChangedListeners.filter(function(t) {
			return t !== e;
		});
	}, Object.defineProperty(e.prototype, "suggestedBitmapSize", {
		get: function() {
			return this._suggestedBitmapSize;
		},
		enumerable: !1,
		configurable: !0
	}), e.prototype.subscribeSuggestedBitmapSizeChanged = function(e) {
		this._suggestedBitmapSizeChangedListeners.push(e);
	}, e.prototype.unsubscribeSuggestedBitmapSizeChanged = function(e) {
		this._suggestedBitmapSizeChangedListeners = this._suggestedBitmapSizeChangedListeners.filter(function(t) {
			return t !== e;
		});
	}, e.prototype.applySuggestedBitmapSize = function() {
		if (this._suggestedBitmapSize !== null) {
			var e = this._suggestedBitmapSize;
			this._suggestedBitmapSize = null, this._resizeBitmap(e), this._emitSuggestedBitmapSizeChanged(e, this._suggestedBitmapSize);
		}
	}, e.prototype._resizeBitmap = function(e) {
		var t = this.bitmapSize;
		ke(t, e) || (this.canvasElement.width = e.width, this.canvasElement.height = e.height, this._emitBitmapSizeChanged(t, e));
	}, e.prototype._emitBitmapSizeChanged = function(e, t) {
		var n = this;
		this._bitmapSizeChangedListeners.forEach(function(r) {
			return r.call(n, e, t);
		});
	}, e.prototype._suggestNewBitmapSize = function(e) {
		var t = this._suggestedBitmapSize, n = j(this._transformBitmapSize(e, this._canvasElementClientSize)), r = ke(this.bitmapSize, n) ? null : n;
		t === null && r === null || t !== null && r !== null && ke(t, r) || (this._suggestedBitmapSize = r, this._emitSuggestedBitmapSizeChanged(t, r));
	}, e.prototype._emitSuggestedBitmapSizeChanged = function(e, t) {
		var n = this;
		this._suggestedBitmapSizeChangedListeners.forEach(function(r) {
			return r.call(n, e, t);
		});
	}, e.prototype._chooseAndInitObserver = function() {
		var e = this;
		this._allowResizeObserver ? Fe().then(function(t) {
			return t ? e._initResizeObserver() : e._initDevicePixelRatioObservable();
		}) : this._initDevicePixelRatioObservable();
	}, e.prototype._initDevicePixelRatioObservable = function() {
		var e = this;
		if (this._canvasElement !== null) {
			var t = Pe(this._canvasElement);
			if (t === null) throw Error("No window is associated with the canvas");
			this._devicePixelRatioObservable = je(t), this._devicePixelRatioObservable.subscribe(function() {
				return e._invalidateBitmapSize();
			}), this._invalidateBitmapSize();
		}
	}, e.prototype._invalidateBitmapSize = function() {
		if (this._canvasElement !== null) {
			var e = Pe(this._canvasElement);
			if (e !== null) {
				var t = this._devicePixelRatioObservable?.value ?? e.devicePixelRatio, n = this._canvasElement.getClientRects(), r = n[0] === void 0 ? j({
					width: this._canvasElementClientSize.width * t,
					height: this._canvasElementClientSize.height * t
				}) : Ie(n[0], t);
				this._suggestNewBitmapSize(r);
			}
		}
	}, e.prototype._initResizeObserver = function() {
		var e = this;
		this._canvasElement !== null && (this._canvasElementResizeObserver = new ResizeObserver(function(t) {
			var n = t.find(function(t) {
				return t.target === e._canvasElement;
			});
			if (n && n.devicePixelContentBoxSize && n.devicePixelContentBoxSize[0]) {
				var r = n.devicePixelContentBoxSize[0], i = j({
					width: r.inlineSize,
					height: r.blockSize
				});
				e._suggestNewBitmapSize(i);
			}
		}), this._canvasElementResizeObserver.observe(this._canvasElement, { box: "device-pixel-content-box" }));
	}, e;
}();
function Ne(e, t) {
	if (t.type === "device-pixel-content-box") return new Me(e, t.transform, t.options);
	throw Error("Unsupported binding target");
}
function Pe(e) {
	return e.ownerDocument.defaultView;
}
function Fe() {
	return new Promise(function(e) {
		var t = new ResizeObserver(function(n) {
			e(n.every(function(e) {
				return "devicePixelContentBoxSize" in e;
			})), t.disconnect();
		});
		t.observe(document.body, { box: "device-pixel-content-box" });
	}).catch(function() {
		return !1;
	});
}
function Ie(e, t) {
	return j({
		width: Math.round(e.left * t + e.width * t) - Math.round(e.left * t),
		height: Math.round(e.top * t + e.height * t) - Math.round(e.top * t)
	});
}
// node_modules/fancy-canvas/canvas-rendering-target.mjs
var Le = function() {
	function e(e, t, n) {
		if (t.width === 0 || t.height === 0) throw TypeError("Rendering target could only be created on a media with positive width and height");
		if (this._mediaSize = t, n.width === 0 || n.height === 0) throw TypeError("Rendering target could only be created using a bitmap with positive integer width and height");
		this._bitmapSize = n, this._context = e;
	}
	return e.prototype.useMediaCoordinateSpace = function(e) {
		try {
			return this._context.save(), this._context.setTransform(1, 0, 0, 1, 0, 0), this._context.scale(this._horizontalPixelRatio, this._verticalPixelRatio), e({
				context: this._context,
				mediaSize: this._mediaSize
			});
		} finally {
			this._context.restore();
		}
	}, e.prototype.useBitmapCoordinateSpace = function(e) {
		try {
			return this._context.save(), this._context.setTransform(1, 0, 0, 1, 0, 0), e({
				context: this._context,
				mediaSize: this._mediaSize,
				bitmapSize: this._bitmapSize,
				horizontalPixelRatio: this._horizontalPixelRatio,
				verticalPixelRatio: this._verticalPixelRatio
			});
		} finally {
			this._context.restore();
		}
	}, Object.defineProperty(e.prototype, "_horizontalPixelRatio", {
		get: function() {
			return this._bitmapSize.width / this._mediaSize.width;
		},
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e.prototype, "_verticalPixelRatio", {
		get: function() {
			return this._bitmapSize.height / this._mediaSize.height;
		},
		enumerable: !1,
		configurable: !0
	}), e;
}();
function Re(e, t) {
	var n = e.canvasElementClientSize;
	if (n.width === 0 || n.height === 0) return null;
	var r = e.bitmapSize;
	if (r.width === 0 || r.height === 0) return null;
	var i = e.canvasElement.getContext("2d", t);
	return i === null ? null : new Le(i, n, r);
}
// node_modules/lightweight-charts/dist/lightweight-charts.production.mjs
var ze = {
	title: "",
	visible: !0,
	hitTestTolerance: 3,
	lastValueVisible: !0,
	priceLineVisible: !0,
	priceLineSource: 0,
	priceLineWidth: 1,
	priceLineColor: "",
	priceLineStyle: 2,
	baseLineVisible: !0,
	baseLineWidth: 1,
	baseLineColor: "#B2B5BE",
	baseLineStyle: 0,
	priceFormat: {
		type: "price",
		precision: 2,
		minMove: .01
	}
}, Be, Ve;
function M(e, t) {
	let n = function(e, t) {
		switch (e) {
			case 0:
			default: return [];
			case 1: return [t, t];
			case 2: return [2 * t, 2 * t];
			case 3: return [6 * t, 6 * t];
			case 4: return [t, 4 * t];
		}
	}(t, e.lineWidth);
	return e.setLineDash(n), n;
}
function He(e, t, n, r) {
	e.beginPath();
	let i = e.lineWidth % 2 ? .5 : 0;
	e.moveTo(n, t + i), e.lineTo(r, t + i), e.stroke();
}
function N(e, t) {
	if (!e) throw Error("Assertion failed" + (t ? ": " + t : ""));
}
function Ue(e) {
	if (e === void 0) throw Error("Value is undefined");
	return e;
}
function P(e) {
	if (e === null) throw Error("Value is null");
	return e;
}
function F(e) {
	return P(Ue(e));
}
(function(e) {
	e[e.Simple = 0] = "Simple", e[e.WithSteps = 1] = "WithSteps", e[e.Curved = 2] = "Curved";
})(Be ||= {}), function(e) {
	e[e.Solid = 0] = "Solid", e[e.Dotted = 1] = "Dotted", e[e.Dashed = 2] = "Dashed", e[e.LargeDashed = 3] = "LargeDashed", e[e.SparseDotted = 4] = "SparseDotted";
}(Ve ||= {});
var I = class {
	constructor() {
		this.t = [];
	}
	i(e, t, n) {
		let r = {
			h: e,
			l: t,
			o: !0 === n
		};
		this.t.push(r);
	}
	_(e) {
		let t = this.t.findIndex((t) => e === t.h);
		t > -1 && this.t.splice(t, 1);
	}
	u(e) {
		this.t = this.t.filter((t) => t.l !== e);
	}
	p(e, t, n) {
		let r = [...this.t];
		this.t = this.t.filter((e) => !e.o), r.forEach((r) => r.h(e, t, n));
	}
	v() {
		return this.t.length > 0;
	}
	m() {
		this.t = [];
	}
};
function We(e, ...t) {
	for (let n of t) for (let t in n) n[t] !== void 0 && Object.prototype.hasOwnProperty.call(n, t) && ![
		"__proto__",
		"constructor",
		"prototype"
	].includes(t) && (typeof n[t] != "object" || n[t] === null || e[t] === void 0 || Array.isArray(n[t]) ? e[t] = n[t] : We(e[t], n[t]));
	return e;
}
function Ge(e) {
	return typeof e == "number" && isFinite(e);
}
function Ke(e) {
	return typeof e == "number" && e % 1 == 0;
}
function qe(e) {
	return typeof e == "string";
}
function Je(e) {
	return typeof e == "boolean";
}
function Ye(e) {
	let t = e;
	if (!t || typeof t != "object") return t;
	let n, r, i;
	for (r in n = Array.isArray(t) ? [] : {}, t) Object.prototype.hasOwnProperty.call(t, r) && (i = t[r], n[r] = i && typeof i == "object" ? Ye(i) : i);
	return n;
}
function Xe(e) {
	return e !== null;
}
function Ze(e) {
	return e === null ? void 0 : e;
}
var Qe = "-apple-system, BlinkMacSystemFont, 'Trebuchet MS', Roboto, Ubuntu, sans-serif";
function $e(e, t, n) {
	return t === void 0 && (t = Qe), `${n = n === void 0 ? "" : `${n} `}${e}px ${t}`;
}
var et = class {
	constructor(e) {
		this.M = {
			S: 1,
			C: 5,
			P: NaN,
			k: "",
			T: "",
			R: "",
			D: "",
			I: 0,
			V: 0,
			B: 0,
			A: 0,
			L: 0
		}, this.O = e;
	}
	N() {
		let e = this.M, t = this.F(), n = this.W();
		return e.P === t && e.T === n || (e.P = t, e.T = n, e.k = $e(t, n), e.A = 2.5 / 12 * t, e.I = e.A, e.V = t / 12 * e.C, e.B = t / 12 * e.C, e.L = 0), e.R = this.H(), e.D = this.U(), this.M;
	}
	H() {
		return this.O.N().layout.textColor;
	}
	U() {
		return this.O.$();
	}
	F() {
		return this.O.N().layout.fontSize;
	}
	W() {
		return this.O.N().layout.fontFamily;
	}
};
function tt(e) {
	return e < 0 ? 0 : e > 255 ? 255 : Math.round(e) || 0;
}
function nt(e) {
	return .199 * e[0] + .687 * e[1] + .114 * e[2];
}
var rt = class {
	constructor(e, t) {
		this.j = /* @__PURE__ */ new Map(), this.q = e, t && (this.j = t);
	}
	Y(e, t) {
		if (e === "transparent") return e;
		let n = this.K(e), r = n[3];
		return `rgba(${n[0]}, ${n[1]}, ${n[2]}, ${t * r})`;
	}
	Z(e) {
		let t = this.K(e);
		return {
			G: `rgb(${t[0]}, ${t[1]}, ${t[2]})`,
			X: nt(t) > 160 ? "black" : "white"
		};
	}
	J(e) {
		return nt(this.K(e));
	}
	tt(e, t, n) {
		let [r, i, a, o] = this.K(e), [s, c, l, u] = this.K(t), d = [
			tt(r + n * (s - r)),
			tt(i + n * (c - i)),
			tt(a + n * (l - a)),
			(f = o + n * (u - o), f <= 0 || f > 1 ? Math.min(Math.max(f, 0), 1) : Math.round(1e4 * f) / 1e4)
		];
		var f;
		return `rgba(${d[0]}, ${d[1]}, ${d[2]}, ${d[3]})`;
	}
	K(e) {
		let t = this.j.get(e);
		if (t) return t;
		let n = function(e) {
			let t = document.createElement("div");
			t.style.display = "none", document.body.appendChild(t), t.style.color = e;
			let n = window.getComputedStyle(t).color;
			return document.body.removeChild(t), n;
		}(e).match(/^rgba?\s*\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d*\.?\d+))?\)$/);
		if (!n) {
			if (this.q.length) for (let t of this.q) {
				let n = t(e);
				if (n) return this.j.set(e, n), n;
			}
			throw Error(`Failed to parse color: ${e}`);
		}
		let r = [
			parseInt(n[1], 10),
			parseInt(n[2], 10),
			parseInt(n[3], 10),
			n[4] ? parseFloat(n[4]) : 1
		];
		return this.j.set(e, r), r;
	}
}, it = class {
	constructor() {
		this.it = [];
	}
	nt(e) {
		this.it = e;
	}
	st(e, t, n) {
		this.it.forEach((r) => {
			r.st(e, t, n);
		});
	}
}, at = class {
	st(e, t, n) {
		e.useBitmapCoordinateSpace((e) => this.et(e, t, n));
	}
}, ot = class extends at {
	constructor() {
		super(...arguments), this.rt = null;
	}
	ht(e) {
		this.rt = e;
	}
	et({ context: e, horizontalPixelRatio: t, verticalPixelRatio: n }) {
		if (this.rt === null || this.rt.lt === null) return;
		let r = this.rt.lt, i = this.rt, a = Math.max(1, Math.floor(t)) % 2 / 2, o = (o) => {
			e.beginPath();
			for (let s = r.to - 1; s >= r.from; --s) {
				let r = i.ot[s], c = Math.round(r._t * t) + a, l = r.ut * n, u = o * n + a;
				e.moveTo(c, l), e.arc(c, l, u, 0, 2 * Math.PI);
			}
			e.fill();
		};
		i.ct > 0 && (e.fillStyle = i.dt, o(i.ft + i.ct)), e.fillStyle = i.vt, o(i.ft);
	}
};
function st() {
	return {
		ot: [{
			_t: 0,
			ut: 0,
			wt: 0,
			Mt: 0
		}],
		vt: "",
		dt: "",
		ft: 0,
		ct: 0,
		lt: null
	};
}
var ct = {
	from: 0,
	to: 1
}, lt = class {
	constructor(e, t, n) {
		this.gt = new it(), this.bt = [], this.St = [], this.xt = !0, this.O = e, this.Ct = t, this.yt = n, this.gt.nt(this.bt);
	}
	Pt(e) {
		this.kt(), this.xt = !0;
	}
	Tt() {
		return this.xt &&= (this.Rt(), !1), this.gt;
	}
	kt() {
		let e = this.yt.Dt();
		e.length !== this.bt.length && (this.St = e.map(st), this.bt = this.St.map((e) => {
			let t = new ot();
			return t.ht(e), t;
		}), this.gt.nt(this.bt));
	}
	Rt() {
		let e = this.Ct.N().mode === 2 || !this.Ct.It(), t = this.yt.Vt(), n = this.Ct.Bt(), r = this.O.Et();
		this.kt(), t.forEach((t, i) => {
			let a = this.St[i], o = t.At(n), s = t.Lt();
			!e && o !== null && t.It() && s !== null ? (a.vt = o.zt, a.ft = o.ft, a.ct = o.Ot, a.ot[0].Mt = o.Mt, a.ot[0].ut = t.Ft().Nt(o.Mt, s.Wt), a.dt = o.Ht ?? this.O.Ut(a.ot[0].ut / t.Ft().$t()), a.ot[0].wt = n, a.ot[0]._t = r.jt(n), a.lt = ct) : a.lt = null;
		});
	}
}, ut = class extends at {
	constructor(e) {
		super(), this.qt = e;
	}
	et({ context: e, bitmapSize: t, horizontalPixelRatio: n, verticalPixelRatio: r }) {
		if (this.qt === null) return;
		let i = this.qt.Yt.It, a = this.qt.Kt.It;
		if (!i && !a) return;
		let o = Math.round(this.qt._t * n), s = Math.round(this.qt.ut * r);
		e.lineCap = "butt", i && o >= 0 && (e.lineWidth = Math.floor(this.qt.Yt.ct * n), e.strokeStyle = this.qt.Yt.R, e.fillStyle = this.qt.Yt.R, M(e, this.qt.Yt.Zt), function(e, t, n, r) {
			e.beginPath();
			let i = e.lineWidth % 2 ? .5 : 0;
			e.moveTo(t + i, n), e.lineTo(t + i, r), e.stroke();
		}(e, o, 0, t.height)), a && s >= 0 && (e.lineWidth = Math.floor(this.qt.Kt.ct * r), e.strokeStyle = this.qt.Kt.R, e.fillStyle = this.qt.Kt.R, M(e, this.qt.Kt.Zt), He(e, s, 0, t.width));
	}
}, dt = class {
	constructor(e, t) {
		this.xt = !0, this.Gt = {
			Yt: {
				ct: 1,
				Zt: 0,
				R: "",
				It: !1
			},
			Kt: {
				ct: 1,
				Zt: 0,
				R: "",
				It: !1
			},
			_t: 0,
			ut: 0
		}, this.Xt = new ut(this.Gt), this.Jt = e, this.yt = t;
	}
	Pt() {
		this.xt = !0;
	}
	Tt(e) {
		return this.xt &&= (this.Rt(), !1), this.Xt;
	}
	Rt() {
		let e = this.Jt.It(), t = this.yt.Qt().N().crosshair, n = this.Gt;
		if (t.mode === 2) return n.Kt.It = !1, void (n.Yt.It = !1);
		n.Kt.It = e && this.Jt.ti(this.yt), n.Yt.It = e && this.Jt.ii(), n.Kt.ct = t.horzLine.width, n.Kt.Zt = t.horzLine.style, n.Kt.R = t.horzLine.color, n.Yt.ct = t.vertLine.width, n.Yt.Zt = t.vertLine.style, n.Yt.R = t.vertLine.color, n._t = this.Jt.ni(), n.ut = this.Jt.si();
	}
};
function ft(e, t, n, r, i, a) {
	e.fillRect(t + a, n, r - 2 * a, a), e.fillRect(t + a, n + i - a, r - 2 * a, a), e.fillRect(t, n, a, i), e.fillRect(t + r - a, n, a, i);
}
function pt(e, t, n, r, i, a) {
	e.save(), e.globalCompositeOperation = "copy", e.fillStyle = a, e.fillRect(t, n, r, i), e.restore();
}
function mt(e, t, n, r, i, a) {
	e.beginPath(), e.roundRect ? e.roundRect(t, n, r, i, a) : (e.lineTo(t + r - a[1], n), a[1] !== 0 && e.arcTo(t + r, n, t + r, n + a[1], a[1]), e.lineTo(t + r, n + i - a[2]), a[2] !== 0 && e.arcTo(t + r, n + i, t + r - a[2], n + i, a[2]), e.lineTo(t + a[3], n + i), a[3] !== 0 && e.arcTo(t, n + i, t, n + i - a[3], a[3]), e.lineTo(t, n + a[0]), a[0] !== 0 && e.arcTo(t, n, t + a[0], n, a[0]));
}
function ht(e, t, n, r, i, a, o = 0, s = [
	0,
	0,
	0,
	0
], c = "") {
	if (e.save(), !o || !c || c === a) return mt(e, t, n, r, i, s), e.fillStyle = a, e.fill(), void e.restore();
	let l = o / 2;
	var u;
	mt(e, t + l, n + l, r - o, i - o, (u = -l, s.map((e) => e === 0 ? e : e + u))), a !== "transparent" && (e.fillStyle = a, e.fill()), c !== "transparent" && (e.lineWidth = o, e.strokeStyle = c, e.closePath(), e.stroke()), e.restore();
}
function gt(e, t, n, r, i, a, o) {
	e.save(), e.globalCompositeOperation = "copy";
	let s = e.createLinearGradient(0, 0, 0, i);
	s.addColorStop(0, a), s.addColorStop(1, o), e.fillStyle = s, e.fillRect(t, n, r, i), e.restore();
}
var _t = class {
	constructor(e, t) {
		this.ht(e, t);
	}
	ht(e, t) {
		this.qt = e, this.ei = t;
	}
	$t(e, t) {
		return this.qt.It ? e.P + e.A + e.I : 0;
	}
	st(e, t, n, r) {
		if (!this.qt.It || this.qt.ri.length === 0) return;
		let i = this.qt.R, a = this.ei.G, o = e.useBitmapCoordinateSpace((e) => {
			let o = e.context;
			o.font = t.k;
			let s = this.hi(e, t, n, r), c = s.ai;
			return s.li ? ht(o, c.oi, c._i, c.ui, c.ci, a, c.di, [
				c.ft,
				0,
				0,
				c.ft
			], a) : ht(o, c.fi, c._i, c.ui, c.ci, a, c.di, [
				0,
				c.ft,
				c.ft,
				0
			], a), this.qt.pi && (o.fillStyle = i, o.fillRect(c.fi, c.mi, c.wi - c.fi, c.Mi)), this.qt.gi && (o.fillStyle = t.D, o.fillRect(s.li ? c.bi - c.di : 0, c._i, c.di, c.Si - c._i)), s;
		});
		e.useMediaCoordinateSpace(({ context: e }) => {
			let n = o.xi;
			e.font = t.k, e.textAlign = o.li ? "right" : "left", e.textBaseline = "middle", e.fillStyle = i, e.fillText(this.qt.ri, n.Ci, (n._i + n.Si) / 2 + n.yi);
		});
	}
	hi(e, t, n, r) {
		let { context: i, bitmapSize: a, mediaSize: o, horizontalPixelRatio: s, verticalPixelRatio: c } = e, l = this.qt.pi || !this.qt.Pi ? t.C : 0, u = this.qt.ki ? t.S : 0, d = t.A + this.ei.Ti, f = t.I + this.ei.Ri, p = t.V, m = t.B, h = this.qt.ri, g = t.P, _ = n.Di(i, h), v = Math.ceil(n.Ii(i, h)), y = g + d + f, b = t.S + p + m + v + l, x = Math.max(1, Math.floor(c)), ee = Math.round(y * c);
		ee % 2 != x % 2 && (ee += 1);
		let S = u > 0 ? Math.max(1, Math.floor(u * s)) : 0, te = Math.round(b * s), C = Math.round(l * s), ne = this.ei.Vi ?? this.ei.Bi ?? this.ei.Ei, w = Math.round(ne * c) - Math.floor(.5 * c), T = Math.floor(w + x / 2 - ee / 2), E = T + ee, re = r === "right", ie = re ? o.width - u : u, ae = re ? a.width - S : S, oe, se, ce;
		return re ? (oe = ae - te, se = ae - C, ce = ie - l - p - u) : (oe = ae + te, se = ae + C, ce = ie + l + p), {
			li: re,
			ai: {
				_i: T,
				mi: w,
				Si: E,
				ui: te,
				ci: ee,
				ft: 2 * s,
				di: S,
				oi: oe,
				fi: ae,
				wi: se,
				Mi: x,
				bi: a.width
			},
			xi: {
				_i: T / c,
				Si: E / c,
				Ci: ce,
				yi: _
			}
		};
	}
}, vt = class {
	constructor(e) {
		this.Ai = {
			Ei: 0,
			G: "#000",
			Ri: 0,
			Ti: 0
		}, this.Li = {
			ri: "",
			It: !1,
			pi: !0,
			Pi: !1,
			Ht: "",
			R: "#FFF",
			gi: !1,
			ki: !1
		}, this.zi = {
			ri: "",
			It: !1,
			pi: !1,
			Pi: !0,
			Ht: "",
			R: "#FFF",
			gi: !0,
			ki: !0
		}, this.xt = !0, this.Oi = new (e || _t)(this.Li, this.Ai), this.Ni = new (e || _t)(this.zi, this.Ai);
	}
	ri() {
		return this.Fi(), this.Li.ri;
	}
	Ei() {
		return this.Fi(), this.Ai.Ei;
	}
	Pt() {
		this.xt = !0;
	}
	$t(e, t = !1) {
		return Math.max(this.Oi.$t(e, t), this.Ni.$t(e, t));
	}
	Wi() {
		return this.Ai.Vi ?? null;
	}
	Hi() {
		return this.Ai.Vi ?? this.Ai.Bi ?? this.Ei();
	}
	Ui(e) {
		this.Ai.Bi = e ?? void 0;
	}
	$i() {
		return this.Fi(), this.Li.It || this.zi.It;
	}
	ji() {
		return this.Fi(), this.Li.It;
	}
	Tt(e) {
		return this.Fi(), this.Li.pi = this.Li.pi && e.N().ticksVisible, this.zi.pi = this.zi.pi && e.N().ticksVisible, this.Oi.ht(this.Li, this.Ai), this.Ni.ht(this.zi, this.Ai), this.Oi;
	}
	qi() {
		return this.Fi(), this.Oi.ht(this.Li, this.Ai), this.Ni.ht(this.zi, this.Ai), this.Ni;
	}
	Fi() {
		this.xt && (this.Li.pi = !0, this.zi.pi = !1, this.Yi(this.Li, this.zi, this.Ai));
	}
}, yt = class extends vt {
	constructor(e, t, n) {
		super(), this.Jt = e, this.Ki = t, this.Zi = n;
	}
	Yi(e, t, n) {
		if (e.It = !1, this.Jt.N().mode === 2) return;
		let r = this.Jt.N().horzLine;
		if (!r.labelVisible) return;
		let i = this.Ki.Lt();
		if (!this.Jt.It() || this.Ki.Gi() || i === null) return;
		let a = this.Ki.Xi().Z(r.labelBackgroundColor);
		n.G = a.G, e.R = a.X;
		let o = 2 / 12 * this.Ki.P();
		n.Ti = o, n.Ri = o;
		let s = this.Zi(this.Ki);
		n.Ei = s.Ei, e.ri = this.Ki.Ji(s.Mt, i), e.It = !0;
	}
}, bt = /[1-9]/g, xt = class {
	constructor() {
		this.qt = null;
	}
	ht(e) {
		this.qt = e;
	}
	st(e, t) {
		if (this.qt === null || !1 === this.qt.It || this.qt.ri.length === 0) return;
		let n = e.useMediaCoordinateSpace(({ context: e }) => (e.font = t.k, Math.round(t.Qi.Ii(e, P(this.qt).ri, bt))));
		if (n <= 0) return;
		let r = t.tn, i = n + 2 * r, a = i / 2, o = this.qt.nn, s = this.qt.Ei, c = Math.floor(s - a) + .5;
		c < 0 ? (s += Math.abs(0 - c), c = Math.floor(s - a) + .5) : c + i > o && (s -= Math.abs(o - (c + i)), c = Math.floor(s - a) + .5);
		let l = c + i, u = Math.ceil(0 + t.S + t.C + t.A + t.P + t.I);
		e.useBitmapCoordinateSpace(({ context: e, horizontalPixelRatio: n, verticalPixelRatio: r }) => {
			let i = P(this.qt);
			e.fillStyle = i.G;
			let a = Math.round(c * n), o = Math.round(0 * r), s = Math.round(l * n), d = Math.round(u * r), f = Math.round(2 * n);
			if (e.beginPath(), e.moveTo(a, o), e.lineTo(a, d - f), e.arcTo(a, d, a + f, d, f), e.lineTo(s - f, d), e.arcTo(s, d, s, d - f, f), e.lineTo(s, o), e.fill(), i.pi) {
				let a = Math.round(i.Ei * n), s = o, c = Math.round((s + t.C) * r);
				e.fillStyle = i.R;
				let l = Math.max(1, Math.floor(n)), u = Math.floor(.5 * n);
				e.fillRect(a - u, s, l, c - s);
			}
		}), e.useMediaCoordinateSpace(({ context: e }) => {
			let n = P(this.qt), i = 0 + t.S + t.C + t.A + t.P / 2;
			e.font = t.k, e.textAlign = "left", e.textBaseline = "middle", e.fillStyle = n.R;
			let a = t.Qi.Di(e, "Apr0");
			e.translate(c + r, i + a), e.fillText(n.ri, 0, 0);
		});
	}
}, St = class {
	constructor(e, t, n) {
		this.xt = !0, this.Xt = new xt(), this.Gt = {
			It: !1,
			G: "#4c525e",
			R: "white",
			ri: "",
			nn: 0,
			Ei: NaN,
			pi: !0
		}, this.Ct = e, this.sn = t, this.Zi = n;
	}
	Pt() {
		this.xt = !0;
	}
	Tt() {
		return this.xt &&= (this.Rt(), !1), this.Xt.ht(this.Gt), this.Xt;
	}
	Rt() {
		let e = this.Gt;
		if (e.It = !1, this.Ct.N().mode === 2) return;
		let t = this.Ct.N().vertLine;
		if (!t.labelVisible) return;
		let n = this.sn.Et();
		if (n.Gi()) return;
		e.nn = n.nn();
		let r = this.Zi();
		if (r === null) return;
		e.Ei = r.Ei;
		let i = n.en(this.Ct.Bt());
		e.ri = n.rn(P(i)), e.It = !0;
		let a = this.sn.Xi().Z(t.labelBackgroundColor);
		e.G = a.G, e.R = a.X, e.pi = n.N().ticksVisible;
	}
}, Ct = class {
	constructor() {
		this.hn = null, this.an = 0;
	}
	ln() {
		return this.an;
	}
	_n(e) {
		this.an = e;
	}
	Ft() {
		return this.hn;
	}
	un(e) {
		this.hn = e;
	}
	cn(e) {
		return [];
	}
	dn() {
		return [];
	}
	It() {
		return !0;
	}
}, wt;
(function(e) {
	e[e.Normal = 0] = "Normal", e[e.Magnet = 1] = "Magnet", e[e.Hidden = 2] = "Hidden", e[e.MagnetOHLC = 3] = "MagnetOHLC";
})(wt ||= {});
var Tt = class extends Ct {
	constructor(e, t) {
		super(), this.yt = null, this.fn = NaN, this.pn = 0, this.vn = !1, this.mn = /* @__PURE__ */ new Map(), this.wn = !1, this.Mn = /* @__PURE__ */ new WeakMap(), this.gn = /* @__PURE__ */ new WeakMap(), this.bn = NaN, this.Sn = NaN, this.xn = NaN, this.Cn = NaN, this.sn = e, this.yn = t, this.Pn = ((e, t) => (n) => {
			let r = t(), i = e();
			if (n === P(this.yt).kn()) return {
				Mt: i,
				Ei: r
			};
			{
				let e = P(n.Lt());
				return {
					Mt: n.Tn(r, e),
					Ei: r
				};
			}
		})(() => this.fn, () => this.Sn);
		let n = ((e, t) => () => {
			let n = this.sn.Et().Rn(e()), r = t();
			return n && Number.isFinite(r) ? {
				wt: n,
				Ei: r
			} : null;
		})(() => this.pn, () => this.ni());
		this.Dn = new St(this, e, n);
	}
	N() {
		return this.yn;
	}
	In(e, t) {
		this.xn = e, this.Cn = t;
	}
	Vn() {
		this.xn = NaN, this.Cn = NaN;
	}
	Bn() {
		return this.xn;
	}
	En() {
		return this.Cn;
	}
	An(e, t, n) {
		this.wn ||= !0, this.vn = !0, this.Ln(e, t, n);
	}
	Bt() {
		return this.pn;
	}
	ni() {
		return this.bn;
	}
	si() {
		return this.Sn;
	}
	It() {
		return this.vn;
	}
	zn() {
		this.vn = !1, this.On(), this.fn = NaN, this.bn = NaN, this.Sn = NaN, this.yt = null, this.Vn(), this.Nn();
	}
	Fn(e) {
		if (!this.yn.doNotSnapToHiddenSeriesIndices) return e;
		let t = this.sn, n = t.Et(), r = null, i = null;
		for (let n of t.Wn()) {
			let t = n.Un().Hn(e, -1);
			if (t) {
				if (t.$n === e) return e;
				(r === null || t.$n > r) && (r = t.$n);
			}
			let a = n.Un().Hn(e, 1);
			if (a) {
				if (a.$n === e) return e;
				(i === null || a.$n < i) && (i = a.$n);
			}
		}
		let a = [r, i].filter(Xe);
		if (a.length === 0) return e;
		let o = n.jt(e), s = a.map((e) => Math.abs(o - n.jt(e)));
		return a[s.indexOf(Math.min(...s))];
	}
	jn(e) {
		let t = this.Mn.get(e);
		t || (t = new dt(this, e), this.Mn.set(e, t));
		let n = this.gn.get(e);
		return n || (n = new lt(this.sn, this, e), this.gn.set(e, n)), [t, n];
	}
	ti(e) {
		return e === this.yt && this.yn.horzLine.visible;
	}
	ii() {
		return this.yn.vertLine.visible;
	}
	qn(e, t) {
		this.vn && this.yt === e || this.mn.clear();
		let n = [];
		return this.yt === e && n.push(this.Yn(this.mn, t, this.Pn)), n;
	}
	dn() {
		return this.vn ? [this.Dn] : [];
	}
	Kn() {
		return this.yt;
	}
	Nn() {
		this.sn.Zn().forEach((e) => {
			this.Mn.get(e)?.Pt(), this.gn.get(e)?.Pt();
		}), this.mn.forEach((e) => e.Pt()), this.Dn.Pt();
	}
	Gn(e) {
		return e && !e.kn().Gi() ? e.kn() : null;
	}
	Ln(e, t, n) {
		this.Xn(e, t, n) && this.Nn();
	}
	Xn(e, t, n) {
		let r = this.bn, i = this.Sn, a = this.fn, o = this.pn, s = this.yt, c = this.Gn(n);
		this.pn = e, this.bn = isNaN(e) ? NaN : this.sn.Et().jt(e), this.yt = n;
		let l = c === null ? null : c.Lt();
		return c !== null && l !== null ? (this.fn = t, this.Sn = c.Nt(t, l)) : (this.fn = NaN, this.Sn = NaN), r !== this.bn || i !== this.Sn || o !== this.pn || a !== this.fn || s !== this.yt;
	}
	On() {
		let e = this.sn.Jn().map((e) => e.Un().Qn()).filter(Xe), t = e.length === 0 ? null : Math.max(...e);
		this.pn = t === null ? NaN : t;
	}
	Yn(e, t, n) {
		let r = e.get(t);
		return r === void 0 && (r = new yt(this, t, n), e.set(t, r)), r;
	}
};
function Et(e) {
	return e === "left" || e === "right";
}
var Dt = class e {
	constructor(e) {
		this.ts = /* @__PURE__ */ new Map(), this.ns = [], this.ss = e;
	}
	es(e, t) {
		let n = function(e, t) {
			return e === void 0 ? t : {
				rs: Math.max(e.rs, t.rs),
				hs: e.hs || t.hs
			};
		}(this.ts.get(e), t);
		this.ts.set(e, n);
	}
	ls() {
		return this.ss;
	}
	_s(e) {
		let t = this.ts.get(e);
		return t === void 0 ? { rs: this.ss } : {
			rs: Math.max(this.ss, t.rs),
			hs: t.hs
		};
	}
	us() {
		this.cs(), this.ns = [{ ds: 0 }];
	}
	fs(e) {
		this.cs(), this.ns = [{
			ds: 1,
			Wt: e
		}];
	}
	ps(e) {
		this.vs(), this.ns.push({
			ds: 5,
			Wt: e
		});
	}
	cs() {
		this.vs(), this.ns.push({ ds: 6 });
	}
	ws() {
		this.cs(), this.ns = [{ ds: 4 }];
	}
	Ms(e) {
		this.cs(), this.ns.push({
			ds: 2,
			Wt: e
		});
	}
	gs(e) {
		this.cs(), this.ns.push({
			ds: 3,
			Wt: e
		});
	}
	bs() {
		return this.ns;
	}
	Ss(e) {
		for (let t of e.ns) this.xs(t);
		this.ss = Math.max(this.ss, e.ss), e.ts.forEach((e, t) => {
			this.es(t, e);
		});
	}
	static Cs() {
		return new e(2);
	}
	static ys() {
		return new e(3);
	}
	xs(e) {
		switch (e.ds) {
			case 0:
				this.us();
				break;
			case 1:
				this.fs(e.Wt);
				break;
			case 2:
				this.Ms(e.Wt);
				break;
			case 3:
				this.gs(e.Wt);
				break;
			case 4:
				this.ws();
				break;
			case 5:
				this.ps(e.Wt);
				break;
			case 6: this.vs();
		}
	}
	vs() {
		let e = this.ns.findIndex((e) => e.ds === 5);
		e !== -1 && this.ns.splice(e, 1);
	}
}, Ot = class {
	formatTickmarks(e) {
		return e.map((e) => this.format(e));
	}
}, kt = ".";
function At(e, t) {
	if (!Ge(e)) return "n/a";
	if (!Ke(t) || t < 0 || t > 16) throw TypeError("invalid length");
	return t === 0 ? e.toString() : ("0000000000000000" + e.toString()).slice(-t);
}
var jt = class extends Ot {
	constructor(e, t) {
		if (super(), t ||= 1, Ge(e) && Ke(e) || (e = 100), e < 0) throw TypeError("invalid base");
		this.Ki = e, this.Ps = t, this.ks();
	}
	format(e) {
		let t = e < 0 ? "−" : "";
		return e = Math.abs(e), t + this.Ts(e);
	}
	ks() {
		if (this.Rs = 0, this.Ki > 0 && this.Ps > 0) {
			let e = this.Ki;
			for (; e > 1;) e /= 10, this.Rs++;
		}
	}
	Ts(e) {
		let t = this.Ki / this.Ps, n = Math.floor(e), r = "", i = this.Rs === void 0 ? NaN : this.Rs;
		if (t > 1) {
			let a = +(Math.round(e * t) - n * t).toFixed(this.Rs);
			a >= t && (a -= t, n += 1), r = kt + At(+a.toFixed(this.Rs) * this.Ps, i);
		} else n = Math.round(e * t) / t, i > 0 && (r = kt + At(0, i));
		return n.toFixed(0) + r;
	}
}, Mt = class extends jt {
	constructor(e = 100) {
		super(e);
	}
	format(e) {
		return `${super.format(e)}%`;
	}
}, Nt = class extends Ot {
	constructor(e) {
		super(), this.Ds = e;
	}
	format(e) {
		let t = "";
		return e < 0 && (t = "-", e = -e), e < 995 ? t + this.Is(e) : e < 999995 ? t + this.Is(e / 1e3) + "K" : e < 999999995 ? (e = 1e3 * Math.round(e / 1e3), t + this.Is(e / 1e6) + "M") : (e = 1e6 * Math.round(e / 1e6), t + this.Is(e / 1e9) + "B");
	}
	Is(e) {
		let t, n = 10 ** this.Ds;
		return t = (e = Math.round(e * n) / n) >= 1e-15 && e < 1 ? e.toFixed(this.Ds).replace(/\.?0+$/, "") : String(e), t.replace(/(\.[1-9]*)0+$/, (e, t) => t);
	}
}, Pt = /[2-9]/g, Ft = class {
	constructor(e = 50) {
		this.Vs = 0, this.Bs = 1, this.Es = 1, this.As = {}, this.Ls = /* @__PURE__ */ new Map(), this.zs = e;
	}
	Os() {
		this.Vs = 0, this.Ls.clear(), this.Bs = 1, this.Es = 1, this.As = {};
	}
	Ii(e, t, n) {
		return this.Ns(e, t, n).width;
	}
	Di(e, t, n) {
		let r = this.Ns(e, t, n);
		return ((r.actualBoundingBoxAscent || 0) - (r.actualBoundingBoxDescent || 0)) / 2;
	}
	Ns(e, t, n) {
		let r = n || Pt, i = String(t).replace(r, "0");
		if (this.Ls.has(i)) return Ue(this.Ls.get(i)).Fs;
		if (this.Vs === this.zs) {
			let e = this.As[this.Es];
			delete this.As[this.Es], this.Ls.delete(e), this.Es++, this.Vs--;
		}
		e.save(), e.textBaseline = "middle";
		let a = e.measureText(i);
		return e.restore(), a.width === 0 && t.length || (this.Ls.set(i, {
			Fs: a,
			Ws: this.Bs
		}), this.As[this.Bs] = i, this.Vs++, this.Bs++), a;
	}
}, It = class {
	constructor(e) {
		this.Hs = null, this.M = null, this.Us = "right", this.$s = e;
	}
	js(e, t, n) {
		this.Hs = e, this.M = t, this.Us = n;
	}
	st(e) {
		this.M !== null && this.Hs !== null && this.Hs.st(e, this.M, this.$s, this.Us);
	}
}, Lt = class {
	constructor(e, t, n) {
		this.qs = e, this.$s = new Ft(50), this.Ys = t, this.O = n, this.F = -1, this.Xt = new It(this.$s);
	}
	Tt() {
		let e = this.O.Ks(this.Ys);
		if (e === null) return null;
		let t = e.Zs(this.Ys) ? e.Gs() : this.Ys.Ft();
		if (t === null) return null;
		let n = e.Xs(t);
		if (n === "overlay") return null;
		let r = this.O.Js();
		return r.P !== this.F && (this.F = r.P, this.$s.Os()), this.Xt.js(this.qs.qi(), r, n), this.Xt;
	}
}, Rt = 7, zt = class extends at {
	constructor() {
		super(...arguments), this.qt = null;
	}
	ht(e) {
		this.qt = e;
	}
	Qs(e, t) {
		if (!this.qt?.It) return null;
		let { ut: n, ct: r, te: i = Rt, ie: a } = this.qt;
		return t >= n - r - i && t <= n + r + i ? {
			ne: this.qt,
			se: Math.abs(t - n),
			ee: 2,
			re: "price-line",
			ie: a
		} : null;
	}
	et({ context: e, bitmapSize: t, horizontalPixelRatio: n, verticalPixelRatio: r }) {
		if (this.qt === null || !1 === this.qt.It) return;
		let i = Math.round(this.qt.ut * r);
		i < 0 || i > t.height || (e.lineCap = "butt", e.strokeStyle = this.qt.R, e.lineWidth = Math.floor(this.qt.ct * n), M(e, this.qt.Zt), He(e, i, 0, t.width));
	}
}, Bt = class {
	constructor(e) {
		this.he = {
			ut: 0,
			R: "rgba(0, 0, 0, 0)",
			ct: 1,
			Zt: 0,
			It: !1
		}, this.ae = new zt(), this.xt = !0, this.le = e, this.oe = e.Qt(), this.ae.ht(this.he);
	}
	Pt() {
		this.xt = !0;
	}
	Tt() {
		return this.le.It() ? (this.xt &&= (this._e(), !1), this.ae) : null;
	}
}, Vt = class extends Bt {
	constructor(e) {
		super(e);
	}
	_e() {
		this.he.It = !1;
		let e = this.le.Ft(), t = e.ue().ue;
		if (t !== 2 && t !== 3) return;
		let n = this.le.N();
		if (!n.baseLineVisible || !this.le.It()) return;
		let r = this.le.Lt();
		r !== null && (this.he.It = !0, this.he.ut = e.Nt(r.Wt, r.Wt), this.he.R = n.baseLineColor, this.he.ct = n.baseLineWidth, this.he.Zt = n.baseLineStyle);
	}
}, Ht = class extends at {
	constructor() {
		super(...arguments), this.qt = null;
	}
	ht(e) {
		this.qt = e;
	}
	ce() {
		return this.qt;
	}
	et({ context: e, horizontalPixelRatio: t, verticalPixelRatio: n }) {
		let r = this.qt;
		if (r === null) return;
		let i = Math.max(1, Math.floor(t)), a = i % 2 / 2, o = Math.round(r.de.x * t) + a, s = r.de.y * n;
		e.fillStyle = r.fe, e.beginPath();
		let c = Math.max(2, 1.5 * r.pe) * t;
		e.arc(o, s, c, 0, 2 * Math.PI, !1), e.fill(), e.fillStyle = r.ve, e.beginPath(), e.arc(o, s, r.ft * t, 0, 2 * Math.PI, !1), e.fill(), e.lineWidth = i, e.strokeStyle = r.me, e.beginPath(), e.arc(o, s, r.ft * t + i / 2, 0, 2 * Math.PI, !1), e.stroke();
	}
}, Ut = [
	{
		we: 0,
		Me: .25,
		ge: 4,
		be: 10,
		Se: .25,
		xe: 0,
		Ce: .4,
		ye: .8
	},
	{
		we: .25,
		Me: .525,
		ge: 10,
		be: 14,
		Se: 0,
		xe: 0,
		Ce: .8,
		ye: 0
	},
	{
		we: .525,
		Me: 1,
		ge: 14,
		be: 14,
		Se: 0,
		xe: 0,
		Ce: 0,
		ye: 0
	}
], Wt = class {
	constructor(e) {
		this.Xt = new Ht(), this.xt = !0, this.Pe = !0, this.ke = performance.now(), this.Te = this.ke - 1, this.Re = e;
	}
	De() {
		this.Te = this.ke - 1, this.Pt();
	}
	Ie() {
		if (this.Pt(), this.Re.N().lastPriceAnimation === 2) {
			let e = performance.now(), t = this.Te - e;
			if (t > 0) return void (t < 650 && (this.Te += 2600));
			this.ke = e, this.Te = e + 2600;
		}
	}
	Pt() {
		this.xt = !0;
	}
	Ve() {
		this.Pe = !0;
	}
	It() {
		return this.Re.N().lastPriceAnimation !== 0;
	}
	Be() {
		switch (this.Re.N().lastPriceAnimation) {
			case 0: return !1;
			case 1: return !0;
			case 2: return performance.now() <= this.Te;
		}
	}
	Tt() {
		return this.xt ? (this.Rt(), this.xt = !1, this.Pe = !1) : this.Pe &&= (this.Ee(), !1), this.Xt;
	}
	Rt() {
		this.Xt.ht(null);
		let e = this.Re.Qt().Et(), t = e.Ae(), n = this.Re.Lt();
		if (t === null || n === null) return;
		let r = this.Re.Le(!0);
		if (r.ze || !t.Oe(r.$n)) return;
		let i = {
			x: e.jt(r.$n),
			y: this.Re.Ft().Nt(r.Mt, n.Wt)
		}, a = r.R, o = this.Re.N().lineWidth, s = this.Ne(this.Fe(), a);
		this.Xt.ht({
			fe: a,
			pe: o,
			ve: s.ve,
			me: s.me,
			ft: s.ft,
			de: i
		});
	}
	Ee() {
		let e = this.Xt.ce();
		if (e !== null) {
			let t = this.Ne(this.Fe(), e.fe);
			e.ve = t.ve, e.me = t.me, e.ft = t.ft;
		}
	}
	Fe() {
		return this.Be() ? performance.now() - this.ke : 2599;
	}
	We(e, t, n, r) {
		let i = n + (r - n) * t;
		return this.Re.Qt().Xi().Y(e, i);
	}
	Ne(e, t) {
		let n = e % 2600 / 2600, r;
		for (let e of Ut) if (n >= e.we && n <= e.Me) {
			r = e;
			break;
		}
		N(r !== void 0, "Last price animation internal logic error");
		let i = (n - r.we) / (r.Me - r.we);
		return {
			ve: this.We(t, i, r.Se, r.xe),
			me: this.We(t, i, r.Ce, r.ye),
			ft: (a = i, o = r.ge, s = r.be, o + (s - o) * a)
		};
		var a, o, s;
	}
}, Gt = class extends Bt {
	constructor(e) {
		super(e);
	}
	_e() {
		let e = this.he;
		e.It = !1;
		let t = this.le.N();
		if (!t.priceLineVisible || !this.le.It()) return;
		let n = this.le.Le(t.priceLineSource === 0);
		n.ze || (e.It = !0, e.ut = n.Ei, e.R = this.le.He(n.R), e.ct = t.priceLineWidth, e.Zt = t.priceLineStyle);
	}
}, Kt = class extends vt {
	constructor(e) {
		super(), this.Jt = e;
	}
	Yi(e, t, n) {
		e.It = !1, t.It = !1;
		let r = this.Jt;
		if (!r.It()) return;
		let i = r.N(), a = i.lastValueVisible, o = r.Ue() !== "", s = i.seriesLastValueMode === 0, c = r.Le(!1);
		if (c.ze) return;
		a && (e.ri = this.$e(c, a, s), e.It = e.ri.length !== 0), (o || s) && (t.ri = this.je(c, a, o, s), t.It = t.ri.length > 0);
		let l = r.He(c.R), u = this.Jt.Qt().Xi().Z(l);
		n.G = u.G, n.Ei = c.Ei, t.Ht = r.Qt().Ut(c.Ei / r.Ft().$t()), e.Ht = l, e.R = u.X, t.R = u.X;
	}
	je(e, t, n, r) {
		let i = "", a = this.Jt.Ue();
		return n && a.length !== 0 && (i += `${a} `), t && r && (i += this.Jt.Ft().qe() ? e.Ye : e.Ke), i.trim();
	}
	$e(e, t, n) {
		return t ? n ? this.Jt.Ft().qe() ? e.Ke : e.Ye : e.ri : "";
	}
};
function qt(e, t, n, r) {
	let i = Number.isFinite(t), a = Number.isFinite(n);
	return i && a ? e(t, n) : i || a ? i ? t : n : r;
}
var L = class e {
	constructor(e, t) {
		this.Ze = e, this.Ge = t;
	}
	Xe(e) {
		return e !== null && this.Ze === e.Ze && this.Ge === e.Ge;
	}
	Je() {
		return new e(this.Ze, this.Ge);
	}
	Qe() {
		return this.Ze;
	}
	tr() {
		return this.Ge;
	}
	ir() {
		return this.Ge - this.Ze;
	}
	Gi() {
		return this.Ge === this.Ze || Number.isNaN(this.Ge) || Number.isNaN(this.Ze);
	}
	Ss(t) {
		return t === null ? this : new e(qt(Math.min, this.Qe(), t.Qe(), -1 / 0), qt(Math.max, this.tr(), t.tr(), 1 / 0));
	}
	nr(e) {
		if (!Ge(e) || this.Ge - this.Ze === 0) return;
		let t = .5 * (this.Ge + this.Ze), n = this.Ge - t, r = this.Ze - t;
		n *= e, r *= e, this.Ge = t + n, this.Ze = t + r;
	}
	sr(e) {
		Ge(e) && (this.Ge += e, this.Ze += e);
	}
	er() {
		return {
			minValue: this.Ze,
			maxValue: this.Ge
		};
	}
	static rr(t) {
		return t === null ? null : new e(t.minValue, t.maxValue);
	}
}, Jt = class e {
	constructor(e, t) {
		this.hr = e, this.ar = t || null;
	}
	lr() {
		return this.hr;
	}
	_r() {
		return this.ar;
	}
	er() {
		return {
			priceRange: this.hr === null ? null : this.hr.er(),
			margins: this.ar || void 0
		};
	}
	static rr(t) {
		return t === null ? null : new e(L.rr(t.priceRange), t.margins);
	}
}, Yt = [
	2,
	4,
	8,
	16,
	32,
	64,
	128,
	256,
	512
], Xt = "Custom series with conflation reducer must have a priceValueBuilder method", Zt = class extends Bt {
	constructor(e, t) {
		super(e), this.ur = t;
	}
	_e() {
		let e = this.he;
		e.It = !1;
		let t = this.ur.N();
		if (!this.le.It() || !t.lineVisible) return;
		let n = this.ur.cr();
		n !== null && (e.It = !0, e.ut = n, e.R = t.color, e.ct = t.lineWidth, e.Zt = t.lineStyle, e.te = t.hitTestTolerance, e.ie = this.ur.N().id);
	}
}, Qt = class extends vt {
	constructor(e, t) {
		super(), this.Re = e, this.ur = t;
	}
	Yi(e, t, n) {
		e.It = !1, t.It = !1;
		let r = this.ur.N(), i = r.axisLabelVisible, a = r.title !== "", o = this.Re;
		if (!i || !o.It()) return;
		let s = this.ur.cr();
		if (s === null) return;
		a && (t.ri = r.title, t.It = !0), t.Ht = o.Qt().Ut(s / o.Ft().$t()), e.ri = this.dr(r.price), e.It = !0;
		let c = this.Re.Qt().Xi().Z(r.axisLabelColor || r.color);
		n.G = c.G;
		let l = r.axisLabelTextColor || c.X;
		e.R = l, t.R = l, n.Ei = s;
	}
	dr(e) {
		let t = this.Re.Lt();
		return t === null ? "" : this.Re.Ft().Ji(e, t.Wt);
	}
}, $t = class {
	constructor(e, t) {
		this.Re = e, this.yn = t, this.pr = new Zt(e, this), this.qs = new Qt(e, this), this.vr = new Lt(this.qs, e, e.Qt());
	}
	mr(e) {
		We(this.yn, e), this.Pt(), this.Re.Qt().wr();
	}
	N() {
		return this.yn;
	}
	Mr() {
		return this.pr;
	}
	gr() {
		return this.vr;
	}
	br() {
		return this.qs;
	}
	Pt() {
		this.pr.Pt(), this.qs.Pt();
	}
	cr() {
		let e = this.Re, t = e.Ft();
		if (e.Qt().Et().Gi() || t.Gi()) return null;
		let n = e.Lt();
		return n === null ? null : t.Nt(this.yn.price, n.Wt);
	}
}, en = class {
	constructor() {
		this.Sr = /* @__PURE__ */ new WeakMap();
	}
	Cr(e, t, n) {
		let r = 1 / t * n;
		if (e >= r) return 1;
		let i = r / e;
		return Math.min(2 ** Math.floor(Math.log2(i)), 512);
	}
	yr(e, t, n, r = !1, i) {
		if (e.length === 0 || t <= 1) return e;
		let a = this.Pr(t);
		if (a <= 1) return e;
		let o = this.kr(e), s = o.Tr.get(a);
		return s !== void 0 || (s = this.Rr(e, a, n, r, i, o.Tr), o.Tr.set(a, s)), s;
	}
	Dr(e, t, n, r, i = !1, a) {
		if (n < 1 || e.length === 0) return e;
		let o = this.kr(e), s = o.Tr.get(n);
		if (!s) return this.yr(e, n, r, i, a);
		let c = this.Ir(e, t, n, s, i, r, a);
		return o.Tr.set(n, c), c;
	}
	Pr(e) {
		if (e <= 2) return 2;
		for (let t of Yt) if (e <= t) return t;
		return 512;
	}
	Vr(e) {
		if (e.length === 0) return 0;
		let t = e[0], n = e[e.length - 1];
		return 31 * e.length + 17 * t.$n + 13 * n.$n;
	}
	Rr(e, t, n, r = !1, i, a = /* @__PURE__ */ new Map()) {
		if (t === 2) return this.Br(e, 2, n, r, i);
		let o = t / 2, s = a.get(o);
		return s || (s = this.Rr(e, o, n, r, i, a), a.set(o, s)), this.Er(s, n, r, i);
	}
	Br(e, t, n, r = !1, i) {
		let a = this.Ar(e, t, n, r, i);
		return this.Lr(a, r);
	}
	Er(e, t, n = !1, r) {
		let i = this.Ar(e, 2, t, n, r);
		return this.Lr(i, n);
	}
	Ar(e, t, n, r = !1, i) {
		let a = [];
		for (let o = 0; o < e.length; o += t) if (e.length - o >= t) {
			let t = this.zr(e[o], e[o + 1], n, r, i);
			t.Or = !1, a.push(t);
		} else if (a.length === 0) a.push(this.Nr(e[o], !0));
		else {
			let t = a[a.length - 1];
			a[a.length - 1] = this.Fr(t, e[o], n, r, i);
		}
		return a;
	}
	Wr(e, t) {
		return (e ?? 1) + (t ?? 1);
	}
	zr(e, t, n, r = !1, i) {
		if (!r || !n || !i) {
			let n = e.Wt[1] > t.Wt[1] ? e.Wt[1] : t.Wt[1], r = e.Wt[2] < t.Wt[2] ? e.Wt[2] : t.Wt[2];
			return {
				Hr: e.$n,
				Ur: t.$n,
				$r: e.wt,
				jr: t.wt,
				qr: e.Wt[0],
				Yr: n,
				Kr: r,
				Zr: t.Wt[3],
				Gr: this.Wr(e.Gr, t.Gr),
				Xr: void 0,
				Or: !1
			};
		}
		let a = n(this.Jr(e, i), this.Jr(t, i)), o = i(a), s = o.length ? o[o.length - 1] : 0;
		return {
			Hr: e.$n,
			Ur: t.$n,
			$r: e.wt,
			jr: t.wt,
			qr: e.Wt[0],
			Yr: Math.max(e.Wt[1], s),
			Kr: Math.min(e.Wt[2], s),
			Zr: s,
			Gr: this.Wr(e.Gr, t.Gr),
			Xr: a,
			Or: !1
		};
	}
	Fr(e, t, n, r = !1, i) {
		if (!r || !n || !i) return {
			Hr: e.Hr,
			Ur: t.$n,
			$r: e.$r,
			jr: t.wt,
			qr: e.qr,
			Yr: e.Yr > t.Wt[1] ? e.Yr : t.Wt[1],
			Kr: e.Kr < t.Wt[2] ? e.Kr : t.Wt[2],
			Zr: t.Wt[3],
			Gr: e.Gr + (t.Gr ?? 1),
			Xr: e.Xr,
			Or: !1
		};
		let a = e.Xr, o = this.Jr(t, i), s = a ? {
			data: a,
			index: e.Hr,
			originalTime: e.$r,
			time: e.$r,
			priceValues: i(a)
		} : null, c = s ? n(s, o) : o.data, l = s ? i(c) : o.priceValues, u = l.length ? l[l.length - 1] : 0;
		return {
			Hr: e.Hr,
			Ur: t.$n,
			$r: e.$r,
			jr: t.wt,
			qr: e.qr,
			Yr: Math.max(e.Yr, u),
			Kr: Math.min(e.Kr, u),
			Zr: u,
			Gr: e.Gr + (t.Gr ?? 1),
			Xr: c,
			Or: !1
		};
	}
	Qr(e, t, n, r, i, a, o = !1, s) {
		let c = t === r ? i : e[t];
		if (n - t === 1) return this.Nr(c, !0);
		let l = t + 1 === r ? i : e[t + 1], u = this.zr(c, l, a, o, s);
		for (let c = t + 2; c < n; c++) {
			let t = c === r ? i : e[c];
			u = this.Fr(u, t, a, o, s);
		}
		return u;
	}
	Jr(e, t) {
		let n = e.ce ?? {};
		return {
			data: e.ce,
			index: e.$n,
			originalTime: e.th,
			time: e.wt,
			priceValues: t(n)
		};
	}
	ih(e, t = !1) {
		let n = !0 === t, r = !!e.Xr;
		return {
			$n: e.Hr,
			wt: e.$r,
			th: e.$r,
			Wt: [
				n ? e.Zr : e.qr,
				e.Yr,
				e.Kr,
				e.Zr
			],
			Gr: e.Gr,
			ce: n ? r ? e.Xr : { wt: e.$r } : void 0
		};
	}
	Lr(e, t = !1) {
		return e.map((e) => this.ih(e, t));
	}
	Ir(e, t, n, r, i = !1, a, o) {
		if (r.length === 0) return r;
		let s = e.length - 1, c = Math.floor(s / n) * n;
		if (Math.min(c + n, e.length) - c < n && e.length > n) {
			let r = e.slice();
			return r[r.length - 1] = t, this.yr(r, n, a, i, o);
		}
		if (Math.floor((s - 1) / n) === Math.floor(s / n) || r.length === 1) {
			let l = Math.min(c + n, e.length), u = l - c;
			if (u <= 0) return r;
			let d = u === 1 ? this.Nr(c === s ? t : e[c], !0) : this.Qr(e, c, l, s, t, a, i, o);
			return r[r.length - 1] = this.ih(d, i), r;
		}
		{
			let r = e.slice();
			return r[r.length - 1] = t, this.yr(r, n, a, i, o);
		}
	}
	Nr(e, t = !1) {
		return {
			Hr: e.$n,
			Ur: e.$n,
			$r: e.wt,
			jr: e.wt,
			qr: e.Wt[0],
			Yr: e.Wt[1],
			Kr: e.Wt[2],
			Zr: e.Wt[3],
			Gr: e.Gr ?? 1,
			Xr: e.ce,
			Or: t
		};
	}
	kr(e) {
		let t = this.nh(e), n = this.Vr(e);
		return t.sh !== n && (t.Tr.clear(), t.sh = n), t;
	}
	nh(e) {
		let t = this.Sr.get(e);
		return t === void 0 && (t = {
			sh: this.Vr(e),
			Tr: /* @__PURE__ */ new Map()
		}, this.Sr.set(e, t)), t;
	}
}, tn = class extends Ct {
	constructor(e) {
		super(), this.sn = e;
	}
	Qt() {
		return this.sn;
	}
}, nn = {
	Bar: (e, t, n, r) => {
		let i = t.upColor, a = t.downColor, o = P(e(n, r)), s = F(o.Wt[0]) <= F(o.Wt[3]);
		return { eh: o.R ?? (s ? i : a) };
	},
	Candlestick: (e, t, n, r) => {
		let i = t.upColor, a = t.downColor, o = t.borderUpColor, s = t.borderDownColor, c = t.wickUpColor, l = t.wickDownColor, u = P(e(n, r)), d = F(u.Wt[0]) <= F(u.Wt[3]);
		return {
			eh: u.R ?? (d ? i : a),
			rh: u.Ht ?? (d ? o : s),
			hh: u.ah ?? (d ? c : l)
		};
	},
	Custom: (e, t, n, r) => ({ eh: P(e(n, r)).R ?? t.color }),
	Area: (e, t, n, r) => {
		let i = P(e(n, r));
		return {
			eh: i.vt ?? t.lineColor,
			vt: i.vt ?? t.lineColor,
			oh: i.oh ?? t.topColor,
			_h: i._h ?? t.bottomColor
		};
	},
	Baseline: (e, t, n, r) => {
		let i = P(e(n, r));
		return {
			eh: i.Wt[3] >= t.baseValue.price ? t.topLineColor : t.bottomLineColor,
			uh: i.uh ?? t.topLineColor,
			dh: i.dh ?? t.bottomLineColor,
			fh: i.fh ?? t.topFillColor1,
			ph: i.ph ?? t.topFillColor2,
			mh: i.mh ?? t.bottomFillColor1,
			wh: i.wh ?? t.bottomFillColor2
		};
	},
	Line: (e, t, n, r) => {
		let i = P(e(n, r));
		return {
			eh: i.R ?? t.color,
			vt: i.R ?? t.color
		};
	},
	Histogram: (e, t, n, r) => ({ eh: P(e(n, r)).R ?? t.color })
}, rn = class {
	constructor(e) {
		this.Mh = (e, t) => t === void 0 ? this.Re.Un().gh(e) : t.Wt, this.Re = e, this.bh = nn[e.Sh()];
	}
	xh(e, t) {
		return this.bh(this.Mh, this.Re.N(), e, t);
	}
};
function an(e, t, n, r, i = 0, a = t.length) {
	let o = a - i;
	for (; 0 < o;) {
		let a = o >> 1, s = i + a;
		r(t[s], n) === e ? (i = s + 1, o -= a + 1) : o = a;
	}
	return i;
}
var on = an.bind(null, !0), sn = an.bind(null, !1), cn;
(function(e) {
	e[e.NearestLeft = -1] = "NearestLeft", e[e.None = 0] = "None", e[e.NearestRight = 1] = "NearestRight";
})(cn ||= {});
var ln = 30, un = class {
	constructor() {
		this.Ch = [], this.yh = /* @__PURE__ */ new Map(), this.Ph = /* @__PURE__ */ new Map(), this.kh = [];
	}
	Th() {
		return this.Rh() > 0 ? this.Ch[this.Ch.length - 1] : null;
	}
	Dh() {
		return this.Rh() > 0 ? this.Ih(0) : null;
	}
	Qn() {
		return this.Rh() > 0 ? this.Ih(this.Ch.length - 1) : null;
	}
	Rh() {
		return this.Ch.length;
	}
	Gi() {
		return this.Rh() === 0;
	}
	Oe(e) {
		return this.Vh(e, 0) !== null;
	}
	gh(e) {
		return this.Hn(e);
	}
	Hn(e, t = 0) {
		let n = this.Vh(e, t);
		return n === null ? null : {
			...this.Bh(n),
			$n: this.Ih(n)
		};
	}
	Eh() {
		return this.Ch;
	}
	Ah(e, t, n) {
		if (this.Gi()) return null;
		let r = null;
		for (let i of n) r = dn(r, this.Lh(e, t, i));
		return r;
	}
	ht(e) {
		this.Ph.clear(), this.yh.clear(), this.Ch = e, this.kh = e.map((e) => e.$n);
	}
	zh() {
		return this.kh;
	}
	Ih(e) {
		return this.Ch[e].$n;
	}
	Bh(e) {
		return this.Ch[e];
	}
	Vh(e, t) {
		let n = this.Oh(e);
		if (n === null && t !== 0) switch (t) {
			case -1: return this.Nh(e);
			case 1: return this.Fh(e);
			default: throw TypeError("Unknown search mode");
		}
		return n;
	}
	Nh(e) {
		let t = this.Wh(e);
		return t > 0 && --t, t !== this.Ch.length && this.Ih(t) < e ? t : null;
	}
	Fh(e) {
		let t = this.Hh(e);
		return t !== this.Ch.length && e < this.Ih(t) ? t : null;
	}
	Oh(e) {
		let t = this.Wh(e);
		return t === this.Ch.length || e < this.Ch[t].$n ? null : t;
	}
	Wh(e) {
		return on(this.Ch, e, (e, t) => e.$n < t);
	}
	Hh(e) {
		return sn(this.Ch, e, (e, t) => e.$n > t);
	}
	Uh(e, t, n) {
		let r = null;
		for (let i = e; i < t; i++) {
			let e = this.Ch[i].Wt[n];
			Number.isNaN(e) || (r === null ? r = {
				$h: e,
				jh: e
			} : (e < r.$h && (r.$h = e), e > r.jh && (r.jh = e)));
		}
		return r;
	}
	Lh(e, t, n) {
		if (this.Gi()) return null;
		let r = null, i = P(this.Dh()), a = P(this.Qn()), o = Math.max(e, i), s = Math.min(t, a), c = Math.ceil(o / ln) * ln, l = Math.max(c, Math.floor(s / ln) * ln);
		{
			let e = this.Wh(o), i = this.Hh(Math.min(s, c, t));
			r = dn(r, this.Uh(e, i, n));
		}
		let u = this.yh.get(n);
		u === void 0 && (u = /* @__PURE__ */ new Map(), this.yh.set(n, u));
		for (let e = Math.max(c + 1, o); e < l; e += ln) {
			let t = Math.floor(e / ln), i = u.get(t);
			if (i === void 0) {
				let e = this.Wh(t * ln), r = this.Hh((t + 1) * ln - 1);
				i = this.Uh(e, r, n), u.set(t, i);
			}
			r = dn(r, i);
		}
		{
			let e = this.Wh(l), t = this.Hh(s);
			r = dn(r, this.Uh(e, t, n));
		}
		return r;
	}
};
function dn(e, t) {
	return e === null ? t : t === null ? e : {
		$h: Math.min(e.$h, t.$h),
		jh: Math.max(e.jh, t.jh)
	};
}
function fn() {
	return new un();
}
var pn = { setLineStyle: M }, mn = class {
	constructor(e) {
		this.qh = e;
	}
	st(e, t, n) {
		this.qh.draw(e, pn);
	}
	Yh(e, t, n) {
		this.qh.drawBackground?.(e, pn);
	}
}, hn = class {
	constructor(e) {
		this.Ls = null, this.Kh = e;
	}
	Tt() {
		let e = this.Kh.renderer();
		if (e === null) return null;
		if (this.Ls?.Zh === e) return this.Ls.Gh;
		let t = new mn(e);
		return this.Ls = {
			Zh: e,
			Gh: t
		}, t;
	}
	Xh() {
		return this.Kh.zOrder?.() ?? "normal";
	}
}, gn = class {
	constructor(e) {
		this.Jh = null, this.Qh = e;
	}
	ta() {
		return this.Qh;
	}
	Nn() {
		this.Qh.updateAllViews?.();
	}
	jn() {
		let e = this.Qh.paneViews?.() ?? [];
		if (this.Jh?.Zh === e) return this.Jh.Gh;
		let t = e.map((e) => new hn(e));
		return this.Jh = {
			Zh: e,
			Gh: t
		}, t;
	}
	Qs(e, t) {
		return this.Qh.hitTest?.(e, t) ?? null;
	}
}, _n = class extends gn {
	cn() {
		return [];
	}
}, vn = class {
	constructor(e) {
		this.qh = e;
	}
	st(e, t, n) {
		this.qh.draw(e, pn);
	}
	Yh(e, t, n) {
		this.qh.drawBackground?.(e, pn);
	}
}, yn = class {
	constructor(e) {
		this.Ls = null, this.Kh = e;
	}
	Tt() {
		let e = this.Kh.renderer();
		if (e === null) return null;
		if (this.Ls?.Zh === e) return this.Ls.Gh;
		let t = new vn(e);
		return this.Ls = {
			Zh: e,
			Gh: t
		}, t;
	}
	Xh() {
		return this.Kh.zOrder?.() ?? "normal";
	}
};
function bn(e) {
	return {
		ri: e.text(),
		Ei: e.coordinate(),
		Vi: e.fixedCoordinate?.(),
		R: e.textColor(),
		G: e.backColor(),
		It: e.visible?.() ?? !0,
		pi: e.tickVisible?.() ?? !0
	};
}
var xn = class {
	constructor(e, t) {
		this.Xt = new xt(), this.ia = e, this.na = t;
	}
	Tt() {
		return this.Xt.ht({
			nn: this.na.nn(),
			...bn(this.ia)
		}), this.Xt;
	}
}, Sn = class extends vt {
	constructor(e, t) {
		super(), this.ia = e, this.Ki = t;
	}
	Yi(e, t, n) {
		let r = bn(this.ia);
		n.G = r.G, e.R = r.R;
		let i = 2 / 12 * this.Ki.P();
		n.Ti = i, n.Ri = i, n.Ei = r.Ei, n.Vi = r.Vi, e.ri = r.ri, e.It = r.It, e.pi = r.pi;
	}
}, Cn = class extends gn {
	constructor(e, t) {
		super(e), this.sa = null, this.ea = null, this.ra = null, this.ha = null, this.Re = t;
	}
	dn() {
		let e = this.Qh.timeAxisViews?.() ?? [];
		if (this.sa?.Zh === e) return this.sa.Gh;
		let t = this.Re.Qt().Et(), n = e.map((e) => new xn(e, t));
		return this.sa = {
			Zh: e,
			Gh: n
		}, n;
	}
	qn() {
		let e = this.Qh.priceAxisViews?.() ?? [];
		if (this.ea?.Zh === e) return this.ea.Gh;
		let t = this.Re.Ft(), n = e.map((e) => new Sn(e, t));
		return this.ea = {
			Zh: e,
			Gh: n
		}, n;
	}
	aa() {
		let e = this.Qh.priceAxisPaneViews?.() ?? [];
		if (this.ra?.Zh === e) return this.ra.Gh;
		let t = e.map((e) => new yn(e));
		return this.ra = {
			Zh: e,
			Gh: t
		}, t;
	}
	la() {
		let e = this.Qh.timeAxisPaneViews?.() ?? [];
		if (this.ha?.Zh === e) return this.ha.Gh;
		let t = e.map((e) => new yn(e));
		return this.ha = {
			Zh: e,
			Gh: t
		}, t;
	}
	oa(e, t) {
		return this.Qh.autoscaleInfo?.(e, t) ?? null;
	}
};
function wn(e, t, n, r) {
	e.forEach((e) => {
		t(e).forEach((e) => {
			e.Xh() === n && r.push(e);
		});
	});
}
function Tn(e) {
	return e.jn();
}
function En(e) {
	return e.aa();
}
function Dn(e) {
	return e.la();
}
var On = [
	"Area",
	"Line",
	"Baseline"
], kn = class extends tn {
	constructor(e, t, n, r, i) {
		super(e), this.qt = fn(), this.pr = new Gt(this), this._a = [], this.ua = new Vt(this), this.ca = null, this.da = null, this.fa = null, this.pa = [], this.va = new en(), this.ma = /* @__PURE__ */ new Map(), this.wa = null, this.yn = n, this.Ma = t;
		let a = new Kt(this);
		if (this.mn = [a], this.vr = new Lt(a, this, e), On.includes(this.Ma) && (this.ca = new Wt(this)), this.ga(), this.Kh = r(this, this.Qt(), i), this.Ma === "Custom") {
			let e = this.Kh;
			e.ba && this.Sa(e.ba);
		}
	}
	m() {
		this.fa !== null && clearTimeout(this.fa);
	}
	He(e) {
		return this.yn.priceLineColor || e;
	}
	Le(e) {
		let t = { ze: !0 }, n = this.Ft();
		if (this.Qt().Et().Gi() || n.Gi() || this.qt.Gi()) return t;
		let r = this.Qt().Et().Ae(), i = this.Lt();
		if (r === null || i === null) return t;
		let a, o;
		if (e) {
			let e = this.qt.Th();
			if (e === null) return t;
			a = e, o = e.$n;
		} else {
			let e = this.qt.Hn(r.bi(), -1);
			if (e === null || (a = this.qt.gh(e.$n), a === null)) return t;
			o = e.$n;
		}
		let s = a.Wt[3], c = this.xa().xh(o, { Wt: a }), l = n.Nt(s, i.Wt);
		return {
			ze: !1,
			Mt: s,
			ri: n.Ji(s, i.Wt),
			Ye: n.Ca(s),
			Ke: n.ya(s, i.Wt),
			R: c.eh,
			Ei: l,
			$n: o
		};
	}
	xa() {
		return this.da !== null || (this.da = new rn(this)), this.da;
	}
	N() {
		return this.yn;
	}
	mr(e) {
		let t = this.Qt(), { priceScaleId: n, visible: r, priceFormat: i } = e;
		n !== void 0 && n !== this.yn.priceScaleId && t.Pa(this, n), r !== void 0 && r !== this.yn.visible && t.ka();
		let a = e.conflationThresholdFactor !== void 0;
		We(this.yn, e), Object.prototype.hasOwnProperty.call(e, "autoscaleInfoProvider") && e.autoscaleInfoProvider === void 0 && (this.yn.autoscaleInfoProvider = void 0), a && (this.ma.clear(), this.Qt().wr()), i !== void 0 && (this.ga(), t.Ta()), t.Ra(this), t.Da(), this.Kh.Pt("options");
	}
	ht(e, t) {
		this.qt.ht(e), this.ma.clear();
		let n = this.Qt().Et().N();
		n.enableConflation && n.precomputeConflationOnInit && this.Ia(n.precomputeConflationPriority), this.Va(), this.ca !== null && (t && t.Ba ? this.ca.Ie() : e.length === 0 && this.ca.De());
		let r = this.Qt().Ks(this);
		this.Qt().Ea(r), this.Qt().Ra(this), this.Qt().Da(), this.Qt().wr();
	}
	Va() {
		this.Kh.Pt("data");
	}
	Aa(e) {
		let t = new $t(this, e);
		return this._a.push(t), this.Qt().Ra(this), t;
	}
	La(e) {
		let t = this._a.indexOf(e);
		t !== -1 && this._a.splice(t, 1), this.Qt().Ra(this);
	}
	za() {
		return this._a;
	}
	Sh() {
		return this.Ma;
	}
	Lt() {
		let e = this.Oa();
		return e === null ? null : {
			Wt: e.Wt[3],
			Na: e.wt
		};
	}
	Oa() {
		let e = this.Qt().Et().Ae();
		if (e === null) return null;
		let t = e.Fa();
		return this.qt.Hn(t, 1);
	}
	Un() {
		return this.qt;
	}
	Sa(e) {
		this.wa = e, this.ma.clear();
	}
	Wa() {
		return !!this.Qt().Et().N().enableConflation && this.Ha() > 1;
	}
	Dr(e) {
		if (!this.Wa()) return;
		let t = this.Ha();
		if (!this.ma.has(t)) return;
		let n = this.Ma === "Custom", r = n && this.wa || void 0, i = n && this.Kh.Ua ? (e) => {
			let t = e, n = this.Kh.Ua(t);
			return Array.isArray(n) ? n : [typeof n == "number" ? n : 0];
		} : void 0, a = this.va.Dr(this.qt.Eh(), e, t, r, n, i), o = fn();
		o.ht(a), this.ma.set(t, o);
	}
	$a() {
		let e = this.Qt().Et().N().enableConflation;
		if (this.Ma === "Custom" && this.wa === null || !e) return this.qt;
		let t = this.Ha();
		return this.ma.get(t) || (this.ja(t), this.ma.get(t) ?? this.qt);
	}
	qa(e) {
		let t = this.qt.gh(e);
		return t === null ? null : this.Ma === "Bar" || this.Ma === "Candlestick" || this.Ma === "Custom" ? {
			qr: t.Wt[0],
			Yr: t.Wt[1],
			Kr: t.Wt[2],
			Zr: t.Wt[3]
		} : t.Wt[3];
	}
	Ya(e) {
		let t = [];
		wn(this.pa, Tn, "top", t);
		let n = this.ca;
		return n !== null && n.It() && (this.fa === null && n.Be() && (this.fa = setTimeout(() => {
			this.fa = null, this.Qt().Ka();
		}, 0)), n.Ve(), t.unshift(n)), t;
	}
	jn() {
		let e = [];
		this.Za() || e.push(this.ua), e.push(this.Kh, this.pr);
		let t = this._a.map((e) => e.Mr());
		return e.push(...t), wn(this.pa, Tn, "normal", e), e;
	}
	Ga() {
		let e = this.Kh.Ga?.() ?? null;
		if (e === null) return null;
		let t = [];
		this.Za() || t.push(this.ua), t.push(...e.Xa), wn(this.pa, Tn, "normal", t);
		let n = [];
		n.push(...e.Ya, this.pr);
		let r = this._a.map((e) => e.Mr());
		return n.push(...r), {
			Xa: t,
			Ya: n
		};
	}
	Ja() {
		return this.Qa(Tn, "bottom");
	}
	tl(e) {
		return this.Qa(En, e);
	}
	il(e) {
		return this.Qa(Dn, e);
	}
	nl(e, t) {
		return this.pa.map((n) => n.Qs(e, t)).filter((e) => e !== null);
	}
	cn() {
		return [this.vr, ...this._a.map((e) => e.gr())];
	}
	qn(e, t) {
		if (t !== this.hn && !this.Za()) return [];
		let n = [...this.mn];
		for (let e of this._a) n.push(e.br());
		return this.pa.forEach((e) => {
			n.push(...e.qn());
		}), n;
	}
	dn() {
		let e = [];
		return this.pa.forEach((t) => {
			e.push(...t.dn());
		}), e;
	}
	oa(e, t) {
		if (this.yn.autoscaleInfoProvider != null) {
			let n = this.yn.autoscaleInfoProvider(() => {
				let n = this.sl(e, t);
				return n === null ? null : n.er();
			});
			return Jt.rr(n);
		}
		return this.sl(e, t);
	}
	Zh() {
		let e = this.yn.priceFormat;
		return e.base ?? 1 / e.minMove;
	}
	el() {
		return this.rl;
	}
	Nn() {
		this.Kh.Pt();
		for (let e of this.mn) e.Pt();
		for (let e of this._a) e.Pt();
		this.pr.Pt(), this.ua.Pt(), this.ca?.Pt(), this.pa.forEach((e) => e.Nn());
	}
	Ft() {
		return P(super.Ft());
	}
	At(e) {
		if (this.Ma !== "Line" && this.Ma !== "Area" && this.Ma !== "Baseline" || !this.yn.crosshairMarkerVisible) return null;
		let t = this.qt.gh(e);
		return t === null ? null : {
			Mt: t.Wt[3],
			ft: this.hl(),
			Ht: this.al(),
			Ot: this.ll(),
			zt: this.ol(e)
		};
	}
	Ue() {
		return this.yn.title;
	}
	It() {
		return this.yn.visible;
	}
	_l(e) {
		this.pa.push(new Cn(e, this));
	}
	ul(e) {
		this.pa = this.pa.filter((t) => t.ta() !== e);
	}
	cl() {
		if (this.Ma === "Custom") return (e) => this.Kh.Ua(e);
	}
	dl() {
		if (this.Ma === "Custom") return (e) => this.Kh.fl(e);
	}
	pl() {
		return this.qt.zh();
	}
	Za() {
		return !Et(this.Ft().vl());
	}
	sl(e, t) {
		if (!Ke(e) || !Ke(t) || this.qt.Gi()) return null;
		let n = this.Ma === "Line" || this.Ma === "Area" || this.Ma === "Baseline" || this.Ma === "Histogram" ? [3] : [2, 1], r = this.qt.Ah(e, t, n), i = r === null ? null : new L(r.$h, r.jh), a = null;
		if (this.Sh() === "Histogram") {
			let e = this.yn.base, t = new L(e, e);
			i = i === null ? t : i.Ss(t);
		}
		return this.pa.forEach((n) => {
			let r = n.oa(e, t);
			if (r?.priceRange) {
				let e = new L(r.priceRange.minValue, r.priceRange.maxValue);
				i = i === null ? e : i.Ss(e);
			}
			r?.margins && (a = r.margins);
		}), new Jt(i, a);
	}
	hl() {
		switch (this.Ma) {
			case "Line":
			case "Area":
			case "Baseline": return this.yn.crosshairMarkerRadius;
		}
		return 0;
	}
	al() {
		switch (this.Ma) {
			case "Line":
			case "Area":
			case "Baseline": {
				let e = this.yn.crosshairMarkerBorderColor;
				if (e.length !== 0) return e;
			}
		}
		return null;
	}
	ll() {
		switch (this.Ma) {
			case "Line":
			case "Area":
			case "Baseline": return this.yn.crosshairMarkerBorderWidth;
		}
		return 0;
	}
	ol(e) {
		switch (this.Ma) {
			case "Line":
			case "Area":
			case "Baseline": {
				let e = this.yn.crosshairMarkerBackgroundColor;
				if (e.length !== 0) return e;
			}
		}
		return this.xa().xh(e).eh;
	}
	ga() {
		switch (this.yn.priceFormat.type) {
			case "custom": {
				let e = this.yn.priceFormat.formatter;
				this.rl = {
					format: e,
					formatTickmarks: this.yn.priceFormat.tickmarksFormatter ?? ((t) => t.map(e))
				};
				break;
			}
			case "volume":
				this.rl = new Nt(this.yn.priceFormat.precision);
				break;
			case "percent":
				this.rl = new Mt(10 ** this.yn.priceFormat.precision);
				break;
			default: {
				let e = 10 ** this.yn.priceFormat.precision;
				this.rl = new jt(e, this.yn.priceFormat.minMove * e);
			}
		}
		this.hn !== null && this.hn.ml();
	}
	Qa(e, t) {
		let n = [];
		return wn(this.pa, e, t, n), n;
	}
	Ha() {
		let { wl: e, Ml: t, gl: n } = this.bl();
		return this.va.Cr(e, t, n);
	}
	bl() {
		let e = this.Qt().Et(), t = e.wl(), n = window.devicePixelRatio || 1, r = e.N().conflationThresholdFactor;
		return {
			wl: t,
			Ml: n,
			gl: this.yn.conflationThresholdFactor ?? r ?? 1
		};
	}
	Sl(e) {
		let t = this.qt.Eh(), n;
		if (this.Ma === "Custom" && this.wa !== null) {
			let r = this.cl();
			if (!r) throw Error(Xt);
			n = this.va.yr(t, e, this.wa, !0, (e) => r(e));
		} else n = this.va.yr(t, e);
		let r = fn();
		return r.ht(n), r;
	}
	ja(e) {
		let t = this.Sl(e);
		this.ma.set(e, t);
	}
	Ia(e) {
		if (this.Ma === "Custom" && (this.wa === null || !this.cl())) return;
		this.ma.clear();
		let t = this.Qt().Et().xl();
		for (let n of t) {
			let t = () => {
				this.Cl(n);
			}, r = typeof window == "object" && window || typeof self == "object" && self || void 0;
			r?.scheduler?.postTask ? r.scheduler.postTask(() => {
				t();
			}, { priority: e }) : Promise.resolve().then(() => t());
		}
	}
	Cl(e) {
		if (this.ma.has(e) || this.qt.Eh().length === 0) return;
		let t = this.Sl(e);
		this.ma.set(e, t);
	}
}, An = [3], jn = [
	0,
	1,
	2,
	3
], Mn = class {
	constructor(e) {
		this.yn = e;
	}
	yl(e, t, n) {
		let r = e;
		if (this.yn.mode === 0) return r;
		let i = n.kn(), a = i.Lt();
		if (a === null) return r;
		let o = i.Nt(e, a), s = n.Pl().filter((e) => e instanceof kn).reduce((e, r) => {
			if (n.Zs(r) || !r.It()) return e;
			let i = r.Ft(), a = r.Un();
			if (i.Gi() || !a.Oe(t)) return e;
			let o = a.gh(t);
			if (o === null) return e;
			let s = F(r.Lt()), c = this.yn.mode === 3 ? jn : An;
			return e.concat(c.map((e) => i.Nt(o.Wt[e], s.Wt)));
		}, []);
		if (s.length === 0) return r;
		s.sort((e, t) => Math.abs(e - o) - Math.abs(t - o));
		let c = s[0];
		return r = i.Tn(c, a), r;
	}
};
function Nn(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function Pn(e, t, n) {
	return t - e <= n;
}
var Fn = class extends at {
	constructor() {
		super(...arguments), this.qt = null;
	}
	ht(e) {
		this.qt = e;
	}
	et({ context: e, bitmapSize: t, horizontalPixelRatio: n, verticalPixelRatio: r }) {
		if (this.qt === null) return;
		let i = Math.max(1, Math.floor(n));
		e.lineWidth = i, function(e, t) {
			e.save(), e.lineWidth % 2 && e.translate(.5, .5), t(), e.restore();
		}(e, () => {
			let a = P(this.qt);
			if (a.kl) {
				e.strokeStyle = a.Tl, M(e, a.Rl), e.beginPath();
				for (let r of a.Dl) {
					let a = Math.round(r.Il * n);
					e.moveTo(a, -i), e.lineTo(a, t.height + i);
				}
				e.stroke();
			}
			if (a.Vl) {
				e.strokeStyle = a.Bl, M(e, a.El), e.beginPath();
				for (let n of a.Al) {
					let a = Math.round(n.Il * r);
					e.moveTo(-i, a), e.lineTo(t.width + i, a);
				}
				e.stroke();
			}
		});
	}
}, In = class {
	constructor(e) {
		this.Xt = new Fn(), this.xt = !0, this.yt = e;
	}
	Pt() {
		this.xt = !0;
	}
	Tt() {
		if (this.xt) {
			let e = this.yt.Qt().N().grid, t = {
				Vl: e.horzLines.visible,
				kl: e.vertLines.visible,
				Bl: e.horzLines.color,
				Tl: e.vertLines.color,
				El: e.horzLines.style,
				Rl: e.vertLines.style,
				Al: this.yt.kn().Ll(),
				Dl: (this.yt.Qt().Et().Ll() || []).map((e) => ({ Il: e.coord }))
			};
			this.Xt.ht(t), this.xt = !1;
		}
		return this.Xt;
	}
}, Ln = class {
	constructor(e) {
		this.Kh = new In(e);
	}
	Mr() {
		return this.Kh;
	}
}, Rn = {
	zl: 4,
	Ol: 1e-4
};
function zn(e, t) {
	let n = 100 * (e - t) / t;
	return t < 0 ? -n : n;
}
function Bn(e, t) {
	return new L(zn(e.Qe(), t), zn(e.tr(), t));
}
function Vn(e, t) {
	let n = 100 * (e - t) / t + 100;
	return t < 0 ? -n : n;
}
function Hn(e, t) {
	return new L(Vn(e.Qe(), t), Vn(e.tr(), t));
}
function Un(e, t) {
	let n = Math.abs(e);
	if (n < 1e-15) return 0;
	let r = Math.log10(n + t.Ol) + t.zl;
	return e < 0 ? -r : r;
}
function Wn(e, t) {
	let n = Math.abs(e);
	if (n < 1e-15) return 0;
	let r = 10 ** (n - t.zl) - t.Ol;
	return e < 0 ? -r : r;
}
function Gn(e, t) {
	return e === null ? null : new L(Un(e.Qe(), t), Un(e.tr(), t));
}
function Kn(e, t) {
	return e === null ? null : new L(Wn(e.Qe(), t), Wn(e.tr(), t));
}
function qn(e) {
	if (e === null) return Rn;
	let t = Math.abs(e.tr() - e.Qe());
	if (t >= 1 || t < 1e-15) return Rn;
	let n = Math.ceil(Math.abs(Math.log10(t))), r = Rn.zl + n;
	return {
		zl: r,
		Ol: 1 / 10 ** r
	};
}
var Jn = class {
	constructor(e, t) {
		if (this.Nl = e, this.Fl = t, function(e) {
			if (e < 0) return !1;
			if (e > 1e18) return !0;
			for (let t = e; t > 1; t /= 10) if (t % 10 != 0) return !1;
			return !0;
		}(this.Nl)) this.Wl = [
			2,
			2.5,
			2
		];
		else {
			this.Wl = [];
			for (let e = this.Nl; e !== 1;) {
				if (e % 2 == 0) this.Wl.push(2), e /= 2;
				else {
					if (e % 5 != 0) throw Error("unexpected base");
					this.Wl.push(2, 2.5), e /= 5;
				}
				if (this.Wl.length > 100) throw Error("something wrong with base");
			}
		}
	}
	Hl(e, t, n) {
		let r = this.Nl === 0 ? 0 : 1 / this.Nl, i = 10 ** Math.max(0, Math.ceil(Math.log10(e - t))), a = 0, o = this.Fl[0];
		for (;;) {
			let e = Pn(i, r, 1e-14) && i > r + 1e-14, t = Pn(i, n * o, 1e-14), s = Pn(i, 1, 1e-14);
			if (!(e && t && s)) break;
			i /= o, o = this.Fl[++a % this.Fl.length];
		}
		if (i <= r + 1e-14 && (i = r), i = Math.max(1, i), this.Wl.length > 0 && (s = i, c = 1, l = 1e-14, Math.abs(s - c) < l)) for (a = 0, o = this.Wl[0]; Pn(i, n * o, 1e-14) && i > r + 1e-14;) i /= o, o = this.Wl[++a % this.Wl.length];
		var s, c, l;
		return i;
	}
}, Yn = class {
	constructor(e, t, n, r) {
		this.Ul = [], this.Ki = e, this.Nl = t, this.$l = n, this.jl = r;
	}
	Hl(e, t) {
		if (e < t) throw Error("high < low");
		let n = this.Ki.$t(), r = (e - t) * this.ql() / n, i = new Jn(this.Nl, [
			2,
			2.5,
			2
		]), a = new Jn(this.Nl, [
			2,
			2,
			2.5
		]), o = new Jn(this.Nl, [
			2.5,
			2,
			2
		]), s = [];
		return s.push(i.Hl(e, t, r), a.Hl(e, t, r), o.Hl(e, t, r)), function(e) {
			if (e.length < 1) throw Error("array is empty");
			let t = e[0];
			for (let n = 1; n < e.length; ++n) e[n] < t && (t = e[n]);
			return t;
		}(s);
	}
	Yl() {
		let e = this.Ki, t = e.Lt();
		if (t === null) return void (this.Ul = []);
		let n = e.$t(), r = this.$l(n - 1, t), i = this.$l(0, t), a = this.Ki.N().entireTextOnly ? this.Kl() / 2 : 0, o = a, s = n - 1 - a, c = Math.max(r, i), l = Math.min(r, i);
		if (c === l) return void (this.Ul = []);
		let u = this.Hl(c, l);
		if (this.Zl(t, u, c, l, o, s), e.Gl() && this.Xl(u, l, c)) {
			let e = this.Ki.Jl();
			this.Ql(t, u, o, s, e, 2 * e);
		}
		let d = this.Ul.map((e) => e.io), f = this.Ki.no(d);
		for (let e = 0; e < this.Ul.length; e++) this.Ul[e].so = f[e];
	}
	Ll() {
		return this.Ul;
	}
	Kl() {
		return this.Ki.P();
	}
	ql() {
		return Math.ceil(this.Kl() * this.Ki.N().tickMarkDensity);
	}
	Zl(e, t, n, r, i, a) {
		let o = this.Ul, s = this.Ki, c = n % t;
		c += c < 0 ? t : 0;
		let l = n >= r ? 1 : -1, u = null, d = 0;
		for (let f = n - c; f > r; f -= t) {
			let n = this.jl(f, e, !0);
			u !== null && Math.abs(n - u) < this.ql() || n < i || n > a || (d < o.length ? (o[d].Il = n, o[d].so = s.eo(f), o[d].io = f) : o.push({
				Il: n,
				so: s.eo(f),
				io: f
			}), d++, u = n, s.ro() && (t = this.Hl(f * l, r)));
		}
		o.length = d;
	}
	Ql(e, t, n, r, i, a) {
		let o = this.Ul, s = this.ho(e, n, i, a), c = this.ho(e, r, -a, -i), l = this.jl(0, e, !0) - this.jl(t, e, !0);
		o.length > 0 && o[0].Il - s.Il < l / 2 && o.shift(), o.length > 0 && c.Il - o[o.length - 1].Il < l / 2 && o.pop(), o.unshift(s), o.push(c);
	}
	ho(e, t, n, r) {
		let i = (n + r) / 2, a = this.$l(t + n, e), o = this.$l(t + r, e), s = Math.min(a, o), c = Math.max(a, o), l = Math.max(.1, this.Hl(c, s)), u = this.$l(t + i, e), d = u - u % l, f = this.jl(d, e, !0);
		return {
			so: this.Ki.eo(d),
			Il: f,
			io: d
		};
	}
	Xl(e, t, n) {
		let r = F(this.Ki.lr());
		return this.Ki.ro() && (r = Kn(r, this.Ki.ao())), r.Qe() - t < e && n - r.tr() < e;
	}
};
function Xn(e) {
	return e.slice().sort((e, t) => P(e.ln()) - P(t.ln()));
}
var Zn;
(function(e) {
	e[e.Normal = 0] = "Normal", e[e.Logarithmic = 1] = "Logarithmic", e[e.Percentage = 2] = "Percentage", e[e.IndexedTo100 = 3] = "IndexedTo100";
})(Zn ||= {});
var Qn = new Mt(), $n = new jt(100, 1);
function er(e) {
	return {
		visible: !0,
		autoScale: !0,
		...Ye(e)
	};
}
var tr = class {
	constructor(e, t, n, r, i) {
		this.lo = 0, this.oo = null, this.hr = null, this._o = null, this.uo = {
			co: !1,
			do: null
		}, this.fo = !1, this.po = 0, this.vo = 0, this.mo = new I(), this.wo = new I(), this.Mo = [], this.bo = null, this.So = null, this.xo = null, this.Co = null, this.yo = null, this.rl = $n, this.Po = qn(null), this.ko = e, this.yn = t, this.To = n, this.Ro = r, this.Do = i, this.Io = new Yn(this, 100, this.Vo.bind(this), this.Bo.bind(this));
	}
	vl() {
		return this.ko;
	}
	N() {
		return this.yn;
	}
	mr(e) {
		if (We(this.yn, e), this.ml(), e.mode !== void 0 && this.Eo({ ue: e.mode }), e.scaleMargins !== void 0) {
			let t = Ue(e.scaleMargins.top), n = Ue(e.scaleMargins.bottom);
			if (t < 0 || t > 1) throw Error(`Invalid top margin - expect value between 0 and 1, given=${t}`);
			if (n < 0 || n > 1) throw Error(`Invalid bottom margin - expect value between 0 and 1, given=${n}`);
			if (t + n > 1) throw Error(`Invalid margins - sum of margins must be less than 1, given=${t + n}`);
			this.Ao(), this.xo = null;
		}
	}
	Lo() {
		return this.yn.autoScale;
	}
	zo() {
		return this.fo;
	}
	ro() {
		return this.yn.mode === 1;
	}
	qe() {
		return this.yn.mode === 2;
	}
	Oo() {
		return this.yn.mode === 3;
	}
	ao() {
		return this.Po;
	}
	ue() {
		return {
			hs: this.yn.autoScale,
			No: this.yn.invertScale,
			ue: this.yn.mode
		};
	}
	Eo(e) {
		let t = this.ue(), n = null;
		e.hs !== void 0 && (this.yn.autoScale = e.hs), e.ue !== void 0 && (this.yn.mode = e.ue, e.ue !== 2 && e.ue !== 3 || (this.yn.autoScale = !0), this.uo.co = !1), t.ue === 1 && e.ue !== t.ue && (function(e, t) {
			if (e === null) return !1;
			let n = Wn(e.Qe(), t), r = Wn(e.tr(), t);
			return isFinite(n) && isFinite(r);
		}(this.hr, this.Po) ? (n = Kn(this.hr, this.Po), n !== null && this.Fo(n)) : this.yn.autoScale = !0), e.ue === 1 && e.ue !== t.ue && (n = Gn(this.hr, this.Po), n !== null && this.Fo(n));
		let r = t.ue !== this.yn.mode;
		r && (t.ue === 2 || this.qe()) && this.ml(), r && (t.ue === 3 || this.Oo()) && this.ml(), e.No !== void 0 && t.No !== e.No && (this.yn.invertScale = e.No, this.Wo()), this.wo.p(t, this.ue());
	}
	Ho() {
		return this.wo;
	}
	P() {
		return this.To.fontSize;
	}
	$t() {
		return this.lo;
	}
	Uo(e) {
		this.lo !== e && (this.lo = e, this.Ao(), this.xo = null);
	}
	$o() {
		if (this.oo) return this.oo;
		let e = this.$t() - this.jo() - this.qo();
		return this.oo = e, e;
	}
	lr() {
		return this.Yo(), this.hr;
	}
	Fo(e, t) {
		let n = this.hr;
		(t || n === null && e !== null || n !== null && !n.Xe(e)) && (this.xo = null, this.hr = e);
	}
	Ko(e) {
		this.Fo(e), this.Zo(e !== null);
	}
	Gi() {
		return this.Yo(), this.lo === 0 || !this.hr || this.hr.Gi();
	}
	Go(e) {
		return this.No() ? e : this.$t() - 1 - e;
	}
	Nt(e, t) {
		return this.qe() ? e = zn(e, t) : this.Oo() && (e = Vn(e, t)), this.Bo(e, t);
	}
	Xo(e, t, n) {
		this.Yo();
		let r = this.qo(), i = P(this.lr()), a = i.Qe(), o = i.tr(), s = this.$o() - 1, c = this.No(), l = s / (o - a), u = n === void 0 ? 0 : n.from, d = n === void 0 ? e.length : n.to, f = this.Jo();
		for (let n = u; n < d; n++) {
			let i = e[n], o = i.Mt;
			if (isNaN(o)) continue;
			let s = o;
			f !== null && (s = f(i.Mt, t));
			let u = r + l * (s - a);
			i.ut = c ? u : this.lo - 1 - u;
		}
	}
	Qo(e, t, n) {
		this.Yo();
		let r = this.qo(), i = P(this.lr()), a = i.Qe(), o = i.tr(), s = this.$o() - 1, c = this.No(), l = s / (o - a), u = n === void 0 ? 0 : n.from, d = n === void 0 ? e.length : n.to, f = this.Jo();
		for (let n = u; n < d; n++) {
			let i = e[n], o = i.qr, s = i.Yr, u = i.Kr, d = i.Zr;
			f !== null && (o = f(i.qr, t), s = f(i.Yr, t), u = f(i.Kr, t), d = f(i.Zr, t));
			let p = r + l * (o - a), m = c ? p : this.lo - 1 - p;
			i.t_ = m, p = r + l * (s - a), m = c ? p : this.lo - 1 - p, i.i_ = m, p = r + l * (u - a), m = c ? p : this.lo - 1 - p, i.n_ = m, p = r + l * (d - a), m = c ? p : this.lo - 1 - p, i.s_ = m;
		}
	}
	Tn(e, t) {
		let n = this.Vo(e, t);
		return this.e_(n, t);
	}
	e_(e, t) {
		let n = e;
		return this.qe() ? n = function(e, t) {
			return t < 0 && (e = -e), e / 100 * t + t;
		}(n, t) : this.Oo() && (n = function(e, t) {
			return e -= 100, t < 0 && (e = -e), e / 100 * t + t;
		}(n, t)), n;
	}
	Pl() {
		return this.Mo;
	}
	Dt() {
		return this.So ||= Xn(this.Mo), this.So;
	}
	r_(e) {
		this.Mo.indexOf(e) === -1 && (this.Mo.push(e), this.ml(), this.h_());
	}
	a_(e) {
		let t = this.Mo.indexOf(e);
		if (t === -1) throw Error("source is not attached to scale");
		this.Mo.splice(t, 1), this.Mo.length === 0 && (this.Eo({ hs: !0 }), this.Fo(null)), this.ml(), this.h_();
	}
	Lt() {
		let e = null;
		for (let t of this.Mo) {
			let n = t.Lt();
			n !== null && (e === null || n.Na < e.Na) && (e = n);
		}
		return e === null ? null : e.Wt;
	}
	No() {
		return this.yn.invertScale;
	}
	Ll() {
		let e = this.Lt() === null;
		if (this.xo !== null && (e || this.xo.l_ === e)) return this.xo.Ll;
		this.Io.Yl();
		let t = this.Io.Ll();
		return this.xo = {
			Ll: t,
			l_: e
		}, this.mo.p(), t;
	}
	o_() {
		return this.mo;
	}
	__(e) {
		this.qe() || this.Oo() || this.Co === null && this._o === null && (this.Gi() || (this.Co = this.lo - e, this._o = P(this.lr()).Je()));
	}
	u_(e) {
		if (this.qe() || this.Oo() || this.Co === null) return;
		this.Eo({ hs: !1 }), (e = this.lo - e) < 0 && (e = 0);
		let t = (this.Co + .2 * (this.lo - 1)) / (e + .2 * (this.lo - 1)), n = P(this._o).Je();
		t = Math.max(t, .1), n.nr(t), this.Fo(n);
	}
	c_() {
		this.qe() || this.Oo() || (this.Co = null, this._o = null);
	}
	d_(e) {
		this.Lo() || this.yo === null && this._o === null && (this.Gi() || (this.yo = e, this._o = P(this.lr()).Je()));
	}
	f_(e) {
		if (this.Lo() || this.yo === null) return;
		let t = P(this.lr()).ir() / (this.$o() - 1), n = e - this.yo;
		this.No() && (n *= -1);
		let r = n * t, i = P(this._o).Je();
		i.sr(r), this.Fo(i, !0), this.xo = null;
	}
	p_() {
		this.Lo() || this.yo !== null && (this.yo = null, this._o = null);
	}
	el() {
		return this.rl || this.ml(), this.rl;
	}
	Ji(e, t) {
		switch (this.yn.mode) {
			case 2: return this.v_(zn(e, t));
			case 3: return this.el().format(Vn(e, t));
			default: return this.dr(e);
		}
	}
	eo(e) {
		switch (this.yn.mode) {
			case 2: return this.v_(e);
			case 3: return this.el().format(e);
			default: return this.dr(e);
		}
	}
	no(e) {
		switch (this.yn.mode) {
			case 2: return this.m_(e);
			case 3: return this.el().formatTickmarks(e);
			default: return this.w_(e);
		}
	}
	Ca(e) {
		return this.dr(e, P(this.bo).el());
	}
	ya(e, t) {
		return e = zn(e, t), this.v_(e, Qn);
	}
	M_() {
		return this.Mo;
	}
	g_(e) {
		this.uo = {
			do: e,
			co: !1
		};
	}
	Nn() {
		this.Mo.forEach((e) => e.Nn());
	}
	Gl() {
		return this.yn.ensureEdgeTickMarksVisible && this.Lo();
	}
	Jl() {
		return this.P() / 2;
	}
	ml() {
		this.xo = null;
		let e = 1 / 0;
		this.bo = null;
		for (let t of this.Mo) t.ln() < e && (e = t.ln(), this.bo = t);
		let t = 100;
		this.bo !== null && (t = Math.round(this.bo.Zh())), this.rl = $n, this.qe() ? (this.rl = Qn, t = 100) : this.Oo() ? (this.rl = new jt(100, 1), t = 100) : this.bo !== null && (this.rl = this.bo.el()), this.Io = new Yn(this, t, this.Vo.bind(this), this.Bo.bind(this)), this.Io.Yl();
	}
	h_() {
		this.So = null;
	}
	b_() {
		return this.bo === null || this.qe() || this.Oo() ? 1 : 1 / this.bo.Zh();
	}
	Xi() {
		return this.Do;
	}
	Zo(e) {
		this.fo = e;
	}
	jo() {
		return this.No() ? this.yn.scaleMargins.bottom * this.$t() + this.vo : this.yn.scaleMargins.top * this.$t() + this.po;
	}
	qo() {
		return this.No() ? this.yn.scaleMargins.top * this.$t() + this.po : this.yn.scaleMargins.bottom * this.$t() + this.vo;
	}
	Yo() {
		this.uo.co || (this.uo.co = !0, this.S_());
	}
	Ao() {
		this.oo = null;
	}
	Bo(e, t) {
		if (this.Yo(), this.Gi()) return 0;
		e = this.ro() && e ? Un(e, this.Po) : e;
		let n = P(this.lr()), r = this.qo() + (this.$o() - 1) * (e - n.Qe()) / n.ir();
		return this.Go(r);
	}
	Vo(e, t) {
		if (this.Yo(), this.Gi()) return 0;
		let n = this.Go(e), r = P(this.lr()), i = r.Qe() + r.ir() * ((n - this.qo()) / (this.$o() - 1));
		return this.ro() ? Wn(i, this.Po) : i;
	}
	Wo() {
		this.xo = null, this.Io.Yl();
	}
	S_() {
		if (this.zo() && !this.Lo()) return;
		let e = this.uo.do;
		if (e === null) return;
		let t = null, n = this.M_(), r = 0, i = 0;
		for (let a of n) {
			if (!a.It()) continue;
			let n = a.Lt();
			if (n === null) continue;
			let o = a.oa(e.Fa(), e.bi()), s = o && o.lr();
			if (s !== null) {
				switch (this.yn.mode) {
					case 1:
						s = Gn(s, this.Po);
						break;
					case 2:
						s = Bn(s, n.Wt);
						break;
					case 3: s = Hn(s, n.Wt);
				}
				if (t = t === null ? s : t.Ss(P(s)), o !== null) {
					let e = o._r();
					e !== null && (r = Math.max(r, e.above), i = Math.max(i, e.below));
				}
			}
		}
		if (this.Gl() && (r = Math.max(r, this.Jl()), i = Math.max(i, this.Jl())), r === this.po && i === this.vo || (this.po = r, this.vo = i, this.xo = null, this.Ao()), t !== null) {
			if (t.Qe() === t.tr()) {
				this.ro() && (t = Kn(t, this.Po));
				let e = this.ro() ? 1e-8 : 1e-14, n = Math.max(5 * this.b_(), Math.abs(t.Qe()) * e);
				t = new L(t.Qe() - n, t.tr() + n), this.ro() && (t = Gn(t, this.Po));
			}
			if (this.ro()) {
				let e = Kn(t, this.Po), n = qn(e);
				if (a = n, o = this.Po, a.zl !== o.zl || a.Ol !== o.Ol) {
					let r = this._o === null ? null : Kn(this._o, this.Po);
					this.Po = n, t = Gn(e, n), r !== null && (this._o = Gn(r, n));
				}
			}
			this.Fo(t);
		} else this.hr === null && (this.Fo(new L(-.5, .5)), this.Po = qn(null));
		var a, o;
	}
	Jo() {
		return this.qe() ? zn : this.Oo() ? Vn : this.ro() ? (e) => Un(e, this.Po) : null;
	}
	x_(e, t, n) {
		return t == null ? (n === void 0 && (n = this.el()), n.format(e)) : t(e);
	}
	C_(e, t, n) {
		return t == null ? (n === void 0 && (n = this.el()), n.formatTickmarks(e)) : t(e);
	}
	dr(e, t) {
		return this.x_(e, this.Ro.priceFormatter, t);
	}
	w_(e, t) {
		let n = this.Ro.priceFormatter;
		return this.C_(e, this.Ro.tickmarksPriceFormatter ?? (n ? (e) => e.map(n) : void 0), t);
	}
	v_(e, t) {
		return this.x_(e, this.Ro.percentageFormatter, t);
	}
	m_(e, t) {
		let n = this.Ro.percentageFormatter;
		return this.C_(e, this.Ro.tickmarksPercentageFormatter ?? (n ? (e) => e.map(n) : void 0), t);
	}
};
function nr(e) {
	return e instanceof kn;
}
var rr = class {
	constructor(e, t) {
		this.Mo = [], this.y_ = /* @__PURE__ */ new Map(), this.lo = 0, this.P_ = 0, this.k_ = 1, this.So = null, this.T_ = null, this.R_ = !1, this.D_ = new I(), this.pa = [], this.na = e, this.sn = t, this.I_ = new Ln(this);
		let n = t.N();
		this.V_ = this.B_("left", n.leftPriceScale), this.E_ = this.B_("right", n.rightPriceScale), this.V_.Ho().i(this.A_.bind(this, this.V_), this), this.E_.Ho().i(this.A_.bind(this, this.E_), this), this.L_(n);
	}
	L_(e) {
		if (e.leftPriceScale && this.V_.mr(e.leftPriceScale), e.rightPriceScale && this.E_.mr(e.rightPriceScale), e.localization && (this.V_.ml(), this.E_.ml()), e.overlayPriceScales) {
			let t = Array.from(this.y_.values());
			for (let n of t) {
				let t = P(n[0].Ft());
				t.mr(e.overlayPriceScales), e.localization && t.ml();
			}
		}
	}
	z_(e) {
		switch (e) {
			case "left": return this.V_;
			case "right": return this.E_;
		}
		return this.y_.has(e) ? Ue(this.y_.get(e))[0].Ft() : null;
	}
	m() {
		this.Qt().O_().u(this), this.V_.Ho().u(this), this.E_.Ho().u(this), this.Mo.forEach((e) => {
			e.m && e.m();
		}), this.pa = this.pa.filter((e) => {
			let t = e.ta();
			return t.detached && t.detached(), !1;
		}), this.D_.p();
	}
	N_() {
		return this.k_;
	}
	F_(e) {
		this.k_ = e;
	}
	Qt() {
		return this.sn;
	}
	nn() {
		return this.P_;
	}
	$t() {
		return this.lo;
	}
	W_(e) {
		this.P_ = e, this.H_();
	}
	Uo(e) {
		this.lo = e, this.V_.Uo(e), this.E_.Uo(e), this.Mo.forEach((t) => {
			if (this.Zs(t)) {
				let n = t.Ft();
				n !== null && n.Uo(e);
			}
		}), this.H_();
	}
	U_(e) {
		this.R_ = e;
	}
	j_() {
		return this.R_;
	}
	q_() {
		return this.Mo.filter(nr);
	}
	Pl() {
		return this.Mo;
	}
	Zs(e) {
		let t = e.Ft();
		return t === null || this.V_ !== t && this.E_ !== t;
	}
	r_(e, t, n) {
		this.Y_(e, t, n ? e.ln() : this.Mo.length);
	}
	a_(e, t) {
		let n = this.Mo.indexOf(e);
		N(n !== -1, "removeDataSource: invalid data source"), this.Mo.splice(n, 1), t || this.Mo.forEach((e, t) => e._n(t));
		let r = P(e.Ft()).vl();
		if (this.y_.has(r)) {
			let t = Ue(this.y_.get(r)), n = t.indexOf(e);
			n !== -1 && (t.splice(n, 1), t.length === 0 && this.y_.delete(r));
		}
		let i = e.Ft();
		i && i.Pl().indexOf(e) >= 0 && (i.a_(e), this.K_(i)), this.Z_();
	}
	Xs(e) {
		return e === this.V_ ? "left" : e === this.E_ ? "right" : "overlay";
	}
	G_() {
		return this.V_;
	}
	X_() {
		return this.E_;
	}
	J_(e, t) {
		e.__(t);
	}
	Q_(e, t) {
		e.u_(t), this.H_();
	}
	tu(e) {
		e.c_();
	}
	iu(e, t) {
		e.d_(t);
	}
	nu(e, t) {
		e.f_(t), this.H_();
	}
	su(e) {
		e.p_();
	}
	H_() {
		this.Mo.forEach((e) => {
			e.Nn();
		});
	}
	kn() {
		let [e, t] = this.eu(), n = null;
		return e.N().visible && e.Pl().length !== 0 ? n = e : t.N().visible && t.Pl().length !== 0 ? n = t : this.Mo.length !== 0 && (n = this.Mo[0].Ft()), n === null && (n = this.Gs() ?? e), n;
	}
	Gs() {
		let [e, t] = this.eu();
		return e.N().visible ? e : t.N().visible ? t : null;
	}
	K_(e) {
		e !== null && e.Lo() && this.ru(e);
	}
	hu(e) {
		let t = this.na.Ae();
		e.Eo({ hs: !0 }), t !== null && e.g_(t), this.H_();
	}
	au() {
		this.ru(this.V_), this.ru(this.E_);
	}
	lu() {
		this.K_(this.V_), this.K_(this.E_), this.Mo.forEach((e) => {
			this.Zs(e) && this.K_(e.Ft());
		}), this.H_(), this.sn.wr();
	}
	Dt() {
		return this.So === null && (this.So = Xn(this.Mo)), this.So;
	}
	ou() {
		let e = this.Dt(), t = this.sn.uu()?._u, n = this.sn.N().hoveredSeriesOnTop, r = this.T_;
		if (r !== null && r.Zh === e && r.cu === t && r.du === n) return r.fu;
		let i = function(e, t, n) {
			if (!n) return e;
			let r = e.indexOf(t);
			if (r === -1 || r === e.length - 1) return e;
			let i = [];
			for (let t = 0; t < e.length; t++) t !== r && i.push(e[t]);
			return i.push(e[r]), i;
		}(e, t, n);
		return this.T_ = {
			Zh: e,
			cu: t,
			du: n,
			fu: i
		}, i;
	}
	pu(e, t) {
		t = Nn(t, 0, this.Mo.length - 1);
		let n = this.Mo.indexOf(e);
		N(n !== -1, "setSeriesOrder: invalid data source"), this.Mo.splice(n, 1), this.Mo.splice(t, 0, e), this.Mo.forEach((e, t) => e._n(t)), this.Z_();
		for (let e of [this.V_, this.E_]) e.h_(), e.ml();
		this.sn.wr();
	}
	Vt() {
		return this.Dt().filter(nr);
	}
	vu() {
		return this.D_;
	}
	mu() {
		return this.I_;
	}
	_l(e) {
		this.pa.push(new _n(e));
	}
	ul(e) {
		this.pa = this.pa.filter((t) => t.ta() !== e), e.detached && e.detached(), this.sn.wr();
	}
	wu() {
		return this.pa;
	}
	nl(e, t) {
		return this.pa.map((n) => n.Qs(e, t)).filter((e) => e !== null);
	}
	ru(e) {
		let t = e.M_();
		if (t && t.length > 0 && !this.na.Gi()) {
			let t = this.na.Ae();
			t !== null && e.g_(t);
		}
		e.Nn();
	}
	Y_(e, t, n) {
		let r = this.z_(t);
		if (r === null && (r = this.B_(t, this.sn.N().overlayPriceScales)), this.Mo.splice(n, 0, e), !Et(t)) {
			let n = this.y_.get(t) || [];
			n.push(e), this.y_.set(t, n);
		}
		e._n(n), r.r_(e), e.un(r), this.K_(r), this.Z_();
	}
	Z_() {
		this.So = null, this.T_ = null;
	}
	eu() {
		return this.sn.N().defaultVisiblePriceScaleId === "left" ? [this.V_, this.E_] : [this.E_, this.V_];
	}
	A_(e, t, n) {
		t.ue !== n.ue && this.ru(e);
	}
	B_(e, t) {
		let n = new tr(e, er(t), this.sn.N().layout, this.sn.N().localization, this.sn.Xi());
		return n.Uo(this.$t()), n;
	}
};
function ir(e, t) {
	return t === null || e.ee === 2 && t.ee !== 2 || (t.ee !== 2 || e.ee === 2) && e.se !== t.se && e.se < t.se;
}
function ar(e) {
	return {
		ie: e.ie,
		ne: e.ne
	};
}
function or(e, t) {
	return !t || e === "top" && t !== "top" || e === "normal" && t === "bottom";
}
function sr(e) {
	return {
		se: e.distance ?? 0,
		ee: e.hitTestPriority ?? (e.itemType === "marker" ? 2 : 0),
		re: e.itemType ?? "primitive",
		Mu: e.cursorStyle,
		ie: e.externalId
	};
}
function cr(e) {
	return {
		_u: e._u,
		gu: ar(e.bu),
		Mu: e.bu.Mu,
		re: e.bu.re ?? "primitive"
	};
}
function lr(e, t, n, r) {
	let i = null;
	for (let a of e) {
		let e = a.Qs?.(t, n, r) ?? null;
		if (e === null) {
			let i = a.Tt(r);
			e = i !== null && i.Qs ? i.Qs(t, n) : null;
		}
		if (e !== null) {
			let t = {
				Su: a,
				bu: e
			};
			(i === null || ir(t.bu, i.bu)) && (i = t);
		}
	}
	return i;
}
function ur(e) {
	return e.jn !== void 0;
}
function dr(e, t, n) {
	let r = [e, ...e.Dt()].reverse(), i = function(e, t, n) {
		let r, i, a;
		for (let o of e) {
			let e = o.nl?.(t, n) ?? [];
			for (let t of e) {
				let e = sr(t);
				(or(t.zOrder, r?.zOrder) || t.zOrder === r?.zOrder && i !== void 0 && ir(e, i) || t.zOrder === r?.zOrder && i === void 0) && (r = t, i = e, a = o);
			}
		}
		return r && a && i ? {
			bu: i,
			xu: r,
			_u: a
		} : null;
	}(r, t, n);
	if (i?.xu.zOrder === "top") return cr(i);
	let a = null, o = null;
	for (let s of r) {
		if (i && i._u === s && i.xu.zOrder !== "bottom" && !i.xu.isBackground) return a ?? cr(i);
		if (ur(s)) {
			let r = lr(s.jn(e), t, n, e);
			if (r !== null) {
				let e = {
					_u: s,
					Su: r.Su,
					gu: ar(r.bu),
					Mu: r.bu.Mu,
					re: r.bu.re ?? "primitive"
				};
				(a === null || ir(r.bu, o)) && (a = e, o = r.bu);
			}
		}
		if (i && i._u === s && i.xu.zOrder !== "bottom" && i.xu.isBackground) return a ?? cr(i);
	}
	return a === null ? i?.xu ? cr(i) : null : a;
}
var fr = class {
	constructor(e, t, n = 50) {
		this.Vs = 0, this.Bs = 1, this.Es = 1, this.Ls = /* @__PURE__ */ new Map(), this.As = /* @__PURE__ */ new Map(), this.Cu = e, this.yu = t, this.zs = n;
	}
	Pu(e) {
		let t = e.time, n = this.yu.cacheKey(t), r = this.Ls.get(n);
		if (r !== void 0) return r.ku;
		if (this.Vs === this.zs) {
			let e = this.As.get(this.Es);
			this.As.delete(this.Es), this.Ls.delete(Ue(e)), this.Es++, this.Vs--;
		}
		let i = this.Cu(e);
		return this.Ls.set(n, {
			ku: i,
			Ws: this.Bs
		}), this.As.set(this.Bs, n), this.Vs++, this.Bs++, i;
	}
}, pr = class {
	constructor(e, t) {
		N(e <= t, "right should be >= left"), this.Tu = e, this.Ru = t;
	}
	Fa() {
		return this.Tu;
	}
	bi() {
		return this.Ru;
	}
	Du() {
		return this.Ru - this.Tu + 1;
	}
	Oe(e) {
		return this.Tu <= e && e <= this.Ru;
	}
	Xe(e) {
		return this.Tu === e.Fa() && this.Ru === e.bi();
	}
};
function mr(e, t) {
	return e === null || t === null ? e === t : e.Xe(t);
}
var hr = class {
	constructor() {
		this.Iu = /* @__PURE__ */ new Map(), this.Ls = null, this.Vu = !1;
	}
	Bu(e) {
		this.Vu = e, this.Ls = null;
	}
	Eu(e, t) {
		this.Au(t), this.Ls = null;
		for (let n = t; n < e.length; ++n) {
			let t = e[n], r = this.Iu.get(t.timeWeight);
			r === void 0 && (r = [], this.Iu.set(t.timeWeight, r)), r.push({
				index: n,
				time: t.time,
				weight: t.timeWeight,
				originalTime: t.originalTime
			});
		}
	}
	Lu(e, t, n, r, i) {
		let a = Math.ceil(t / e);
		return this.Ls !== null && this.Ls.zu === a && i === this.Ls.Ou && n === this.Ls.Nu || (this.Ls = {
			Ou: i,
			Nu: n,
			Ll: this.Fu(a, n, r),
			zu: a
		}), this.Ls.Ll;
	}
	Au(e) {
		if (e === 0) return void this.Iu.clear();
		let t = [];
		this.Iu.forEach((n, r) => {
			e <= n[0].index ? t.push(r) : n.splice(on(n, e, (t) => t.index < e), 1 / 0);
		});
		for (let e of t) this.Iu.delete(e);
	}
	Fu(e, t, n) {
		let r = [], i = (e) => !t || n.has(e.index);
		for (let t of Array.from(this.Iu.keys()).sort((e, t) => t - e)) {
			if (!this.Iu.get(t)) continue;
			let n = r;
			r = [];
			let a = n.length, o = 0, s = Ue(this.Iu.get(t)), c = s.length, l = 1 / 0, u = -1 / 0;
			for (let t = 0; t < c; t++) {
				let c = s[t], d = c.index;
				for (; o < a;) {
					let e = n[o], t = e.index;
					if (!(t < d && i(e))) {
						l = t;
						break;
					}
					o++, r.push(e), u = t, l = 1 / 0;
				}
				if (l - d >= e && d - u >= e && i(c)) r.push(c), u = d;
				else if (this.Vu) return n;
			}
			for (; o < a; o++) i(n[o]) && r.push(n[o]);
		}
		return r;
	}
}, gr = class e {
	constructor(e) {
		this.Wu = e;
	}
	Hu() {
		return this.Wu === null ? null : new pr(Math.floor(this.Wu.Fa()), Math.ceil(this.Wu.bi()));
	}
	Uu() {
		return this.Wu;
	}
	static $u() {
		return new e(null);
	}
};
function _r(e, t) {
	return e.weight > t.weight ? e : t;
}
var vr = class {
	constructor(e, t, n, r) {
		this.P_ = 0, this.ju = null, this.qu = [], this.yo = null, this.Co = null, this.Yu = new hr(), this.Ku = /* @__PURE__ */ new Map(), this.Zu = gr.$u(), this.Gu = !0, this.Xu = new I(), this.Ju = new I(), this.Qu = new I(), this.tc = null, this.nc = 0, this.sc = null, this.ec = /* @__PURE__ */ new Map(), this.rc = -1, this.hc = [], this.ac = 1, this.yn = t, this.Ro = n, this.lc = t.rightOffset, this.oc = t.barSpacing, this.sn = e, this._c(t), this.yu = r, this.uc(), this.Yu.Bu(t.uniformDistribution), this.cc(), this.dc();
	}
	N() {
		return this.yn;
	}
	fc(e) {
		We(this.Ro, e), this.vc(), this.uc();
	}
	mr(e) {
		We(this.yn, e), this.yn.fixLeftEdge && this.mc(), this.yn.fixRightEdge && this.wc(), e.barSpacing !== void 0 && this.sn.Ms(e.barSpacing), e.rightOffset !== void 0 && this.sn.gs(e.rightOffset), this._c(e), e.minBarSpacing === void 0 && e.maxBarSpacing === void 0 || this.sn.Ms(e.barSpacing ?? this.oc), e.ignoreWhitespaceIndices !== void 0 && e.ignoreWhitespaceIndices !== this.yn.ignoreWhitespaceIndices && this.dc(), this.vc(), this.uc(), e.enableConflation === void 0 && e.conflationThresholdFactor === void 0 || this.cc(), this.Qu.p();
	}
	Rn(e) {
		return this.qu[e]?.time ?? null;
	}
	en(e) {
		return this.qu[e] ?? null;
	}
	Mc(e, t) {
		if (this.qu.length < 1) return null;
		if (this.yu.key(e) > this.yu.key(this.qu[this.qu.length - 1].time)) return t ? this.qu.length - 1 : null;
		let n = on(this.qu, this.yu.key(e), (e, t) => this.yu.key(e.time) < t);
		return this.yu.key(e) < this.yu.key(this.qu[n].time) ? t ? n : null : n;
	}
	Gi() {
		return this.P_ === 0 || this.qu.length === 0 || this.ju === null;
	}
	gc() {
		return this.qu.length > 0;
	}
	Ae() {
		return this.bc(), this.Zu.Hu();
	}
	Sc() {
		return this.bc(), this.Zu.Uu();
	}
	xc() {
		let e = this.Ae();
		if (e === null) return null;
		let t = {
			from: e.Fa(),
			to: e.bi()
		};
		return this.Cc(t);
	}
	Cc(e) {
		let t = Math.round(e.from), n = Math.round(e.to), r = P(this.yc()), i = P(this.Pc());
		return {
			from: P(this.en(Math.max(r, t))),
			to: P(this.en(Math.min(i, n)))
		};
	}
	kc(e) {
		return {
			from: P(this.Mc(e.from, !0)),
			to: P(this.Mc(e.to, !0))
		};
	}
	nn() {
		return this.P_;
	}
	W_(e) {
		if (!isFinite(e) || e <= 0 || this.P_ === e) return;
		let t = this.Sc(), n = this.P_;
		if (this.P_ = e, this.Gu = !0, this.yn.lockVisibleTimeRangeOnResize && n !== 0) {
			let t = this.oc * e / n;
			this.oc = t;
		}
		if (this.yn.fixLeftEdge && t !== null && t.Fa() <= 0) {
			let t = n - e;
			this.lc -= Math.round(t / this.oc) + 1, this.Gu = !0;
		}
		this.Tc(), this.Rc();
	}
	jt(e) {
		if (this.Gi() || !Ke(e)) return 0;
		let t = this.Dc() + this.lc - e;
		return this.P_ - (t + .5) * this.oc - 1;
	}
	Ic(e, t) {
		let n = this.Dc(), r = t === void 0 ? 0 : t.from, i = t === void 0 ? e.length : t.to;
		for (let t = r; t < i; t++) {
			let r = e[t].wt, i = n + this.lc - r, a = this.P_ - (i + .5) * this.oc - 1;
			e[t]._t = a;
		}
	}
	Vc(e, t) {
		let n = Math.ceil(this.Bc(e));
		return t && this.yn.ignoreWhitespaceIndices && !this.Ec(n) ? this.Ac(n) : n;
	}
	gs(e) {
		this.Gu = !0, this.lc = e, this.Rc(), this.sn.Lc(), this.sn.wr();
	}
	zc(e) {
		this.tc !== null && (this.tc.Oc -= e);
		let t = this.lc;
		this.gs(t - e), this.nc += t - this.lc;
	}
	Nc() {
		return this.lc + this.nc;
	}
	wl() {
		return this.oc;
	}
	Ms(e) {
		let t = this.oc;
		if (this.Fc(e), this.yn.rightOffsetPixels !== void 0 && t !== 0) {
			let e = this.lc * t / this.oc;
			this.lc = e;
		}
		this.Rc(), this.sn.Lc(), this.sn.wr();
	}
	Oc() {
		return this.lc;
	}
	Ll() {
		if (this.Gi()) return null;
		if (this.sc !== null) return this.sc;
		let e = this.oc, t = 5 * (this.sn.N().layout.fontSize + 4) / 8 * (this.yn.tickMarkMaxCharacterLength || 8), n = Math.round(t / e), r = P(this.Ae()), i = Math.max(r.Fa(), r.Fa() - n), a = Math.max(r.bi(), r.bi() - n), o = this.Yu.Lu(e, t, this.yn.ignoreWhitespaceIndices, this.ec, this.rc), s = this.yc() + n, c = this.Pc() - n, l = this.Wc(), u = this.yn.fixLeftEdge || l, d = this.yn.fixRightEdge || l, f = 0;
		for (let e of o) {
			if (!(i <= e.index && e.index <= a)) continue;
			let n;
			f < this.hc.length ? (n = this.hc[f], n.coord = this.jt(e.index), n.label = this.Hc(e), n.weight = e.weight) : (n = {
				needAlignCoordinate: !1,
				coord: this.jt(e.index),
				label: this.Hc(e),
				weight: e.weight
			}, this.hc.push(n)), this.oc > t / 2 && !l ? n.needAlignCoordinate = !1 : n.needAlignCoordinate = u && e.index <= s || d && e.index >= c, f++;
		}
		return this.hc.length = f, this.sc = this.hc, this.hc;
	}
	Uc() {
		let e;
		this.Gu = !0, this.Ms(this.yn.barSpacing), e = this.yn.rightOffsetPixels === void 0 ? this.yn.rightOffset : this.yn.rightOffsetPixels / this.wl(), this.gs(e);
	}
	$c(e) {
		this.Gu = !0, this.ju = e, this.Rc(), this.mc();
	}
	jc(e, t) {
		let n = this.Bc(e), r = this.wl(), i = r + r / 10 * t;
		this.Ms(i), this.yn.rightBarStaysOnScroll || this.gs(this.Oc() + (n - this.Bc(e)));
	}
	__(e) {
		this.yo && this.p_(), this.Co === null && this.tc === null && (this.Gi() || (this.Co = e, this.qc()));
	}
	u_(e) {
		if (this.tc === null) return;
		let t = Nn(this.P_ - e, 0, this.P_), n = Nn(this.P_ - P(this.Co), 0, this.P_);
		t !== 0 && n !== 0 && this.Ms(this.tc.wl * t / n);
	}
	c_() {
		this.Co !== null && (this.Co = null, this.Yc());
	}
	d_(e) {
		this.yo === null && this.tc === null && (this.Gi() || (this.yo = e, this.qc()));
	}
	f_(e) {
		if (this.yo === null) return;
		let t = (this.yo - e) / this.wl();
		this.lc = P(this.tc).Oc + t, this.Gu = !0, this.Rc();
	}
	p_() {
		this.yo !== null && (this.yo = null, this.Yc());
	}
	Kc() {
		this.Zc(this.yn.rightOffset);
	}
	Zc(e, t = 400) {
		if (!isFinite(e)) throw RangeError("offset is required and must be finite number");
		if (!isFinite(t) || t <= 0) throw RangeError("animationDuration (optional) must be finite positive number");
		let n = this.lc, r = performance.now();
		this.sn.ps({
			Gc: (e) => (e - r) / t >= 1,
			Xc: (i) => {
				let a = Math.max(0, (i - r) / t);
				return a >= 1 ? e : n + (e - n) * a;
			},
			sr: (e) => {
				let i = (performance.now() - r) / t;
				i < 1 && (n -= e / (1 - i));
			}
		});
	}
	Pt(e, t) {
		this.Gu = !0, this.qu = e, this.Yu.Eu(e, t), this.Rc();
	}
	Jc() {
		return this.Xu;
	}
	Qc() {
		return this.Ju;
	}
	td() {
		return this.Qu;
	}
	Dc() {
		return this.ju || 0;
	}
	nd(e, t) {
		let n = e.Du(), r = t && this.yn.rightOffsetPixels || 0;
		this.Fc((this.P_ - r) / n), this.lc = e.bi() - this.Dc(), t && (this.lc = r ? r / this.wl() : this.yn.rightOffset), this.Rc(), this.Gu = !0, this.sn.Lc(), this.sn.wr();
	}
	sd() {
		let e = this.yc(), t = this.Pc();
		if (e === null || t === null) return;
		let n = !this.yn.rightOffsetPixels && this.yn.rightOffset || 0;
		this.nd(new pr(e, t + n), !0);
	}
	ed(e) {
		let t = new pr(e.from, e.to);
		this.nd(t);
	}
	rn(e) {
		return this.Ro.timeFormatter == null ? this.yu.formatHorzItem(e.time) : this.Ro.timeFormatter(e.originalTime);
	}
	dc() {
		if (!this.yn.ignoreWhitespaceIndices) return;
		this.ec.clear();
		let e = this.sn.Jn();
		for (let t of e) for (let e of t.pl()) this.ec.set(e, !0);
		this.rc++;
	}
	rd() {
		return this.ac;
	}
	xl() {
		let e = 1 / (window.devicePixelRatio || 1), t = this.yn.minBarSpacing;
		if (t >= e) return [1];
		let n = [1], r = 2;
		for (; r <= 512;) t < e / r && n.push(r), r *= 2;
		return n;
	}
	Wc() {
		let e = this.sn.N().handleScroll, t = this.sn.N().handleScale;
		return !(e.horzTouchDrag || e.mouseWheel || e.pressedMouseMove || e.vertTouchDrag || t.axisDoubleClickReset.time || t.axisPressedMouseMove.time || t.mouseWheel || t.pinch);
	}
	yc() {
		return this.qu.length === 0 ? null : 0;
	}
	Pc() {
		return this.qu.length === 0 ? null : this.qu.length - 1;
	}
	hd(e) {
		return (this.P_ - 1 - e) / this.oc;
	}
	Bc(e) {
		let t = this.hd(e), n = this.Dc() + this.lc - t;
		return Math.round(1e6 * n) / 1e6;
	}
	Fc(e) {
		let t = this.oc;
		this.oc = e, this.Tc(), t !== this.oc && (this.Gu = !0, this.ad(), this.cc());
	}
	bc() {
		if (!this.Gu) return;
		if (this.Gu = !1, this.Gi()) return void this.ld(gr.$u());
		let e = this.Dc(), t = this.P_ / this.oc, n = this.lc + e, r = new pr(n - t + 1, n);
		this.ld(new gr(r));
	}
	Tc() {
		let e = Nn(this.oc, this.od(), this._d());
		this.oc !== e && (this.oc = e, this.Gu = !0);
	}
	_d() {
		return this.yn.maxBarSpacing > 0 ? this.yn.maxBarSpacing : .5 * this.P_;
	}
	od() {
		return this.yn.fixLeftEdge && this.yn.fixRightEdge && this.qu.length !== 0 ? this.P_ / this.qu.length : this.yn.minBarSpacing;
	}
	cc() {
		if (!this.yn.enableConflation) return void (this.ac = 1);
		let e = 1 / (window.devicePixelRatio || 1) * (this.yn.conflationThresholdFactor ?? 1);
		if (this.oc >= e) return void (this.ac = 1);
		let t = e / this.oc, n = 2 ** Math.floor(Math.log2(t));
		this.ac = Math.min(n, 512);
	}
	Rc() {
		let e = this.ud();
		e !== null && this.lc < e && (this.lc = e, this.Gu = !0);
		let t = this.dd();
		this.lc > t && (this.lc = t, this.Gu = !0);
	}
	ud() {
		let e = this.yc(), t = this.ju;
		return e === null || t === null ? null : e - t - 1 + (this.yn.fixLeftEdge ? this.P_ / this.oc : Math.min(2, this.qu.length, this.P_ / this.oc));
	}
	dd() {
		return this.yn.fixRightEdge ? 0 : this.P_ / this.oc - Math.min(2, this.qu.length, this.P_ / this.oc);
	}
	qc() {
		this.tc = {
			wl: this.wl(),
			Oc: this.Oc()
		};
	}
	Yc() {
		this.tc = null;
	}
	Hc(e) {
		let t = this.Ku.get(e.weight);
		return t === void 0 && (t = new fr((e) => this.fd(e), this.yu), this.Ku.set(e.weight, t)), t.Pu(e);
	}
	fd(e) {
		return this.yu.formatTickmark(e, this.Ro);
	}
	ld(e) {
		let t = this.Zu;
		this.Zu = e, mr(t.Hu(), this.Zu.Hu()) || this.Xu.p(), mr(t.Uu(), this.Zu.Uu()) || this.Ju.p(), this.ad();
	}
	ad() {
		this.sc = null;
	}
	vc() {
		this.ad(), this.Ku.clear();
	}
	uc() {
		this.yu.updateFormatter(this.Ro);
	}
	mc() {
		if (!this.yn.fixLeftEdge) return;
		let e = this.yc();
		if (e === null) return;
		let t = this.Ae();
		if (t === null) return;
		let n = t.Fa() - e;
		if (n < 0) {
			let e = this.lc - n - 1;
			this.gs(e);
		}
		this.Tc();
	}
	wc() {
		this.Rc(), this.Tc();
	}
	Ec(e) {
		return !this.yn.ignoreWhitespaceIndices || this.ec.get(e) || !1;
	}
	Ac(e) {
		let t = function* (e) {
			let t = Math.round(e), n = t < e, r = 1;
			for (;;) n ? (yield t + r, yield t - r) : (yield t - r, yield t + r), r++;
		}(e), n = this.Pc();
		for (; n;) {
			let e = t.next().value;
			if (this.ec.get(e)) return e;
			if (e < 0 || e > n) break;
		}
		return e;
	}
	_c(e) {
		if (e.rightOffsetPixels !== void 0) {
			let t = e.rightOffsetPixels / (e.barSpacing || this.oc);
			this.sn.gs(t);
		}
	}
}, yr, br, xr, Sr, Cr;
(function(e) {
	e[e.OnTouchEnd = 0] = "OnTouchEnd", e[e.OnNextTap = 1] = "OnNextTap";
})(yr ||= {});
var wr = class {
	constructor(e, t, n) {
		this.pd = null, this.vd = [], this.md = [], this.wd = null, this.P_ = 0, this.Md = null, this.gd = new I(), this.bd = new I(), this.Sd = null, this.xd = e, this.yn = t, this.yu = n, this.Do = new rt(this.yn.layout.colorParsers), this.Cd = new et(this), this.na = new vr(this, t.timeScale, this.yn.localization, n), this.Ct = new Tt(this, t.crosshair), this.yd = new Mn(t.crosshair), t.addDefaultPane && (this.Pd(0), this.vd[0].F_(2)), this.kd = this.Td(0), this.Rd = this.Td(1);
	}
	Ta() {
		this.Dd(Dt.ys());
	}
	wr() {
		this.Dd(Dt.Cs());
	}
	Ka() {
		this.Dd(new Dt(1));
	}
	Ra(e) {
		let t = this.Id(e);
		this.Dd(t);
	}
	uu() {
		return this.Md;
	}
	Vd(e) {
		if (this.Md?._u === e?._u && this.Md?.gu?.ie === e?.gu?.ie && this.Md?.gu?.ne === e?.gu?.ne && this.Md?.Mu === e?.Mu && this.Md?.re === e?.re) return;
		let t = this.Md;
		this.Md = e, t !== null && this.Ra(t._u), e !== null && e._u !== t?._u && this.Ra(e._u);
	}
	N() {
		return this.yn;
	}
	mr(e) {
		We(this.yn, e), this.vd.forEach((t) => t.L_(e)), e.timeScale !== void 0 && this.na.mr(e.timeScale), e.localization !== void 0 && this.na.fc(e.localization), (e.leftPriceScale || e.rightPriceScale) && this.gd.p(), this.kd = this.Td(0), this.Rd = this.Td(1), this.Ta();
	}
	Bd(e, t, n = 0) {
		let r = this.vd[n];
		if (r === void 0) return;
		if (e === "left") return We(this.yn, { leftPriceScale: t }), r.L_({ leftPriceScale: t }), this.gd.p(), void this.Ta();
		if (e === "right") return We(this.yn, { rightPriceScale: t }), r.L_({ rightPriceScale: t }), this.gd.p(), void this.Ta();
		let i = this.Ed(e, n);
		i !== null && (i.Ft.mr(t), this.gd.p());
	}
	Ed(e, t) {
		let n = this.vd[t];
		if (n === void 0) return null;
		let r = n.z_(e);
		return r === null ? null : {
			Kn: n,
			Ft: r
		};
	}
	Et() {
		return this.na;
	}
	Zn() {
		return this.vd;
	}
	Ad() {
		return this.Ct;
	}
	Ld() {
		return this.bd;
	}
	zd(e, t) {
		e.Uo(t), this.Lc();
	}
	W_(e) {
		this.P_ = e, this.na.W_(this.P_), this.vd.forEach((t) => t.W_(e)), this.Lc();
	}
	Od(e) {
		this.vd.length !== 1 && (N(e >= 0 && e < this.vd.length, "Invalid pane index"), this.vd.splice(e, 1), this.Ta());
	}
	Nd(e, t) {
		if (this.vd.length < 2) return;
		N(e >= 0 && e < this.vd.length, "Invalid pane index");
		let n = this.vd[e], r = this.vd.reduce((e, t) => e + t.N_(), 0), i = this.vd.reduce((e, t) => e + t.$t(), 0), a = i - 30 * (this.vd.length - 1);
		t = Math.min(a, Math.max(30, t));
		let o = r / i, s = n.$t();
		n.F_(t * o);
		let c = t - s, l = this.vd.length - 1;
		for (let e of this.vd) if (e !== n) {
			let t = Math.min(a, Math.max(30, e.$t() - c / l));
			c -= e.$t() - t, --l;
			let n = t * o;
			e.F_(n);
		}
		this.Ta();
	}
	Fd(e, t) {
		N(e >= 0 && e < this.vd.length && t >= 0 && t < this.vd.length, "Invalid pane index");
		let n = this.vd[e], r = this.vd[t];
		this.vd[e] = r, this.vd[t] = n, this.Ta();
	}
	Wd(e, t) {
		if (N(e >= 0 && e < this.vd.length && t >= 0 && t < this.vd.length, "Invalid pane index"), e === t) return;
		let [n] = this.vd.splice(e, 1);
		this.vd.splice(t, 0, n), this.Ta();
	}
	J_(e, t, n) {
		e.J_(t, n);
	}
	Q_(e, t, n) {
		e.Q_(t, n), this.Da(), this.Dd(this.Hd(e, 2));
	}
	tu(e, t) {
		e.tu(t), this.Dd(this.Hd(e, 2));
	}
	iu(e, t, n) {
		t.Lo() || e.iu(t, n);
	}
	nu(e, t, n) {
		t.Lo() || (e.nu(t, n), this.Da(), this.Dd(this.Hd(e, 2)));
	}
	su(e, t) {
		t.Lo() || (e.su(t), this.Dd(this.Hd(e, 2)));
	}
	hu(e, t) {
		e.hu(t), this.Dd(this.Hd(e, 2));
	}
	Ud(e) {
		this.na.__(e);
	}
	$d(e, t) {
		let n = this.Et();
		if (n.Gi() || t === 0) return;
		let r = n.nn();
		e = Math.max(1, Math.min(e, r)), n.jc(e, t), this.Lc();
	}
	jd(e) {
		this.qd(0), this.Yd(e), this.Kd();
	}
	Zd(e) {
		this.na.u_(e), this.Lc();
	}
	Gd() {
		this.na.c_(), this.wr();
	}
	qd(e) {
		this.na.d_(e);
	}
	Yd(e) {
		this.na.f_(e), this.Lc();
	}
	Kd() {
		this.na.p_(), this.wr();
	}
	Jn() {
		return this.md;
	}
	Wn() {
		return this.wd === null && (this.wd = this.md.filter((e) => e.It())), this.wd;
	}
	ka() {
		this.wd = null;
	}
	Xd(e, t, n, r, i) {
		this.Ct.In(e, t);
		let a = NaN, o = this.na.Vc(e, !0), s = this.na.Ae();
		s !== null && (o = Math.min(Math.max(s.Fa(), o), s.bi())), o = this.Ct.Fn(o);
		let c = r.kn(), l = c.Lt();
		if (l !== null && (a = c.Tn(t, l)), a = this.yd.yl(a, o, r), this.Ct.An(o, a, r), this.Ka(), !i) {
			let i = dr(r, e, t);
			this.Vd(i && {
				_u: i._u,
				gu: i.gu,
				Mu: i.Mu || null,
				re: i.re
			}), this.bd.p(this.Ct.Bt(), {
				x: e,
				y: t
			}, n);
		}
	}
	Jd(e, t, n) {
		let r = n.kn(), i = r.Lt(), a = r.Nt(e, P(i)), o = this.na.Mc(t, !0), s = this.na.jt(P(o));
		this.Xd(s, a, null, n, !0);
	}
	Qd(e) {
		this.Ad().zn(), this.Ka(), e || this.bd.p(null, null, null);
	}
	Da() {
		let e = this.Ct.Kn();
		if (e !== null) {
			let t = this.Ct.Bn(), n = this.Ct.En();
			this.Xd(t, n, null, e);
		}
		this.Ct.Nn();
	}
	tf(e, t, n) {
		let r = this.na.Rn(0);
		t !== void 0 && n !== void 0 && this.na.Pt(t, n);
		let i = this.na.Rn(0), a = this.na.Dc(), o = this.na.Ae();
		if (o !== null && r !== null && i !== null) {
			let t = o.Oe(a), s = this.yu.key(r) > this.yu.key(i), c = e !== null && e > a && !s, l = this.na.N().allowShiftVisibleRangeOnWhitespaceReplacement, u = t && (n !== void 0 || l) && this.na.N().shiftVisibleRangeOnNewBar;
			if (c && !u) {
				let t = e - a;
				this.na.$c(e), this.na.zc(t), this.if(t);
				return;
			}
		}
		this.na.$c(e);
	}
	Ea(e) {
		e !== null && e.lu();
	}
	Ks(e) {
		if (function(e) {
			return e instanceof rr;
		}(e)) return e;
		let t = this.vd.find((t) => t.Dt().includes(e));
		return t === void 0 ? null : t;
	}
	Lc() {
		this.vd.forEach((e) => e.lu()), this.Da();
	}
	m() {
		this.vd.forEach((e) => e.m()), this.vd.length = 0, this.yn.localization.priceFormatter = void 0, this.yn.localization.percentageFormatter = void 0, this.yn.localization.timeFormatter = void 0;
	}
	nf() {
		return this.Cd;
	}
	Js() {
		return this.Cd.N();
	}
	O_() {
		return this.gd;
	}
	sf(e, t) {
		let n = this.Pd(t);
		this.ef(e, n), this.md.push(e), this.ka(), this.md.length === 1 ? this.Ta() : this.wr();
	}
	rf(e) {
		let t = this.Ks(e), n = this.md.indexOf(e);
		N(n !== -1, "Series not found");
		let r = P(t);
		this.md.splice(n, 1), r.a_(e), e.m && e.m(), this.ka(), this.na.dc(), this.hf(r);
	}
	Pa(e, t) {
		let n = P(this.Ks(e));
		n.a_(e, !0), n.r_(e, t, !0);
	}
	sd() {
		let e = Dt.Cs();
		e.us(), this.Dd(e);
	}
	af(e) {
		let t = Dt.Cs();
		t.fs(e), this.Dd(t);
	}
	ws() {
		let e = Dt.Cs();
		e.ws(), this.Dd(e);
	}
	Ms(e) {
		let t = Dt.Cs();
		t.Ms(e), this.Dd(t);
	}
	gs(e) {
		let t = Dt.Cs();
		t.gs(e), this.Dd(t);
	}
	ps(e) {
		this.pd = e;
		let t = Dt.Cs();
		t.ps(e), this.Dd(t);
	}
	cs() {
		this.pd = null;
		let e = Dt.Cs();
		e.cs(), this.Dd(e);
	}
	lf() {
		let e = this.yn.defaultVisiblePriceScaleId, t = this.yn.leftPriceScale.visible;
		return t === this.yn.rightPriceScale.visible ? e : t ? "left" : "right";
	}
	_f(e, t) {
		if (N(t >= 0, "Index should be greater or equal to 0"), t === this.uf(e)) return;
		let n = P(this.Ks(e));
		n.a_(e);
		let r = this.Pd(t);
		this.ef(e, r);
		let i = !1;
		n.Pl().length === 0 && (i = this.hf(n)), i || this.Ta();
	}
	cf() {
		return this.Rd;
	}
	$() {
		return this.kd;
	}
	Ut(e) {
		let t = this.Rd, n = this.kd;
		if (t === n) return t;
		if (e = Math.max(0, Math.min(100, Math.round(100 * e))), this.Sd === null || this.Sd.oh !== n || this.Sd._h !== t) this.Sd = {
			oh: n,
			_h: t,
			df: /* @__PURE__ */ new Map()
		};
		else {
			let t = this.Sd.df.get(e);
			if (t !== void 0) return t;
		}
		let r = this.Do.tt(n, t, e / 100);
		return this.Sd.df.set(e, r), r;
	}
	ff(e) {
		return this.vd.indexOf(e);
	}
	Xi() {
		return this.Do;
	}
	pf() {
		return this.vf();
	}
	vf(e) {
		let t = new rr(this.na, this);
		this.vd.push(t);
		let n = e ?? this.vd.length - 1, r = Dt.ys();
		return r.es(n, {
			rs: 0,
			hs: !0
		}), this.Dd(r), t;
	}
	Pd(e) {
		return N(e >= 0, "Index should be greater or equal to 0"), (e = Math.min(this.vd.length, e)) < this.vd.length ? this.vd[e] : this.vf(e);
	}
	uf(e) {
		return this.vd.findIndex((t) => t.q_().includes(e));
	}
	Hd(e, t) {
		let n = new Dt(t);
		if (e !== null) {
			let r = this.vd.indexOf(e);
			n.es(r, { rs: t });
		}
		return n;
	}
	Id(e, t) {
		return t === void 0 && (t = 2), this.Hd(this.Ks(e), t);
	}
	Dd(e) {
		this.xd && this.xd(e), this.vd.forEach((e) => e.mu().Mr().Pt());
	}
	ef(e, t) {
		let n = e.N().priceScaleId, r = n === void 0 ? this.lf() : n;
		t.r_(e, r), Et(r) || e.mr(e.N());
	}
	Td(e) {
		let t = this.yn.layout;
		return t.background.type === "gradient" ? e === 0 ? t.background.topColor : t.background.bottomColor : t.background.color;
	}
	hf(e) {
		return !e.j_() && e.Pl().length === 0 && this.vd.length > 1 && (this.vd.splice(this.ff(e), 1), this.Ta(), !0);
	}
	if(e) {
		this.pd !== null && this.pd.sr(e);
	}
};
function Tr(e) {
	if (e >= 1) return 0;
	let t = 0;
	for (; t < 8; t++) {
		if (Math.abs(Math.round(e) - e) < 1e-8) return t;
		e *= 10;
	}
	return t;
}
function Er(e) {
	return !Ge(e) && !qe(e);
}
function Dr(e) {
	return Ge(e);
}
(function(e) {
	e[e.Disabled = 0] = "Disabled", e[e.Continuous = 1] = "Continuous", e[e.OnDataUpdate = 2] = "OnDataUpdate";
})(br ||= {}), function(e) {
	e[e.LastBar = 0] = "LastBar", e[e.LastVisible = 1] = "LastVisible";
}(xr ||= {}), function(e) {
	e.Solid = "solid", e.VerticalGradient = "gradient";
}(Sr ||= {}), function(e) {
	e[e.Year = 0] = "Year", e[e.Month = 1] = "Month", e[e.DayOfMonth = 2] = "DayOfMonth", e[e.Time = 3] = "Time", e[e.TimeWithSeconds = 4] = "TimeWithSeconds";
}(Cr ||= {});
var Or = (e) => e.getUTCFullYear();
function kr(e, t, n) {
	return t.replace(/yyyy/g, ((e) => At(Or(e), 4))(e)).replace(/yy/g, ((e) => At(Or(e) % 100, 2))(e)).replace(/MMMM/g, ((e, t) => new Date(e.getUTCFullYear(), e.getUTCMonth(), 1).toLocaleString(t, { month: "long" }))(e, n)).replace(/MMM/g, ((e, t) => new Date(e.getUTCFullYear(), e.getUTCMonth(), 1).toLocaleString(t, { month: "short" }))(e, n)).replace(/MM/g, ((e) => At(((e) => e.getUTCMonth() + 1)(e), 2))(e)).replace(/dd/g, ((e) => At(((e) => e.getUTCDate())(e), 2))(e));
}
var Ar = class {
	constructor(e = "yyyy-MM-dd", t = "default") {
		this.mf = e, this.wf = t;
	}
	Pu(e) {
		return kr(e, this.mf, this.wf);
	}
}, jr = class {
	constructor(e) {
		this.Mf = e || "%h:%m:%s";
	}
	Pu(e) {
		return this.Mf.replace("%h", At(e.getUTCHours(), 2)).replace("%m", At(e.getUTCMinutes(), 2)).replace("%s", At(e.getUTCSeconds(), 2));
	}
}, Mr = {
	gf: "yyyy-MM-dd",
	bf: "%h:%m:%s",
	Sf: " ",
	xf: "default"
}, Nr = class {
	constructor(e = {}) {
		let t = {
			...Mr,
			...e
		};
		this.Cf = new Ar(t.gf, t.xf), this.yf = new jr(t.bf), this.Pf = t.Sf;
	}
	Pu(e) {
		return `${this.Cf.Pu(e)}${this.Pf}${this.yf.Pu(e)}`;
	}
};
function Pr(e) {
	return 60 * e * 60 * 1e3;
}
function Fr(e) {
	return 60 * e * 1e3;
}
var Ir = [
	{
		kf: (Lr = 1, 1e3 * Lr),
		Tf: 10
	},
	{
		kf: Fr(1),
		Tf: 20
	},
	{
		kf: Fr(5),
		Tf: 21
	},
	{
		kf: Fr(30),
		Tf: 22
	},
	{
		kf: Pr(1),
		Tf: 30
	},
	{
		kf: Pr(3),
		Tf: 31
	},
	{
		kf: Pr(6),
		Tf: 32
	},
	{
		kf: Pr(12),
		Tf: 33
	}
], Lr;
function Rr(e, t) {
	if (e.getUTCFullYear() !== t.getUTCFullYear()) return 70;
	if (e.getUTCMonth() !== t.getUTCMonth()) return 60;
	if (e.getUTCDate() !== t.getUTCDate()) return 50;
	for (let n = Ir.length - 1; n >= 0; --n) if (Math.floor(t.getTime() / Ir[n].kf) !== Math.floor(e.getTime() / Ir[n].kf)) return Ir[n].Tf;
	return 0;
}
function zr(e) {
	return e;
}
function Br(e) {
	let t = e;
	if (qe(e) && (t = Ur(e)), !Er(t)) throw Error("time must be of type BusinessDay");
	let n = new Date(Date.UTC(t.year, t.month - 1, t.day, 0, 0, 0, 0));
	return {
		Rf: Math.round(n.getTime() / 1e3),
		Df: t
	};
}
function Vr(e) {
	if (!Dr(e)) throw Error("time must be of type isUTCTimestamp");
	return { Rf: e };
}
var Hr = /^\d\d\d\d-\d\d-\d\d$/;
function Ur(e) {
	if (!Hr.test(e)) throw Error(`Invalid date string=${e}, expected format=yyyy-mm-dd`);
	let t = new Date(e);
	if (isNaN(t.getTime())) throw Error(`Invalid date string=${e}, expected format=yyyy-mm-dd`);
	return {
		day: t.getUTCDate(),
		month: t.getUTCMonth() + 1,
		year: t.getUTCFullYear()
	};
}
function Wr(e) {
	qe(e.time) && (e.time = Ur(e.time));
}
var Gr = class {
	options() {
		return this.yn;
	}
	setOptions(e) {
		this.yn = e, this.updateFormatter(e.localization);
	}
	preprocessData(e) {
		Array.isArray(e) ? function(e) {
			e.forEach(Wr);
		}(e) : Wr(e);
	}
	createConverterToInternalObj(e) {
		return P(function(e) {
			return e.length === 0 ? null : Er(e[0].time) || qe(e[0].time) ? Br : Vr;
		}(e));
	}
	key(e) {
		return typeof e == "object" && "Rf" in e ? e.Rf : this.key(this.convertHorzItemToInternal(e));
	}
	cacheKey(e) {
		let t = e;
		return t.Df === void 0 ? (/* @__PURE__ */ new Date(1e3 * t.Rf)).getTime() : new Date(Date.UTC(t.Df.year, t.Df.month - 1, t.Df.day)).getTime();
	}
	convertHorzItemToInternal(e) {
		return Dr(t = e) ? Vr(t) : Er(t) ? Br(t) : Br(Ur(t));
		var t;
	}
	updateFormatter(e) {
		if (!this.yn) return;
		let t = e.dateFormat;
		this.If = this.yn.timeScale.timeVisible ? new Nr({
			gf: t,
			bf: this.yn.timeScale.secondsVisible ? "%h:%m:%s" : "%h:%m",
			Sf: "   ",
			xf: e.locale
		}) : new Ar(t, e.locale);
	}
	formatHorzItem(e) {
		let t = e;
		return this.If.Pu(/* @__PURE__ */ new Date(1e3 * t.Rf));
	}
	formatTickmark(e, t) {
		let n = function(e, t, n) {
			switch (e) {
				case 0:
				case 10: return t ? n ? 4 : 3 : 2;
				case 20:
				case 21:
				case 22:
				case 30:
				case 31:
				case 32:
				case 33: return t ? 3 : 2;
				case 50: return 2;
				case 60: return 1;
				case 70: return 0;
			}
		}(e.weight, this.yn.timeScale.timeVisible, this.yn.timeScale.secondsVisible), r = this.yn.timeScale;
		if (r.tickMarkFormatter !== void 0) {
			let i = r.tickMarkFormatter(e.originalTime, n, t.locale);
			if (i !== null) return i;
		}
		return function(e, t, n) {
			let r = { timeZone: "UTC" };
			switch (t) {
				case 0:
					r.year = "numeric";
					break;
				case 1:
					r.month = "short";
					break;
				case 2:
					r.day = "numeric";
					break;
				case 3:
					r.hour12 = !1, r.hour = "2-digit", r.minute = "2-digit";
					break;
				case 4: r.hour12 = !1, r.hour = "2-digit", r.minute = "2-digit", r.second = "2-digit";
			}
			return (e.Df === void 0 ? /* @__PURE__ */ new Date(1e3 * e.Rf) : new Date(Date.UTC(e.Df.year, e.Df.month - 1, e.Df.day))).toLocaleString(n, r);
		}(e.time, n, t.locale);
	}
	maxTickMarkWeight(e) {
		let t = e.reduce(_r, e[0]).weight;
		return t > 30 && t < 50 && (t = 30), t;
	}
	fillWeightsForPoints(e, t) {
		(function(e, t = 0) {
			if (e.length === 0) return;
			let n = t === 0 ? null : e[t - 1].time.Rf, r = n === null ? null : /* @__PURE__ */ new Date(1e3 * n), i = 0;
			for (let a = t; a < e.length; ++a) {
				let t = e[a], o = /* @__PURE__ */ new Date(1e3 * zr(t.time).Rf);
				r !== null && (t.timeWeight = Rr(o, r)), i += zr(t.time).Rf - (n || zr(t.time).Rf), n = zr(t.time).Rf, r = o;
			}
			if (t === 0 && e.length > 1) {
				let t = Math.ceil(i / (e.length - 1)), n = /* @__PURE__ */ new Date(1e3 * (e[0].time.Rf - t));
				e[0].timeWeight = Rr(/* @__PURE__ */ new Date(1e3 * e[0].time.Rf), n);
			}
		})(e, t);
	}
	static Vf(e) {
		return We({ localization: { dateFormat: "dd MMM 'yy" } }, e ?? {});
	}
}, Kr = typeof window < "u";
function qr() {
	return !!Kr && window.navigator.userAgent.toLowerCase().indexOf("firefox") > -1;
}
function Jr() {
	return !!Kr && /iPhone|iPad|iPod/.test(window.navigator.platform);
}
function Yr(e, t) {
	switch (e) {
		case "custom": return t === void 0 ? "series" : "custom-object";
		case "price-line": return "custom-price-line";
		case "marker": return "series-marker";
		case "primitive": return "primitive";
		default: return "series";
	}
}
function Xr(e) {
	return e + e % 2;
}
function Zr(e) {
	Kr && window.chrome !== void 0 && e.addEventListener("mousedown", (e) => {
		if (e.button === 1) return e.preventDefault(), !1;
	});
}
var Qr = class {
	constructor(e, t, n) {
		this.Bf = 0, this.Ef = null, this.Af = {
			_t: -1e400,
			ut: 1e400
		}, this.Lf = 0, this.zf = null, this.Of = {
			_t: -1e400,
			ut: 1e400
		}, this.Nf = null, this.Ff = !1, this.Wf = null, this.Hf = null, this.Uf = !1, this.$f = !1, this.jf = !1, this.qf = null, this.Yf = null, this.Kf = null, this.Zf = null, this.Gf = null, this.Xf = null, this.Jf = null, this.Qf = 0, this.tp = !1, this.ip = !1, this.np = !1, this.sp = 0, this.ep = null, this.rp = !Jr(), this.hp = (e) => {
			this.ap(e);
		}, this.lp = (e) => {
			if (this.op(e)) {
				let t = this._p(e);
				if (++this.Lf, this.zf && this.Lf > 1) {
					let { up: n } = this.cp(ti(e), this.Of);
					n < 30 && !this.jf && this.dp(t, this.pp.fp), this.vp();
				}
			} else {
				let t = this._p(e);
				if (++this.Bf, this.Ef && this.Bf > 1) {
					let { up: n } = this.cp(ti(e), this.Af);
					n < 5 && !this.$f && this.mp(t, this.pp.wp), this.Mp();
				}
			}
		}, this.gp = e, this.pp = t, this.yn = n, this.bp();
	}
	m() {
		this.qf !== null && (this.qf(), this.qf = null), this.Yf !== null && (this.Yf(), this.Yf = null), this.Zf !== null && (this.Zf(), this.Zf = null), this.Gf !== null && (this.Gf(), this.Gf = null), this.Xf !== null && (this.Xf(), this.Xf = null), this.Kf !== null && (this.Kf(), this.Kf = null), this.Sp(), this.Mp();
	}
	xp(e) {
		this.Zf && this.Zf();
		let t = this.Cp.bind(this);
		if (this.Zf = () => {
			this.gp.removeEventListener("mousemove", t);
		}, this.gp.addEventListener("mousemove", t), this.op(e)) return;
		let n = this._p(e);
		this.mp(n, this.pp.yp), this.rp = !0;
	}
	Mp() {
		this.Ef !== null && clearTimeout(this.Ef), this.Bf = 0, this.Ef = null, this.Af = {
			_t: -1e400,
			ut: 1e400
		};
	}
	vp() {
		this.zf !== null && clearTimeout(this.zf), this.Lf = 0, this.zf = null, this.Of = {
			_t: -1e400,
			ut: 1e400
		};
	}
	Cp(e) {
		if (this.np || this.Hf !== null || this.op(e)) return;
		let t = this._p(e);
		this.mp(t, this.pp.Pp), this.rp = !0;
	}
	kp(e) {
		let t = ri(e.changedTouches, P(this.ep));
		if (t === null || (this.sp = ni(e), this.Jf !== null) || this.ip) return;
		this.tp = !0;
		let { Tp: n, Rp: r, up: i } = this.cp(ti(t), P(this.Hf));
		if (this.Uf || !(i < 5)) {
			if (!this.Uf) {
				let e = .5 * n, t = r >= e && !this.yn.Dp(), i = e > r && !this.yn.Ip();
				t || i || (this.ip = !0), this.Uf = !0, this.jf = !0, this.Sp(), this.vp();
			}
			if (!this.ip) {
				let n = this._p(e, t);
				this.dp(n, this.pp.Vp), ei(e);
			}
		}
	}
	Bp(e) {
		if (e.button !== 0) return;
		let { up: t } = this.cp(ti(e), P(this.Wf));
		if (t >= 5 && (this.$f = !0, this.Mp()), this.$f) {
			let t = this._p(e);
			this.mp(t, this.pp.Ep);
		}
	}
	cp(e, t) {
		let n = Math.abs(t._t - e._t), r = Math.abs(t.ut - e.ut);
		return {
			Tp: n,
			Rp: r,
			up: n + r
		};
	}
	Ap(e) {
		let t = ri(e.changedTouches, P(this.ep));
		if (t === null && e.touches.length === 0 && (t = e.changedTouches[0]), t === null) return;
		this.ep = null, this.sp = ni(e), this.Sp(), this.Hf = null, this.Xf &&= (this.Xf(), null);
		let n = this._p(e, t);
		if (this.dp(n, this.pp.Lp), ++this.Lf, this.zf && this.Lf > 1) {
			let { up: e } = this.cp(ti(t), this.Of);
			e < 30 && !this.jf && this.dp(n, this.pp.fp), this.vp();
		} else this.jf || (this.dp(n, this.pp.zp), this.pp.zp && ei(e));
		this.Lf === 0 && ei(e), e.touches.length === 0 && this.Ff && (this.Ff = !1, ei(e));
	}
	ap(e) {
		if (e.button !== 0) return;
		let t = this._p(e);
		if (this.Wf = null, this.np = !1, this.Gf &&= (this.Gf(), null), qr() && this.gp.ownerDocument.documentElement.removeEventListener("mouseleave", this.hp), !this.op(e)) {
			if (this.mp(t, this.pp.Op), ++this.Bf, this.Ef && this.Bf > 1) {
				let { up: n } = this.cp(ti(e), this.Af);
				n < 5 && !this.$f && this.mp(t, this.pp.wp), this.Mp();
			} else this.$f || this.mp(t, this.pp.Np);
		}
	}
	Sp() {
		this.Nf !== null && (clearTimeout(this.Nf), this.Nf = null);
	}
	Fp(e) {
		if (this.ep !== null) return;
		let t = e.changedTouches[0];
		this.ep = t.identifier, this.sp = ni(e);
		let n = this.gp.ownerDocument.documentElement;
		this.jf = !1, this.Uf = !1, this.ip = !1, this.Hf = ti(t), this.Xf &&= (this.Xf(), null);
		{
			let t = this.kp.bind(this), r = this.Ap.bind(this);
			this.Xf = () => {
				n.removeEventListener("touchmove", t), n.removeEventListener("touchend", r);
			}, n.addEventListener("touchmove", t, { passive: !1 }), n.addEventListener("touchend", r, { passive: !1 }), this.Sp(), this.Nf = setTimeout(this.Wp.bind(this, e), 240);
		}
		let r = this._p(e, t);
		this.dp(r, this.pp.Hp), this.zf || (this.Lf = 0, this.zf = setTimeout(this.vp.bind(this), 500), this.Of = ti(t));
	}
	Up(e) {
		if (e.button !== 0) return;
		let t = this.gp.ownerDocument.documentElement;
		qr() && t.addEventListener("mouseleave", this.hp), this.$f = !1, this.Wf = ti(e), this.Gf &&= (this.Gf(), null);
		{
			let e = this.Bp.bind(this), n = this.ap.bind(this);
			this.Gf = () => {
				t.removeEventListener("mousemove", e), t.removeEventListener("mouseup", n);
			}, t.addEventListener("mousemove", e), t.addEventListener("mouseup", n);
		}
		if (this.np = !0, this.op(e)) return;
		let n = this._p(e);
		this.mp(n, this.pp.$p), this.Ef || (this.Bf = 0, this.Ef = setTimeout(this.Mp.bind(this), 500), this.Af = ti(e));
	}
	bp() {
		this.gp.addEventListener("mouseenter", this.xp.bind(this)), this.gp.addEventListener("touchcancel", this.Sp.bind(this));
		{
			let e = this.gp.ownerDocument, t = (e) => {
				this.pp.jp && (e.composed && this.gp.contains(e.composedPath()[0]) || e.target && this.gp.contains(e.target) || this.pp.jp());
			};
			this.Yf = () => {
				e.removeEventListener("touchstart", t);
			}, this.qf = () => {
				e.removeEventListener("mousedown", t);
			}, e.addEventListener("mousedown", t), e.addEventListener("touchstart", t, { passive: !0 });
		}
		Jr() && (this.Kf = () => {
			this.gp.removeEventListener("dblclick", this.lp);
		}, this.gp.addEventListener("dblclick", this.lp)), this.gp.addEventListener("mouseleave", this.qp.bind(this)), this.gp.addEventListener("touchstart", this.Fp.bind(this), { passive: !0 }), Zr(this.gp), this.gp.addEventListener("mousedown", this.Up.bind(this)), this.Yp(), this.gp.addEventListener("touchmove", () => {}, { passive: !1 });
	}
	Yp() {
		this.pp.Kp === void 0 && this.pp.Zp === void 0 && this.pp.Gp === void 0 || (this.gp.addEventListener("touchstart", (e) => this.Xp(e.touches), { passive: !0 }), this.gp.addEventListener("touchmove", (e) => {
			if (e.touches.length === 2 && this.Jf !== null && this.pp.Zp !== void 0) {
				let t = $r(e.touches[0], e.touches[1]) / this.Qf;
				this.pp.Zp(this.Jf, t), ei(e);
			}
		}, { passive: !1 }), this.gp.addEventListener("touchend", (e) => {
			this.Xp(e.touches);
		}));
	}
	Xp(e) {
		e.length === 1 && (this.tp = !1), e.length !== 2 || this.tp || this.Ff ? this.Jp() : this.Qp(e);
	}
	Qp(e) {
		let t = this.gp.getBoundingClientRect() || {
			left: 0,
			top: 0
		};
		this.Jf = {
			_t: (e[0].clientX - t.left + (e[1].clientX - t.left)) / 2,
			ut: (e[0].clientY - t.top + (e[1].clientY - t.top)) / 2
		}, this.Qf = $r(e[0], e[1]), this.pp.Kp !== void 0 && this.pp.Kp(), this.Sp();
	}
	Jp() {
		this.Jf !== null && (this.Jf = null, this.pp.Gp !== void 0 && this.pp.Gp());
	}
	qp(e) {
		if (this.Zf && this.Zf(), this.op(e) || !this.rp) return;
		let t = this._p(e);
		this.mp(t, this.pp.tv), this.rp = !Jr();
	}
	Wp(e) {
		let t = ri(e.touches, P(this.ep));
		if (t === null) return;
		let n = this._p(e, t);
		this.dp(n, this.pp.iv), this.jf = !0, this.Ff = !0;
	}
	op(e) {
		return e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents !== void 0 ? e.sourceCapabilities.firesTouchEvents : ni(e) < this.sp + 500;
	}
	dp(e, t) {
		t && t.call(this.pp, e);
	}
	mp(e, t) {
		t && t.call(this.pp, e);
	}
	_p(e, t) {
		let n = t || e, r = this.gp.getBoundingClientRect() || {
			left: 0,
			top: 0
		};
		return {
			clientX: n.clientX,
			clientY: n.clientY,
			pageX: n.pageX,
			pageY: n.pageY,
			screenX: n.screenX,
			screenY: n.screenY,
			localX: n.clientX - r.left,
			localY: n.clientY - r.top,
			ctrlKey: e.ctrlKey,
			altKey: e.altKey,
			shiftKey: e.shiftKey,
			metaKey: e.metaKey,
			nv: !e.type.startsWith("mouse") && e.type !== "contextmenu" && e.type !== "click",
			sv: e.type,
			ev: n.target,
			Su: e.view,
			rv: () => {
				e.type !== "touchstart" && ei(e);
			}
		};
	}
};
function $r(e, t) {
	let n = e.clientX - t.clientX, r = e.clientY - t.clientY;
	return Math.sqrt(n * n + r * r);
}
function ei(e) {
	e.cancelable && e.preventDefault();
}
function ti(e) {
	return {
		_t: e.pageX,
		ut: e.pageY
	};
}
function ni(e) {
	return e.timeStamp || performance.now();
}
function ri(e, t) {
	for (let n = 0; n < e.length; ++n) if (e[n].identifier === t) return e[n];
	return null;
}
var ii = class {
	constructor(e, t, n) {
		this.hv = null, this.av = null, this.lv = !0, this.ov = null, this._v = e, this.uv = e.cv()[t], this.dv = e.cv()[n], this.fv = document.createElement("tr"), this.fv.style.height = "1px", this.pv = document.createElement("td"), this.pv.style.position = "relative", this.pv.style.padding = "0", this.pv.style.margin = "0", this.pv.setAttribute("colspan", "3"), this.vv(), this.fv.appendChild(this.pv), this.lv = this._v.N().layout.panes.enableResize, this.lv ? this.mv() : (this.hv = null, this.av = null);
	}
	m() {
		this.av !== null && this.av.m();
	}
	wv() {
		return this.fv;
	}
	Mv() {
		return j({
			width: this.uv.Mv().width,
			height: 1
		});
	}
	gv() {
		return j({
			width: this.uv.gv().width,
			height: +window.devicePixelRatio
		});
	}
	bv(e, t, n) {
		let r = this.gv();
		e.fillStyle = this._v.N().layout.panes.separatorColor, e.fillRect(t, n, r.width, r.height);
	}
	Pt() {
		this.vv(), this._v.N().layout.panes.enableResize !== this.lv && (this.lv = this._v.N().layout.panes.enableResize, this.lv ? this.mv() : (this.hv !== null && (this.pv.removeChild(this.hv.Sv), this.pv.removeChild(this.hv.xv), this.hv = null), this.av !== null && (this.av.m(), this.av = null)));
	}
	mv() {
		let e = document.createElement("div"), t = e.style;
		t.position = "fixed", t.display = "none", t.zIndex = "49", t.top = "0", t.left = "0", t.width = "100%", t.height = "100%", t.cursor = "row-resize", this.pv.appendChild(e);
		let n = document.createElement("div"), r = n.style;
		r.position = "absolute", r.zIndex = "50", r.top = "-4px", r.height = "9px", r.width = "100%", r.backgroundColor = "", r.cursor = "row-resize", this.pv.appendChild(n);
		let i = {
			yp: this.Cv.bind(this),
			tv: this.yv.bind(this),
			$p: this.Pv.bind(this),
			Hp: this.Pv.bind(this),
			Ep: this.kv.bind(this),
			Vp: this.kv.bind(this),
			Op: this.Tv.bind(this),
			Lp: this.Tv.bind(this)
		};
		this.av = new Qr(n, i, {
			Dp: () => !1,
			Ip: () => !0
		}), this.hv = {
			xv: n,
			Sv: e
		};
	}
	vv() {
		this.pv.style.backgroundColor = this._v.N().layout.panes.separatorColor;
	}
	Cv(e) {
		this.hv !== null && (this.hv.xv.style.backgroundColor = this._v.N().layout.panes.separatorHoverColor);
	}
	yv(e) {
		this.hv !== null && this.ov === null && (this.hv.xv.style.backgroundColor = "");
	}
	Pv(e) {
		if (this.hv === null) return;
		let t = this.uv.Rv().N_() + this.dv.Rv().N_(), n = t / (this.uv.Mv().height + this.dv.Mv().height), r = 30 * n;
		t <= 2 * r || (this.ov = {
			Dv: e.pageY,
			Iv: this.uv.Rv().N_(),
			Vv: t - r,
			Bv: t,
			Ev: n,
			Av: r
		}, this.hv.Sv.style.display = "block");
	}
	kv(e) {
		let t = this.ov;
		if (t === null) return;
		let n = (e.pageY - t.Dv) * t.Ev, r = Nn(t.Iv + n, t.Av, t.Vv);
		this.uv.Rv().F_(r), this.dv.Rv().F_(t.Bv - r), this._v.Qt().Ta();
	}
	Tv(e) {
		this.ov !== null && this.hv !== null && (this.ov = null, this.hv.Sv.style.display = "none");
	}
};
function ai(e, t) {
	return e.Lv - t.Lv;
}
function oi(e, t, n) {
	let r = (e.Lv - t.Lv) / (e.wt - t.wt);
	return Math.sign(r) * Math.min(Math.abs(r), n);
}
var si = class {
	constructor(e, t, n, r) {
		this.zv = null, this.Ov = null, this.Nv = null, this.Fv = null, this.Wv = null, this.Hv = 0, this.Uv = 0, this.$v = e, this.jv = t, this.qv = n, this.Ps = r;
	}
	Yv(e, t) {
		if (this.zv !== null) {
			if (this.zv.wt === t) return void (this.zv.Lv = e);
			if (Math.abs(this.zv.Lv - e) < this.Ps) return;
		}
		this.Fv = this.Nv, this.Nv = this.Ov, this.Ov = this.zv, this.zv = {
			wt: t,
			Lv: e
		};
	}
	we(e, t) {
		if (this.zv === null || this.Ov === null || t - this.zv.wt > 50) return;
		let n = 0, r = oi(this.zv, this.Ov, this.jv), i = ai(this.zv, this.Ov), a = [r], o = [i];
		if (n += i, this.Nv !== null) {
			let e = oi(this.Ov, this.Nv, this.jv);
			if (Math.sign(e) === Math.sign(r)) {
				let t = ai(this.Ov, this.Nv);
				if (a.push(e), o.push(t), n += t, this.Fv !== null) {
					let e = oi(this.Nv, this.Fv, this.jv);
					if (Math.sign(e) === Math.sign(r)) {
						let t = ai(this.Nv, this.Fv);
						a.push(e), o.push(t), n += t;
					}
				}
			}
		}
		let s = 0;
		for (let e = 0; e < a.length; ++e) s += o[e] / n * a[e];
		Math.abs(s) < this.$v || (this.Wv = {
			Lv: e,
			wt: t
		}, this.Uv = s, this.Hv = function(e, t) {
			let n = Math.log(t);
			return Math.log(+n / -e) / n;
		}(Math.abs(s), this.qv));
	}
	Xc(e) {
		let t = P(this.Wv), n = this.Kv(e);
		return t.Lv + this.Uv * (this.qv ** +n - 1) / Math.log(this.qv);
	}
	sr(e) {
		this.Wv !== null && (this.Wv.Lv = this.Wv.Lv - e);
	}
	Gc(e) {
		return this.Wv === null || this.Kv(e) === this.Hv;
	}
	Kv(e) {
		let t = P(this.Wv), n = Math.max(0, e - t.wt);
		return Math.min(n, this.Hv);
	}
}, ci = class {
	constructor(e, t) {
		this.Zv = void 0, this.Gv = void 0, this.Xv = void 0, this.vn = !1, this.Jv = e, this.Qv = t, this.tm();
	}
	Pt() {
		this.tm();
	}
	im() {
		this.Zv && this.Jv.removeChild(this.Zv), this.Gv && this.Jv.removeChild(this.Gv), this.Zv = void 0, this.Gv = void 0;
	}
	nm() {
		return this.vn !== this.sm() || this.Xv !== this.rm();
	}
	rm() {
		return this.Qv.Qt().Xi().J(this.Qv.N().layout.textColor) > 160 ? "dark" : "light";
	}
	sm() {
		return this.Qv.N().layout.attributionLogo;
	}
	hm() {
		let e = new URL(location.href);
		return e.hostname ? "&utm_source=" + e.hostname + e.pathname : "";
	}
	tm() {
		this.nm() && (this.im(), this.vn = this.sm(), this.vn && (this.Xv = this.rm(), this.Gv = document.createElement("style"), this.Gv.innerText = "a#tv-attr-logo{--fill:#131722;--stroke:#fff;position:absolute;left:10px;bottom:10px;height:19px;width:35px;margin:0;padding:0;border:0;z-index:3;}a#tv-attr-logo[data-dark]{--fill:#D1D4DC;--stroke:#131722;}", this.Zv = document.createElement("a"), this.Zv.href = `https://www.tradingview.com/?utm_medium=lwc-link&utm_campaign=lwc-chart${this.hm()}&utm_content=lwc-5.3.0`, this.Zv.title = "Charting by TradingView", this.Zv.id = "tv-attr-logo", this.Zv.target = "_blank", this.Zv.innerHTML = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"35\" height=\"19\" fill=\"none\"><g fill-rule=\"evenodd\" clip-path=\"url(#a)\" clip-rule=\"evenodd\"><path fill=\"var(--stroke)\" d=\"M2 0H0v10h6v9h21.4l.5-1.3 6-15 1-2.7H23.7l-.5 1.3-.2.6a5 5 0 0 0-7-.9V0H2Zm20 17h4l5.2-13 .8-2h-7l-1 2.5-.2.5-1.5 3.8-.3.7V17Zm-.8-10a3 3 0 0 0 .7-2.7A3 3 0 1 0 16.8 7h4.4ZM14 7V2H2v6h6v9h4V7h2Z\"/><path fill=\"var(--fill)\" d=\"M14 2H2v6h6v9h6V2Zm12 15h-7l6-15h7l-6 15Zm-7-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z\"/></g><defs><clipPath id=\"a\"><path fill=\"var(--stroke)\" d=\"M0 0h35v19H0z\"/></clipPath></defs></svg>", this.Zv.toggleAttribute("data-dark", this.Xv === "dark"), this.Jv.appendChild(this.Gv), this.Jv.appendChild(this.Zv)));
	}
};
function li(e, t) {
	let n = P(e.ownerDocument).createElement("canvas");
	e.appendChild(n);
	let r = Ne(n, {
		type: "device-pixel-content-box",
		options: { allowResizeObserver: !0 },
		transform: (e, t) => ({
			width: Math.max(e.width, t.width),
			height: Math.max(e.height, t.height)
		})
	});
	return r.resizeCanvasElement(t), r;
}
function ui(e) {
	e.width = 1, e.height = 1, e.getContext("2d")?.clearRect(0, 0, 1, 1);
}
function di(e, t, n, r) {
	e.Yh && e.Yh(t, n, r);
}
function fi(e, t, n, r) {
	e.st(t, n, r);
}
function pi(e, t, n, r) {
	mi(e(n, r), t, r);
}
function mi(e, t, n) {
	for (let r of e) {
		let e = r.Tt(n);
		e !== null && t(e);
	}
}
function hi(e, t) {
	return (n) => function(e) {
		return e.Ft !== void 0;
	}(n) && (n.Ft()?.vl() ?? "") === t ? n.tl?.(e) ?? [] : [];
}
function gi(e, t, n, r) {
	if (!e.length) return;
	let i = 0, a = e[0].$t(r, !0), o = t === 1 ? n / 2 - (e[0].Hi() - a / 2) : e[0].Hi() - a / 2 - n / 2;
	o = Math.max(0, o);
	for (let a = 1; a < e.length; a++) {
		let s = e[a], c = e[a - 1], l = c.$t(r, !1), u = s.Hi(), d = c.Hi();
		if (t === 1 ? u > d - l : u < d + l) {
			let r = d - l * t;
			s.Ui(r);
			let a = r - t * l / 2;
			if ((t === 1 ? a < 0 : a > n) && o > 0) {
				let r = t === 1 ? -1 - a : a - n, s = Math.min(r, o);
				for (let n = i; n < e.length; n++) e[n].Ui(e[n].Hi() + t * s);
				o -= s;
			}
		} else i = a, o = t === 1 ? d - l - u : u - (d + l);
	}
}
var _i = class {
	constructor(e, t, n, r) {
		this.Ki = null, this.am = null, this.lm = !1, this.om = new Ft(200), this._m = null, this.um = 0, this.dm = !1, this.fm = () => {
			this.dm || this.yt.pm().Qt().wr();
		}, this.vm = () => {
			this.dm || this.yt.pm().Qt().wr();
		}, this.yt = e, this.yn = t, this.To = t.layout, this.Cd = n, this.wm = r === "left", this.Mm = hi("normal", r), this.gm = hi("top", r), this.bm = hi("bottom", r), this.pv = document.createElement("div"), this.pv.style.height = "100%", this.pv.style.overflow = "hidden", this.pv.style.width = "25px", this.pv.style.left = "0", this.pv.style.position = "relative", this.Sm = li(this.pv, j({
			width: 16,
			height: 16
		})), this.Sm.subscribeSuggestedBitmapSizeChanged(this.fm);
		let i = this.Sm.canvasElement;
		i.style.position = "absolute", i.style.zIndex = "1", i.style.left = "0", i.style.top = "0", this.xm = li(this.pv, j({
			width: 16,
			height: 16
		})), this.xm.subscribeSuggestedBitmapSizeChanged(this.vm);
		let a = this.xm.canvasElement;
		a.style.position = "absolute", a.style.zIndex = "2", a.style.left = "0", a.style.top = "0";
		let o = {
			$p: this.Pv.bind(this),
			Hp: this.Pv.bind(this),
			Ep: this.kv.bind(this),
			Vp: this.kv.bind(this),
			jp: this.Cm.bind(this),
			Op: this.Tv.bind(this),
			Lp: this.Tv.bind(this),
			wp: this.ym.bind(this),
			fp: this.ym.bind(this),
			yp: this.Pm.bind(this),
			tv: this.yv.bind(this)
		};
		this.av = new Qr(this.xm.canvasElement, o, {
			Dp: () => !this.yn.handleScroll.vertTouchDrag,
			Ip: () => !0
		});
	}
	m() {
		this.av.m(), this.xm.unsubscribeSuggestedBitmapSizeChanged(this.vm), ui(this.xm.canvasElement), this.xm.dispose(), this.Sm.unsubscribeSuggestedBitmapSizeChanged(this.fm), ui(this.Sm.canvasElement), this.Sm.dispose(), this.Ki !== null && this.Ki.o_().u(this), this.Ki = null;
	}
	wv() {
		return this.pv;
	}
	P() {
		return this.To.fontSize;
	}
	km() {
		let e = this.Cd.N();
		return this._m !== e.k && (this.om.Os(), this._m = e.k), e;
	}
	Tm() {
		if (this.Ki === null) return 0;
		let e = 0, t = this.km(), n = P(this.Sm.canvasElement.getContext("2d", { colorSpace: this.yt.pm().N().layout.colorSpace }));
		n.save();
		let r = this.Ki.Ll();
		n.font = this.Rm(), r.length > 0 && (e = Math.max(this.om.Ii(n, r[0].so), this.om.Ii(n, r[r.length - 1].so)));
		let i = this.Dm();
		for (let t = i.length; t--;) {
			let r = this.om.Ii(n, i[t].ri());
			r > e && (e = r);
		}
		let a = this.Ki.Lt();
		if (a !== null && this.am !== null && (o = this.yn.crosshair).mode !== 2 && o.horzLine.visible && o.horzLine.labelVisible) {
			let t = this.Ki.Tn(1, a), r = this.Ki.Tn(this.am.height - 2, a);
			e = Math.max(e, this.om.Ii(n, this.Ki.Ji(Math.floor(Math.min(t, r)) + .11111111111111, a)), this.om.Ii(n, this.Ki.Ji(Math.ceil(Math.max(t, r)) - .11111111111111, a)));
		}
		var o;
		n.restore();
		let s = e || 34;
		return Xr(Math.ceil(t.S + t.C + t.V + t.B + 5 + s));
	}
	Im(e) {
		this.am !== null && ke(this.am, e) || (this.am = e, this.dm = !0, this.Sm.resizeCanvasElement(e), this.xm.resizeCanvasElement(e), this.dm = !1, this.pv.style.width = `${e.width}px`, this.pv.style.height = `${e.height}px`);
	}
	Vm() {
		return P(this.am).width;
	}
	un(e) {
		this.Ki !== e && (this.Ki !== null && this.Ki.o_().u(this), this.Ki = e, e.o_().i(this.mo.bind(this), this));
	}
	Ft() {
		return this.Ki;
	}
	Os() {
		let e = this.yt.Rv();
		this.yt.pm().Qt().hu(e, P(this.Ft()));
	}
	Bm(e) {
		if (this.am === null) return;
		let t = { colorSpace: this.yt.pm().N().layout.colorSpace };
		if (e !== 1) {
			this.Em(), this.Sm.applySuggestedBitmapSize();
			let e = Re(this.Sm, t);
			e !== null && (e.useBitmapCoordinateSpace((e) => {
				this.Am(e), this.Lm(e);
			}), this.yt.zm(e, this.bm), this.Om(e), this.yt.zm(e, this.Mm), this.Nm(e));
		}
		this.xm.applySuggestedBitmapSize();
		let n = Re(this.xm, t);
		n !== null && (n.useBitmapCoordinateSpace(({ context: e, bitmapSize: t }) => {
			e.clearRect(0, 0, t.width, t.height);
		}), this.Fm(n), this.yt.zm(n, this.gm));
	}
	gv() {
		return this.Sm.bitmapSize;
	}
	bv(e, t, n, r) {
		let i = this.gv();
		if (i.width > 0 && i.height > 0 && (e.drawImage(this.Sm.canvasElement, t, n), r)) {
			let r = this.xm.canvasElement;
			e.drawImage(r, t, n);
		}
	}
	Pt() {
		this.Ki?.Ll();
	}
	Pv(e) {
		if (this.Ki === null || this.Ki.Gi() || !this.yn.handleScale.axisPressedMouseMove.price) return;
		let t = this.yt.pm().Qt(), n = this.yt.Rv();
		this.lm = !0, t.J_(n, this.Ki, e.localY);
	}
	kv(e) {
		if (this.Ki === null || !this.yn.handleScale.axisPressedMouseMove.price) return;
		let t = this.yt.pm().Qt(), n = this.yt.Rv(), r = this.Ki;
		t.Q_(n, r, e.localY);
	}
	Cm() {
		if (this.Ki === null || !this.yn.handleScale.axisPressedMouseMove.price) return;
		let e = this.yt.pm().Qt(), t = this.yt.Rv(), n = this.Ki;
		this.lm && (this.lm = !1, e.tu(t, n));
	}
	Tv(e) {
		if (this.Ki === null || !this.yn.handleScale.axisPressedMouseMove.price) return;
		let t = this.yt.pm().Qt(), n = this.yt.Rv();
		this.lm = !1, t.tu(n, this.Ki);
	}
	ym(e) {
		this.yn.handleScale.axisDoubleClickReset.price && this.Os();
	}
	Pm(e) {
		this.Ki !== null && (!this.yt.pm().Qt().N().handleScale.axisPressedMouseMove.price || this.Ki.qe() || this.Ki.Oo() || this.Wm(1));
	}
	yv(e) {
		this.Wm(0);
	}
	Dm() {
		let e = [], t = this.Ki === null ? void 0 : this.Ki;
		return ((n) => {
			for (let r = 0; r < n.length; ++r) {
				let i = n[r].qn(this.yt.Rv(), t);
				for (let t = 0; t < i.length; t++) e.push(i[t]);
			}
		})(this.yt.Rv().Dt()), e;
	}
	Am({ context: e, bitmapSize: t }) {
		let { width: n, height: r } = t, i = this.yt.Rv().Qt(), a = i.$(), o = i.cf();
		a === o ? pt(e, 0, 0, n, r, a) : gt(e, 0, 0, n, r, a, o);
	}
	Lm({ context: e, bitmapSize: t, horizontalPixelRatio: n }) {
		if (this.am === null || this.Ki === null || !this.Ki.N().borderVisible) return;
		e.fillStyle = this.Ki.N().borderColor;
		let r = Math.max(1, Math.floor(this.km().S * n)), i;
		i = this.wm ? t.width - r : 0, e.fillRect(i, 0, r, t.height);
	}
	Om(e) {
		if (this.am === null || this.Ki === null) return;
		let t = this.Ki.Ll(), n = this.Ki.N(), r = this.km(), i = this.wm ? this.am.width - r.C : 0;
		n.borderVisible && n.ticksVisible && e.useBitmapCoordinateSpace(({ context: e, horizontalPixelRatio: a, verticalPixelRatio: o }) => {
			e.fillStyle = n.borderColor;
			let s = Math.max(1, Math.floor(o)), c = Math.floor(.5 * o), l = Math.round(r.C * a);
			e.beginPath();
			for (let n of t) e.rect(Math.floor(i * a), Math.round(n.Il * o) - c, l, s);
			e.fill();
		}), e.useMediaCoordinateSpace(({ context: e }) => {
			e.font = this.Rm(), e.fillStyle = n.textColor ?? this.To.textColor, e.textAlign = this.wm ? "right" : "left", e.textBaseline = "middle";
			let a = this.wm ? Math.round(i - r.V) : Math.round(i + r.C + r.V), o = t.map((t) => this.om.Di(e, t.so));
			for (let n = t.length; n--;) {
				let r = t[n];
				e.fillText(r.so, a, r.Il + o[n]);
			}
		});
	}
	Em() {
		if (this.am === null || this.Ki === null) return;
		let e = this.am.height / 2, t = [], n = this.Ki.Dt().slice(), r = this.yt.Rv(), i = this.km();
		this.Ki === r.Gs() && this.yt.Rv().Dt().forEach((e) => {
			r.Zs(e) && n.push(e);
		});
		let a = this.Ki.Pl()[0], o = this.Ki;
		n.forEach((n) => {
			let i = n.qn(r, o);
			i.forEach((e) => {
				e.$i() && e.Wi() === null && (e.Ui(null), t.push(e));
			}), a === n && i.length > 0 && (e = i[0].Ei());
		}), this.Ki.N().alignLabels && this.Hm(t, i, e);
	}
	Hm(e, t, n) {
		if (this.am === null) return;
		let r = e.filter((e) => e.Ei() <= n), i = e.filter((e) => e.Ei() > n);
		r.sort((e, t) => t.Ei() - e.Ei()), r.length && i.length && i.push(r[0]), i.sort((e, t) => e.Ei() - t.Ei());
		for (let n of e) {
			let e = Math.floor(n.$t(t) / 2), r = n.Ei();
			r > -e && r < e && n.Ui(e), r > this.am.height - e && r < this.am.height + e && n.Ui(this.am.height - e);
		}
		gi(r, 1, this.am.height, t), gi(i, -1, this.am.height, t);
	}
	Nm(e) {
		if (this.am === null) return;
		let t = this.Dm(), n = this.km(), r = this.wm ? "right" : "left";
		t.forEach((t) => {
			t.ji() && t.Tt(P(this.Ki)).st(e, n, this.om, r);
		});
	}
	Fm(e) {
		if (this.am === null || this.Ki === null) return;
		let t = this.yt.pm().Qt(), n = [], r = this.yt.Rv(), i = t.Ad().qn(r, this.Ki);
		i.length && n.push(i);
		let a = this.km(), o = this.wm ? "right" : "left";
		n.forEach((t) => {
			t.forEach((t) => {
				t.Tt(P(this.Ki)).st(e, a, this.om, o);
			});
		});
	}
	Wm(e) {
		this.pv.style.cursor = e === 1 ? "ns-resize" : "default";
	}
	mo() {
		let e = this.Tm();
		this.um < e && this.yt.pm().Qt().Ta(), this.um = e;
	}
	Rm() {
		return $e(this.To.fontSize, this.To.fontFamily);
	}
};
function vi(e, t) {
	return e.Ja?.(t) ?? [];
}
function yi(e, t) {
	return e.jn?.(t) ?? [];
}
function bi(e, t) {
	return e.cn?.(t) ?? [];
}
function xi(e, t) {
	return e.Ya?.(t) ?? [];
}
var Si = class e {
	constructor(e, t) {
		this.am = j({
			width: 0,
			height: 0
		}), this.Um = null, this.$m = null, this.jm = null, this.qm = null, this.Ym = !1, this.Km = new I(), this.Zm = new I(), this.Gm = 0, this.Xm = !1, this.Jm = null, this.Qm = !1, this.tw = null, this.iw = null, this.dm = !1, this.fm = () => {
			this.dm || this.nw === null || this.sn().wr();
		}, this.vm = () => {
			this.dm || this.nw === null || this.sn().wr();
		}, this.Qv = e, this.nw = t, this.nw.vu().i(this.sw.bind(this), this, !0), this.ew = document.createElement("td"), this.ew.style.padding = "0", this.ew.style.position = "relative";
		let n = document.createElement("div");
		n.style.width = "100%", n.style.height = "100%", n.style.position = "relative", n.style.overflow = "hidden", this.rw = document.createElement("td"), this.rw.style.padding = "0", this.hw = document.createElement("td"), this.hw.style.padding = "0", this.ew.appendChild(n), this.Sm = li(n, j({
			width: 16,
			height: 16
		})), this.Sm.subscribeSuggestedBitmapSizeChanged(this.fm);
		let r = this.Sm.canvasElement;
		r.style.position = "absolute", r.style.zIndex = "1", r.style.left = "0", r.style.top = "0", this.xm = li(n, j({
			width: 16,
			height: 16
		})), this.xm.subscribeSuggestedBitmapSizeChanged(this.vm);
		let i = this.xm.canvasElement;
		i.style.position = "absolute", i.style.zIndex = "2", i.style.left = "0", i.style.top = "0", this.fv = document.createElement("tr"), this.fv.appendChild(this.rw), this.fv.appendChild(this.ew), this.fv.appendChild(this.hw), this.aw(), this.av = new Qr(this.xm.canvasElement, this, {
			Dp: () => this.Jm === null && !this.Qv.N().handleScroll.vertTouchDrag,
			Ip: () => this.Jm === null && !this.Qv.N().handleScroll.horzTouchDrag
		});
	}
	m() {
		this.Um !== null && this.Um.m(), this.$m !== null && this.$m.m(), this.jm = null, this.xm.unsubscribeSuggestedBitmapSizeChanged(this.vm), ui(this.xm.canvasElement), this.xm.dispose(), this.Sm.unsubscribeSuggestedBitmapSizeChanged(this.fm), ui(this.Sm.canvasElement), this.Sm.dispose(), this.nw !== null && (this.nw.vu().u(this), this.nw.m()), this.av.m();
	}
	Rv() {
		return P(this.nw);
	}
	lw(t) {
		this.nw !== null && this.nw.vu().u(this), this.nw = t, this.nw !== null && this.nw.vu().i(e.prototype.sw.bind(this), this, !0), this.aw(), this.Qv.cv().indexOf(this) === this.Qv.cv().length - 1 ? (this.jm = this.jm ?? new ci(this.ew, this.Qv), this.jm.Pt()) : (this.jm?.im(), this.jm = null);
	}
	pm() {
		return this.Qv;
	}
	wv() {
		return this.fv;
	}
	aw() {
		if (this.nw !== null && (this.ow(), this.sn().Jn().length !== 0)) {
			if (this.Um !== null) {
				let e = this.nw.G_();
				this.Um.un(P(e));
			}
			if (this.$m !== null) {
				let e = this.nw.X_();
				this.$m.un(P(e));
			}
		}
	}
	_w() {
		this.Um !== null && this.Um.Pt(), this.$m !== null && this.$m.Pt();
	}
	N_() {
		return this.nw === null ? 0 : this.nw.N_();
	}
	F_(e) {
		this.nw && this.nw.F_(e);
	}
	yp(e) {
		if (!this.nw) return;
		this.uw();
		let t = e.localX, n = e.localY;
		this.cw(t, n, e);
	}
	$p(e) {
		this.uw(), this.dw(), this.cw(e.localX, e.localY, e);
	}
	Pp(e) {
		if (!this.nw) return;
		this.uw();
		let t = e.localX, n = e.localY;
		this.cw(t, n, e);
	}
	Np(e) {
		this.nw !== null && (this.uw(), this.cw(e.localX, e.localY, e), this.fw(e));
	}
	wp(e) {
		this.nw !== null && this.pw(this.Zm, e);
	}
	fp(e) {
		this.wp(e);
	}
	Ep(e) {
		this.uw(), this.mw(e), this.cw(e.localX, e.localY, e);
	}
	Op(e) {
		this.nw !== null && (this.uw(), this.Xm = !1, this.ww(e));
	}
	zp(e) {
		this.nw !== null && this.fw(e);
	}
	iv(e) {
		if (this.Xm = !0, this.Jm === null) {
			let t = {
				x: e.localX,
				y: e.localY
			};
			this.Mw(t, t, e);
		}
	}
	tv(e) {
		this.nw !== null && (this.uw(), this.nw.Qt().Vd(null), this.gw());
	}
	bw() {
		return this.Km;
	}
	Sw() {
		return this.Zm;
	}
	Kp() {
		this.Gm = 1, this.sn().cs();
	}
	Zp(e, t) {
		if (!this.Qv.N().handleScale.pinch) return;
		let n = 5 * (t - this.Gm);
		this.Gm = t, this.sn().$d(e._t, n);
	}
	Hp(e) {
		this.Xm = !1, this.Qm = this.Jm !== null, this.dw();
		let t = this.sn().Ad();
		this.Jm !== null && t.It() && (this.tw = {
			x: t.ni(),
			y: t.si()
		}, this.Jm = {
			x: e.localX,
			y: e.localY
		});
	}
	Vp(e) {
		if (this.nw === null) return;
		let t = e.localX, n = e.localY;
		if (this.Jm !== null) {
			this.Qm = !1;
			let r = P(this.tw), i = r.x + (t - this.Jm.x), a = r.y + (n - this.Jm.y);
			this.cw(i, a, e);
		} else this.mw(e);
	}
	Lp(e) {
		this.pm().N().trackingMode.exitMode === 0 && (this.Qm = !0), this.xw(), this.ww(e);
	}
	Qs(e, t) {
		let n = this.nw;
		return n === null ? null : dr(n, e, t);
	}
	Cw(e, t) {
		P(t === "left" ? this.Um : this.$m).Im(j({
			width: e,
			height: this.am.height
		}));
	}
	Mv() {
		return this.am;
	}
	Im(e) {
		ke(this.am, e) || (this.am = e, this.dm = !0, this.Sm.resizeCanvasElement(e), this.xm.resizeCanvasElement(e), this.dm = !1, this.ew.style.width = e.width + "px", this.ew.style.height = e.height + "px");
	}
	yw() {
		let e = P(this.nw);
		e.K_(e.G_()), e.K_(e.X_());
		for (let t of e.Pl()) if (e.Zs(t)) {
			let n = t.Ft();
			n !== null && e.K_(n), t.Nn();
		}
		for (let t of e.wu()) t.Nn();
	}
	gv() {
		return this.Sm.bitmapSize;
	}
	bv(e, t, n, r) {
		let i = this.gv();
		if (i.width > 0 && i.height > 0 && (e.drawImage(this.Sm.canvasElement, t, n), r)) {
			let r = this.xm.canvasElement;
			e !== null && e.drawImage(r, t, n);
		}
	}
	Bm(e) {
		if (e === 0 || this.nw === null) return;
		e > 1 && this.yw(), this.Um !== null && this.Um.Bm(e), this.$m !== null && this.$m.Bm(e);
		let t = { colorSpace: this.Qv.N().layout.colorSpace };
		if (e !== 1) {
			this.Sm.applySuggestedBitmapSize();
			let e = Re(this.Sm, t);
			e !== null && (e.useBitmapCoordinateSpace((e) => {
				this.Am(e);
			}), this.nw && (this.Pw(e, vi), this.kw(e), this.Pw(e, yi), this.Pw(e, bi)));
		}
		this.xm.applySuggestedBitmapSize();
		let n = Re(this.xm, t);
		n !== null && (n.useBitmapCoordinateSpace(({ context: e, bitmapSize: t }) => {
			e.clearRect(0, 0, t.width, t.height);
		}), this.Tw(n), this.Pw(n, xi), this.Pw(n, bi));
	}
	Rw() {
		return this.Um;
	}
	Dw() {
		return this.$m;
	}
	zm(e, t) {
		this.Pw(e, t);
	}
	sw() {
		this.nw !== null && this.nw.vu().u(this), this.nw = null;
	}
	fw(e) {
		this.pw(this.Km, e);
	}
	pw(e, t) {
		let n = t.localX, r = t.localY;
		e.v() && e.p(this.sn().Et().Vc(n), {
			x: n,
			y: r
		}, t);
	}
	Am({ context: e, bitmapSize: t }) {
		let { width: n, height: r } = t, i = this.sn(), a = i.$(), o = i.cf();
		a === o ? pt(e, 0, 0, n, r, o) : gt(e, 0, 0, n, r, a, o);
	}
	kw(e) {
		let t = P(this.nw), n = t.mu().Mr().Tt(t);
		n !== null && n.st(e, !1);
	}
	Tw(e) {
		this.Iw(e, yi, fi, this.sn().Ad());
	}
	Pw(e, t) {
		let n = P(this.nw), r = t === yi ? this.Vw() : null, i = r === null ? null : this.Bw(r, n), a = n.wu();
		if (i === null || r === null) {
			let r = n.ou();
			this.Ew(e, t, di, a, r), this.Ew(e, t, fi, a, r);
			return;
		}
		let o = n.Dt(), s = (e) => e === r ? i.Xa : void 0;
		this.Ew(e, t, di, a, o, s), this.Ew(e, t, fi, a, o, s), this.Iw(e, t, di, r, i.Ya), this.Iw(e, t, fi, r, i.Ya);
	}
	Ew(e, t, n, r, i, a) {
		for (let i of r) this.Iw(e, t, n, i);
		if (a !== void 0) for (let r of i) this.Iw(e, t, n, r, a(r));
		else for (let r of i) this.Iw(e, t, n, r);
	}
	Vw() {
		let e = P(this.nw), t = e.Qt().uu()?._u;
		if (!e.Qt().N().hoveredSeriesOnTop || t === void 0) return null;
		for (let n of e.Dt()) if (n === t) return n;
		return null;
	}
	Bw(e, t) {
		let n = e.Ga?.(t) ?? null;
		return n === null || n.Ya.length === 0 ? null : n;
	}
	Iw(e, t, n, r, i) {
		let a = P(this.nw), o = a.Qt().uu(), s = o !== null && o._u === r, c = o !== null && s && o.gu !== void 0 ? o.gu.ne : void 0, l = (t) => n(t, e, s, c);
		i === void 0 ? pi(t, l, r, a) : mi(i, l, a);
	}
	ow() {
		if (this.nw === null) return;
		let e = this.Qv, t = this.nw.G_().N().visible, n = this.nw.X_().N().visible;
		t || this.Um === null || (this.rw.removeChild(this.Um.wv()), this.Um.m(), this.Um = null), n || this.$m === null || (this.hw.removeChild(this.$m.wv()), this.$m.m(), this.$m = null);
		let r = e.Qt().nf();
		t && this.Um === null && (this.Um = new _i(this, e.N(), r, "left"), this.rw.appendChild(this.Um.wv())), n && this.$m === null && (this.$m = new _i(this, e.N(), r, "right"), this.hw.appendChild(this.$m.wv()));
	}
	Aw(e) {
		return e.nv && this.Xm || this.Jm !== null;
	}
	cw(e, t, n) {
		e = Math.max(0, Math.min(e, this.am.width - 1)), t = Math.max(0, Math.min(t, this.am.height - 1)), this.sn().Xd(e, t, n, P(this.nw));
	}
	gw() {
		this.sn().Qd();
	}
	xw() {
		this.Qm && (this.Jm = null, this.gw());
	}
	Mw(e, t, n) {
		this.Jm = e, this.Qm = !1, this.cw(t.x, t.y, n);
		let r = this.sn().Ad();
		this.tw = {
			x: r.ni(),
			y: r.si()
		};
	}
	sn() {
		return this.Qv.Qt();
	}
	ww(e) {
		if (!this.Ym) return;
		let t = this.sn(), n = this.Rv();
		if (t.su(n, n.kn()), this.qm = null, this.Ym = !1, t.Kd(), this.iw !== null) {
			let e = performance.now(), n = t.Et();
			this.iw.we(n.Oc(), e), this.iw.Gc(e) || t.ps(this.iw);
		}
	}
	uw() {
		this.Jm = null;
	}
	dw() {
		if (this.nw) {
			if (this.sn().cs(), document.activeElement !== document.body && document.activeElement !== document.documentElement) P(document.activeElement).blur();
			else {
				let e = document.getSelection();
				e !== null && e.removeAllRanges();
			}
			!this.nw.kn().Gi() && this.sn().Et().Gi();
		}
	}
	mw(e) {
		if (this.nw === null) return;
		let t = this.sn(), n = t.Et();
		if (n.Gi()) return;
		let r = this.Qv.N(), i = r.handleScroll, a = r.kineticScroll;
		if ((!i.pressedMouseMove || e.nv) && (!i.horzTouchDrag && !i.vertTouchDrag || !e.nv)) return;
		let o = this.nw.kn(), s = performance.now();
		if (this.qm !== null || this.Aw(e) || (this.qm = {
			x: e.clientX,
			y: e.clientY,
			Rf: s,
			Lw: e.localX,
			zw: e.localY
		}), this.qm !== null && !this.Ym && (this.qm.x !== e.clientX || this.qm.y !== e.clientY)) {
			if (e.nv && a.touch || !e.nv && a.mouse) {
				let e = n.wl();
				this.iw = new si(.2 / e, 7 / e, .997, 15 / e), this.iw.Yv(n.Nc(), this.qm.Rf);
			} else this.iw = null;
			o.Gi() || t.iu(this.nw, o, e.localY), t.qd(e.localX), this.Ym = !0;
		}
		this.Ym && (o.Gi() || t.nu(this.nw, o, e.localY), t.Yd(e.localX), this.iw !== null && this.iw.Yv(n.Nc(), s));
	}
}, Ci = class {
	constructor(e, t, n, r, i) {
		this.xt = !0, this.am = j({
			width: 0,
			height: 0
		}), this.fm = () => this.Bm(3), this.wm = e === "left", this.Cd = n.nf, this.yn = t, this.Ow = r, this.Nw = i, this.pv = document.createElement("div"), this.pv.style.width = "25px", this.pv.style.height = "100%", this.pv.style.overflow = "hidden", this.Sm = li(this.pv, j({
			width: 16,
			height: 16
		})), this.Sm.subscribeSuggestedBitmapSizeChanged(this.fm);
	}
	m() {
		this.Sm.unsubscribeSuggestedBitmapSizeChanged(this.fm), ui(this.Sm.canvasElement), this.Sm.dispose();
	}
	wv() {
		return this.pv;
	}
	Mv() {
		return this.am;
	}
	Im(e) {
		ke(this.am, e) || (this.am = e, this.Sm.resizeCanvasElement(e), this.pv.style.width = `${e.width}px`, this.pv.style.height = `${e.height}px`, this.xt = !0);
	}
	Bm(e) {
		if (e < 3 && !this.xt || this.am.width === 0 || this.am.height === 0) return;
		this.xt = !1, this.Sm.applySuggestedBitmapSize();
		let t = Re(this.Sm, { colorSpace: this.yn.layout.colorSpace });
		t !== null && t.useBitmapCoordinateSpace((e) => {
			this.Am(e), this.Lm(e);
		});
	}
	gv() {
		return this.Sm.bitmapSize;
	}
	bv(e, t, n) {
		let r = this.gv();
		r.width > 0 && r.height > 0 && e.drawImage(this.Sm.canvasElement, t, n);
	}
	Lm({ context: e, bitmapSize: t, horizontalPixelRatio: n, verticalPixelRatio: r }) {
		if (!this.Ow()) return;
		e.fillStyle = this.yn.timeScale.borderColor;
		let i = Math.floor(this.Cd.N().S * n), a = Math.floor(this.Cd.N().S * r), o = this.wm ? t.width - i : 0;
		e.fillRect(o, 0, i, a);
	}
	Am({ context: e, bitmapSize: t }) {
		pt(e, 0, 0, t.width, t.height, this.Nw());
	}
};
function wi(e) {
	return (t) => t.il?.(e) ?? [];
}
var Ti = wi("normal"), Ei = wi("top"), Di = wi("bottom"), Oi = class {
	constructor(e, t) {
		this.Fw = null, this.Ww = null, this.M = null, this.Hw = !1, this.am = j({
			width: 0,
			height: 0
		}), this.Uw = new I(), this.om = new Ft(5), this.dm = !1, this.fm = () => {
			this.dm || this.Qv.Qt().wr();
		}, this.vm = () => {
			this.dm || this.Qv.Qt().wr();
		}, this.Qv = e, this.yu = t, this.yn = e.N().layout, this.Zv = document.createElement("tr"), this.$w = document.createElement("td"), this.$w.style.padding = "0", this.jw = document.createElement("td"), this.jw.style.padding = "0", this.pv = document.createElement("td"), this.pv.style.height = "25px", this.pv.style.padding = "0", this.qw = document.createElement("div"), this.qw.style.width = "100%", this.qw.style.height = "100%", this.qw.style.position = "relative", this.qw.style.overflow = "hidden", this.pv.appendChild(this.qw), this.Sm = li(this.qw, j({
			width: 16,
			height: 16
		})), this.Sm.subscribeSuggestedBitmapSizeChanged(this.fm);
		let n = this.Sm.canvasElement;
		n.style.position = "absolute", n.style.zIndex = "1", n.style.left = "0", n.style.top = "0", this.xm = li(this.qw, j({
			width: 16,
			height: 16
		})), this.xm.subscribeSuggestedBitmapSizeChanged(this.vm);
		let r = this.xm.canvasElement;
		r.style.position = "absolute", r.style.zIndex = "2", r.style.left = "0", r.style.top = "0", this.Zv.appendChild(this.$w), this.Zv.appendChild(this.pv), this.Zv.appendChild(this.jw), this.Yw(), this.Qv.Qt().O_().i(this.Yw.bind(this), this), this.av = new Qr(this.xm.canvasElement, this, {
			Dp: () => !0,
			Ip: () => !this.Qv.N().handleScroll.horzTouchDrag
		});
	}
	m() {
		this.av.m(), this.Fw !== null && this.Fw.m(), this.Ww !== null && this.Ww.m(), this.xm.unsubscribeSuggestedBitmapSizeChanged(this.vm), ui(this.xm.canvasElement), this.xm.dispose(), this.Sm.unsubscribeSuggestedBitmapSizeChanged(this.fm), ui(this.Sm.canvasElement), this.Sm.dispose();
	}
	wv() {
		return this.Zv;
	}
	Kw() {
		return this.Fw;
	}
	Zw() {
		return this.Ww;
	}
	$p(e) {
		if (this.Hw) return;
		this.Hw = !0;
		let t = this.Qv.Qt();
		!t.Et().Gi() && this.Qv.N().handleScale.axisPressedMouseMove.time && t.Ud(e.localX);
	}
	Hp(e) {
		this.$p(e);
	}
	jp() {
		let e = this.Qv.Qt();
		!e.Et().Gi() && this.Hw && (this.Hw = !1, this.Qv.N().handleScale.axisPressedMouseMove.time && e.Gd());
	}
	Ep(e) {
		let t = this.Qv.Qt();
		!t.Et().Gi() && this.Qv.N().handleScale.axisPressedMouseMove.time && t.Zd(e.localX);
	}
	Vp(e) {
		this.Ep(e);
	}
	Op() {
		this.Hw = !1;
		let e = this.Qv.Qt();
		e.Et().Gi() && !this.Qv.N().handleScale.axisPressedMouseMove.time || e.Gd();
	}
	Lp() {
		this.Op();
	}
	wp() {
		this.Qv.N().handleScale.axisDoubleClickReset.time && this.Qv.Qt().ws();
	}
	fp() {
		this.wp();
	}
	yp() {
		this.Qv.Qt().N().handleScale.axisPressedMouseMove.time && this.Wm(1);
	}
	tv() {
		this.Wm(0);
	}
	Mv() {
		return this.am;
	}
	Gw() {
		return this.Uw;
	}
	Xw(e, t, n) {
		ke(this.am, e) || (this.am = e, this.dm = !0, this.Sm.resizeCanvasElement(e), this.xm.resizeCanvasElement(e), this.dm = !1, this.pv.style.width = `${e.width}px`, this.pv.style.height = `${e.height}px`, this.Uw.p(e)), this.Fw !== null && this.Fw.Im(j({
			width: t,
			height: e.height
		})), this.Ww !== null && this.Ww.Im(j({
			width: n,
			height: e.height
		}));
	}
	Jw() {
		let e = this.Qw();
		return Math.ceil(e.S + e.C + e.P + e.A + e.I + e.tM);
	}
	Pt() {
		this.Qv.Qt().Et().Ll();
	}
	gv() {
		return this.Sm.bitmapSize;
	}
	bv(e, t, n, r) {
		let i = this.gv();
		if (i.width > 0 && i.height > 0 && (e.drawImage(this.Sm.canvasElement, t, n), r)) {
			let r = this.xm.canvasElement;
			e.drawImage(r, t, n);
		}
	}
	Bm(e) {
		if (e === 0) return;
		let t = { colorSpace: this.yn.colorSpace };
		if (e !== 1) {
			this.Sm.applySuggestedBitmapSize();
			let n = Re(this.Sm, t);
			n !== null && (n.useBitmapCoordinateSpace((e) => {
				this.Am(e), this.Lm(e), this.iM(n, Di);
			}), this.Om(n), this.iM(n, Ti)), this.Fw !== null && this.Fw.Bm(e), this.Ww !== null && this.Ww.Bm(e);
		}
		this.xm.applySuggestedBitmapSize();
		let n = Re(this.xm, t);
		n !== null && (n.useBitmapCoordinateSpace(({ context: e, bitmapSize: t }) => {
			e.clearRect(0, 0, t.width, t.height);
		}), this.nM([...this.Qv.Qt().Jn(), this.Qv.Qt().Ad()], n), this.iM(n, Ei));
	}
	iM(e, t) {
		let n = this.Qv.Qt().Jn();
		for (let r of n) pi(t, (t) => di(t, e, !1, void 0), r, void 0);
		for (let r of n) pi(t, (t) => fi(t, e, !1, void 0), r, void 0);
	}
	Am({ context: e, bitmapSize: t }) {
		pt(e, 0, 0, t.width, t.height, this.Qv.Qt().cf());
	}
	Lm({ context: e, bitmapSize: t, verticalPixelRatio: n }) {
		if (this.Qv.N().timeScale.borderVisible) {
			e.fillStyle = this.sM();
			let r = Math.max(1, Math.floor(this.Qw().S * n));
			e.fillRect(0, 0, t.width, r);
		}
	}
	Om(e) {
		let t = this.Qv.Qt().Et(), n = t.Ll();
		if (!n || n.length === 0) return;
		let r = this.yu.maxTickMarkWeight(n), i = this.Qw(), a = t.N();
		a.borderVisible && a.ticksVisible && e.useBitmapCoordinateSpace(({ context: e, horizontalPixelRatio: t, verticalPixelRatio: r }) => {
			e.strokeStyle = this.sM(), e.fillStyle = this.sM();
			let a = Math.max(1, Math.floor(t)), o = Math.floor(.5 * t);
			e.beginPath();
			let s = Math.round(i.C * r);
			for (let r = n.length; r--;) {
				let i = Math.round(n[r].coord * t);
				e.rect(i - o, 0, a, s);
			}
			e.fill();
		}), e.useMediaCoordinateSpace(({ context: e }) => {
			let t = i.S + i.C + i.A + i.P / 2;
			e.textAlign = "center", e.textBaseline = "middle", e.fillStyle = this.H(), e.font = this.Rm();
			for (let i of n) if (i.weight < r) {
				let n = i.needAlignCoordinate ? this.eM(e, i.coord, i.label) : i.coord;
				e.fillText(i.label, n, t);
			}
			this.Qv.N().timeScale.allowBoldLabels && (e.font = this.rM());
			for (let i of n) if (i.weight >= r) {
				let n = i.needAlignCoordinate ? this.eM(e, i.coord, i.label) : i.coord;
				e.fillText(i.label, n, t);
			}
		});
	}
	eM(e, t, n) {
		let r = this.om.Ii(e, n), i = r / 2, a = Math.floor(t - i) + .5;
		return a < 0 ? t += Math.abs(0 - a) : a + r > this.am.width && (t -= Math.abs(this.am.width - (a + r))), t;
	}
	nM(e, t) {
		let n = this.Qw();
		for (let r of e) for (let e of r.dn()) e.Tt().st(t, n);
	}
	sM() {
		return this.Qv.N().timeScale.borderColor;
	}
	H() {
		return this.yn.textColor;
	}
	F() {
		return this.yn.fontSize;
	}
	Rm() {
		return $e(this.F(), this.yn.fontFamily);
	}
	rM() {
		return $e(this.F(), this.yn.fontFamily, "bold");
	}
	Qw() {
		this.M === null && (this.M = {
			S: 1,
			L: NaN,
			A: NaN,
			I: NaN,
			tn: NaN,
			C: 5,
			P: NaN,
			k: "",
			Qi: new Ft(),
			tM: 0
		});
		let e = this.M, t = this.Rm();
		if (e.k !== t) {
			let n = this.F();
			e.P = n, e.k = t, e.A = 3 * n / 12, e.I = 3 * n / 12, e.tn = 9 * n / 12, e.L = 0, e.tM = 4 * n / 12, e.Qi.Os();
		}
		return this.M;
	}
	Wm(e) {
		this.pv.style.cursor = e === 1 ? "ew-resize" : "default";
	}
	Yw() {
		let e = this.Qv.Qt(), t = e.N();
		t.leftPriceScale.visible || this.Fw === null || (this.$w.removeChild(this.Fw.wv()), this.Fw.m(), this.Fw = null), t.rightPriceScale.visible || this.Ww === null || (this.jw.removeChild(this.Ww.wv()), this.Ww.m(), this.Ww = null);
		let n = { nf: this.Qv.Qt().nf() }, r = () => t.leftPriceScale.borderVisible && e.Et().N().borderVisible, i = () => e.cf();
		t.leftPriceScale.visible && this.Fw === null && (this.Fw = new Ci("left", t, n, r, i), this.$w.appendChild(this.Fw.wv())), t.rightPriceScale.visible && this.Ww === null && (this.Ww = new Ci("right", t, n, r, i), this.jw.appendChild(this.Ww.wv()));
	}
}, ki = !!Kr && !(!navigator.userAgentData || !Array.isArray(navigator.userAgentData.brands)) && navigator.userAgentData.brands.some((e) => e.brand.includes("Chromium")) && !!Kr && (navigator?.userAgentData?.platform ? navigator.userAgentData.platform === "Windows" : navigator.userAgent.toLowerCase().indexOf("win") >= 0), Ai = class {
	constructor(e, t, n) {
		var r;
		this.hM = [], this.aM = [], this.lM = 0, this.lo = 0, this.P_ = 0, this.oM = 0, this._M = 0, this.uM = null, this.cM = !1, this.Km = new I(), this.Zm = new I(), this.bd = new I(), this.dM = null, this.fM = null, this.Jv = e, this.yn = t, this.yu = n, this.Zv = document.createElement("div"), this.Zv.classList.add("tv-lightweight-charts"), this.Zv.style.overflow = "hidden", this.Zv.style.direction = "ltr", this.Zv.style.width = "100%", this.Zv.style.height = "100%", (r = this.Zv).style.userSelect = "none", r.style.webkitUserSelect = "none", r.style.msUserSelect = "none", r.style.MozUserSelect = "none", r.style.webkitTapHighlightColor = "transparent", this.pM = document.createElement("table"), this.pM.setAttribute("cellspacing", "0"), this.Zv.appendChild(this.pM), this.vM = this.mM.bind(this), ji(this.yn) && this.wM(!0), this.sn = new wr(this.xd.bind(this), this.yn, n), this.Qt().Ld().i(this.MM.bind(this), this), this.gM = new Oi(this, this.yu), this.pM.appendChild(this.gM.wv());
		let i = t.autoSize && this.bM(), a = this.yn.width, o = this.yn.height;
		if (i || a === 0 || o === 0) {
			let t = e.getBoundingClientRect();
			a ||= t.width, o ||= t.height;
		}
		this.SM(a, o), this.xM(), e.appendChild(this.Zv), this.CM(), this.sn.Et().td().i(this.sn.Ta.bind(this.sn), this), this.sn.O_().i(this.sn.Ta.bind(this.sn), this);
	}
	Qt() {
		return this.sn;
	}
	N() {
		return this.yn;
	}
	cv() {
		return this.hM;
	}
	yM() {
		return this.gM;
	}
	m() {
		this.wM(!1), this.lM !== 0 && window.cancelAnimationFrame(this.lM), this.sn.Ld().u(this), this.sn.Et().td().u(this), this.sn.O_().u(this), this.sn.m();
		for (let e of this.hM) this.pM.removeChild(e.wv()), e.bw().u(this), e.Sw().u(this), e.m();
		this.hM = [];
		for (let e of this.aM) this.PM(e);
		this.aM = [], P(this.gM).m(), this.Zv.parentElement !== null && this.Zv.parentElement.removeChild(this.Zv), this.bd.m(), this.Km.m(), this.Zm.m(), this.kM();
	}
	SM(e, t, n = !1) {
		if (this.lo === t && this.P_ === e) return;
		let r = function(e) {
			let t = Math.floor(e.width), n = Math.floor(e.height);
			return j({
				width: t - t % 2,
				height: n - n % 2
			});
		}(j({
			width: e,
			height: t
		}));
		this.lo = r.height, this.P_ = r.width;
		let i = this.lo + "px", a = this.P_ + "px";
		if (this.TM() || (P(this.Zv).style.height = i, P(this.Zv).style.width = a), this.pM.style.height = i, this.pM.style.width = a, n) {
			this.lM !== 0 && (window.cancelAnimationFrame(this.lM), this.lM = 0), this.cM = !1;
			let e = Dt.ys();
			this.uM !== null && (e.Ss(this.uM), this.uM = null), this.RM(e, performance.now());
		} else this.sn.Ta();
	}
	Bm(e) {
		e === void 0 && (e = Dt.ys());
		for (let t = 0; t < this.hM.length; t++) this.hM[t].Bm(e._s(t).rs);
		this.yn.timeScale.visible && this.gM.Bm(e.ls());
	}
	mr(e) {
		let t = ji(this.yn);
		this.sn.mr(e);
		let n = ji(this.yn);
		n !== t && this.wM(n), e.layout?.panes && this.DM(), this.CM(), this.IM(e);
	}
	bw() {
		return this.Km;
	}
	Sw() {
		return this.Zm;
	}
	Ld() {
		return this.bd;
	}
	VM(e = !1) {
		this.uM !== null && (this.RM(this.uM, performance.now()), this.uM = null);
		let t = this.BM(null), n = document.createElement("canvas");
		n.width = t.width, n.height = t.height;
		let r = P(n.getContext("2d"));
		return this.BM(r, e), n;
	}
	EM(e) {
		return e === "left" && !this.AM() || e === "right" && !this.LM() || this.hM.length === 0 ? 0 : P(e === "left" ? this.hM[0].Rw() : this.hM[0].Dw()).Vm();
	}
	TM() {
		return this.yn.autoSize && this.dM !== null;
	}
	xv() {
		return this.Zv;
	}
	zM(e) {
		this.fM = e, this.fM ? this.xv().style.setProperty("cursor", e) : this.xv().style.removeProperty("cursor");
	}
	OM() {
		return this.fM;
	}
	NM(e) {
		return Ue(this.hM[e]).Mv();
	}
	DM() {
		this.aM.forEach((e) => {
			e.Pt();
		});
	}
	IM(e) {
		(e.autoSize !== void 0 || !this.dM || e.width === void 0 && e.height === void 0) && (e.autoSize && !this.dM && this.bM(), !1 === e.autoSize && this.dM !== null && this.kM(), e.autoSize || e.width === void 0 && e.height === void 0 || this.SM(e.width || this.P_, e.height || this.lo));
	}
	BM(e, t) {
		let n = 0, r = 0, i = this.hM[0], a = (n, r) => {
			let i = 0;
			for (let a = 0; a < this.hM.length; a++) {
				let o = this.hM[a], s = P(n === "left" ? o.Rw() : o.Dw()), c = s.gv();
				if (e !== null && s.bv(e, r, i, t), i += c.height, a < this.hM.length - 1) {
					let t = this.aM[a], n = t.gv();
					e !== null && t.bv(e, r, i), i += n.height;
				}
			}
		};
		this.AM() && (a("left", 0), n += P(i.Rw()).gv().width);
		for (let i = 0; i < this.hM.length; i++) {
			let a = this.hM[i], o = a.gv();
			if (e !== null && a.bv(e, n, r, t), r += o.height, i < this.hM.length - 1) {
				let t = this.aM[i], a = t.gv();
				e !== null && t.bv(e, n, r), r += a.height;
			}
		}
		n += i.gv().width, this.LM() && (a("right", n), n += P(i.Dw()).gv().width);
		let o = (t, n, r) => {
			P(t === "left" ? this.gM.Kw() : this.gM.Zw()).bv(P(e), n, r);
		};
		if (this.yn.timeScale.visible) {
			let n = this.gM.gv();
			if (e !== null) {
				let a = 0;
				this.AM() && (o("left", a, r), a = P(i.Rw()).gv().width), this.gM.bv(e, a, r, t), a += n.width, this.LM() && o("right", a, r);
			}
			r += n.height;
		}
		return j({
			width: n,
			height: r
		});
	}
	FM() {
		let e = 0, t = 0, n = 0;
		for (let r of this.hM) this.AM() && (t = Math.max(t, P(r.Rw()).Tm(), this.yn.leftPriceScale.minimumWidth)), this.LM() && (n = Math.max(n, P(r.Dw()).Tm(), this.yn.rightPriceScale.minimumWidth)), e += r.N_();
		t = Xr(t), n = Xr(n);
		let r = this.P_, i = this.lo, a = Math.max(r - t - n, 0), o = +this.aM.length, s = this.yn.timeScale.visible, c = s ? Math.max(this.gM.Jw(), this.yn.timeScale.minimumHeight) : 0;
		var l;
		c = (l = c) + l % 2;
		let u = o + c, d = i < u ? 0 : i - u, f = d / e, p = 0, m = window.devicePixelRatio || 1;
		for (let e = 0; e < this.hM.length; ++e) {
			let r = this.hM[e];
			r.lw(this.sn.Zn()[e]);
			let i = 0, o = 0;
			o = e === this.hM.length - 1 ? d - p : Math.round(r.N_() * f * m) / m, i = Math.max(o, 2), p += i, r.Im(j({
				width: a,
				height: i
			})), this.AM() && r.Cw(t, "left"), this.LM() && r.Cw(n, "right"), r.Rv() && this.sn.zd(r.Rv(), i);
		}
		this.gM.Xw(j({
			width: s ? a : 0,
			height: c
		}), s ? t : 0, s ? n : 0), this.sn.W_(a), this.oM !== t && (this.oM = t), this._M !== n && (this._M = n);
	}
	wM(e) {
		e ? this.Zv.addEventListener("wheel", this.vM, { passive: !1 }) : this.Zv.removeEventListener("wheel", this.vM);
	}
	WM(e) {
		switch (e.deltaMode) {
			case e.DOM_DELTA_PAGE: return 120;
			case e.DOM_DELTA_LINE: return 32;
		}
		return ki ? 1 / window.devicePixelRatio : 1;
	}
	mM(e) {
		if (!(e.deltaX !== 0 && this.yn.handleScroll.mouseWheel || e.deltaY !== 0 && this.yn.handleScale.mouseWheel)) return;
		let t = this.WM(e), n = t * e.deltaX / 100, r = -t * e.deltaY / 100;
		if (e.cancelable && e.preventDefault(), r !== 0 && this.yn.handleScale.mouseWheel) {
			let t = Math.sign(r) * Math.min(1, Math.abs(r)), n = e.clientX - this.Zv.getBoundingClientRect().left;
			this.Qt().$d(n, t);
		}
		n !== 0 && this.yn.handleScroll.mouseWheel && this.Qt().jd(-80 * n);
	}
	RM(e, t) {
		let n = e.ls();
		n === 3 && this.HM(), n !== 3 && n !== 2 || (this.UM(e), this.$M(e, t), this.gM.Pt(), this.hM.forEach((e) => {
			e._w();
		}), this.uM?.ls() === 3 && (this.uM.Ss(e), this.HM(), this.UM(this.uM), this.$M(this.uM, t), e = this.uM, this.uM = null)), this.Bm(e);
	}
	$M(e, t) {
		for (let n of e.bs()) this.xs(n, t);
	}
	UM(e) {
		let t = this.sn.Zn();
		for (let n = 0; n < t.length; n++) e._s(n).hs && t[n].au();
	}
	xs(e, t) {
		let n = this.sn.Et();
		switch (e.ds) {
			case 0:
				n.sd();
				break;
			case 1:
				n.ed(e.Wt);
				break;
			case 2:
				n.Ms(e.Wt);
				break;
			case 3:
				n.gs(e.Wt);
				break;
			case 4:
				n.Uc();
				break;
			case 5: n.gs(e.Wt.Xc(t));
		}
	}
	xd(e) {
		this.uM === null ? this.uM = e : this.uM.Ss(e), this.cM || (this.cM = !0, this.lM = window.requestAnimationFrame((e) => {
			if (this.cM = !1, this.lM = 0, this.uM !== null) {
				let t = this.uM;
				this.uM = null, this.RM(t, e);
				for (let n of t.bs()) if (n.ds === 5 && !n.Wt.Gc(e)) {
					this.Qt().ps(n.Wt);
					break;
				}
			}
		}));
	}
	HM() {
		this.xM();
	}
	PM(e) {
		this.pM.removeChild(e.wv()), e.m();
	}
	xM() {
		let e = this.sn.Zn(), t = e.length, n = this.hM.length;
		for (let e = t; e < n; e++) {
			let e = Ue(this.hM.pop());
			this.pM.removeChild(e.wv()), e.bw().u(this), e.Sw().u(this), e.m();
			let t = this.aM.pop();
			t !== void 0 && this.PM(t);
		}
		for (let r = n; r < t; r++) {
			let t = new Si(this, e[r]);
			if (t.bw().i(this.jM.bind(this, t), this), t.Sw().i(this.qM.bind(this, t), this), this.hM.push(t), r > 0) {
				let e = new ii(this, r - 1, r);
				this.aM.push(e), this.pM.insertBefore(e.wv(), this.gM.wv());
			}
			this.pM.insertBefore(t.wv(), this.gM.wv());
		}
		for (let n = 0; n < t; n++) {
			let t = e[n], r = this.hM[n];
			r.Rv() === t ? r.aw() : r.lw(t);
		}
		this.CM(), this.FM();
	}
	YM(e, t, n, r) {
		let i = /* @__PURE__ */ new Map();
		e !== null && this.sn.Jn().forEach((t) => {
			let n = t.Un().Hn(e);
			n !== null && i.set(t, n);
		});
		let a;
		if (e !== null) {
			let t = this.sn.Et().en(e)?.originalTime;
			t !== void 0 && (a = t);
		}
		let o = this.Qt().uu(), s = this.KM(r), c = function(e, t) {
			let n = e !== null && e._u instanceof kn ? e._u : void 0, r = e?.gu?.ie, i = t !== void 0 && t !== -1 ? t : void 0;
			return e === null || e.re === void 0 ? {
				ZM: n,
				GM: r
			} : {
				ZM: n,
				GM: r,
				XM: {
					ds: e.re,
					JM: (a = e._u, o = e.re, a instanceof rr ? "pane-primitive" : o === "marker" || o === "primitive" ? "series-primitive" : "series"),
					QM: Yr(e.re, r),
					q_: n,
					tg: r,
					ig: i
				}
			};
			var a, o;
		}(o, s);
		return {
			th: a,
			$n: e ?? void 0,
			ng: t ?? void 0,
			ig: s === -1 ? void 0 : s,
			ZM: c.ZM,
			sg: i,
			GM: c.GM,
			XM: c.XM,
			eg: n ?? void 0
		};
	}
	KM(e) {
		let t = -1;
		if (e) t = this.hM.indexOf(e);
		else {
			let e = this.Qt().Ad().Kn();
			e !== null && (t = this.Qt().Zn().indexOf(e));
		}
		return t;
	}
	jM(e, t, n, r) {
		this.Km.p(() => this.YM(t, n, r, e));
	}
	qM(e, t, n, r) {
		this.Zm.p(() => this.YM(t, n, r, e));
	}
	MM(e, t, n) {
		this.zM(this.Qt().uu()?.Mu ?? null), this.bd.p(() => this.YM(e, t, n));
	}
	CM() {
		let e = this.yn.timeScale.visible ? "" : "none";
		this.gM.wv().style.display = e;
	}
	AM() {
		return this.hM[0].Rv().G_().N().visible;
	}
	LM() {
		return this.hM[0].Rv().X_().N().visible;
	}
	bM() {
		return "ResizeObserver" in window && (this.dM = new ResizeObserver((e) => {
			let t = e[e.length - 1];
			if (!t) return;
			let n = t.contentRect.width, r = t.contentRect.height;
			this.SM(n, r, !0);
		}), this.dM.observe(this.Jv, { box: "border-box" }), !0);
	}
	kM() {
		this.dM !== null && this.dM.disconnect(), this.dM = null;
	}
};
function ji(e) {
	return !!(e.handleScroll.mouseWheel || e.handleScale.mouseWheel);
}
function Mi(e) {
	return e.open === void 0 && e.value === void 0;
}
function Ni(e) {
	return function(e) {
		return e.open !== void 0;
	}(e) || function(e) {
		return e.value !== void 0;
	}(e);
}
function Pi(e, t, n, r) {
	let i = n.value, a = {
		$n: t,
		wt: e,
		Wt: [
			i,
			i,
			i,
			i
		],
		th: r
	};
	return n.color !== void 0 && (a.R = n.color), a;
}
function Fi(e, t, n, r) {
	let i = n.value, a = {
		$n: t,
		wt: e,
		Wt: [
			i,
			i,
			i,
			i
		],
		th: r
	};
	return n.lineColor !== void 0 && (a.vt = n.lineColor), n.topColor !== void 0 && (a.oh = n.topColor), n.bottomColor !== void 0 && (a._h = n.bottomColor), a;
}
function Ii(e, t, n, r) {
	let i = n.value, a = {
		$n: t,
		wt: e,
		Wt: [
			i,
			i,
			i,
			i
		],
		th: r
	};
	return n.topLineColor !== void 0 && (a.uh = n.topLineColor), n.bottomLineColor !== void 0 && (a.dh = n.bottomLineColor), n.topFillColor1 !== void 0 && (a.fh = n.topFillColor1), n.topFillColor2 !== void 0 && (a.ph = n.topFillColor2), n.bottomFillColor1 !== void 0 && (a.mh = n.bottomFillColor1), n.bottomFillColor2 !== void 0 && (a.wh = n.bottomFillColor2), a;
}
function Li(e, t, n, r) {
	let i = {
		$n: t,
		wt: e,
		Wt: [
			n.open,
			n.high,
			n.low,
			n.close
		],
		th: r
	};
	return n.color !== void 0 && (i.R = n.color), i;
}
function Ri(e, t, n, r) {
	let i = {
		$n: t,
		wt: e,
		Wt: [
			n.open,
			n.high,
			n.low,
			n.close
		],
		th: r
	};
	return n.color !== void 0 && (i.R = n.color), n.borderColor !== void 0 && (i.Ht = n.borderColor), n.wickColor !== void 0 && (i.ah = n.wickColor), i;
}
function zi(e, t, n, r, i) {
	let a = Ue(i)(n), o = Math.max(...a), s = Math.min(...a), c = a[a.length - 1], l = [
		c,
		o,
		s,
		c
	], { time: u, color: d, ...f } = n;
	return {
		$n: t,
		wt: e,
		Wt: l,
		th: r,
		ce: f,
		R: d
	};
}
function Bi(e) {
	return e.Wt !== void 0;
}
function Vi(e, t) {
	return t.customValues !== void 0 && (e.rg = t.customValues), e;
}
function Hi(e) {
	return (t, n, r, i, a, o) => function(e, t) {
		return t ? t(e) : Mi(e);
	}(r, o) ? Vi({
		wt: t,
		$n: n,
		th: i
	}, r) : Vi(e(t, n, r, i, a), r);
}
function Ui(e) {
	return {
		Candlestick: Hi(Ri),
		Bar: Hi(Li),
		Area: Hi(Fi),
		Baseline: Hi(Ii),
		Histogram: Hi(Pi),
		Line: Hi(Pi),
		Custom: Hi(zi)
	}[e];
}
function Wi(e) {
	return {
		$n: 0,
		hg: /* @__PURE__ */ new Map(),
		Na: e
	};
}
function Gi(e, t) {
	if (e !== void 0 && e.length !== 0) return {
		ag: t.key(e[0].wt),
		lg: t.key(e[e.length - 1].wt)
	};
}
function Ki(e) {
	let t;
	return e.forEach((e) => {
		t === void 0 && (t = e.th);
	}), Ue(t);
}
var qi = class {
	constructor(e) {
		this.og = /* @__PURE__ */ new Map(), this._g = /* @__PURE__ */ new Map(), this.ug = /* @__PURE__ */ new Map(), this.cg = [], this.yu = e;
	}
	m() {
		this.og.clear(), this._g.clear(), this.ug.clear(), this.cg = [];
	}
	dg(e, t) {
		let n = this.og.size !== 0, r = !1, i = this._g.get(e);
		if (i !== void 0) {
			if (this._g.size === 1) n = !1, r = !0, this.og.clear();
			else for (let t of this.cg) t.pointData.hg.delete(e) && (r = !0);
		}
		let a = [];
		if (t.length !== 0) {
			let n = t.map((e) => e.time), i = this.yu.createConverterToInternalObj(t), o = Ui(e.Sh()), s = e.cl(), c = e.dl();
			a = t.map((t, a) => {
				let l = i(t.time), u = this.yu.key(l), d = this.og.get(u);
				d === void 0 && (d = Wi(l), this.og.set(u, d), r = !0);
				let f = o(l, d.$n, t, n[a], s, c);
				return d.hg.set(e, f), f;
			});
		}
		n && this.fg(), this.pg(e, a);
		let o = -1;
		if (r) {
			let e = [];
			this.og.forEach((t) => {
				e.push({
					timeWeight: 0,
					time: t.Na,
					pointData: t,
					originalTime: Ki(t.hg)
				});
			}), e.sort((e, t) => this.yu.key(e.time) - this.yu.key(t.time)), o = this.vg(e);
		}
		return this.mg(e, o, function(e, t, n) {
			let r = Gi(e, n), i = Gi(t, n);
			if (r !== void 0 && i !== void 0) return {
				wg: !1,
				Ba: r.lg >= i.lg && r.ag >= i.ag
			};
		}(this._g.get(e), i, this.yu));
	}
	rf(e) {
		return this.dg(e, []);
	}
	Mg(e, t, n) {
		if (n && e.Wa()) throw Error("Historical updates are not supported when conflation is enabled. Conflation requires data to be processed in order.");
		let r = t;
		(function(e) {
			e.th === void 0 && (e.th = e.time);
		})(r), this.yu.preprocessData(t);
		let i = this.yu.createConverterToInternalObj([t])(t.time), a = this.ug.get(e);
		if (!n && a !== void 0 && this.yu.key(i) < this.yu.key(a)) throw Error(`Cannot update oldest data, last time=${a}, new time=${i}`);
		let o = this.og.get(this.yu.key(i));
		if (n && o === void 0) throw Error("Cannot update non-existing data point when historicalUpdate is true");
		let s = o === void 0;
		o === void 0 && (o = Wi(i), this.og.set(this.yu.key(i), o));
		let c = Ui(e.Sh()), l = e.cl(), u = e.dl(), d = c(i, o.$n, t, r.th, l, u), f = !n && !s && a !== void 0 && this.yu.key(i) === this.yu.key(a);
		o.hg.set(e, d), n ? this.gg(e, d, o.$n) : (f && e.Wa() && Bi(d) && e.Dr(d), this.bg(e, d));
		let p = {
			Ba: Bi(d),
			wg: n
		};
		if (!s) return this.mg(e, -1, p);
		let m = {
			timeWeight: 0,
			time: o.Na,
			pointData: o,
			originalTime: Ki(o.hg)
		}, h = on(this.cg, this.yu.key(m.time), (e, t) => this.yu.key(e.time) < t);
		this.cg.splice(h, 0, m);
		for (let e = h; e < this.cg.length; ++e) Ji(this.cg[e].pointData, e);
		return this.yu.fillWeightsForPoints(this.cg, h), this.mg(e, h, p);
	}
	Sg(e, t) {
		let n = this._g.get(e);
		if (n === void 0 || t <= 0) return [[], this.xg()];
		t = Math.min(t, n.length);
		let r = n.splice(-t).reverse();
		n.length === 0 ? this.ug.delete(e) : this.ug.set(e, n[n.length - 1].wt);
		for (let t of r) {
			let n = this.og.get(this.yu.key(t.wt));
			if (n && (n.hg.delete(e), n.hg.size === 0)) {
				this.og.delete(this.yu.key(n.Na)), this.cg.splice(n.$n, 1);
				for (let e = n.$n; e < this.cg.length; ++e) Ji(this.cg[e].pointData, e);
			}
		}
		return [r, this.mg(e, this.cg.length - 1, {
			wg: !1,
			Ba: !1
		})];
	}
	bg(e, t) {
		let n = this._g.get(e);
		n === void 0 && (n = [], this._g.set(e, n));
		let r = n.length === 0 ? null : n[n.length - 1];
		r === null || this.yu.key(t.wt) > this.yu.key(r.wt) ? Bi(t) && n.push(t) : Bi(t) ? n[n.length - 1] = t : n.splice(-1, 1), this.ug.set(e, t.wt);
	}
	gg(e, t, n) {
		let r = this._g.get(e);
		r === void 0 && (r = [], this._g.set(e, r));
		let i = on(r, n, (e, t) => e.$n < t), a = i < r.length && r[i].$n === n, o = this.ug.get(e);
		(o === void 0 || this.yu.key(t.wt) > this.yu.key(o)) && this.ug.set(e, t.wt), Bi(t) ? a ? r[i] = t : r.splice(i, 0, t) : a && r.splice(i, 1);
	}
	pg(e, t) {
		t.length === 0 ? (this._g.delete(e), this.ug.delete(e)) : (this._g.set(e, t.filter(Bi)), this.ug.set(e, t[t.length - 1].wt));
	}
	fg() {
		for (let e of this.cg) e.pointData.hg.size === 0 && this.og.delete(this.yu.key(e.time));
	}
	vg(e) {
		let t = -1;
		for (let n = 0; n < this.cg.length && n < e.length; ++n) {
			let r = this.cg[n], i = e[n];
			if (this.yu.key(r.time) !== this.yu.key(i.time)) {
				t = n;
				break;
			}
			i.timeWeight = r.timeWeight, Ji(i.pointData, n);
		}
		if (t === -1 && this.cg.length !== e.length && (t = Math.min(this.cg.length, e.length)), t === -1) return this.cg = e, -1;
		for (let n = t; n < e.length; ++n) Ji(e[n].pointData, n);
		return this.yu.fillWeightsForPoints(e, t), this.cg = e, t;
	}
	Cg() {
		if (this._g.size === 0) return null;
		let e = 0;
		return this._g.forEach((t) => {
			t.length !== 0 && (e = Math.max(e, t[t.length - 1].$n));
		}), e;
	}
	mg(e, t, n) {
		let r = this.xg();
		if (t !== -1) this._g.forEach((t, i) => {
			r.q_.set(i, {
				ce: t,
				yg: i === e ? n : void 0
			});
		}), this._g.has(e) || r.q_.set(e, {
			ce: [],
			yg: n
		}), r.Et.Pg = this.cg, r.Et.kg = t;
		else {
			let t = this._g.get(e);
			r.q_.set(e, {
				ce: t || [],
				yg: n
			});
		}
		return r;
	}
	xg() {
		return {
			q_: /* @__PURE__ */ new Map(),
			Et: { Dc: this.Cg() }
		};
	}
};
function Ji(e, t) {
	e.$n = t, e.hg.forEach((e) => {
		e.$n = t;
	});
}
function Yi(e, t) {
	return e._t < t;
}
function Xi(e, t) {
	return t < e._t;
}
function Zi(e, t, n, r) {
	return on(e, t, Yi, n, r);
}
function Qi(e, t, n, r) {
	return sn(e, t, Xi, n, r);
}
function $i(e, t, n) {
	return {
		se: e,
		ee: t,
		re: n
	};
}
var ea = [0, 0];
function ta(e, t, n) {
	return t === void 0 || t.wt !== e.wt - 1 ? e._t - n / 2 : (t._t + e._t) / 2;
}
function na(e, t, n) {
	return t === void 0 || t.wt !== e.wt + 1 ? e._t + n / 2 : (e._t + t._t) / 2;
}
function ra(e, t, n, r, i, a, o) {
	if (t === null || t.from >= t.to || e.length === 0) return null;
	let s = i / 2 + a, c = Zi(e, n - s, t.from, t.to), l = Qi(e, n + s, c, t.to);
	if (c >= l) return null;
	let u = 1e400;
	for (let s = c; s < l; s++) {
		let c = e[s], l = s > t.from ? e[s - 1] : void 0, d = s < t.to - 1 ? e[s + 1] : void 0, f = ta(c, l, i) - a, p = na(c, d, i) + a;
		if (n < f || n > p) continue;
		o(c, ea);
		let m = ea[0], h = ea[1], g = Math.min(m, h), _ = Math.max(m, h), v = g - a, y = _ + a;
		if (r >= g && r <= _) u = Math.min(u, 0);
		else if (r >= v && r <= y) {
			let e = Math.min(Math.abs(r - g), Math.abs(_ - r));
			u = Math.min(u, e);
		}
	}
	return Number.isFinite(u) ? $i(u, 0, "series-range") : null;
}
function ia(e, t) {
	return e.wt < t;
}
function aa(e, t) {
	return t < e.wt;
}
function R(e, t, n) {
	let r = t.Fa(), i = t.bi(), a = on(e, r, ia), o = sn(e, i, aa);
	if (!n) return {
		from: a,
		to: o
	};
	let s = a, c = o;
	return a > 0 && a < e.length && e[a].wt >= r && (s = a - 1), o > 0 && o < e.length && e[o - 1].wt <= i && (c = o + 1), {
		from: s,
		to: c
	};
}
var z = class {
	constructor(e, t, n) {
		this.Tg = !0, this.Rg = !0, this.Dg = !0, this.Ig = [], this.Vg = null, this.Bg = -1, this.le = e, this.oe = t, this.Eg = n;
	}
	Pt(e) {
		this.Tg = !0, e === "data" && (this.Rg = !0), e === "options" && (this.Dg = !0);
	}
	Tt() {
		return this.le.It() ? (this.Ag(), this.Vg === null ? null : this.Lg) : null;
	}
	Qs(e, t) {
		return this.le.It() ? (this.Ag(), this.Vg === null ? null : this.zg(e, t)) : null;
	}
	zg(e, t) {
		return null;
	}
	Og() {
		this.Ig = this.Ig.map((e) => ({
			...e,
			...this.le.xa().xh(e.wt)
		}));
	}
	Ng() {
		this.Vg = null;
	}
	Ag() {
		let e = this.oe.Et(), t = e.N().enableConflation ? e.rd() : 0;
		t !== this.Bg && (this.Rg = !0, this.Bg = t), this.Rg &&= (this.Fg(), !1), this.Dg &&= (this.Og(), !1), this.Tg &&= (this.Wg(), !1);
	}
	Wg() {
		let e = this.le.Ft(), t = this.oe.Et();
		if (this.Ng(), t.Gi() || e.Gi()) return;
		let n = t.Ae();
		if (n === null || this.le.Un().Rh() === 0) return;
		let r = this.le.Lt();
		r !== null && (this.Vg = R(this.Ig, n, this.Eg), this.Hg(e, t, r.Wt), this.Ug());
	}
}, oa = class {
	constructor(e, t) {
		this.$g = e, this.Ki = t;
	}
	st(e, t, n) {
		this.$g.draw(e, this.Ki, t, n);
	}
};
function sa(e) {
	switch (e) {
		case "point": return 2;
		case "range": return 0;
		default: return 1;
	}
}
var ca = class extends z {
	constructor(e, t, n) {
		super(e, t, !1), this.Kh = n, this.$g = this.Kh.renderer(), this.Lg = new oa(this.$g, (e) => this.jg(e));
	}
	get ba() {
		return this.Kh.conflationReducer;
	}
	Ua(e) {
		return this.Kh.priceValueBuilder(e);
	}
	fl(e) {
		return this.Kh.isWhitespace(e);
	}
	zg(e, t) {
		let n = this.$g.hitTest?.(e, t, (e) => this.jg(e));
		if (n != null) return {
			se: (r = n).distance,
			ee: sa(r.type),
			re: "custom",
			Mu: r.cursorStyle,
			ie: r.objectId,
			ne: r.hitTestData
		};
		var r;
		let i = ra(this.Ig, this.Vg, e, t, this.oe.Et().wl(), this.le.N().hitTestTolerance, (e, t) => {
			let n = e.qg, r = NaN, i = NaN;
			if (n !== void 0 && !this.Kh.isWhitespace(n)) for (let e of this.Kh.priceValueBuilder(n)) {
				let t = this.jg(e);
				t !== null && (r = Number.isNaN(r) ? t : Math.min(r, t), i = Number.isNaN(i) ? t : Math.max(i, t));
			}
			t[0] = r, t[1] = i;
		});
		return i === null ? null : {
			...i,
			re: "custom"
		};
	}
	Fg() {
		let e = this.le.xa();
		this.Ig = this.le.$a().Eh().map((t) => ({
			wt: t.$n,
			_t: NaN,
			...e.xh(t.$n),
			qg: t.ce
		}));
	}
	Hg(e, t) {
		t.Ic(this.Ig, Ze(this.Vg));
	}
	Ug() {
		this.Kh.update({
			bars: this.Ig.map(la),
			barSpacing: this.oe.Et().wl(),
			visibleRange: this.Vg,
			conflationFactor: this.oe.Et().rd()
		}, this.le.N());
	}
	jg(e) {
		let t = this.le.Lt();
		return t === null ? null : this.le.Ft().Nt(e, t.Wt);
	}
};
function la(e) {
	return {
		x: e._t,
		time: e.wt,
		originalData: e.qg,
		barColor: e.eh
	};
}
var ua = { color: "#2196f3" }, da = (e, t, n) => new ca(e, t, F(n));
function fa(e) {
	let t = {
		value: e.Wt[3],
		time: e.th
	};
	return e.rg !== void 0 && (t.customValues = e.rg), t;
}
function pa(e) {
	let t = fa(e);
	return e.R !== void 0 && (t.color = e.R), t;
}
function ma(e) {
	let t = fa(e);
	return e.vt !== void 0 && (t.lineColor = e.vt), e.oh !== void 0 && (t.topColor = e.oh), e._h !== void 0 && (t.bottomColor = e._h), t;
}
function ha(e) {
	let t = fa(e);
	return e.uh !== void 0 && (t.topLineColor = e.uh), e.dh !== void 0 && (t.bottomLineColor = e.dh), e.fh !== void 0 && (t.topFillColor1 = e.fh), e.ph !== void 0 && (t.topFillColor2 = e.ph), e.mh !== void 0 && (t.bottomFillColor1 = e.mh), e.wh !== void 0 && (t.bottomFillColor2 = e.wh), t;
}
function ga(e) {
	let t = {
		open: e.Wt[0],
		high: e.Wt[1],
		low: e.Wt[2],
		close: e.Wt[3],
		time: e.th
	};
	return e.rg !== void 0 && (t.customValues = e.rg), t;
}
function _a(e) {
	let t = ga(e);
	return e.R !== void 0 && (t.color = e.R), t;
}
function va(e) {
	let t = ga(e), { R: n, Ht: r, ah: i } = e;
	return n !== void 0 && (t.color = n), r !== void 0 && (t.borderColor = r), i !== void 0 && (t.wickColor = i), t;
}
function ya(e) {
	return {
		Area: ma,
		Line: pa,
		Baseline: ha,
		Histogram: pa,
		Bar: _a,
		Candlestick: va,
		Custom: ba
	}[e];
}
function ba(e) {
	let t = e.th;
	return {
		...e.ce,
		time: t
	};
}
var xa = {
	vertLine: {
		color: "#9598A1",
		width: 1,
		style: 3,
		visible: !0,
		labelVisible: !0,
		labelBackgroundColor: "#131722"
	},
	horzLine: {
		color: "#9598A1",
		width: 1,
		style: 3,
		visible: !0,
		labelVisible: !0,
		labelBackgroundColor: "#131722"
	},
	mode: 1,
	doNotSnapToHiddenSeriesIndices: !1
}, Sa = {
	vertLines: {
		color: "#D6DCDE",
		style: 0,
		visible: !0
	},
	horzLines: {
		color: "#D6DCDE",
		style: 0,
		visible: !0
	}
}, Ca = {
	background: {
		type: "solid",
		color: "#FFFFFF"
	},
	textColor: "#191919",
	fontSize: 12,
	fontFamily: Qe,
	panes: {
		enableResize: !0,
		separatorColor: "#E0E3EB",
		separatorHoverColor: "rgba(178, 181, 189, 0.2)"
	},
	attributionLogo: !0,
	colorSpace: "srgb",
	colorParsers: []
}, wa = {
	autoScale: !0,
	mode: 0,
	invertScale: !1,
	alignLabels: !0,
	borderVisible: !0,
	borderColor: "#2B2B43",
	entireTextOnly: !1,
	visible: !1,
	ticksVisible: !1,
	scaleMargins: {
		bottom: .1,
		top: .2
	},
	minimumWidth: 0,
	ensureEdgeTickMarksVisible: !1,
	tickMarkDensity: 2.5
}, Ta = {
	rightOffset: 0,
	barSpacing: 6,
	minBarSpacing: .5,
	maxBarSpacing: 0,
	fixLeftEdge: !1,
	fixRightEdge: !1,
	lockVisibleTimeRangeOnResize: !1,
	rightBarStaysOnScroll: !1,
	borderVisible: !0,
	borderColor: "#2B2B43",
	visible: !0,
	timeVisible: !1,
	secondsVisible: !0,
	shiftVisibleRangeOnNewBar: !0,
	allowShiftVisibleRangeOnWhitespaceReplacement: !1,
	ticksVisible: !1,
	uniformDistribution: !1,
	minimumHeight: 0,
	allowBoldLabels: !0,
	ignoreWhitespaceIndices: !1,
	enableConflation: !1,
	conflationThresholdFactor: 1,
	precomputeConflationOnInit: !1,
	precomputeConflationPriority: "background"
};
function Ea() {
	return {
		addDefaultPane: !0,
		hoveredSeriesOnTop: !0,
		width: 0,
		height: 0,
		autoSize: !1,
		layout: Ca,
		crosshair: xa,
		grid: Sa,
		overlayPriceScales: { ...wa },
		leftPriceScale: {
			...wa,
			visible: !1
		},
		rightPriceScale: {
			...wa,
			visible: !0
		},
		defaultVisiblePriceScaleId: "right",
		timeScale: Ta,
		localization: {
			locale: Kr ? navigator.language : "",
			dateFormat: "dd MMM 'yy"
		},
		handleScroll: {
			mouseWheel: !0,
			pressedMouseMove: !0,
			horzTouchDrag: !0,
			vertTouchDrag: !0
		},
		handleScale: {
			axisPressedMouseMove: {
				time: !0,
				price: !0
			},
			axisDoubleClickReset: {
				time: !0,
				price: !0
			},
			mouseWheel: !0,
			pinch: !0
		},
		kineticScroll: {
			mouse: !1,
			touch: !0
		},
		trackingMode: { exitMode: 1 }
	};
}
var Da = class {
	constructor(e, t, n) {
		this._v = e, this.Yg = t, this.Kg = n ?? 0;
	}
	applyOptions(e) {
		this._v.Qt().Bd(this.Yg, e, this.Kg);
	}
	options() {
		let e = this._v.Qt(), t = e.Ed(this.Yg, this.Kg);
		return t == null ? er(e.N().overlayPriceScales) : t.Ft.N();
	}
	width() {
		return Et(this.Yg) ? this._v.EM(this.Yg) : 0;
	}
	setVisibleRange(e) {
		this.setAutoScale(!1), this.Ki().Ko(new L(e.from, e.to));
	}
	getVisibleRange() {
		let e, t, n = this.Ki().lr();
		if (n === null) return null;
		if (this.Ki().ro()) {
			let r = this.Ki().b_(), i = Tr(r);
			n = Kn(n, this.Ki().ao()), e = Number((Math.round(n.Qe() / r) * r).toFixed(i)), t = Number((Math.round(n.tr() / r) * r).toFixed(i));
		} else e = n.Qe(), t = n.tr();
		return {
			from: e,
			to: t
		};
	}
	setAutoScale(e) {
		this.applyOptions({ autoScale: e });
	}
	Ki() {
		return P(this._v.Qt().Ed(this.Yg, this.Kg)).Ft;
	}
}, Oa = class {
	constructor(e, t, n, r) {
		this._v = e, this.yt = n, this.Zg = t, this.Gg = r;
	}
	getHeight() {
		return this.yt.$t();
	}
	setHeight(e) {
		let t = this._v.Qt(), n = t.ff(this.yt);
		t.Nd(n, e);
	}
	getStretchFactor() {
		return this.yt.N_();
	}
	setStretchFactor(e) {
		this.yt.F_(e), this._v.Qt().Ta();
	}
	paneIndex() {
		return this._v.Qt().ff(this.yt);
	}
	moveTo(e) {
		let t = this.paneIndex();
		t !== e && (N(e >= 0 && e < this._v.cv().length, "Invalid pane index"), this._v.Qt().Wd(t, e));
	}
	getSeries() {
		return this.yt.q_().map((e) => this.Zg(e)) ?? [];
	}
	getHTMLElement() {
		let e = this._v.cv();
		return e && e.length !== 0 && e[this.paneIndex()] ? e[this.paneIndex()].wv() : null;
	}
	attachPrimitive(e) {
		this.yt._l(e), e.attached && e.attached({
			chart: this.Gg,
			requestUpdate: () => this.yt.Qt().Ta()
		});
	}
	detachPrimitive(e) {
		this.yt.ul(e);
	}
	priceScale(e) {
		if (this.yt.z_(e) === null) throw Error(`Cannot find price scale with id: ${e}`);
		return new Da(this._v, e, this.paneIndex());
	}
	setPreserveEmptyPane(e) {
		this.yt.U_(e);
	}
	preserveEmptyPane() {
		return this.yt.j_();
	}
	addCustomSeries(e, t = {}, n = 0) {
		return this.Gg.addCustomSeries(e, t, n);
	}
	addSeries(e, t = {}) {
		return this.Gg.addSeries(e, t, this.paneIndex());
	}
}, ka = {
	color: "#FF0000",
	price: 0,
	lineStyle: 2,
	lineWidth: 1,
	hitTestTolerance: 7,
	lineVisible: !0,
	axisLabelVisible: !0,
	title: "",
	axisLabelColor: "",
	axisLabelTextColor: ""
}, Aa = class {
	constructor(e) {
		this.ur = e;
	}
	applyOptions(e) {
		this.ur.mr(e);
	}
	options() {
		return this.ur.N();
	}
	Xg() {
		return this.ur;
	}
}, ja = class {
	constructor(e, t, n, r, i, a) {
		this.Jg = new I(), this.le = e, this.Qg = t, this.tb = n, this.yu = i, this.Gg = r, this.ib = a;
	}
	m() {
		this.Jg.m();
	}
	priceFormatter() {
		return this.le.el();
	}
	priceToCoordinate(e) {
		let t = this.le.Lt();
		return t === null ? null : this.le.Ft().Nt(e, t.Wt);
	}
	coordinateToPrice(e) {
		let t = this.le.Lt();
		return t === null ? null : this.le.Ft().Tn(e, t.Wt);
	}
	barsInLogicalRange(e) {
		if (e === null) return null;
		let t = new gr(new pr(e.from, e.to)).Hu(), n = this.le.Un();
		if (n.Gi()) return null;
		let r = n.Hn(t.Fa(), 1), i = n.Hn(t.bi(), -1), a = P(n.Dh()), o = P(n.Qn());
		if (r !== null && i !== null && r.$n > i.$n) return {
			barsBefore: e.from - a,
			barsAfter: o - e.to
		};
		let s = {
			barsBefore: r === null || r.$n === a ? e.from - a : r.$n - a,
			barsAfter: i === null || i.$n === o ? o - e.to : o - i.$n
		};
		return r !== null && i !== null && (s.from = r.th, s.to = i.th), s;
	}
	setData(e) {
		this.yu, this.le.Sh(), this.Qg.nb(this.le, e), this.sb("full");
	}
	update(e, t = !1) {
		this.le.Sh(), this.Qg.eb(this.le, e, t), this.sb("update");
	}
	pop(e = 1) {
		let t = this.Qg.rb(this.le, e);
		t.length !== 0 && this.sb("update");
		let n = ya(this.seriesType());
		return t.map((e) => n(e));
	}
	dataByIndex(e, t) {
		let n = this.le.Un().Hn(e, t);
		return n === null ? null : ya(this.seriesType())(n);
	}
	data() {
		let e = ya(this.seriesType());
		return this.le.Un().Eh().map((t) => e(t));
	}
	subscribeDataChanged(e) {
		this.Jg.i(e);
	}
	unsubscribeDataChanged(e) {
		this.Jg._(e);
	}
	applyOptions(e) {
		this.le.mr(e);
	}
	options() {
		return Ye(this.le.N());
	}
	priceScale() {
		return this.tb.priceScale(this.le.Ft().vl(), this.getPane().paneIndex());
	}
	createPriceLine(e) {
		let t = We(Ye(ka), e);
		return new Aa(this.le.Aa(t));
	}
	removePriceLine(e) {
		this.le.La(e.Xg());
	}
	priceLines() {
		return this.le.za().map((e) => new Aa(e));
	}
	seriesType() {
		return this.le.Sh();
	}
	lastValueData(e) {
		let t = this.le.Le(e);
		return t.ze ? { noData: !0 } : {
			noData: !1,
			price: t.Mt,
			color: t.R
		};
	}
	attachPrimitive(e) {
		this.le._l(e), e.attached && e.attached({
			chart: this.Gg,
			series: this,
			requestUpdate: () => this.le.Qt().Ta(),
			horzScaleBehavior: this.yu
		});
	}
	detachPrimitive(e) {
		this.le.ul(e), e.detached && e.detached(), this.le.Qt().Ta();
	}
	getPane() {
		let e = this.le, t = P(this.le.Qt().Ks(e));
		return this.ib(t);
	}
	moveToPane(e) {
		this.le.Qt()._f(this.le, e);
	}
	seriesOrder() {
		let e = this.le.Qt().Ks(this.le);
		return e === null ? -1 : e.q_().indexOf(this.le);
	}
	setSeriesOrder(e) {
		let t = this.le.Qt().Ks(this.le);
		t !== null && t.pu(this.le, e);
	}
	sb(e) {
		this.Jg.v() && this.Jg.p(e);
	}
}, Ma = class {
	constructor(e, t, n) {
		this.hb = new I(), this.Ju = new I(), this.Uw = new I(), this.sn = e, this.na = e.Et(), this.gM = t, this.na.Jc().i(this.ab.bind(this)), this.na.Qc().i(this.lb.bind(this)), this.gM.Gw().i(this.ob.bind(this)), this.yu = n;
	}
	m() {
		this.na.Jc().u(this), this.na.Qc().u(this), this.gM.Gw().u(this), this.hb.m(), this.Ju.m(), this.Uw.m();
	}
	scrollPosition() {
		return this.na.Oc();
	}
	scrollToPosition(e, t) {
		t ? this.na.Zc(e, 1e3) : this.sn.gs(e);
	}
	scrollToRealTime() {
		this.na.Kc();
	}
	getVisibleRange() {
		let e = this.na.xc();
		return e === null ? null : {
			from: e.from.originalTime,
			to: e.to.originalTime
		};
	}
	setVisibleRange(e) {
		let t = {
			from: this.yu.convertHorzItemToInternal(e.from),
			to: this.yu.convertHorzItemToInternal(e.to)
		}, n = this.na.kc(t);
		this.sn.af(n);
	}
	getVisibleLogicalRange() {
		let e = this.na.Sc();
		return e === null ? null : {
			from: e.Fa(),
			to: e.bi()
		};
	}
	setVisibleLogicalRange(e) {
		N(e.from <= e.to, "The from index cannot be after the to index."), this.sn.af(e);
	}
	resetTimeScale() {
		this.sn.ws();
	}
	fitContent() {
		this.sn.sd();
	}
	logicalToCoordinate(e) {
		let t = this.sn.Et();
		return t.Gi() ? null : t.jt(e);
	}
	coordinateToLogical(e) {
		return this.na.Gi() ? null : this.na.Vc(e);
	}
	timeToIndex(e, t) {
		let n = this.yu.convertHorzItemToInternal(e);
		return this.na.Mc(n, t);
	}
	timeToCoordinate(e) {
		let t = this.timeToIndex(e, !1);
		return t === null ? null : this.na.jt(t);
	}
	coordinateToTime(e) {
		let t = this.sn.Et(), n = t.Vc(e), r = t.en(n);
		return r === null ? null : r.originalTime;
	}
	width() {
		return this.gM.Mv().width;
	}
	height() {
		return this.gM.Mv().height;
	}
	subscribeVisibleTimeRangeChange(e) {
		this.hb.i(e);
	}
	unsubscribeVisibleTimeRangeChange(e) {
		this.hb._(e);
	}
	subscribeVisibleLogicalRangeChange(e) {
		this.Ju.i(e);
	}
	unsubscribeVisibleLogicalRangeChange(e) {
		this.Ju._(e);
	}
	subscribeSizeChange(e) {
		this.Uw.i(e);
	}
	unsubscribeSizeChange(e) {
		this.Uw._(e);
	}
	applyOptions(e) {
		this.na.mr(e);
	}
	options() {
		return {
			...Ye(this.na.N()),
			barSpacing: this.na.wl()
		};
	}
	ab() {
		this.hb.v() && this.hb.p(this.getVisibleRange());
	}
	lb() {
		this.Ju.v() && this.Ju.p(this.getVisibleLogicalRange());
	}
	ob(e) {
		this.Uw.p(e.width, e.height);
	}
};
function Na(e) {
	return function(e) {
		if (Je(e.handleScale)) {
			let t = e.handleScale;
			e.handleScale = {
				axisDoubleClickReset: {
					time: t,
					price: t
				},
				axisPressedMouseMove: {
					time: t,
					price: t
				},
				mouseWheel: t,
				pinch: t
			};
		} else if (e.handleScale !== void 0) {
			let { axisPressedMouseMove: t, axisDoubleClickReset: n } = e.handleScale;
			Je(t) && (e.handleScale.axisPressedMouseMove = {
				time: t,
				price: t
			}), Je(n) && (e.handleScale.axisDoubleClickReset = {
				time: n,
				price: n
			});
		}
		let t = e.handleScroll;
		Je(t) && (e.handleScroll = {
			horzTouchDrag: t,
			vertTouchDrag: t,
			mouseWheel: t,
			pressedMouseMove: t
		});
	}(e), e;
}
var Pa = class {
	constructor(e, t, n) {
		this._b = /* @__PURE__ */ new Map(), this.ub = /* @__PURE__ */ new Map(), this.cb = new I(), this.fb = new I(), this.pb = new I(), this.vd = /* @__PURE__ */ new WeakMap(), this.mb = new qi(t);
		let r = n === void 0 ? Ye(Ea()) : We(Ye(Ea()), Na(n));
		this.wb = t, this._v = new Ai(e, r, t), this._v.bw().i((e) => {
			this.cb.v() && this.cb.p(this.Mb(e()));
		}, this), this._v.Sw().i((e) => {
			this.fb.v() && this.fb.p(this.Mb(e()));
		}, this), this._v.Ld().i((e) => {
			this.pb.v() && this.pb.p(this.Mb(e()));
		}, this);
		let i = this._v.Qt();
		this.gb = new Ma(i, this._v.yM(), this.wb);
	}
	remove() {
		this._v.bw().u(this), this._v.Sw().u(this), this._v.Ld().u(this), this.gb.m(), this._v.m(), this._b.clear(), this.ub.clear(), this.cb.m(), this.fb.m(), this.pb.m(), this.mb.m();
	}
	resize(e, t, n) {
		this.autoSizeActive() || this._v.SM(e, t, n);
	}
	addCustomSeries(e, t = {}, n = 0) {
		let r = ((e) => ({
			type: "Custom",
			isBuiltIn: !1,
			defaultOptions: {
				...ua,
				...e.defaultOptions()
			},
			bb: da,
			Sb: e
		}))(F(e));
		return this.xb(r, t, n);
	}
	addSeries(e, t = {}, n = 0) {
		return this.xb(e, t, n);
	}
	removeSeries(e) {
		let t = Ue(this._b.get(e)), n = this.mb.rf(t);
		this._v.Qt().rf(t), this.Cb(n), this._b.delete(e), this.ub.delete(t);
	}
	nb(e, t) {
		this.Cb(this.mb.dg(e, t));
	}
	eb(e, t, n) {
		this.Cb(this.mb.Mg(e, t, n));
	}
	rb(e, t) {
		let [n, r] = this.mb.Sg(e, t);
		return n.length !== 0 && this.Cb(r), n;
	}
	subscribeClick(e) {
		this.cb.i(e);
	}
	unsubscribeClick(e) {
		this.cb._(e);
	}
	subscribeCrosshairMove(e) {
		this.pb.i(e);
	}
	unsubscribeCrosshairMove(e) {
		this.pb._(e);
	}
	subscribeDblClick(e) {
		this.fb.i(e);
	}
	unsubscribeDblClick(e) {
		this.fb._(e);
	}
	priceScale(e, t = 0) {
		return new Da(this._v, e, t);
	}
	timeScale() {
		return this.gb;
	}
	applyOptions(e) {
		this._v.mr(Na(e));
	}
	options() {
		return this._v.N();
	}
	takeScreenshot(e = !1, t = !1) {
		let n, r;
		try {
			t || (n = this._v.Qt().N().crosshair.mode, this._v.mr({ crosshair: { mode: 2 } })), r = this._v.VM(e);
		} finally {
			t || n === void 0 || this._v.Qt().mr({ crosshair: { mode: n } });
		}
		return r;
	}
	addPane(e = !1) {
		let t = this._v.Qt().pf();
		return t.U_(e), this.yb(t);
	}
	removePane(e) {
		this._v.Qt().Od(e);
	}
	swapPanes(e, t) {
		this._v.Qt().Fd(e, t);
	}
	autoSizeActive() {
		return this._v.TM();
	}
	chartElement() {
		return this._v.xv();
	}
	panes() {
		return this._v.Qt().Zn().map((e) => this.yb(e));
	}
	paneSize(e = 0) {
		let t = this._v.NM(e);
		return {
			height: t.height,
			width: t.width
		};
	}
	setCrosshairPosition(e, t, n) {
		let r = this._b.get(n);
		if (r === void 0) return;
		let i = this._v.Qt().Ks(r);
		i !== null && this._v.Qt().Jd(e, t, i);
	}
	clearCrosshairPosition() {
		this._v.Qt().Qd(!0);
	}
	horzBehaviour() {
		return this.wb;
	}
	xb(e, t = {}, n = 0) {
		N(e.bb !== void 0), function(e) {
			if (e === void 0 || e.type === "custom") return;
			let t = e;
			t.minMove !== void 0 && t.precision === void 0 && (t.precision = Tr(t.minMove));
		}(t.priceFormat), e.type === "Candlestick" && function(e) {
			e.borderColor !== void 0 && (e.borderUpColor = e.borderColor, e.borderDownColor = e.borderColor), e.wickColor !== void 0 && (e.wickUpColor = e.wickColor, e.wickDownColor = e.wickColor);
		}(t);
		let r = We(Ye(ze), Ye(e.defaultOptions), t), i = e.bb, a = new kn(this._v.Qt(), e.type, r, i, e.Sb);
		this._v.Qt().sf(a, n);
		let o = new ja(a, this, this, this, this.wb, (e) => this.yb(e));
		return this._b.set(o, a), this.ub.set(a, o), o;
	}
	Cb(e) {
		let t = this._v.Qt();
		for (let t of e.q_.keys()) t.Va();
		t.tf(e.Et.Dc, e.Et.Pg, e.Et.kg), e.q_.forEach((e, t) => t.ht(e.ce, e.yg)), t.Et().dc(), t.Lc();
	}
	Pb(e) {
		return Ue(this.ub.get(e));
	}
	kb(e) {
		return e !== void 0 && this.ub.has(e) ? this.Pb(e) : void 0;
	}
	Mb(e) {
		let t = /* @__PURE__ */ new Map();
		e.sg.forEach((e, n) => {
			let r = n.Sh(), i = ya(r)(e);
			if (r !== "Custom") N(Ni(i));
			else {
				let e = n.dl();
				N(!e || !1 === e(i));
			}
			t.set(this.Pb(n), i);
		});
		let n = this.kb(e.ZM), r = e.XM === void 0 ? void 0 : {
			type: e.XM.ds,
			sourceKind: e.XM.JM,
			objectKind: e.XM.QM,
			series: this.kb(e.XM.q_),
			objectId: e.XM.tg,
			paneIndex: e.XM.ig
		};
		return {
			time: e.th,
			logical: e.$n,
			point: e.ng,
			paneIndex: e.ig,
			hoveredInfo: r,
			hoveredSeries: n,
			hoveredObjectId: e.GM,
			seriesData: t,
			sourceEvent: e.eg
		};
	}
	yb(e) {
		let t = this.vd.get(e);
		return t || (t = new Oa(this._v, (e) => this.Pb(e), e, this), this.vd.set(e, t)), t;
	}
};
function Fa(e) {
	if (qe(e)) {
		let t = document.getElementById(e);
		return N(t !== null, `Cannot find element in DOM with id=${e}`), t;
	}
	return e;
}
function Ia(e, t, n) {
	let r = new Pa(Fa(e), t, n);
	return t.setOptions(r.options()), r;
}
function La(e, t) {
	return Ia(e, new Gr(), Gr.Vf(t));
}
var Ra = class extends z {
	constructor(e, t) {
		super(e, t, !1);
	}
	zg(e, t) {
		return ra(this.Ig, this.Vg, e, t, this.oe.Et().wl(), this.le.N().hitTestTolerance, (e, t) => {
			t[0] = e.i_, t[1] = e.n_;
		});
	}
	Hg(e, t, n) {
		t.Ic(this.Ig, Ze(this.Vg)), e.Qo(this.Ig, n, Ze(this.Vg));
	}
	wS(e, t, n) {
		return {
			wt: e,
			qr: t.Wt[0],
			Yr: t.Wt[1],
			Kr: t.Wt[2],
			Zr: t.Wt[3],
			_t: NaN,
			t_: NaN,
			i_: NaN,
			n_: NaN,
			s_: NaN
		};
	}
	Fg() {
		let e = this.le.xa();
		this.Ig = this.le.$a().Eh().map((t) => this.Bb(t.$n, t, e));
	}
}, za = class extends at {
	constructor() {
		super(...arguments), this.qt = null, this.dS = 0;
	}
	ht(e) {
		this.qt = e;
	}
	et(e) {
		if (this.qt === null || this.qt.Un.length === 0 || this.qt.lt === null) return;
		let { horizontalPixelRatio: t } = e;
		this.dS = function(e, t) {
			if (e >= 2.5 && e <= 4) return Math.floor(3 * t);
			let n = 1 - .2 * Math.atan(Math.max(4, e) - 4) / (.5 * Math.PI), r = Math.floor(e * n * t), i = Math.floor(e * t);
			return Math.max(Math.floor(t), Math.min(r, i));
		}(this.qt.wl, t), this.dS >= 2 && Math.floor(t) % 2 != this.dS % 2 && this.dS--;
		let n = this.qt.Un;
		this.qt.MS && this.gS(e, n, this.qt.lt), this.qt.gi && this.Lm(e, n, this.qt.lt);
		let r = this.bS(t);
		(!this.qt.gi || this.dS > 2 * r) && this.SS(e, n, this.qt.lt);
	}
	gS(e, t, n) {
		if (this.qt === null) return;
		let { context: r, horizontalPixelRatio: i, verticalPixelRatio: a } = e, o = "", s = Math.min(Math.floor(i), Math.floor(this.qt.wl * i));
		s = Math.max(Math.floor(i), Math.min(s, this.dS));
		let c = Math.floor(.5 * s), l = null;
		for (let e = n.from; e < n.to; e++) {
			let n = t[e];
			n.hh !== o && (r.fillStyle = n.hh, o = n.hh);
			let u = Math.round(Math.min(n.t_, n.s_) * a), d = Math.round(Math.max(n.t_, n.s_) * a), f = Math.round(n.i_ * a), p = Math.round(n.n_ * a), m = Math.round(i * n._t) - c, h = m + s - 1;
			l !== null && (m = Math.max(l + 1, m), m = Math.min(m, h));
			let g = h - m + 1;
			r.fillRect(m, f, g, u - f), r.fillRect(m, d + 1, g, p - d), l = h;
		}
	}
	bS(e) {
		let t = Math.floor(+e);
		this.dS <= 2 * t && (t = Math.floor(.5 * (this.dS - 1)));
		let n = Math.max(Math.floor(e), t);
		return this.dS <= 2 * n ? Math.max(Math.floor(e), Math.floor(+e)) : n;
	}
	Lm(e, t, n) {
		if (this.qt === null) return;
		let { context: r, horizontalPixelRatio: i, verticalPixelRatio: a } = e, o = "", s = this.bS(i), c = null;
		for (let e = n.from; e < n.to; e++) {
			let n = t[e];
			n.rh !== o && (r.fillStyle = n.rh, o = n.rh);
			let l = Math.round(n._t * i) - Math.floor(.5 * this.dS), u = l + this.dS - 1, d = Math.round(Math.min(n.t_, n.s_) * a), f = Math.round(Math.max(n.t_, n.s_) * a);
			if (c !== null && (l = Math.max(c + 1, l), l = Math.min(l, u)), this.qt.wl * i > 2 * s) ft(r, l, d, u - l + 1, f - d + 1, s);
			else {
				let e = u - l + 1;
				r.fillRect(l, d, e, f - d + 1);
			}
			c = u;
		}
	}
	SS(e, t, n) {
		if (this.qt === null) return;
		let { context: r, horizontalPixelRatio: i, verticalPixelRatio: a } = e, o = "", s = this.bS(i);
		for (let e = n.from; e < n.to; e++) {
			let n = t[e], c = Math.round(Math.min(n.t_, n.s_) * a), l = Math.round(Math.max(n.t_, n.s_) * a), u = Math.round(n._t * i) - Math.floor(.5 * this.dS), d = u + this.dS - 1;
			if (n.eh !== o) {
				let e = n.eh;
				r.fillStyle = e, o = e;
			}
			this.qt.gi && (u += s, c += s, d -= s, l -= s), c > l || r.fillRect(u, c, d - u + 1, l - c + 1);
		}
	}
}, Ba = class extends Ra {
	constructor() {
		super(...arguments), this.Lg = new za();
	}
	Bb(e, t, n) {
		return {
			...this.wS(e, t, n),
			...n.xh(e)
		};
	}
	Ug() {
		let e = this.le.N();
		this.Lg.ht({
			Un: this.Ig,
			wl: this.oe.Et().wl(),
			MS: e.wickVisible,
			gi: e.borderVisible,
			lt: this.Vg
		});
	}
}, Va = {
	type: "Candlestick",
	isBuiltIn: !0,
	defaultOptions: {
		upColor: "#26a69a",
		downColor: "#ef5350",
		wickVisible: !0,
		borderVisible: !0,
		borderColor: "#378658",
		borderUpColor: "#26a69a",
		borderDownColor: "#ef5350",
		wickColor: "#737375",
		wickUpColor: "#26a69a",
		wickDownColor: "#ef5350"
	},
	bb: (e, t) => new Ba(e, t)
};
({ ...ze });
// src/drawing.ts
var Ha = (e, t) => Math.hypot(e.x - t.x, e.y - t.y), B = (e, t) => ({
	x: e,
	y: t
}), Ua = (e, t, n) => {
	let r = t.x < e.x ? 0 : n;
	return Math.abs(t.x - e.x) < .001 ? B(e.x, t.y < e.y ? -1e4 : 1e4) : B(r, e.y + (r - e.x) * (t.y - e.y) / (t.x - e.x));
};
function Wa(e, t, n, r) {
	let [i, a = i, o = a, ...s] = e.points.map(t), { type: c, name: l, text: u } = e, d = [], f = [], p = [];
	switch (c) {
		case "horizontal":
			f = [{
				a: B(0, i.y),
				b: B(n, i.y)
			}];
			break;
		case "horizontalRay":
			f = [{
				a: i,
				b: B(n, i.y)
			}];
			break;
		case "vertical":
			f = [{
				a: B(i.x, 0),
				b: B(i.x, r)
			}];
			break;
		case "trend":
		case "ray":
			f = [{
				a: i,
				b: c === "ray" ? Ua(i, a, n) : a
			}];
			break;
		case "rectangle":
			p = [{
				a: i,
				b: a
			}];
			break;
		case "brush": {
			let e = [
				i,
				a,
				o,
				...s
			];
			f = e.slice(1).map((t, n) => ({
				a: e[n],
				b: t
			}));
			break;
		}
		case "text":
			d.push({
				at: i,
				text: u || l
			});
			break;
		case "fib":
			for (let e of [
				0,
				.236,
				.382,
				.5,
				.618,
				.786,
				1
			]) {
				let t = i.y + (a.y - i.y) * e;
				f.push({
					a: B(i.x, t),
					b: B(a.x, t)
				}), d.push({
					at: B(Math.min(i.x, a.x) + 4, t - 5),
					text: String(e)
				});
			}
			break;
		case "priceRange": {
			let t = e.points.at(-1).price - e.points[0].price;
			p = [{
				a: i,
				b: a
			}];
			let n = (i.x + a.x) / 2;
			f = [{
				a: B(n, i.y),
				b: B(n, a.y)
			}], d.push({
				at: B(n + 5, (i.y + a.y) / 2),
				text: `${t >= 0 ? "+" : ""}${t.toFixed(3)} USD`
			});
			break;
		}
		case "dateRange": {
			p = [{
				a: B(i.x, Math.min(i.y, a.y) - 13),
				b: B(a.x, Math.max(i.y, a.y) + 13)
			}];
			let t = Math.round(Math.abs(e.points.at(-1).time - e.points[0].time) / 3600);
			d.push({
				at: B(Math.min(i.x, a.x) + 4, Math.min(i.y, a.y) - 18),
				text: t < 24 ? `${t} jam` : `${Math.floor(t / 24)}h ${t % 24}j`
			});
			break;
		}
		case "long":
		case "short": {
			let e = Math.min(i.y, a.y, o.y), t = Math.max(i.y, a.y, o.y);
			p = [{
				a: B(i.x, e),
				b: B(a.x, i.y),
				color: c === "long" ? "#41d7ae" : "#ee666f"
			}, {
				a: B(i.x, i.y),
				b: B(a.x, t),
				color: c === "long" ? "#ee666f" : "#41d7ae"
			}], f = [{
				a: i,
				b: B(a.x, i.y)
			}];
			let n = c === "long" ? i.y - e : t - i.y, r = c === "long" ? t - i.y : i.y - e;
			r > 0 && d.push({
				at: B(Math.min(i.x, a.x) + 5, i.y - 6),
				text: `R/R ${(n / r).toFixed(2)}`
			});
			break;
		}
	}
	return {
		lines: f,
		boxes: p,
		labels: d
	};
}
function Ga(e, t, n, r, i, a) {
	let { lines: o, boxes: s, labels: c } = Wa(t, n, r, i), l = t.style;
	e.save(), e.lineWidth = l.width, e.setLineDash(l.dash === "dashed" ? [7, 5] : l.dash === "dotted" ? [2, 4] : []);
	for (let t of s) {
		let n = t.b.x - t.a.x, r = t.b.y - t.a.y;
		e.globalAlpha = l.fillOpacity, e.fillStyle = t.color ?? l.fill, e.fillRect(t.a.x, t.a.y, n, r), e.globalAlpha = l.opacity, e.strokeStyle = t.color ?? l.color, e.strokeRect(t.a.x, t.a.y, n, r);
	}
	let u = /* @__PURE__ */ new Map();
	for (let e of o) {
		let t = e.color ?? l.color;
		u.has(t) || u.set(t, []), u.get(t).push(e);
	}
	e.globalAlpha = l.opacity;
	for (let [n, r] of u) e.strokeStyle = n, e.beginPath(), r.forEach(({ a: n, b: r }, i) => {
		(t.type !== "brush" || i === 0) && e.moveTo(n.x, n.y), e.lineTo(r.x, r.y);
	}), e.stroke();
	if (e.fillStyle = l.color, e.font = "12px system-ui", c.forEach(({ at: t, text: n }) => e.fillText(n, t.x, t.y)), a && !t.locked) {
		e.setLineDash([]), e.globalAlpha = 1;
		let r = t.type === "brush" ? t.points.filter((e, n) => n === 0 || n === t.points.length - 1) : t.points;
		for (let t of r) {
			let r = n(t);
			e.beginPath(), e.arc(r.x, r.y, 4, 0, Math.PI * 2), e.fillStyle = "#151620", e.fill(), e.strokeStyle = l.color, e.stroke();
		}
	}
	e.restore();
}
function Ka(e, { a: t, b: n }) {
	let r = Ha(t, n) ** 2;
	if (r === 0) return Ha(e, t);
	let i = Math.min(1, Math.max(0, ((e.x - t.x) * (n.x - t.x) + (e.y - t.y) * (n.y - t.y)) / r));
	return Ha(e, B(t.x + i * (n.x - t.x), t.y + i * (n.y - t.y)));
}
function qa(e, t, n, r, i, a) {
	if (a && !e.locked) {
		let r = e.points.findIndex((r, i) => (e.type !== "brush" || i === 0 || i === e.points.length - 1) && Ha(t(r), n) <= 9);
		if (r >= 0) return r;
	}
	let { lines: o, boxes: s, labels: c } = Wa(e, t, r, i);
	return o.some((e) => Ka(n, e) <= 6) || s.some(({ a: e, b: t }) => n.x >= Math.min(e.x, t.x) - 4 && n.x <= Math.max(e.x, t.x) + 4 && n.y >= Math.min(e.y, t.y) - 4 && n.y <= Math.max(e.y, t.y) + 4) || c.some(({ at: e, text: t }) => n.x >= e.x - 6 && n.x <= e.x + t.length * 7 && Math.abs(e.y - n.y) < 16) ? -1 : null;
}
// src/types.ts
var Ja = {
	"1h": "H1",
	"4h": "H4",
	"1d": "D",
	"1w": "W",
	"1mo": "M"
}, Ya = {
	demo: "Demo",
	dukascopy: "Dukascopy BID",
	csv: "Impor CSV"
}, Xa = {
	color: "#bda2f9",
	fill: "#a782ed",
	width: 1.5,
	opacity: .85,
	fillOpacity: .15,
	dash: "solid"
}, Za = {
	horizontal: "Garis horizontal",
	horizontalRay: "Sinar horizontal",
	trend: "Garis tren",
	ray: "Sinar tren",
	vertical: "Garis vertikal",
	rectangle: "Zona persegi",
	brush: "Kuas",
	text: "Teks",
	fib: "Fibonacci",
	priceRange: "Rentang harga",
	dateRange: "Rentang waktu",
	long: "Posisi long",
	short: "Posisi short"
};
async function Qa(e, t = "GET", n) {
	let r = n instanceof File, i = window.location.hostname.endsWith(".streamlit.app") || window.location.pathname.startsWith("/~/+/") ? "/~/+" : "", a = await fetch(`${i}/api${e}`, {
		method: t,
		body: r ? n : n === void 0 ? void 0 : JSON.stringify(n),
		headers: r ? { "Content-Type": "text/csv" } : n === void 0 ? void 0 : { "Content-Type": "application/json" }
	});
	if (a.status !== 204) {
		if (!a.headers.get("content-type")?.includes("application/json")) throw Error(`Server Rangea tidak mengirim data JSON (HTTP ${a.status}).`);
		if (!a.ok) {
			let e = `Server mengembalikan HTTP ${a.status}.`, t = (await a.json().catch(() => ({}))).detail;
			throw typeof t == "string" ? e = t : Array.isArray(t) && (e = t[0]?.msg ?? e), Error(e);
		}
		return a.json();
	}
}
function $a(e = "Mapping utama") {
	return {
		id: crypto.randomUUID(),
		name: e,
		drawings: [],
		hidden: !1
	};
}
function eo(e) {
	let t = $a();
	return {
		id: crypto.randomUUID(),
		name: e,
		symbol: "XAUUSD",
		frame: "1h",
		settings: {
			source: "dukascopy",
			normalize: !0,
			zone: "Asia/Jakarta",
			grid: !0
		},
		mappings: [t],
		activeMapping: t.id,
		view: {}
	};
}
var to = (e) => e.toFixed(3), no = (e, t) => new Intl.DateTimeFormat("id-ID", {
	timeZone: t,
	day: "numeric",
	month: "short",
	year: "numeric",
	hour: "2-digit",
	minute: "2-digit",
	hourCycle: "h23"
}).format(/* @__PURE__ */ new Date(e * 1e3)), ro = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), V = (/* @__PURE__ */ e(((e, t) => {
	t.exports = ro();
})))(), io = /* @__PURE__ */ new Set([
	"horizontal",
	"horizontalRay",
	"vertical",
	"text"
]), ao = /* @__PURE__ */ new Set(["long", "short"]), oo = {
	"1h": 3600,
	"4h": 14400,
	"1d": 86400,
	"1w": 604800,
	"1mo": 2629800
}, so = (e) => e.time;
function co(e) {
	let t = (0, f.useRef)(e);
	t.current = e;
	let n = (0, f.useRef)(null), r = (0, f.useRef)(null), i = (0, f.useRef)(null), a = (0, f.useRef)([]), o = (0, f.useRef)(""), [s, c] = (0, f.useState)(), [l, u] = (0, f.useState)(""), d = (0, f.useRef)(() => {}), p = (0, f.useRef)(void 0), m = (0, f.useRef)(void 0), h = (0, f.useRef)(void 0), g = (0, f.useRef)(!1), _ = (0, f.useRef)(void 0), v = (0, f.useRef)(() => {});
	function y(e) {
		let n = a.current;
		if (n.length === 0) return 0;
		let r = Math.min(Math.max(Math.floor(e), 0), n.length - 1), i = n[r + 1], o = i ? i.time - n[r].time : oo[t.current.frame];
		return n[r].time + (e - r) * o;
	}
	function b(e) {
		let n = a.current;
		if (n.length === 0) return 0;
		if (e < n[0].time) return (e - n[0].time) / oo[t.current.frame];
		let r = 0, i = n.length - 1;
		for (; r < i;) {
			let t = Math.ceil((r + i) / 2);
			n[t].time <= e ? r = t : i = t - 1;
		}
		let o = n[r + 1] ? n[r + 1].time - n[r].time : oo[t.current.frame];
		return r + (e - n[r].time) / o;
	}
	(0, f.useEffect)(() => {
		let e = n.current, o = La(e, {
			autoSize: !0,
			layout: {
				background: {
					type: Sr.Solid,
					color: "#12131b"
				},
				textColor: "#8c90a3",
				fontFamily: "Inter, system-ui, sans-serif",
				fontSize: 11,
				attributionLogo: !0
			},
			crosshair: {
				mode: wt.Normal,
				vertLine: {
					color: "#727689",
					labelBackgroundColor: "#373345"
				},
				horzLine: {
					color: "#727689",
					labelBackgroundColor: "#373345"
				}
			},
			rightPriceScale: {
				borderColor: "#262733",
				minimumWidth: 77,
				scaleMargins: {
					top: .15,
					bottom: .13
				}
			},
			timeScale: {
				borderColor: "#262733",
				timeVisible: !0,
				secondsVisible: !1,
				rightOffset: 7,
				minBarSpacing: 1
			}
		}), s = o.addSeries(Va, {
			upColor: "#46cdb1",
			downColor: "#ec7181",
			borderVisible: !1,
			wickUpColor: "#46cdb1",
			wickDownColor: "#ec7181",
			priceFormat: {
				type: "price",
				precision: 3,
				minMove: .001
			},
			lastValueVisible: !0,
			priceLineVisible: !0,
			priceLineWidth: 1
		});
		r.current = o, i.current = s;
		let l = o.timeScale(), f = o.panes()[0], x = () => l.width(), ee = () => f.getHeight(), S = (e) => ({
			x: l.logicalToCoordinate(b(e.time)) ?? 0,
			y: s.priceToCoordinate(e.price) ?? 0
		}), te = (e) => {
			let t = l.coordinateToLogical(e.x), n = s.coordinateToPrice(e.y);
			return t == null || n == null || !a.current.length ? null : {
				time: Math.min(0xf4865700, Math.max(0, y(t))),
				price: n
			};
		}, C = {
			zOrder: () => "top",
			renderer: () => ({ draw: (e) => e.useMediaCoordinateSpace(({ context: e, mediaSize: n }) => {
				if (!a.current.length) return;
				let r = p.current;
				for (let i of t.current.drawings) !i.hidden && i.id !== r?.id && Ga(e, i, S, n.width, n.height, i.id === t.current.selected);
				r && Ga(e, r, S, n.width, n.height, !0);
			}) })
		};
		s.attachPrimitive({
			attached: ({ requestUpdate: e }) => {
				d.current = e;
			},
			paneViews: () => [C]
		}), o.subscribeCrosshairMove((e) => {
			if (typeof e.time != "number") {
				c(void 0);
				return;
			}
			let t = Math.round(b(e.time));
			c(a.current[t]);
		}), v.current = () => {
			let e = l.getVisibleLogicalRange();
			e && a.current.length && t.current.onView([Math.max(0, Math.round(y(e.from))), Math.round(y(e.to))]);
		}, l.subscribeVisibleLogicalRangeChange((e) => {
			e && e.from < 12 && a.current.length && g.current && t.current.onEarlier(), g.current && (clearTimeout(_.current), _.current = setTimeout(v.current, 400));
		});
		let ne = (t) => {
			let n = e.getBoundingClientRect();
			return {
				x: t.clientX - n.left,
				y: t.clientY - n.top
			};
		}, w = (e) => {
			e.preventDefault(), e.stopPropagation();
		};
		function T() {
			p.current = void 0, m.current = void 0, h.current = void 0, u(""), d.current();
		}
		function E(e, n) {
			T(), t.current.onCommit(e, n);
		}
		function re(n) {
			if (n.button !== 0 || n.target.closest("a,button")) return;
			let r = ne(n);
			if (r.x < 0 || r.x > x() || r.y < 0 || r.y > ee()) return;
			let i = te(r);
			if (!i) return;
			let a = t.current, o = a.tool;
			if (o !== "cursor") {
				if (w(n), io.has(o)) {
					E({
						id: crypto.randomUUID(),
						type: o,
						name: Za[o],
						points: [i],
						style: a.style,
						text: o === "text" ? "Catatan" : "",
						hidden: !1,
						locked: !1
					}, !0);
					return;
				}
				if (m.current) {
					let e = m.current;
					ao.has(e.type) && e.points.length === 1 ? (m.current = {
						...e,
						points: [e.points[0], i]
					}, u("Klik untuk menentukan stop")) : E({
						...e,
						points: [...e.points, i]
					}, !0);
					return;
				}
				let t = {
					id: crypto.randomUUID(),
					type: o,
					name: Za[o],
					points: [i],
					style: a.style,
					text: "",
					hidden: !1,
					locked: !1
				};
				h.current = {
					drawing: t,
					at: i,
					handle: -1,
					isNew: !0,
					client: r
				}, p.current = t, e.setPointerCapture(n.pointerId), d.current();
				return;
			}
			let s = a.drawings.find((e) => e.id === a.selected && !e.hidden), c = [...a.drawings].reverse().filter((e) => !e.hidden && e.id !== a.selected);
			for (let t of s ? [s, ...c] : c) {
				let o = qa(t, S, r, x(), ee(), t.id === a.selected);
				if (o !== null) {
					w(n), a.onSelect(t.id), t.locked || (h.current = {
						drawing: t,
						at: i,
						handle: o,
						isNew: !1,
						client: r
					}, e.setPointerCapture(n.pointerId));
					return;
				}
			}
			g.current = !0, a.onSelect(null);
		}
		function ie(e) {
			let t = ne(e), n = h.current, r = m.current;
			if (!n && !r) return;
			let i = te(t);
			if (i) {
				if (!n && r) p.current = {
					...r,
					points: [...r.points, i]
				};
				else if (n) {
					if (w(e), n.isNew) {
						let e = p.current?.points ?? n.drawing.points;
						if (n.drawing.type === "brush") {
							let r = S(e.at(-1));
							Math.hypot(r.x - t.x, r.y - t.y) >= 3 && e.length < 1500 && (p.current = {
								...n.drawing,
								points: [...e, i]
							});
						} else p.current = {
							...n.drawing,
							points: [n.at, i]
						};
					} else if (n.handle >= 0) {
						let e = n.drawing.points.map((e, t) => t === n.handle ? i : e);
						if (n.drawing.type === "brush" && e.length > 2) {
							let t = n.drawing.points[n.handle], r = e.length - 1;
							e = n.drawing.points.map((e, a) => {
								let o = n.handle === 0 ? 1 - a / r : a / r;
								return {
									time: Math.max(0, e.time + (i.time - t.time) * o),
									price: e.price + (i.price - t.price) * o
								};
							});
						}
						p.current = {
							...n.drawing,
							points: e
						};
					} else p.current = {
						...n.drawing,
						points: n.drawing.points.map((e) => ({
							time: Math.max(0, e.time + i.time - n.at.time),
							price: e.price + i.price - n.at.price
						}))
					};
				}
				d.current();
			}
		}
		function ae(e) {
			let t = h.current;
			if (!t) return;
			w(e), h.current = void 0;
			let n = ne(e), r = te(n);
			if (!t.isNew) {
				p.current && E(p.current, !1);
				return;
			}
			let i = Math.hypot(n.x - t.client.x, n.y - t.client.y) > 4;
			t.drawing.type === "brush" ? p.current && p.current.points.length > 1 ? E(p.current, !0) : T() : i && r && !ao.has(t.drawing.type) ? E({
				...t.drawing,
				points: [t.at, r]
			}, !0) : (m.current = i && r ? {
				...t.drawing,
				points: [t.at, r]
			} : t.drawing, u(i && r ? "Klik untuk menentukan stop" : ao.has(t.drawing.type) ? "Klik untuk menentukan target" : "Klik titik kedua atau tekan Esc"), d.current());
		}
		function oe(e) {
			e.key === "Escape" && T();
		}
		function se() {
			g.current = !0;
		}
		return e.addEventListener("pointerdown", re, !0), e.addEventListener("pointermove", ie, !0), e.addEventListener("pointerup", ae, !0), e.addEventListener("pointercancel", T), e.addEventListener("wheel", se, {
			capture: !0,
			passive: !0
		}), window.addEventListener("keydown", oe), () => {
			e.removeEventListener("pointerdown", re, !0), e.removeEventListener("pointermove", ie, !0), e.removeEventListener("pointerup", ae, !0), e.removeEventListener("pointercancel", T), e.removeEventListener("wheel", se, !0), window.removeEventListener("keydown", oe), clearTimeout(_.current), o.remove(), r.current = null;
		};
	}, []), (0, f.useEffect)(() => {
		clearTimeout(_.current);
		let t = r.current;
		if (!t || !i.current) return;
		let n = t.timeScale(), s = a.current, l = n.getVisibleLogicalRange(), u = o.current !== e.chartKey || s.length === 0;
		if (g.current = !1, a.current = e.bars, o.current = e.chartKey, i.current.setData(e.bars.map((e) => ({
			time: so(e),
			open: e.open,
			high: e.high,
			low: e.low,
			close: e.close
		}))), c(void 0), e.bars.length) {
			if (u && e.savedView && e.savedView[0] < e.savedView[1]) n.setVisibleLogicalRange({
				from: b(e.savedView[0]),
				to: b(e.savedView[1])
			});
			else if (!u && l) {
				let t = e.bars.findIndex((e) => e.time === s[0].time);
				t >= 0 && n.setVisibleLogicalRange({
					from: l.from + t,
					to: l.to + t
				});
			} else n.setVisibleLogicalRange({
				from: Math.max(-2, e.bars.length - 100),
				to: e.bars.length + 6
			});
		}
		d.current();
	}, [e.bars, e.chartKey]), (0, f.useEffect)(() => {
		let t = e.settings.zone, n = (e) => new Intl.DateTimeFormat("en-GB", {
			...e,
			timeZone: t
		}), i = n({
			day: "2-digit",
			month: "short",
			year: "numeric"
		}), a = n({
			hour: "2-digit",
			minute: "2-digit",
			hourCycle: "h23"
		}), o = n({ day: "numeric" }), s = n({ month: "short" }), c = n({ year: "numeric" });
		r.current?.applyOptions({
			grid: {
				vertLines: {
					color: "#20212b",
					visible: e.settings.grid
				},
				horzLines: {
					color: "#20212b",
					visible: e.settings.grid
				}
			},
			localization: { timeFormatter: (e) => typeof e == "number" ? `${i.format(e * 1e3)} ${a.format(e * 1e3)}` : String(e) },
			timeScale: { tickMarkFormatter: (e, t) => {
				if (typeof e != "number") return null;
				let n = e * 1e3;
				return t === Cr.Year ? c.format(n) : t === Cr.Month ? s.format(n) : t === Cr.DayOfMonth ? o.format(n) : a.format(n);
			} }
		});
	}, [e.settings.zone, e.settings.grid]), (0, f.useEffect)(() => {
		p.current = void 0, m.current = void 0, h.current = void 0, u(""), d.current();
	}, [e.tool, e.chartKey]), (0, f.useEffect)(() => {
		d.current();
	}, [e.drawings, e.selected]);
	function x(e) {
		let t = r.current?.timeScale(), n = t?.getVisibleLogicalRange();
		if (!t || !n) return;
		let i = Math.max(3, (n.to - n.from) / 2 * e), a = (n.to + n.from) / 2;
		g.current = !0, t.setVisibleLogicalRange({
			from: a - i,
			to: a + i
		}), v.current();
	}
	function ee() {
		let e = a.current.length;
		e && (g.current = !1, r.current?.timeScale().setVisibleLogicalRange({
			from: Math.max(-2, e - 100),
			to: e + 6
		}), r.current?.priceScale("right").setAutoScale(!0), v.current());
	}
	let S = s ?? e.bars.at(-1), te = !S || S.close >= S.open;
	return /* @__PURE__ */ (0, V.jsxs)("div", {
		className: "chart-wrap",
		children: [
			/* @__PURE__ */ (0, V.jsx)("div", {
				ref: n,
				className: `chart-host ${e.tool === "cursor" ? "" : "chart-drawing"}`,
				role: "figure",
				"aria-label": "Chart harga XAUUSD"
			}),
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "chart-legend",
				children: [/* @__PURE__ */ (0, V.jsxs)("div", {
					className: "legend-first",
					children: [
						/* @__PURE__ */ (0, V.jsx)("span", { className: "legend-dot" }),
						/* @__PURE__ */ (0, V.jsx)("strong", { children: "Gold / US Dollar" }),
						/* @__PURE__ */ (0, V.jsx)("span", { children: "·" }),
						/* @__PURE__ */ (0, V.jsx)("span", { children: Ja[e.frame] }),
						/* @__PURE__ */ (0, V.jsx)("span", { children: "·" }),
						/* @__PURE__ */ (0, V.jsx)("span", { children: "BID" })
					]
				}), S && /* @__PURE__ */ (0, V.jsxs)("div", {
					className: `ohlc ${te ? "up" : "down"}`,
					children: [
						[
							"open",
							"high",
							"low",
							"close"
						].map((e) => /* @__PURE__ */ (0, V.jsxs)("span", { children: [
							/* @__PURE__ */ (0, V.jsx)("b", { children: e[0].toUpperCase() }),
							" ",
							to(S[e])
						] }, e)),
						!S.closed && /* @__PURE__ */ (0, V.jsx)("span", {
							className: "chart-warn",
							children: "Berjalan"
						}),
						S.missing_hours > 0 && /* @__PURE__ */ (0, V.jsxs)("span", {
							className: "chart-warn",
							children: [
								"Kurang ",
								S.missing_hours,
								" H1"
							]
						}),
						S.normalization_pending && /* @__PURE__ */ (0, V.jsx)("span", {
							className: "chart-warn",
							children: "Open mentah · close sebelumnya belum ada"
						}),
						S.adjusted && /* @__PURE__ */ (0, V.jsxs)("span", {
							className: "chart-note",
							children: ["Open asli ", to(S.raw_open)]
						})
					]
				})]
			}),
			l && /* @__PURE__ */ (0, V.jsx)("div", {
				className: "draw-guide",
				role: "status",
				children: l
			}),
			e.bars.length > 0 && /* @__PURE__ */ (0, V.jsxs)("div", {
				className: "chart-controls",
				children: [
					/* @__PURE__ */ (0, V.jsx)("button", {
						title: "Perkecil chart",
						"aria-label": "Perkecil chart",
						onClick: () => x(1.25),
						children: /* @__PURE__ */ (0, V.jsx)(de, { size: 15 })
					}),
					/* @__PURE__ */ (0, V.jsx)("button", {
						title: "Perbesar chart",
						"aria-label": "Perbesar chart",
						onClick: () => x(.8),
						children: /* @__PURE__ */ (0, V.jsx)(ve, { size: 15 })
					}),
					/* @__PURE__ */ (0, V.jsx)("button", {
						title: "Skala harga otomatis",
						"aria-label": "Skala harga otomatis",
						onClick: () => r.current?.priceScale("right").setAutoScale(!0),
						children: /* @__PURE__ */ (0, V.jsx)(fe, { size: 15 })
					}),
					/* @__PURE__ */ (0, V.jsx)("button", {
						title: "Reset tampilan",
						"aria-label": "Reset tampilan",
						onClick: ee,
						children: /* @__PURE__ */ (0, V.jsx)(D, { size: 14 })
					})
				]
			})
		]
	});
}
// src/Panels.tsx
function lo({ title: e, onClose: t, children: n }) {
	let r = (0, f.useRef)(null), i = (0, f.useId)();
	return (0, f.useEffect)(() => {
		r.current?.showModal();
	}, []), /* @__PURE__ */ (0, V.jsx)("dialog", {
		ref: r,
		className: "dialog",
		"aria-labelledby": i,
		onCancel: (e) => {
			e.preventDefault(), t();
		},
		onClick: (e) => {
			e.target === e.currentTarget && t();
		},
		children: /* @__PURE__ */ (0, V.jsxs)("div", {
			className: "dialog-body",
			children: [/* @__PURE__ */ (0, V.jsxs)("header", { children: [/* @__PURE__ */ (0, V.jsx)("h2", {
				id: i,
				children: e
			}), /* @__PURE__ */ (0, V.jsx)("button", {
				className: "icon-button",
				"aria-label": "Tutup dialog",
				onClick: t,
				children: /* @__PURE__ */ (0, V.jsx)(A, { size: 18 })
			})] }), n]
		})
	});
}
function uo({ initial: e, label: t, onSave: n }) {
	let [r, i] = (0, f.useState)(e);
	return /* @__PURE__ */ (0, V.jsxs)("form", {
		className: "form-stack",
		onSubmit: (e) => {
			e.preventDefault(), r.trim() && n(r.trim());
		},
		children: [/* @__PURE__ */ (0, V.jsxs)("label", { children: ["Nama", /* @__PURE__ */ (0, V.jsx)("input", {
			autoFocus: !0,
			required: !0,
			maxLength: 100,
			value: r,
			onChange: (e) => i(e.target.value)
		})] }), /* @__PURE__ */ (0, V.jsx)("button", {
			className: "primary",
			type: "submit",
			children: t
		})]
	});
}
function fo({ workspace: e, mapping: t, selected: n, clean: r, onSelectMapping: i, onNewMapping: a, onClean: o, onChoose: s, onChange: c, onDelete: l, onDuplicate: u, onHideAll: d, onRenameMapping: f, onDeleteMapping: p, onTemplates: m }) {
	return /* @__PURE__ */ (0, V.jsxs)("div", {
		className: "panel-content",
		children: [
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "section-heading",
				children: [/* @__PURE__ */ (0, V.jsxs)("div", { children: [/* @__PURE__ */ (0, V.jsx)("h2", { children: "Mapping" }), /* @__PURE__ */ (0, V.jsx)("p", { children: "Objek analisis XAUUSD" })] }), /* @__PURE__ */ (0, V.jsx)("button", {
					className: "icon-button outlined",
					title: "Mapping baru",
					"aria-label": "Mapping baru",
					onClick: a,
					children: /* @__PURE__ */ (0, V.jsx)(ve, { size: 17 })
				})]
			}),
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "mapping-card",
				children: [
					/* @__PURE__ */ (0, V.jsx)(ce, { size: 17 }),
					/* @__PURE__ */ (0, V.jsxs)("select", {
						"aria-label": "Pilih mapping",
						value: r ? "" : t?.id ?? "",
						onChange: (e) => i(e.target.value),
						children: [/* @__PURE__ */ (0, V.jsx)("option", {
							value: "",
							disabled: !0,
							children: "Tampilan bersih"
						}), e.mappings.map((e) => /* @__PURE__ */ (0, V.jsx)("option", {
							value: e.id,
							children: e.name
						}, e.id))]
					}),
					/* @__PURE__ */ (0, V.jsx)(S, { size: 14 })
				]
			}),
			!r && t && /* @__PURE__ */ (0, V.jsxs)("div", {
				className: "mapping-actions",
				children: [/* @__PURE__ */ (0, V.jsxs)("button", {
					className: "subtle-button",
					onClick: f,
					children: [/* @__PURE__ */ (0, V.jsx)(_e, { size: 13 }), " Ubah nama"]
				}), /* @__PURE__ */ (0, V.jsx)("button", {
					className: "icon-button",
					title: "Hapus mapping",
					"aria-label": "Hapus mapping",
					onClick: p,
					children: /* @__PURE__ */ (0, V.jsx)(k, { size: 14 })
				})]
			}),
			/* @__PURE__ */ (0, V.jsx)("div", { className: "panel-divider" }),
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "section-heading object-heading",
				children: [/* @__PURE__ */ (0, V.jsxs)("h3", { children: ["Objek ", /* @__PURE__ */ (0, V.jsx)("span", { children: r ? 0 : t?.drawings.length ?? 0 })] }), /* @__PURE__ */ (0, V.jsx)("button", {
					className: "icon-button",
					"aria-label": t?.hidden ? "Tampilkan semua objek" : "Sembunyikan semua objek",
					title: t?.hidden ? "Tampilkan semua objek" : "Sembunyikan semua objek",
					disabled: r || !t?.drawings.length,
					onClick: d,
					children: t?.hidden ? /* @__PURE__ */ (0, V.jsx)(ae, { size: 16 }) : /* @__PURE__ */ (0, V.jsx)(oe, { size: 16 })
				})]
			}),
			r || !t?.drawings.length ? /* @__PURE__ */ (0, V.jsxs)("div", {
				className: "empty-drawings",
				children: [
					/* @__PURE__ */ (0, V.jsx)("div", {
						className: "empty-icon",
						children: /* @__PURE__ */ (0, V.jsx)(ce, {
							size: 25,
							strokeWidth: 1.35
						})
					}),
					/* @__PURE__ */ (0, V.jsx)("strong", { children: r ? "Tampilan bersih aktif" : "Belum ada objek" }),
					/* @__PURE__ */ (0, V.jsx)("p", { children: r ? "Drawing baru akan disimpan ke mapping baru." : "Pilih alat di sisi kiri untuk menambahkan drawing ke chart." }),
					r && /* @__PURE__ */ (0, V.jsx)("button", {
						className: "text-button",
						onClick: o,
						children: "Kembali ke mapping"
					})
				]
			}) : /* @__PURE__ */ (0, V.jsx)("div", {
				className: "objects",
				children: t.drawings.map((e) => /* @__PURE__ */ (0, V.jsxs)("div", {
					className: `object-row ${e.id === n?.id ? "selected" : ""}`,
					children: [
						/* @__PURE__ */ (0, V.jsxs)("button", {
							className: "object-name",
							title: Za[e.type],
							onClick: () => s(e.id),
							children: [/* @__PURE__ */ (0, V.jsx)("i", { style: { background: e.style.color } }), /* @__PURE__ */ (0, V.jsx)("span", { children: e.name })]
						}),
						/* @__PURE__ */ (0, V.jsx)("button", {
							className: "icon-button",
							title: e.hidden ? "Tampilkan" : "Sembunyikan",
							"aria-label": e.hidden ? "Tampilkan" : "Sembunyikan",
							onClick: () => c({
								...e,
								hidden: !e.hidden
							}),
							children: e.hidden ? /* @__PURE__ */ (0, V.jsx)(ae, { size: 14 }) : /* @__PURE__ */ (0, V.jsx)(oe, { size: 14 })
						}),
						/* @__PURE__ */ (0, V.jsx)("button", {
							className: "icon-button",
							title: e.locked ? "Buka kunci" : "Kunci",
							"aria-label": e.locked ? "Buka kunci" : "Kunci",
							onClick: () => c({
								...e,
								locked: !e.locked
							}),
							children: e.locked ? /* @__PURE__ */ (0, V.jsx)(ue, { size: 14 }) : /* @__PURE__ */ (0, V.jsx)(le, { size: 14 })
						}),
						/* @__PURE__ */ (0, V.jsx)("button", {
							className: "icon-button",
							title: "Hapus objek",
							"aria-label": "Hapus objek",
							onClick: () => l(e.id),
							children: /* @__PURE__ */ (0, V.jsx)(k, { size: 14 })
						})
					]
				}, e.id))
			}),
			!r && n && /* @__PURE__ */ (0, V.jsxs)("div", {
				className: "drawing-settings",
				children: [
					/* @__PURE__ */ (0, V.jsxs)("div", {
						className: "section-heading",
						children: [/* @__PURE__ */ (0, V.jsx)("h3", { children: "Gaya drawing" }), /* @__PURE__ */ (0, V.jsx)("button", {
							className: "icon-button",
							title: "Duplikat objek",
							"aria-label": "Duplikat objek",
							onClick: u,
							children: /* @__PURE__ */ (0, V.jsx)(T, { size: 15 })
						})]
					}),
					/* @__PURE__ */ (0, V.jsxs)("label", { children: ["Nama", /* @__PURE__ */ (0, V.jsx)("input", {
						defaultValue: n.name,
						maxLength: 100,
						onBlur: (e) => {
							let t = e.target.value.trim();
							t && t !== n.name ? c({
								...n,
								name: t
							}) : t || (e.target.value = n.name);
						},
						onKeyDown: (e) => {
							e.key === "Enter" && e.currentTarget.blur();
						}
					}, n.id + n.name)] }),
					n.type === "text" && /* @__PURE__ */ (0, V.jsxs)("label", { children: ["Teks", /* @__PURE__ */ (0, V.jsx)("input", {
						defaultValue: n.text,
						maxLength: 500,
						onBlur: (e) => {
							e.target.value !== n.text && c({
								...n,
								text: e.target.value
							});
						},
						onKeyDown: (e) => {
							e.key === "Enter" && e.currentTarget.blur();
						}
					}, n.id + n.text)] }),
					/* @__PURE__ */ (0, V.jsx)(po, {
						style: n.style,
						onStyle: (e) => c({
							...n,
							style: e
						})
					}, n.id)
				]
			}),
			/* @__PURE__ */ (0, V.jsxs)("button", {
				className: "outline wide template-button",
				onClick: m,
				children: [/* @__PURE__ */ (0, V.jsx)(Se, { size: 15 }), " Template gaya"]
			})
		]
	});
}
function po({ style: e, onStyle: t }) {
	return /* @__PURE__ */ (0, V.jsxs)("div", {
		className: "style-fields",
		children: [
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "style-row",
				children: [/* @__PURE__ */ (0, V.jsxs)("label", { children: ["Garis / border", /* @__PURE__ */ (0, V.jsx)("input", {
					"aria-label": "Warna garis",
					type: "color",
					value: e.color,
					onChange: (n) => t({
						...e,
						color: n.target.value
					})
				})] }), /* @__PURE__ */ (0, V.jsxs)("label", { children: ["Isian", /* @__PURE__ */ (0, V.jsx)("input", {
					"aria-label": "Warna isian",
					type: "color",
					value: e.fill,
					onChange: (n) => t({
						...e,
						fill: n.target.value
					})
				})] })]
			}),
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "style-row",
				children: [/* @__PURE__ */ (0, V.jsxs)("label", { children: ["Ketebalan", /* @__PURE__ */ (0, V.jsx)("select", {
					value: e.width,
					onChange: (n) => t({
						...e,
						width: Number(n.target.value)
					}),
					children: [
						1,
						1.5,
						2,
						3,
						4,
						5,
						6,
						7,
						8
					].map((e) => /* @__PURE__ */ (0, V.jsx)("option", { children: e }, e))
				})] }), /* @__PURE__ */ (0, V.jsxs)("label", { children: ["Gaya garis", /* @__PURE__ */ (0, V.jsxs)("select", {
					value: e.dash,
					onChange: (n) => t({
						...e,
						dash: n.target.value
					}),
					children: [
						/* @__PURE__ */ (0, V.jsx)("option", {
							value: "solid",
							children: "Utuh"
						}),
						/* @__PURE__ */ (0, V.jsx)("option", {
							value: "dashed",
							children: "Putus"
						}),
						/* @__PURE__ */ (0, V.jsx)("option", {
							value: "dotted",
							children: "Titik"
						})
					]
				})] })]
			}),
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "style-row",
				children: [/* @__PURE__ */ (0, V.jsxs)("label", { children: ["Opasitas garis", /* @__PURE__ */ (0, V.jsx)("input", {
					type: "range",
					min: "0",
					max: "1",
					step: ".05",
					value: e.opacity,
					onChange: (n) => t({
						...e,
						opacity: Number(n.target.value)
					})
				})] }), /* @__PURE__ */ (0, V.jsxs)("label", { children: ["Opasitas isian", /* @__PURE__ */ (0, V.jsx)("input", {
					type: "range",
					min: "0",
					max: "1",
					step: ".05",
					value: e.fillOpacity,
					onChange: (n) => t({
						...e,
						fillOpacity: Number(n.target.value)
					})
				})] })]
			})
		]
	});
}
function mo({ list: e, current: t, onPick: n, onNew: r, onRename: i, onDuplicate: a, onDelete: o, onExport: s, onImport: c }) {
	let l = (0, f.useRef)(null);
	return /* @__PURE__ */ (0, V.jsxs)("div", {
		className: "panel-content",
		children: [
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "section-heading",
				children: [/* @__PURE__ */ (0, V.jsxs)("div", { children: [/* @__PURE__ */ (0, V.jsx)("h2", { children: "Workspace" }), /* @__PURE__ */ (0, V.jsx)("p", { children: "Konteks chart tersimpan" })] }), /* @__PURE__ */ (0, V.jsx)("button", {
					className: "icon-button outlined",
					title: "Workspace baru",
					"aria-label": "Workspace baru",
					onClick: r,
					children: /* @__PURE__ */ (0, V.jsx)(ve, { size: 17 })
				})]
			}),
			/* @__PURE__ */ (0, V.jsx)("div", {
				className: "workspace-list",
				children: e.map((e) => /* @__PURE__ */ (0, V.jsxs)("button", {
					className: `workspace-row ${e.id === t.id ? "selected" : ""}`,
					onClick: () => n(e.id),
					children: [
						/* @__PURE__ */ (0, V.jsx)(ce, { size: 17 }),
						/* @__PURE__ */ (0, V.jsxs)("span", { children: [/* @__PURE__ */ (0, V.jsx)("strong", { children: e.name }), /* @__PURE__ */ (0, V.jsxs)("small", { children: [
							e.symbol,
							" · ",
							e.mappings.length,
							" mapping"
						] })] }),
						e.id === t.id && /* @__PURE__ */ (0, V.jsx)(ee, { size: 16 })
					]
				}, e.id))
			}),
			/* @__PURE__ */ (0, V.jsx)("div", { className: "panel-divider" }),
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "workspace-operations",
				children: [
					/* @__PURE__ */ (0, V.jsxs)("button", {
						className: "outline",
						onClick: i,
						children: [/* @__PURE__ */ (0, V.jsx)(_e, { size: 14 }), " Ubah nama"]
					}),
					/* @__PURE__ */ (0, V.jsxs)("button", {
						className: "outline",
						onClick: a,
						children: [/* @__PURE__ */ (0, V.jsx)(T, { size: 14 }), " Duplikat"]
					}),
					/* @__PURE__ */ (0, V.jsxs)("button", {
						className: "outline danger",
						disabled: e.length <= 1,
						onClick: o,
						children: [/* @__PURE__ */ (0, V.jsx)(k, { size: 14 }), " Hapus"]
					})
				]
			}),
			/* @__PURE__ */ (0, V.jsx)("div", { className: "panel-divider" }),
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "workspace-operations",
				children: [
					/* @__PURE__ */ (0, V.jsxs)("button", {
						className: "outline",
						onClick: s,
						children: [/* @__PURE__ */ (0, V.jsx)(ie, { size: 14 }), " Ekspor workspace"]
					}),
					/* @__PURE__ */ (0, V.jsxs)("button", {
						className: "outline",
						onClick: () => l.current?.click(),
						children: [/* @__PURE__ */ (0, V.jsx)(De, { size: 14 }), " Impor workspace"]
					}),
					/* @__PURE__ */ (0, V.jsx)("input", {
						ref: l,
						type: "file",
						accept: ".json,application/json",
						hidden: !0,
						onChange: (e) => {
							let t = e.target.files?.[0];
							t && c(t), e.target.value = "";
						}
					})
				]
			})
		]
	});
}
var ho = {
	up: "Melintas naik",
	down: "Melintas turun",
	touch: "Sentuh level"
}, go = {
	active: "Aktif",
	inactive: "Nonaktif",
	triggered: "Terpicu"
}, _o = {
	active: "Feed BID terhubung",
	stale: "Feed terlambat atau terputus",
	waiting: "Menunggu tick live",
	unconfigured: "Feed live belum dikonfigurasi"
};
function vo({ level: e, zone: t, onError: n }) {
	let [r, i] = (0, f.useState)(), [a, o] = (0, f.useState)(!1), [s, c] = (0, f.useState)("all"), l = (0, f.useRef)(n);
	l.current = n;
	async function u() {
		try {
			let e = await Qa("/alerts");
			i(e);
		} catch (e) {
			l.current(e.message);
		}
	}
	(0, f.useEffect)(() => {
		u();
		let e = setInterval(u, 5e3);
		return () => clearInterval(e);
	}, []);
	async function d(e) {
		e.preventDefault();
		let t = new FormData(e.currentTarget), r = Number(t.get("level"));
		try {
			await Qa("/alerts", "POST", {
				label: String(t.get("label")).trim() || `XAUUSD ${to(r)}`,
				level: r,
				condition: t.get("condition"),
				repeat: t.get("repeat") === "on"
			}), o(!1), await u();
		} catch (e) {
			n(e.message);
		}
	}
	let p = r?.alerts.filter((e) => s === "all" || e.state === s);
	return /* @__PURE__ */ (0, V.jsxs)("div", {
		className: "panel-content",
		children: [
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "section-heading",
				children: [/* @__PURE__ */ (0, V.jsxs)("div", { children: [/* @__PURE__ */ (0, V.jsx)("h2", { children: "Alert harga" }), /* @__PURE__ */ (0, V.jsx)("p", { children: "Pengawasan level XAUUSD" })] }), /* @__PURE__ */ (0, V.jsx)("button", {
					className: "icon-button outlined",
					"aria-label": "Alert baru",
					title: "Alert baru",
					onClick: () => o(!a),
					children: /* @__PURE__ */ (0, V.jsx)(ve, { size: 17 })
				})]
			}),
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "feed-badge",
				children: [/* @__PURE__ */ (0, V.jsx)("span", { className: r?.live.state === "active" ? "status-green" : "status-amber" }), r ? _o[r.live.state] : "Memeriksa feed…"]
			}),
			a && /* @__PURE__ */ (0, V.jsxs)("form", {
				className: "form-stack alert-form",
				onSubmit: d,
				children: [
					/* @__PURE__ */ (0, V.jsxs)("label", { children: ["Nama alert", /* @__PURE__ */ (0, V.jsx)("input", {
						name: "label",
						maxLength: 100,
						placeholder: "Contoh: Zona atas"
					})] }),
					/* @__PURE__ */ (0, V.jsxs)("label", { children: ["Level harga", /* @__PURE__ */ (0, V.jsx)("input", {
						name: "level",
						type: "number",
						min: "0.001",
						max: "999999",
						step: "0.001",
						required: !0,
						defaultValue: e === void 0 ? "" : to(e)
					})] }),
					/* @__PURE__ */ (0, V.jsxs)("label", { children: ["Kondisi", /* @__PURE__ */ (0, V.jsx)("select", {
						name: "condition",
						children: Object.entries(ho).map(([e, t]) => /* @__PURE__ */ (0, V.jsx)("option", {
							value: e,
							children: t
						}, e))
					})] }),
					/* @__PURE__ */ (0, V.jsxs)("label", {
						className: "check-row",
						children: [/* @__PURE__ */ (0, V.jsx)("input", {
							type: "checkbox",
							name: "repeat"
						}), " Ulangi setelah harga kembali"]
					}),
					/* @__PURE__ */ (0, V.jsx)("button", {
						className: "primary",
						children: "Simpan alert"
					})
				]
			}),
			/* @__PURE__ */ (0, V.jsxs)("select", {
				className: "alert-filter",
				"aria-label": "Filter alert",
				value: s,
				onChange: (e) => c(e.target.value),
				children: [
					/* @__PURE__ */ (0, V.jsx)("option", {
						value: "all",
						children: "Semua alert"
					}),
					/* @__PURE__ */ (0, V.jsx)("option", {
						value: "active",
						children: "Aktif"
					}),
					/* @__PURE__ */ (0, V.jsx)("option", {
						value: "triggered",
						children: "Terpicu"
					}),
					/* @__PURE__ */ (0, V.jsx)("option", {
						value: "inactive",
						children: "Nonaktif"
					})
				]
			}),
			p?.length ? p.map((e) => /* @__PURE__ */ (0, V.jsxs)("div", {
				className: "alert-item",
				children: [
					/* @__PURE__ */ (0, V.jsxs)("div", { children: [/* @__PURE__ */ (0, V.jsx)("strong", { children: e.label }), /* @__PURE__ */ (0, V.jsxs)("small", { children: [
						to(e.level),
						" · ",
						ho[e.condition],
						" · ",
						e.repeat ? "Berulang" : "Sekali"
					] })] }),
					/* @__PURE__ */ (0, V.jsx)("button", {
						className: "status-pill",
						title: e.state === "active" ? "Nonaktifkan alert" : "Aktifkan alert",
						onClick: async () => {
							try {
								await Qa(`/alerts/${e.id}`, "PATCH", { active: e.state !== "active" }), await u();
							} catch (e) {
								n(e.message);
							}
						},
						children: go[e.state]
					}),
					/* @__PURE__ */ (0, V.jsx)("button", {
						className: "icon-button",
						title: "Hapus alert",
						"aria-label": "Hapus alert",
						onClick: async () => {
							try {
								await Qa(`/alerts/${e.id}`, "DELETE"), await u();
							} catch (e) {
								n(e.message);
							}
						},
						children: /* @__PURE__ */ (0, V.jsx)(k, { size: 14 })
					})
				]
			}, e.id)) : /* @__PURE__ */ (0, V.jsxs)("div", {
				className: "empty-drawings",
				children: [/* @__PURE__ */ (0, V.jsx)("div", {
					className: "empty-icon",
					children: /* @__PURE__ */ (0, V.jsx)(v, {
						size: 23,
						strokeWidth: 1.4
					})
				}), /* @__PURE__ */ (0, V.jsx)("strong", { children: "Belum ada alert di daftar ini" })]
			}),
			/* @__PURE__ */ (0, V.jsx)("div", { className: "panel-divider" }),
			/* @__PURE__ */ (0, V.jsx)("h3", { children: "Riwayat pemicu" }),
			r?.events.length ? r.events.map((e) => /* @__PURE__ */ (0, V.jsxs)("div", {
				className: "event-row",
				children: [/* @__PURE__ */ (0, V.jsx)("strong", { children: e.label }), /* @__PURE__ */ (0, V.jsxs)("span", { children: [
					to(e.price),
					" · ",
					no(e.tick, t)
				] })]
			}, e.id)) : /* @__PURE__ */ (0, V.jsx)("p", {
				className: "muted",
				children: "Belum ada pemicu."
			})
		]
	});
}
function yo(e = 0) {
	return (/* @__PURE__ */ new Date(Date.now() - e * 864e5)).toISOString().slice(0, 10);
}
function bo({ settings: e, status: t, onSource: n, onImport: r, onDownload: i, onResume: a, gapRanges: o }) {
	let s = (0, f.useRef)(null), [c, l] = (0, f.useState)(yo(30)), [u, d] = (0, f.useState)(yo()), p = t?.download;
	return /* @__PURE__ */ (0, V.jsxs)("div", {
		className: "form-stack data-panel",
		children: [
			/* @__PURE__ */ (0, V.jsxs)("label", { children: ["Sumber chart", /* @__PURE__ */ (0, V.jsx)("select", {
				value: e.source,
				onChange: (e) => n(e.target.value),
				children: Object.entries(Ya).map(([e, t]) => /* @__PURE__ */ (0, V.jsx)("option", {
					value: e,
					children: t
				}, e))
			})] }),
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "data-block",
				children: [
					/* @__PURE__ */ (0, V.jsxs)("h3", { children: [/* @__PURE__ */ (0, V.jsx)(re, { size: 16 }), " Unduh Dukascopy BID H1"] }),
					/* @__PURE__ */ (0, V.jsxs)("form", {
						className: "date-form",
						onSubmit: (e) => {
							e.preventDefault(), i(c, u);
						},
						children: [/* @__PURE__ */ (0, V.jsxs)("div", {
							className: "date-fields",
							children: [/* @__PURE__ */ (0, V.jsxs)("label", { children: ["Dari", /* @__PURE__ */ (0, V.jsx)("input", {
								type: "date",
								required: !0,
								max: u,
								value: c,
								onChange: (e) => l(e.target.value)
							})] }), /* @__PURE__ */ (0, V.jsxs)("label", { children: ["Sampai", /* @__PURE__ */ (0, V.jsx)("input", {
								type: "date",
								required: !0,
								min: c,
								max: yo(),
								value: u,
								onChange: (e) => d(e.target.value)
							})] })]
						}), /* @__PURE__ */ (0, V.jsx)("button", {
							className: "primary",
							disabled: p?.state === "running",
							children: p?.state === "running" ? "Mengunduh…" : "Unduh arsip"
						})]
					}),
					p && /* @__PURE__ */ (0, V.jsxs)("div", {
						className: "job-info",
						role: "status",
						children: [
							/* @__PURE__ */ (0, V.jsx)("progress", {
								value: Math.min(Math.max(p.cursor - p.start, 0), p.end - p.start),
								max: p.end - p.start
							}),
							/* @__PURE__ */ (0, V.jsx)("p", { children: p.message }),
							p.state === "paused" && /* @__PURE__ */ (0, V.jsx)("button", {
								className: "outline",
								onClick: a,
								disabled: !!p.retry_at && p.retry_at > Date.now() / 1e3,
								children: p.retry_at && p.retry_at > Date.now() / 1e3 ? `Lanjut setelah ${no(p.retry_at, e.zone)}` : "Lanjutkan unduhan"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "data-block",
				children: [
					/* @__PURE__ */ (0, V.jsxs)("h3", { children: [/* @__PURE__ */ (0, V.jsx)(x, { size: 16 }), " Impor CSV H1"] }),
					/* @__PURE__ */ (0, V.jsx)("p", {
						className: "muted",
						children: "Kolom timestamp, open, high, low, close. Timestamp memakai UTC atau offset eksplisit."
					}),
					/* @__PURE__ */ (0, V.jsx)("input", {
						type: "file",
						accept: ".csv,text/csv",
						ref: s,
						hidden: !0,
						onChange: (e) => {
							let t = e.target.files?.[0];
							t && r(t), e.target.value = "";
						}
					}),
					/* @__PURE__ */ (0, V.jsx)("button", {
						className: "outline",
						onClick: () => s.current?.click(),
						children: "Pilih file CSV"
					})
				]
			}),
			!!o.length && /* @__PURE__ */ (0, V.jsxs)("div", {
				className: "data-block",
				children: [/* @__PURE__ */ (0, V.jsxs)("h3", { children: [
					/* @__PURE__ */ (0, V.jsx)(w, { size: 16 }),
					" ",
					o.length,
					" rentang H1 belum lengkap"
				] }), /* @__PURE__ */ (0, V.jsx)("div", {
					className: "gap-list",
					children: o.map(([t, n]) => /* @__PURE__ */ (0, V.jsxs)("span", { children: [
						no(t, e.zone),
						" → ",
						no(n, e.zone)
					] }, t))
				})]
			})
		]
	});
}
function xo({ style: e, onApply: t, onError: n }) {
	let [r, i] = (0, f.useState)([]), [a, o] = (0, f.useState)("");
	return (0, f.useEffect)(() => {
		Qa("/templates").then(i).catch((e) => n(e.message));
	}, []), /* @__PURE__ */ (0, V.jsxs)("div", {
		className: "form-stack",
		children: [
			/* @__PURE__ */ (0, V.jsxs)("form", {
				className: "form-stack",
				onSubmit: async (t) => {
					if (t.preventDefault(), a.trim()) try {
						let t = await Qa("/templates", "POST", {
							name: a,
							style: e
						});
						i([...r, t]), o("");
					} catch (e) {
						n(e.message);
					}
				},
				children: [/* @__PURE__ */ (0, V.jsxs)("label", { children: ["Nama template", /* @__PURE__ */ (0, V.jsx)("input", {
					value: a,
					onChange: (e) => o(e.target.value),
					required: !0,
					maxLength: 100
				})] }), /* @__PURE__ */ (0, V.jsx)("button", {
					className: "primary",
					children: "Simpan gaya saat ini"
				})]
			}),
			!r.length && /* @__PURE__ */ (0, V.jsx)("p", {
				className: "muted",
				children: "Belum ada template tersimpan."
			}),
			r.map((e) => /* @__PURE__ */ (0, V.jsxs)("div", {
				className: "template-row",
				children: [
					/* @__PURE__ */ (0, V.jsx)("i", { style: { backgroundColor: e.style.color } }),
					/* @__PURE__ */ (0, V.jsx)("span", { children: e.name }),
					/* @__PURE__ */ (0, V.jsx)("button", {
						className: "outline",
						onClick: () => t(e.style),
						children: "Terapkan"
					}),
					/* @__PURE__ */ (0, V.jsx)("button", {
						className: "icon-button",
						title: "Hapus template",
						"aria-label": "Hapus template",
						onClick: async () => {
							try {
								await Qa(`/templates/${e.id}`, "DELETE"), i(r.filter((t) => t.id !== e.id));
							} catch (e) {
								n(e.message);
							}
						},
						children: /* @__PURE__ */ (0, V.jsx)(k, { size: 15 })
					})
				]
			}, e.id))
		]
	});
}
// src/hooks.ts
var So = {
	bars: [],
	gaps: [],
	older: null,
	first: null,
	last: null
};
function Co(e, t) {
	let n = e?.frame ?? "1h", r = e?.settings.source ?? "demo", i = e?.settings.normalize ?? !0, a = e ? `${e.id}:${r}:${n}:${i}` : "", o = `/candles?source=${r}&frame=${n}&normalize=${i}`, [s, c] = (0, f.useState)({
		key: "",
		page: So,
		loading: !1,
		error: ""
	}), l = (0, f.useRef)(0), u = (0, f.useRef)(!1), d = (0, f.useRef)(void 0);
	d.current = e?.view[`${r}:${n}`]?.[0], (0, f.useEffect)(() => {
		if (!a) return;
		let e = ++l.current;
		u.current = !0, c((e) => ({
			key: a,
			page: e.key === a ? e.page : So,
			loading: !0,
			error: ""
		}));
		let t = d.current === void 0 ? "" : `&anchor=${d.current}`;
		return Qa(o + t).then((t) => {
			e === l.current && c({
				key: a,
				page: t,
				loading: !1,
				error: ""
			});
		}).catch((t) => {
			e === l.current && c((e) => ({
				...e,
				loading: !1,
				error: t.message
			}));
		}).finally(() => {
			e === l.current && (u.current = !1);
		}), () => {
			l.current++, u.current = !1;
		};
	}, [
		a,
		o,
		t
	]);
	function p() {
		let e = s.key === a ? s.page.older : null;
		if (e === null || u.current) return;
		let t = l.current;
		u.current = !0, Qa(`${o}&before=${e}`).then((e) => {
			t === l.current && c((t) => ({
				key: a,
				loading: !1,
				error: "",
				page: {
					...t.page,
					older: e.older,
					gaps: [...e.gaps, ...t.page.gaps],
					bars: [...e.bars.filter((e) => e.time < (t.page.bars[0]?.time ?? 1e400)), ...t.page.bars]
				}
			}));
		}).catch((e) => {
			t === l.current && c((t) => ({
				...t,
				error: e.message
			}));
		}).finally(() => {
			t === l.current && (u.current = !1);
		});
	}
	return {
		page: s.key === a ? s.page : So,
		error: s.error,
		loading: s.key !== a || s.loading,
		earlier: p,
		key: a
	};
}
function wo(e) {
	let [t, n] = (0, f.useState)(), [r, i] = (0, f.useState)(!0), a = (0, f.useRef)(void 0), o = (0, f.useRef)(void 0), s = (0, f.useRef)(e);
	s.current = e;
	async function c() {
		try {
			let e = await Qa("/status"), t = e.download, r = t ? `${t.start}/${t.end}/${t.state}/${t.cursor}` : void 0, c = e.history, l = c ? `${c.last}/${c.revision}` : void 0;
			(r !== a.current && t && t.state !== "running" || o.current !== void 0 && l !== o.current) && s.current(), a.current = r, o.current = l, n(e), i(!0);
		} catch {
			i(!1);
		}
	}
	return (0, f.useEffect)(() => {
		c();
		let e = setInterval(c, 3500);
		return () => clearInterval(e);
	}, []), {
		status: t,
		online: r,
		poll: c
	};
}
function To() {
	let [e, t] = (0, f.useState)([]), [n, r] = (0, f.useState)(() => localStorage.getItem("aurum:last") ?? ""), [i, a] = (0, f.useState)(""), [o, s] = (0, f.useState)(!1), c = (0, f.useRef)([]), l = (0, f.useRef)(Promise.resolve()), u = (0, f.useRef)(0), d = (0, f.useRef)(/* @__PURE__ */ new Map());
	function p(e) {
		c.current = e, t(e);
	}
	function m(e) {
		r(e), localStorage.setItem("aurum:last", e);
	}
	async function h() {
		try {
			let e = await Qa("/workspaces");
			p(e), !e.some((e) => e.id === n) && e[0] && m(e[0].id), a("");
		} catch (e) {
			a(e.message);
		}
	}
	(0, f.useEffect)(() => {
		h();
	}, []);
	function g(e) {
		return u.current++, s(!0), l.current = l.current.then(async () => {
			try {
				await Qa(`/workspaces/${e.id}`, "PUT", e), d.current.delete(e.id), d.current.size || a("");
			} catch (t) {
				d.current.set(e.id, e), a(t.message);
			} finally {
				u.current--, u.current || s(!1);
			}
		}), l.current;
	}
	function _(e, t) {
		let n = c.current.find((t) => t.id === e);
		if (!n) return;
		let r = t(n);
		n !== r && (p(c.current.map((t) => t.id === e ? r : t)), g(r));
	}
	async function v(e) {
		let t = await Qa("/workspaces", "POST", e);
		p([...c.current, t]), m(t.id);
	}
	async function y(e) {
		await l.current, await Qa(`/workspaces/${e.id}`, "DELETE"), d.current.delete(e.id), d.current.size || a("");
		let t = c.current.filter((t) => t.id !== e.id);
		p(t), n === e.id && m(t[0].id);
	}
	return (0, f.useEffect)(() => {
		function e(e) {
			(u.current || d.current.size) && (e.preventDefault(), e.returnValue = "");
		}
		return window.addEventListener("beforeunload", e), () => window.removeEventListener("beforeunload", e);
	}, []), {
		workspaces: e,
		workspace: e.find((e) => e.id === n) ?? e[0],
		pick: m,
		edit: _,
		create: v,
		remove: y,
		saving: o,
		error: i,
		retry: () => c.current.length ? d.current.forEach((e) => {
			g(e);
		}) : void h()
	};
}
// src/App.tsx
var Eo = [
	{
		id: "cursor",
		icon: E,
		label: "Kursor"
	},
	{
		id: "trend",
		icon: b
	},
	{
		id: "ray",
		icon: _
	},
	{
		id: "horizontal",
		icon: de
	},
	{
		id: "horizontalRay",
		icon: pe
	},
	{
		id: "vertical",
		icon: g
	},
	{
		id: "rectangle",
		icon: O
	},
	{
		id: "brush",
		icon: _e
	},
	{
		id: "text",
		icon: Te
	},
	{
		id: "fib",
		icon: be
	},
	{
		id: "priceRange",
		icon: me
	},
	{
		id: "dateRange",
		icon: y
	},
	{
		id: "long",
		icon: we
	},
	{
		id: "short",
		icon: Ce
	}
];
function Do() {
	let e = To(), t = e.workspace, [n, r] = (0, f.useState)("cursor"), [i, a] = (0, f.useState)("mapping"), [o, s] = (0, f.useState)(() => window.innerWidth > 820), [c, l] = (0, f.useState)(null), [u, d] = (0, f.useState)(!1), [p, m] = (0, f.useState)(), [g, _] = (0, f.useState)(), [y, x] = (0, f.useState)(), [w, T] = (0, f.useState)(""), [E, ie] = (0, f.useState)(""), [le, ue] = (0, f.useState)(0), [de, fe] = (0, f.useState)(Xa), pe = (0, f.useRef)(/* @__PURE__ */ new Map()), me = (0, f.useRef)(void 0), _e = (0, f.useRef)(/* @__PURE__ */ new Set()), ve = (0, f.useRef)(void 0), D = Co(t, le), be = wo(() => ue((e) => e + 1)), O = t?.mappings.find((e) => e.id === t.activeMapping) ?? t?.mappings[0], k = u ? void 0 : O?.drawings.find((e) => e.id === c), Ce = t ? pe.current.get(t.id) : void 0;
	(0, f.useEffect)(() => {
		me.current !== t?.id && (me.current = t?.id, d(!1), l(null), r("cursor"));
	}, [t?.id]), (0, f.useEffect)(() => {
		if (!w) return;
		let e = setTimeout(() => T(""), 4500);
		return () => clearTimeout(e);
	}, [w]), (0, f.useEffect)(() => {
		let e = async () => {
			try {
				let e = (await Qa("/alerts")).events[0];
				e && ve.current !== void 0 && e.id > ve.current && T(`Alert terpicu · ${e.label} · ${to(e.price)}`), ve.current = e?.id ?? 0;
			} catch {}
		};
		e();
		let t = setInterval(e, 5e3);
		return () => clearInterval(t);
	}, []);
	function we(n) {
		t && e.edit(t.id, (e) => ({
			...e,
			settings: {
				...e.settings,
				...n
			}
		}));
	}
	function Te(n) {
		t && e.edit(t.id, (e) => {
			let t = pe.current.get(e.id) ?? {
				undo: [],
				redo: []
			};
			return t.undo.push({
				mappings: e.mappings,
				activeMapping: e.activeMapping
			}), t.undo.length > 75 && t.undo.shift(), t.redo = [], pe.current.set(e.id, t), {
				...e,
				...n(e)
			};
		});
	}
	function De(n) {
		if (!t || !Ce) return;
		let r = Ce[n].pop();
		r && (e.edit(t.id, (e) => (Ce[n === "undo" ? "redo" : "undo"].push({
			mappings: e.mappings,
			activeMapping: e.activeMapping
		}), {
			...e,
			...r
		})), d(!1), l(null));
	}
	function Oe(e) {
		O && Te((t) => ({
			mappings: t.mappings.map((t) => t.id === O.id ? e(t) : t),
			activeMapping: O.id
		}));
	}
	function j(e) {
		Oe((t) => ({
			...t,
			drawings: t.drawings.map((t) => t.id === e.id ? e : t)
		}));
	}
	function ke(e) {
		Oe((t) => ({
			...t,
			drawings: t.drawings.filter((t) => t.id !== e)
		})), c === e && l(null);
	}
	function Ae(e, t) {
		t ? (u || !O ? (Te((t) => {
			let n = $a(u ? `Mapping bersih ${t.mappings.length + 1}` : "Mapping utama");
			return {
				mappings: [...t.mappings, {
					...n,
					drawings: [e]
				}],
				activeMapping: n.id
			};
		}), d(!1), T("Drawing tersimpan di mapping baru.")) : Oe((t) => ({
			...t,
			hidden: !1,
			drawings: [...t.drawings, e]
		})), l(e.id), r("cursor"), e.type === "text" && (a("mapping"), s(!0))) : j(e);
	}
	function je() {
		k && Ae({
			...k,
			id: crypto.randomUUID(),
			name: `${k.name.slice(0, 90)} · salin`,
			points: k.points.map((e) => ({
				time: e.time,
				price: e.price + .25
			})),
			locked: !1
		}, !0);
	}
	function Me(n) {
		t && (e.edit(t.id, (e) => ({
			...e,
			activeMapping: n
		})), l(null), d(!1), r("cursor"));
	}
	function Ne() {
		_({
			title: "Mapping baru",
			initial: "",
			label: "Buat mapping",
			run: (e) => {
				let t = $a(e);
				Te((e) => ({
					mappings: [...e.mappings, t],
					activeMapping: t.id
				})), l(null), d(!1);
			}
		});
	}
	function Pe() {
		d((e) => !e), l(null), r("cursor");
	}
	function Fe(e) {
		a(e), s(!0);
	}
	function Ie() {
		_({
			title: "Workspace baru",
			initial: "",
			label: "Buat workspace",
			run: (t) => e.create(eo(t))
		});
	}
	function Le(e) {
		return ie(""), Promise.resolve().then(e).catch((e) => ie(e.message));
	}
	function Re(e) {
		let t = new Blob([JSON.stringify({
			version: 1,
			workspace: e
		}, null, 2)], { type: "application/json" }), n = URL.createObjectURL(t), r = document.createElement("a");
		r.href = n, r.download = `rangea-${e.name.replace(/[^\p{L}\p{N}]+/gu, "-").slice(0, 80)}.json`, r.click(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
	}
	function ze(t) {
		Le(async () => {
			if (t.size > 8e6) throw Error("Ukuran cadangan workspace maksimal 8 MB.");
			let n = JSON.parse(await t.text()), r = n?.workspace;
			if (n?.version !== 1 || typeof r?.name != "string" || !Array.isArray(r.mappings)) throw Error("Pilih file cadangan workspace Rangea.");
			let i = e.workspaces.some((e) => e.name === r.name) ? `${r.name.slice(0, 90)} · impor` : r.name;
			await e.create({
				...r,
				id: crypto.randomUUID(),
				name: i
			}), T("Workspace diimpor beserta mapping.");
		});
	}
	(0, f.useEffect)(() => {
		function e(e) {
			let t = e.composedPath()[0];
			e.defaultPrevented || t instanceof Element && t.closest("input,textarea,select,dialog,[contenteditable]") || (e.key === "Escape" && (r("cursor"), l(null)), e.key === "Delete" && k && ke(k.id), (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && (e.preventDefault(), De(e.shiftKey ? "redo" : "undo")), (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y" && (e.preventDefault(), De("redo")));
		}
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	});
	function Be() {
		if (D.page.older !== null) {
			D.earlier();
			return;
		}
		let e = D.page.first;
		if (!t || t.settings.source !== "dukascopy" || !e || _e.current.has(e) || be.status?.download?.state === "running") return;
		_e.current.add(e);
		let n = /* @__PURE__ */ new Date(e * 1e3);
		n.setUTCDate(0);
		let r = new Date(n);
		r.setUTCDate(5), Qa(`/download?start=${r.toISOString().slice(0, 10)}&end=${n.toISOString().slice(0, 10)}`, "POST").then(be.poll).catch(() => _e.current.delete(e));
	}
	function Ve(n) {
		if (!t || n[0] >= n[1]) return;
		let r = `${t.settings.source}:${t.frame}`;
		e.edit(t.id, (e) => {
			let t = e.view[r];
			return t?.[0] === n[0] && t[1] === n[1] ? e : {
				...e,
				view: {
					...e.view,
					[r]: n
				}
			};
		});
	}
	if (!t) return /* @__PURE__ */ (0, V.jsxs)("main", {
		className: "boot",
		children: [
			/* @__PURE__ */ (0, V.jsx)("div", {
				className: "brand-mark",
				children: /* @__PURE__ */ (0, V.jsx)(h, { size: 22 })
			}),
			/* @__PURE__ */ (0, V.jsx)("h1", { children: "Rangea" }),
			/* @__PURE__ */ (0, V.jsx)("p", { children: e.error || "Membuka workspace…" }),
			e.error && /* @__PURE__ */ (0, V.jsx)("button", {
				className: "primary",
				onClick: e.retry,
				children: "Coba lagi"
			})
		]
	});
	let { settings: M, frame: He } = t, N = D.page.bars.at(-1), Ue = D.page.bars.at(-2), P = N && Ue ? N.close - Ue.close : void 0, F = P === void 0 || P >= 0, I = be.status?.download, We = be.status?.history?.issue, Ge = !u && !O?.hidden ? O?.drawings ?? [] : [], Ke = e.error ? "Gagal menyimpan" : e.saving ? "Menyimpan…" : "Tersimpan", qe = {
		"Asia/Jakarta": "WIB",
		"America/New_York": "New York",
		UTC: "UTC"
	}[M.zone], Je = [
		{
			id: "mapping",
			name: "Mapping",
			icon: ce
		},
		{
			id: "workspaces",
			name: "Workspace",
			icon: se
		},
		{
			id: "alerts",
			name: "Alert",
			icon: v
		}
	], Ye;
	return p === "data" && (Ye = /* @__PURE__ */ (0, V.jsxs)(lo, {
		title: "Sumber dan cakupan data",
		onClose: () => m(void 0),
		children: [/* @__PURE__ */ (0, V.jsx)(bo, {
			settings: M,
			status: be.status,
			gapRanges: D.page.gaps,
			onSource: (e) => we({ source: e }),
			onImport: (e) => void Le(async () => {
				let t = await Qa("/import", "POST", e);
				we({ source: "csv" }), ue((e) => e + 1), T(`${t.count} candle H1 diimpor.`), m(void 0);
			}),
			onDownload: (e, t) => void Le(async () => {
				await Qa(`/download?start=${e}&end=${t}`, "POST"), we({ source: "dukascopy" }), await be.poll();
			}),
			onResume: () => void Le(async () => {
				await Qa("/download?resume=true", "POST"), await be.poll();
			})
		}), E && /* @__PURE__ */ (0, V.jsx)("p", {
			className: "error-text",
			role: "alert",
			children: E
		})]
	})), p === "settings" && (Ye = /* @__PURE__ */ (0, V.jsx)(lo, {
		title: "Pengaturan chart",
		onClose: () => m(void 0),
		children: /* @__PURE__ */ (0, V.jsxs)("div", {
			className: "form-stack",
			children: [
				/* @__PURE__ */ (0, V.jsxs)("label", { children: ["Zona waktu", /* @__PURE__ */ (0, V.jsxs)("select", {
					value: M.zone,
					onChange: (e) => we({ zone: e.target.value }),
					children: [
						/* @__PURE__ */ (0, V.jsx)("option", { children: "Asia/Jakarta" }),
						/* @__PURE__ */ (0, V.jsx)("option", { children: "America/New_York" }),
						/* @__PURE__ */ (0, V.jsx)("option", { children: "UTC" })
					]
				})] }),
				/* @__PURE__ */ (0, V.jsxs)("label", {
					className: "check-row",
					children: [/* @__PURE__ */ (0, V.jsx)("input", {
						type: "checkbox",
						checked: M.normalize,
						onChange: (e) => we({ normalize: e.target.checked })
					}), " Normalisasi open Daily, Weekly, dan Monthly"]
				}),
				/* @__PURE__ */ (0, V.jsxs)("label", {
					className: "check-row",
					children: [/* @__PURE__ */ (0, V.jsx)("input", {
						type: "checkbox",
						checked: M.grid,
						onChange: (e) => we({ grid: e.target.checked })
					}), " Tampilkan grid chart"]
				})
			]
		})
	})), p === "templates" && (Ye = /* @__PURE__ */ (0, V.jsx)(lo, {
		title: "Template gaya",
		onClose: () => m(void 0),
		children: /* @__PURE__ */ (0, V.jsx)(xo, {
			style: k?.style ?? de,
			onError: ie,
			onApply: (e) => {
				k ? j({
					...k,
					style: e
				}) : fe(e), T("Template gaya diterapkan."), m(void 0);
			}
		})
	})), p === "newStyle" && (Ye = /* @__PURE__ */ (0, V.jsxs)(lo, {
		title: "Gaya drawing baru",
		onClose: () => m(void 0),
		children: [/* @__PURE__ */ (0, V.jsx)(po, {
			style: de,
			onStyle: fe
		}), /* @__PURE__ */ (0, V.jsx)("button", {
			className: "outline wide",
			onClick: () => m("templates"),
			children: "Template gaya"
		})]
	})), g && (Ye = /* @__PURE__ */ (0, V.jsxs)(lo, {
		title: g.title,
		onClose: () => _(void 0),
		children: [/* @__PURE__ */ (0, V.jsx)(uo, {
			initial: g.initial,
			label: g.label,
			onSave: (e) => void Le(async () => {
				await g.run(e), _(void 0);
			})
		}), E && /* @__PURE__ */ (0, V.jsx)("p", {
			className: "error-text",
			role: "alert",
			children: E
		})]
	})), y && (Ye = /* @__PURE__ */ (0, V.jsxs)(lo, {
		title: y.title,
		onClose: () => x(void 0),
		children: [
			/* @__PURE__ */ (0, V.jsx)("p", {
				className: "muted",
				children: y.copy
			}),
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "confirm-row",
				children: [/* @__PURE__ */ (0, V.jsx)("button", {
					className: "outline",
					onClick: () => x(void 0),
					children: "Batal"
				}), /* @__PURE__ */ (0, V.jsx)("button", {
					className: "danger-button",
					onClick: () => void Le(async () => {
						await y.run(), x(void 0);
					}),
					children: "Hapus"
				})]
			}),
			E && /* @__PURE__ */ (0, V.jsx)("p", {
				className: "error-text",
				role: "alert",
				children: E
			})
		]
	})), /* @__PURE__ */ (0, V.jsxs)("div", {
		className: "app",
		children: [
			/* @__PURE__ */ (0, V.jsxs)("header", {
				className: "masthead",
				children: [
					/* @__PURE__ */ (0, V.jsxs)("div", {
						className: "brand",
						children: [/* @__PURE__ */ (0, V.jsx)("div", {
							className: "brand-mark",
							children: /* @__PURE__ */ (0, V.jsx)(h, {
								size: 20,
								strokeWidth: 2.2
							})
						}), /* @__PURE__ */ (0, V.jsx)("span", { children: "Rangea" })]
					}),
					/* @__PURE__ */ (0, V.jsx)("span", { className: "header-separator" }),
					/* @__PURE__ */ (0, V.jsxs)("button", {
						className: "workspace-picker",
						title: "Kelola workspace",
						onClick: () => Fe("workspaces"),
						children: [
							/* @__PURE__ */ (0, V.jsx)(se, { size: 16 }),
							/* @__PURE__ */ (0, V.jsx)("span", { children: t.name }),
							/* @__PURE__ */ (0, V.jsx)(C, { size: 13 })
						]
					}),
					/* @__PURE__ */ (0, V.jsxs)("div", {
						className: "header-right",
						children: [
							/* @__PURE__ */ (0, V.jsxs)("button", {
								className: "save-status",
								disabled: !e.error,
								onClick: e.retry,
								children: [e.error ? /* @__PURE__ */ (0, V.jsx)(ne, { size: 14 }) : /* @__PURE__ */ (0, V.jsx)(ee, { size: 15 }), Ke]
							}),
							/* @__PURE__ */ (0, V.jsxs)("button", {
								className: "outline header-data",
								"aria-label": "Kelola data",
								onClick: () => {
									ie(""), m("data");
								},
								children: [/* @__PURE__ */ (0, V.jsx)(re, { size: 15 }), /* @__PURE__ */ (0, V.jsx)("span", { children: "Kelola data" })]
							}),
							/* @__PURE__ */ (0, V.jsx)("button", {
								className: "icon-button top-settings",
								title: "Pengaturan chart",
								"aria-label": "Pengaturan chart",
								onClick: () => m("settings"),
								children: /* @__PURE__ */ (0, V.jsx)(xe, { size: 18 })
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: "chart-toolbar",
				children: [
					/* @__PURE__ */ (0, V.jsxs)("div", {
						className: "symbol-chip",
						children: [
							/* @__PURE__ */ (0, V.jsxs)("div", {
								className: "gold-icon",
								children: [
									/* @__PURE__ */ (0, V.jsx)("span", {}),
									/* @__PURE__ */ (0, V.jsx)("span", {}),
									/* @__PURE__ */ (0, V.jsx)("span", {})
								]
							}),
							/* @__PURE__ */ (0, V.jsx)("strong", { children: "XAUUSD" }),
							/* @__PURE__ */ (0, V.jsx)("span", {
								className: "symbol-currency",
								children: "BID"
							})
						]
					}),
					/* @__PURE__ */ (0, V.jsx)("span", { className: "header-separator" }),
					/* @__PURE__ */ (0, V.jsx)("div", {
						className: "timeframes",
						"aria-label": "Timeframe",
						children: Object.entries(Ja).map(([n, r]) => /* @__PURE__ */ (0, V.jsx)("button", {
							"aria-pressed": n === He,
							className: n === He ? "active" : "",
							onClick: () => e.edit(t.id, (e) => ({
								...e,
								frame: n
							})),
							children: r
						}, n))
					}),
					/* @__PURE__ */ (0, V.jsx)("span", { className: "header-separator" }),
					/* @__PURE__ */ (0, V.jsxs)("div", {
						className: "history-buttons",
						children: [/* @__PURE__ */ (0, V.jsx)("button", {
							className: "icon-button",
							title: "Urungkan (Ctrl+Z)",
							"aria-label": "Urungkan",
							disabled: !Ce?.undo.length,
							onClick: () => De("undo"),
							children: /* @__PURE__ */ (0, V.jsx)(Ee, { size: 17 })
						}), /* @__PURE__ */ (0, V.jsx)("button", {
							className: "icon-button",
							title: "Ulangi (Ctrl+Shift+Z)",
							"aria-label": "Ulangi",
							disabled: !Ce?.redo.length,
							onClick: () => De("redo"),
							children: /* @__PURE__ */ (0, V.jsx)(ye, { size: 17 })
						})]
					}),
					/* @__PURE__ */ (0, V.jsxs)("div", {
						className: "toolbar-right",
						children: [
							/* @__PURE__ */ (0, V.jsxs)("button", {
								className: `outline clean-button ${u ? "active-outline" : ""}`,
								"aria-label": "Clean view",
								"aria-pressed": u,
								onClick: Pe,
								children: [u ? /* @__PURE__ */ (0, V.jsx)(ae, { size: 15 }) : /* @__PURE__ */ (0, V.jsx)(oe, { size: 15 }), /* @__PURE__ */ (0, V.jsx)("span", { children: "Clean view" })]
							}),
							/* @__PURE__ */ (0, V.jsxs)("button", {
								className: "outline toolbar-alert",
								"aria-label": "Alert",
								onClick: () => Fe("alerts"),
								children: [/* @__PURE__ */ (0, V.jsx)(v, { size: 15 }), /* @__PURE__ */ (0, V.jsx)("span", { children: "Alert" })]
							}),
							/* @__PURE__ */ (0, V.jsx)("button", {
								className: "icon-button",
								title: o ? "Tutup panel" : "Buka panel",
								"aria-label": o ? "Tutup panel" : "Buka panel",
								onClick: () => s(!o),
								children: o ? /* @__PURE__ */ (0, V.jsx)(he, { size: 19 }) : /* @__PURE__ */ (0, V.jsx)(ge, { size: 19 })
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, V.jsxs)("div", {
				className: `workbench ${o ? "has-panel" : ""}`,
				children: [
					/* @__PURE__ */ (0, V.jsxs)("nav", {
						className: "drawing-toolbar",
						"aria-label": "Alat drawing",
						children: [Eo.map(({ id: e, icon: t, ...i }, a) => /* @__PURE__ */ (0, V.jsx)("div", {
							className: `tool-slot ${[
								1,
								6,
								10,
								12
							].includes(a) ? "tool-separator" : ""}`,
							children: /* @__PURE__ */ (0, V.jsx)("button", {
								className: `tool-button ${n === e ? "active" : ""}`,
								title: "label" in i ? i.label : Za[e],
								"aria-label": "label" in i ? i.label : Za[e],
								"aria-pressed": n === e,
								onClick: () => r(n === e ? "cursor" : e),
								children: /* @__PURE__ */ (0, V.jsx)(t, {
									size: 18,
									strokeWidth: 1.65
								})
							})
						}, e)), /* @__PURE__ */ (0, V.jsx)("button", {
							className: "tool-button style-tool",
							title: "Gaya drawing baru",
							"aria-label": "Gaya drawing baru",
							onClick: () => m("newStyle"),
							children: /* @__PURE__ */ (0, V.jsx)(Se, { size: 17 })
						})]
					}),
					/* @__PURE__ */ (0, V.jsxs)("main", {
						className: "chart-area",
						children: [
							/* @__PURE__ */ (0, V.jsxs)("div", {
								className: "instrument",
								children: [/* @__PURE__ */ (0, V.jsxs)("div", { children: [/* @__PURE__ */ (0, V.jsxs)("div", {
									className: "instrument-title",
									children: [/* @__PURE__ */ (0, V.jsx)("h1", { children: "XAUUSD" }), /* @__PURE__ */ (0, V.jsxs)("button", {
										className: `source-badge ${M.source === "demo" ? "demo" : ""}`,
										onClick: () => m("data"),
										children: [
											/* @__PURE__ */ (0, V.jsx)("span", {}),
											Ya[M.source],
											/* @__PURE__ */ (0, V.jsx)(S, { size: 12 })
										]
									})]
								}), /* @__PURE__ */ (0, V.jsx)("p", { children: "Gold / US Dollar" })] }), /* @__PURE__ */ (0, V.jsxs)("div", {
									className: "metric",
									children: [
										/* @__PURE__ */ (0, V.jsx)("strong", { children: N ? to(N.close) : "—" }),
										/* @__PURE__ */ (0, V.jsx)("span", { children: "USD" }),
										P !== void 0 && Ue && /* @__PURE__ */ (0, V.jsxs)("small", {
											className: F ? "up" : "down",
											children: [
												F ? "+" : "",
												P.toFixed(3),
												" (",
												F ? "+" : "",
												(P / Ue.close * 100).toFixed(2),
												"%)"
											]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, V.jsxs)("div", {
								className: "chart-card",
								children: [/* @__PURE__ */ (0, V.jsx)(co, {
									bars: D.page.bars,
									frame: He,
									settings: M,
									chartKey: D.key,
									savedView: t.view[`${M.source}:${He}`],
									tool: n,
									style: de,
									drawings: Ge,
									selected: c,
									onSelect: l,
									onCommit: Ae,
									onView: Ve,
									onEarlier: Be
								}), !N && /* @__PURE__ */ (0, V.jsxs)("div", {
									className: "chart-empty",
									children: [
										/* @__PURE__ */ (0, V.jsx)("div", {
											className: "empty-icon",
											children: /* @__PURE__ */ (0, V.jsx)(b, { size: 26 })
										}),
										/* @__PURE__ */ (0, V.jsx)("strong", { children: D.loading ? "Memuat candle…" : "Belum ada candle" }),
										!D.loading && /* @__PURE__ */ (0, V.jsxs)(V.Fragment, { children: [/* @__PURE__ */ (0, V.jsx)("p", { children: D.error || (M.source === "dukascopy" ? We || "Rangea sedang mengambil data historis Dukascopy BID secara otomatis." : "Impor file CSV H1.") }), /* @__PURE__ */ (0, V.jsxs)("button", {
											className: "outline",
											onClick: () => m("data"),
											children: [/* @__PURE__ */ (0, V.jsx)(re, { size: 15 }), " Kelola data"]
										})] })
									]
								})]
							}),
							/* @__PURE__ */ (0, V.jsxs)("div", {
								className: "chart-footer",
								children: [/* @__PURE__ */ (0, V.jsxs)("div", {
									className: "chart-footer-left",
									children: [
										/* @__PURE__ */ (0, V.jsxs)("span", { children: [/* @__PURE__ */ (0, V.jsx)("span", { className: be.online ? M.source === "demo" ? "status-violet" : "status-green" : "status-amber" }), be.online ? M.source === "demo" ? "Demo · sintetis" : "Historical" : "Backend terputus"] }),
										D.page.last !== null && M.source !== "demo" && /* @__PURE__ */ (0, V.jsxs)("span", {
											className: "last-update",
											children: ["Data terakhir ", no(D.page.last, M.zone)]
										}),
										M.source === "dukascopy" && We && /* @__PURE__ */ (0, V.jsx)("span", {
											className: "chart-warn",
											title: We,
											children: "Data terbaru belum tersedia"
										}),
										M.normalize && !["1h", "4h"].includes(He) && /* @__PURE__ */ (0, V.jsx)("span", {
											className: "chart-note",
											children: "Open sesi diolah"
										}),
										D.page.gaps.length > 0 && /* @__PURE__ */ (0, V.jsxs)("button", {
											className: "warn-link",
											onClick: () => m("data"),
											children: [D.page.gaps.length, " rentang gap"]
										}),
										M.source === "dukascopy" && I && I.state !== "done" && /* @__PURE__ */ (0, V.jsx)("button", {
											className: "warn-link",
											onClick: () => m("data"),
											children: I.state === "paused" ? "Unduhan terjeda" : "Mengunduh arsip…"
										})
									]
								}), /* @__PURE__ */ (0, V.jsxs)("button", {
									className: "timezone-button",
									title: "Zona waktu chart",
									onClick: () => m("settings"),
									children: [qe, /* @__PURE__ */ (0, V.jsx)(S, { size: 12 })]
								})]
							})
						]
					}),
					o && /* @__PURE__ */ (0, V.jsxs)("aside", {
						className: "side-panel",
						children: [
							/* @__PURE__ */ (0, V.jsx)("div", {
								className: "panel-tabs",
								role: "tablist",
								"aria-label": "Panel kanan",
								children: Je.map(({ id: e, name: t, icon: n }) => /* @__PURE__ */ (0, V.jsxs)("button", {
									role: "tab",
									"aria-selected": e === i,
									className: e === i ? "active" : "",
									onClick: () => a(e),
									children: [/* @__PURE__ */ (0, V.jsx)(n, { size: 14 }), t]
								}, e))
							}),
							/* @__PURE__ */ (0, V.jsxs)("div", {
								className: "panel-scroll",
								children: [
									i === "mapping" && /* @__PURE__ */ (0, V.jsx)(fo, {
										workspace: t,
										mapping: O,
										selected: k,
										clean: u,
										onSelectMapping: Me,
										onNewMapping: Ne,
										onClean: Pe,
										onChoose: l,
										onChange: j,
										onDelete: ke,
										onDuplicate: je,
										onHideAll: () => Oe((e) => ({
											...e,
											hidden: !e.hidden
										})),
										onRenameMapping: () => O && _({
											title: "Ubah nama mapping",
											initial: O.name,
											label: "Simpan",
											run: (e) => Oe((t) => ({
												...t,
												name: e
											}))
										}),
										onDeleteMapping: () => O && x({
											title: "Hapus mapping?",
											copy: `Objek di ${O.name} akan ikut dihapus. Anda dapat mengurungkan tindakan ini dalam sesi ini.`,
											run: () => {
												Te((e) => {
													let t = e.mappings.filter((e) => e.id !== O.id);
													return {
														mappings: t,
														activeMapping: t[0]?.id ?? null
													};
												}), l(null);
											}
										}),
										onTemplates: () => m("templates")
									}),
									i === "workspaces" && /* @__PURE__ */ (0, V.jsx)(mo, {
										list: e.workspaces,
										current: t,
										onPick: e.pick,
										onNew: Ie,
										onExport: () => Re(t),
										onImport: ze,
										onRename: () => _({
											title: "Ubah nama workspace",
											initial: t.name,
											label: "Simpan",
											run: (n) => e.edit(t.id, (e) => ({
												...e,
												name: n
											}))
										}),
										onDuplicate: () => _({
											title: "Duplikat workspace",
											initial: `${t.name.slice(0, 91)} · salin`,
											label: "Duplikat",
											run: (n) => e.create({
												...t,
												id: crypto.randomUUID(),
												name: n
											})
										}),
										onDelete: () => x({
											title: "Hapus workspace?",
											copy: `${t.name} beserta seluruh mapping akan dihapus dari database.`,
											run: () => e.remove(t)
										})
									}),
									i === "alerts" && /* @__PURE__ */ (0, V.jsx)(vo, {
										level: k && ["horizontal", "horizontalRay"].includes(k.type) ? k.points[0].price : N?.close,
										zone: M.zone,
										onError: ie
									})
								]
							}),
							/* @__PURE__ */ (0, V.jsxs)("div", {
								className: "panel-bottom",
								children: [/* @__PURE__ */ (0, V.jsxs)("span", { children: [
									/* @__PURE__ */ (0, V.jsx)(ce, { size: 14 }),
									" ",
									t.symbol
								] }), /* @__PURE__ */ (0, V.jsx)("button", {
									title: "Pengaturan chart",
									onClick: () => m("settings"),
									children: /* @__PURE__ */ (0, V.jsx)(te, { size: 15 })
								})]
							})
						]
					})
				]
			}),
			(w || E && !Ye || D.error && N) && /* @__PURE__ */ (0, V.jsxs)("div", {
				className: `toast ${E || D.error ? "error-toast" : ""}`,
				role: "status",
				children: [
					E || D.error ? /* @__PURE__ */ (0, V.jsx)(ne, { size: 17 }) : /* @__PURE__ */ (0, V.jsx)(ee, { size: 17 }),
					/* @__PURE__ */ (0, V.jsx)("span", { children: E || D.error || w }),
					/* @__PURE__ */ (0, V.jsx)("button", {
						className: "icon-button",
						"aria-label": "Tutup notifikasi",
						onClick: () => {
							T(""), ie("");
						},
						children: /* @__PURE__ */ (0, V.jsx)(A, { size: 15 })
					})
				]
			}),
			Ye
		]
	});
}
// src/streamlit.tsx
var Oo = /* @__PURE__ */ new WeakMap(), ko = ({ parentElement: e }) => {
	let t = e.querySelector(".aurum-streamlit");
	if (!t) throw Error("Komponen chart tidak dapat dimuat.");
	let n = Oo.get(e);
	return n || (n = (0, Oe.createRoot)(t), Oo.set(e, n), n.render(/* @__PURE__ */ (0, V.jsx)(Do, {}))), () => {
		Oo.get(e)?.unmount(), Oo.delete(e);
	};
};
export { ko as default };
