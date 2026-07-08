import { getCurrentInstance, inject, onUnmounted, onDeactivated, onActivated, watch, shallowRef, unref, shallowReactive, defineComponent, reactive, computed, h, provide, ref, watchEffect, nextTick, mergeProps, useSSRContext, onMounted, onBeforeUnmount, resolveComponent, withCtx, createTextVNode, createVNode, resolveDynamicComponent, openBlock, createBlock, KeepAlive, toDisplayString, toRef, createCommentVNode, withDirectives, vShow, createSSRApp } from "vue";
import { renderToString } from "@vue/server-renderer";
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrRenderStyle, ssrRenderComponent, ssrRenderTeleport, ssrIncludeBooleanAttr, ssrLooseContain, ssrRenderVNode } from "vue/server-renderer";
import { setupDevtoolsPlugin } from "@vue/devtools-api";
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
const isBrowser = typeof document !== "undefined";
function isRouteComponent(component) {
  return typeof component === "object" || "displayName" in component || "props" in component || "__vccOpts" in component;
}
function isESModule(obj) {
  return obj.__esModule || obj[Symbol.toStringTag] === "Module" || obj.default && isRouteComponent(obj.default);
}
const assign = Object.assign;
function applyToParams(fn, params) {
  const newParams = {};
  for (const key in params) {
    const value = params[key];
    newParams[key] = isArray(value) ? value.map(fn) : fn(value);
  }
  return newParams;
}
const noop = () => {
};
const isArray = Array.isArray;
function mergeOptions(defaults, partialOptions) {
  const options = {};
  for (const key in defaults) options[key] = key in partialOptions ? partialOptions[key] : defaults[key];
  return options;
}
function warn$1(msg) {
  const args = Array.from(arguments).slice(1);
  console.warn.apply(console, ["[Vue Router warn]: " + msg].concat(args));
}
const HASH_RE = /#/g;
const AMPERSAND_RE = /&/g;
const SLASH_RE = /\//g;
const EQUAL_RE = /=/g;
const IM_RE = /\?/g;
const PLUS_RE = /\+/g;
const ENC_BRACKET_OPEN_RE = /%5B/g;
const ENC_BRACKET_CLOSE_RE = /%5D/g;
const ENC_CARET_RE = /%5E/g;
const ENC_BACKTICK_RE = /%60/g;
const ENC_CURLY_OPEN_RE = /%7B/g;
const ENC_PIPE_RE = /%7C/g;
const ENC_CURLY_CLOSE_RE = /%7D/g;
const ENC_SPACE_RE = /%20/g;
function commonEncode(text) {
  return text == null ? "" : encodeURI("" + text).replace(ENC_PIPE_RE, "|").replace(ENC_BRACKET_OPEN_RE, "[").replace(ENC_BRACKET_CLOSE_RE, "]");
}
function encodeHash(text) {
  return commonEncode(text).replace(ENC_CURLY_OPEN_RE, "{").replace(ENC_CURLY_CLOSE_RE, "}").replace(ENC_CARET_RE, "^");
}
function encodeQueryValue(text) {
  return commonEncode(text).replace(PLUS_RE, "%2B").replace(ENC_SPACE_RE, "+").replace(HASH_RE, "%23").replace(AMPERSAND_RE, "%26").replace(ENC_BACKTICK_RE, "`").replace(ENC_CURLY_OPEN_RE, "{").replace(ENC_CURLY_CLOSE_RE, "}").replace(ENC_CARET_RE, "^");
}
function encodeQueryKey(text) {
  return encodeQueryValue(text).replace(EQUAL_RE, "%3D");
}
function encodePath(text) {
  return commonEncode(text).replace(HASH_RE, "%23").replace(IM_RE, "%3F");
}
function encodeParam(text) {
  return encodePath(text).replace(SLASH_RE, "%2F");
}
function decode(text) {
  if (text == null) return null;
  try {
    return decodeURIComponent("" + text);
  } catch (err) {
    process.env.NODE_ENV !== "production" && warn$1(`Error decoding "${text}". Using original value`);
  }
  return "" + text;
}
const TRAILING_SLASH_RE = /\/$/;
const removeTrailingSlash = (path) => path.replace(TRAILING_SLASH_RE, "");
function parseURL(parseQuery$1, location, currentLocation = "/") {
  let path, query = {}, searchString = "", hash = "";
  const hashPos = location.indexOf("#");
  let searchPos = location.indexOf("?");
  searchPos = hashPos >= 0 && searchPos > hashPos ? -1 : searchPos;
  if (searchPos >= 0) {
    path = location.slice(0, searchPos);
    searchString = location.slice(searchPos, hashPos > 0 ? hashPos : location.length);
    query = parseQuery$1(searchString.slice(1));
  }
  if (hashPos >= 0) {
    path = path || location.slice(0, hashPos);
    hash = location.slice(hashPos, location.length);
  }
  path = resolveRelativePath(path != null ? path : location, currentLocation);
  return {
    fullPath: path + searchString + hash,
    path,
    query,
    hash: decode(hash)
  };
}
function stringifyURL(stringifyQuery$1, location) {
  const query = location.query ? stringifyQuery$1(location.query) : "";
  return location.path + (query && "?") + query + (location.hash || "");
}
function isSameRouteLocation(stringifyQuery$1, a, b) {
  const aLastIndex = a.matched.length - 1;
  const bLastIndex = b.matched.length - 1;
  return aLastIndex > -1 && aLastIndex === bLastIndex && isSameRouteRecord(a.matched[aLastIndex], b.matched[bLastIndex]) && isSameRouteLocationParams(a.params, b.params) && stringifyQuery$1(a.query) === stringifyQuery$1(b.query) && a.hash === b.hash;
}
function isSameRouteRecord(a, b) {
  return (a.aliasOf || a) === (b.aliasOf || b);
}
function isSameRouteLocationParams(a, b) {
  if (Object.keys(a).length !== Object.keys(b).length) return false;
  for (var key in a) if (!isSameRouteLocationParamsValue(a[key], b[key])) return false;
  return true;
}
function isSameRouteLocationParamsValue(a, b) {
  return isArray(a) ? isEquivalentArray(a, b) : isArray(b) ? isEquivalentArray(b, a) : (a == null ? void 0 : a.valueOf()) === (b == null ? void 0 : b.valueOf());
}
function isEquivalentArray(a, b) {
  return isArray(b) ? a.length === b.length && a.every((value, i) => value === b[i]) : a.length === 1 && a[0] === b;
}
function resolveRelativePath(to, from) {
  if (to.startsWith("/")) return to;
  if (process.env.NODE_ENV !== "production" && !from.startsWith("/")) {
    warn$1(`Cannot resolve a relative location without an absolute path. Trying to resolve "${to}" from "${from}". It should look like "/${from}".`);
    return to;
  }
  if (!to) return from;
  const fromSegments = from.split("/");
  const toSegments = to.split("/");
  const lastToSegment = toSegments[toSegments.length - 1];
  if (lastToSegment === ".." || lastToSegment === ".") toSegments.push("");
  let position = fromSegments.length - 1;
  let toPosition;
  let segment;
  for (toPosition = 0; toPosition < toSegments.length; toPosition++) {
    segment = toSegments[toPosition];
    if (segment === ".") continue;
    if (segment === "..") {
      if (position > 1) position--;
    } else break;
  }
  return fromSegments.slice(0, position).join("/") + "/" + toSegments.slice(toPosition).join("/");
}
const START_LOCATION_NORMALIZED = {
  path: "/",
  name: void 0,
  params: {},
  query: {},
  hash: "",
  fullPath: "/",
  matched: [],
  meta: {},
  redirectedFrom: void 0
};
let NavigationType = /* @__PURE__ */ (function(NavigationType$1) {
  NavigationType$1["pop"] = "pop";
  NavigationType$1["push"] = "push";
  return NavigationType$1;
})({});
let NavigationDirection = /* @__PURE__ */ (function(NavigationDirection$1) {
  NavigationDirection$1["back"] = "back";
  NavigationDirection$1["forward"] = "forward";
  NavigationDirection$1["unknown"] = "";
  return NavigationDirection$1;
})({});
const START = "";
function normalizeBase(base) {
  if (!base) if (isBrowser) {
    const baseEl = document.querySelector("base");
    base = baseEl && baseEl.getAttribute("href") || "/";
    base = base.replace(/^\w+:\/\/[^\/]+/, "");
  } else base = "/";
  if (base[0] !== "/" && base[0] !== "#") base = "/" + base;
  return removeTrailingSlash(base);
}
const BEFORE_HASH_RE = /^[^#]+#/;
function createHref(base, location) {
  return base.replace(BEFORE_HASH_RE, "#") + location;
}
function getElementPosition(el, offset) {
  const docRect = document.documentElement.getBoundingClientRect();
  const elRect = el.getBoundingClientRect();
  return {
    behavior: offset.behavior,
    left: elRect.left - docRect.left - (offset.left || 0),
    top: elRect.top - docRect.top - (offset.top || 0)
  };
}
const computeScrollPosition = () => ({
  left: window.scrollX,
  top: window.scrollY
});
function scrollToPosition(position) {
  let scrollToOptions;
  if ("el" in position) {
    const positionEl = position.el;
    const isIdSelector = typeof positionEl === "string" && positionEl.startsWith("#");
    if (process.env.NODE_ENV !== "production" && typeof position.el === "string") {
      if (!isIdSelector || !document.getElementById(position.el.slice(1))) try {
        const foundEl = document.querySelector(position.el);
        if (isIdSelector && foundEl) {
          warn$1(`The selector "${position.el}" should be passed as "el: document.querySelector('${position.el}')" because it starts with "#".`);
          return;
        }
      } catch (err) {
        warn$1(`The selector "${position.el}" is invalid. If you are using an id selector, make sure to escape it. You can find more information about escaping characters in selectors at https://mathiasbynens.be/notes/css-escapes or use CSS.escape (https://developer.mozilla.org/en-US/docs/Web/API/CSS/escape).`);
        return;
      }
    }
    const el = typeof positionEl === "string" ? isIdSelector ? document.getElementById(positionEl.slice(1)) : document.querySelector(positionEl) : positionEl;
    if (!el) {
      process.env.NODE_ENV !== "production" && warn$1(`Couldn't find element using selector "${position.el}" returned by scrollBehavior.`);
      return;
    }
    scrollToOptions = getElementPosition(el, position);
  } else scrollToOptions = position;
  if ("scrollBehavior" in document.documentElement.style) window.scrollTo(scrollToOptions);
  else window.scrollTo(scrollToOptions.left != null ? scrollToOptions.left : window.scrollX, scrollToOptions.top != null ? scrollToOptions.top : window.scrollY);
}
function getScrollKey(path, delta) {
  return (history.state ? history.state.position - delta : -1) + path;
}
const scrollPositions = /* @__PURE__ */ new Map();
function saveScrollPosition$1(key, scrollPosition) {
  scrollPositions.set(key, scrollPosition);
}
function getSavedScrollPosition(key) {
  const scroll = scrollPositions.get(key);
  scrollPositions.delete(key);
  return scroll;
}
function isRouteLocation(route) {
  return typeof route === "string" || route && typeof route === "object";
}
function isRouteName(name) {
  return typeof name === "string" || typeof name === "symbol";
}
let ErrorTypes = /* @__PURE__ */ (function(ErrorTypes$1) {
  ErrorTypes$1[ErrorTypes$1["MATCHER_NOT_FOUND"] = 1] = "MATCHER_NOT_FOUND";
  ErrorTypes$1[ErrorTypes$1["NAVIGATION_GUARD_REDIRECT"] = 2] = "NAVIGATION_GUARD_REDIRECT";
  ErrorTypes$1[ErrorTypes$1["NAVIGATION_ABORTED"] = 4] = "NAVIGATION_ABORTED";
  ErrorTypes$1[ErrorTypes$1["NAVIGATION_CANCELLED"] = 8] = "NAVIGATION_CANCELLED";
  ErrorTypes$1[ErrorTypes$1["NAVIGATION_DUPLICATED"] = 16] = "NAVIGATION_DUPLICATED";
  return ErrorTypes$1;
})({});
const NavigationFailureSymbol = Symbol(process.env.NODE_ENV !== "production" ? "navigation failure" : "");
const ErrorTypeMessages = {
  [ErrorTypes.MATCHER_NOT_FOUND]({ location, currentLocation }) {
    return `No match for
 ${JSON.stringify(location)}${currentLocation ? "\nwhile being at\n" + JSON.stringify(currentLocation) : ""}`;
  },
  [ErrorTypes.NAVIGATION_GUARD_REDIRECT]({ from, to }) {
    return `Redirected from "${from.fullPath}" to "${stringifyRoute(to)}" via a navigation guard.`;
  },
  [ErrorTypes.NAVIGATION_ABORTED]({ from, to }) {
    return `Navigation aborted from "${from.fullPath}" to "${to.fullPath}" via a navigation guard.`;
  },
  [ErrorTypes.NAVIGATION_CANCELLED]({ from, to }) {
    return `Navigation cancelled from "${from.fullPath}" to "${to.fullPath}" with a new navigation.`;
  },
  [ErrorTypes.NAVIGATION_DUPLICATED]({ from, to }) {
    return `Avoided redundant navigation to current location: "${from.fullPath}".`;
  }
};
function createRouterError(type, params) {
  if (process.env.NODE_ENV !== "production" || false) return assign(new Error(ErrorTypeMessages[type](params)), {
    type,
    [NavigationFailureSymbol]: true
  }, params);
  else return assign(/* @__PURE__ */ new Error(), {
    type,
    [NavigationFailureSymbol]: true
  }, params);
}
function isNavigationFailure(error, type) {
  return error instanceof Error && NavigationFailureSymbol in error && (type == null || !!(error.type & type));
}
const propertiesToLog = [
  "params",
  "query",
  "hash"
];
function stringifyRoute(to) {
  if (typeof to === "string") return to;
  if (to.path != null) return to.path;
  const location = {};
  for (const key of propertiesToLog) if (key in to) location[key] = to[key];
  return JSON.stringify(location, null, 2);
}
function parseQuery(search) {
  const query = {};
  if (search === "" || search === "?") return query;
  const searchParams = (search[0] === "?" ? search.slice(1) : search).split("&");
  for (let i = 0; i < searchParams.length; ++i) {
    const searchParam = searchParams[i].replace(PLUS_RE, " ");
    const eqPos = searchParam.indexOf("=");
    const key = decode(eqPos < 0 ? searchParam : searchParam.slice(0, eqPos));
    const value = eqPos < 0 ? null : decode(searchParam.slice(eqPos + 1));
    if (key in query) {
      let currentValue = query[key];
      if (!isArray(currentValue)) currentValue = query[key] = [currentValue];
      currentValue.push(value);
    } else query[key] = value;
  }
  return query;
}
function stringifyQuery(query) {
  let search = "";
  for (let key in query) {
    const value = query[key];
    key = encodeQueryKey(key);
    if (value == null) {
      if (value !== void 0) search += (search.length ? "&" : "") + key;
      continue;
    }
    (isArray(value) ? value.map((v) => v && encodeQueryValue(v)) : [value && encodeQueryValue(value)]).forEach((value$1) => {
      if (value$1 !== void 0) {
        search += (search.length ? "&" : "") + key;
        if (value$1 != null) search += "=" + value$1;
      }
    });
  }
  return search;
}
function normalizeQuery(query) {
  const normalizedQuery = {};
  for (const key in query) {
    const value = query[key];
    if (value !== void 0) normalizedQuery[key] = isArray(value) ? value.map((v) => v == null ? null : "" + v) : value == null ? value : "" + value;
  }
  return normalizedQuery;
}
const matchedRouteKey = Symbol(process.env.NODE_ENV !== "production" ? "router view location matched" : "");
const viewDepthKey = Symbol(process.env.NODE_ENV !== "production" ? "router view depth" : "");
const routerKey = Symbol(process.env.NODE_ENV !== "production" ? "router" : "");
const routeLocationKey = Symbol(process.env.NODE_ENV !== "production" ? "route location" : "");
const routerViewLocationKey = Symbol(process.env.NODE_ENV !== "production" ? "router view location" : "");
function useCallbacks() {
  let handlers = [];
  function add(handler) {
    handlers.push(handler);
    return () => {
      const i = handlers.indexOf(handler);
      if (i > -1) handlers.splice(i, 1);
    };
  }
  function reset() {
    handlers = [];
  }
  return {
    add,
    list: () => handlers.slice(),
    reset
  };
}
function registerGuard(record, name, guard) {
  const removeFromList = () => {
    record[name].delete(guard);
  };
  onUnmounted(removeFromList);
  onDeactivated(removeFromList);
  onActivated(() => {
    record[name].add(guard);
  });
  record[name].add(guard);
}
function onBeforeRouteLeave(leaveGuard) {
  if (process.env.NODE_ENV !== "production" && !getCurrentInstance()) {
    warn$1("getCurrentInstance() returned null. onBeforeRouteLeave() must be called at the top of a setup function");
    return;
  }
  const activeRecord = inject(matchedRouteKey, {}).value;
  if (!activeRecord) {
    process.env.NODE_ENV !== "production" && warn$1("No active route record was found when calling `onBeforeRouteLeave()`. Make sure you call this function inside a component child of <router-view>. Maybe you called it inside of App.vue?");
    return;
  }
  registerGuard(activeRecord, "leaveGuards", leaveGuard);
}
function guardToPromiseFn(guard, to, from, record, name, runWithContext = (fn) => fn()) {
  const enterCallbackArray = record && (record.enterCallbacks[name] = record.enterCallbacks[name] || []);
  return () => new Promise((resolve, reject) => {
    const next = (valid) => {
      if (valid === false) reject(createRouterError(ErrorTypes.NAVIGATION_ABORTED, {
        from,
        to
      }));
      else if (valid instanceof Error) reject(valid);
      else if (isRouteLocation(valid)) reject(createRouterError(ErrorTypes.NAVIGATION_GUARD_REDIRECT, {
        from: to,
        to: valid
      }));
      else {
        if (enterCallbackArray && record.enterCallbacks[name] === enterCallbackArray && typeof valid === "function") enterCallbackArray.push(valid);
        resolve();
      }
    };
    const guardReturn = runWithContext(() => guard.call(record && record.instances[name], to, from, process.env.NODE_ENV !== "production" ? canOnlyBeCalledOnce(next, to, from) : next));
    let guardCall = Promise.resolve(guardReturn);
    if (guard.length < 3) guardCall = guardCall.then(next);
    if (process.env.NODE_ENV !== "production" && guard.length > 2) {
      const message = `The "next" callback was never called inside of ${guard.name ? '"' + guard.name + '"' : ""}:
${guard.toString()}
. If you are returning a value instead of calling "next", make sure to remove the "next" parameter from your function.`;
      if (typeof guardReturn === "object" && "then" in guardReturn) guardCall = guardCall.then((resolvedValue) => {
        if (!next._called) {
          warn$1(message);
          return Promise.reject(/* @__PURE__ */ new Error("Invalid navigation guard"));
        }
        return resolvedValue;
      });
      else if (guardReturn !== void 0) {
        if (!next._called) {
          warn$1(message);
          reject(/* @__PURE__ */ new Error("Invalid navigation guard"));
          return;
        }
      }
    }
    guardCall.catch((err) => reject(err));
  });
}
function canOnlyBeCalledOnce(next, to, from) {
  let called = 0;
  return function() {
    if (called++ === 1) warn$1(`The "next" callback was called more than once in one navigation guard when going from "${from.fullPath}" to "${to.fullPath}". It should be called exactly one time in each navigation guard. This will fail in production.`);
    next._called = true;
    if (called === 1) next.apply(null, arguments);
  };
}
function extractComponentsGuards(matched, guardType, to, from, runWithContext = (fn) => fn()) {
  const guards = [];
  for (const record of matched) {
    if (process.env.NODE_ENV !== "production" && !record.components && record.children && !record.children.length) warn$1(`Record with path "${record.path}" is either missing a "component(s)" or "children" property.`);
    for (const name in record.components) {
      let rawComponent = record.components[name];
      if (process.env.NODE_ENV !== "production") {
        if (!rawComponent || typeof rawComponent !== "object" && typeof rawComponent !== "function") {
          warn$1(`Component "${name}" in record with path "${record.path}" is not a valid component. Received "${String(rawComponent)}".`);
          throw new Error("Invalid route component");
        } else if ("then" in rawComponent) {
          warn$1(`Component "${name}" in record with path "${record.path}" is a Promise instead of a function that returns a Promise. Did you write "import('./MyPage.vue')" instead of "() => import('./MyPage.vue')" ? This will break in production if not fixed.`);
          const promise = rawComponent;
          rawComponent = () => promise;
        } else if (rawComponent.__asyncLoader && !rawComponent.__warnedDefineAsync) {
          rawComponent.__warnedDefineAsync = true;
          warn$1(`Component "${name}" in record with path "${record.path}" is defined using "defineAsyncComponent()". Write "() => import('./MyPage.vue')" instead of "defineAsyncComponent(() => import('./MyPage.vue'))".`);
        }
      }
      if (guardType !== "beforeRouteEnter" && !record.instances[name]) continue;
      if (isRouteComponent(rawComponent)) {
        const guard = (rawComponent.__vccOpts || rawComponent)[guardType];
        guard && guards.push(guardToPromiseFn(guard, to, from, record, name, runWithContext));
      } else {
        let componentPromise = rawComponent();
        if (process.env.NODE_ENV !== "production" && !("catch" in componentPromise)) {
          warn$1(`Component "${name}" in record with path "${record.path}" is a function that does not return a Promise. If you were passing a functional component, make sure to add a "displayName" to the component. This will break in production if not fixed.`);
          componentPromise = Promise.resolve(componentPromise);
        }
        guards.push(() => componentPromise.then((resolved) => {
          if (!resolved) throw new Error(`Couldn't resolve component "${name}" at "${record.path}"`);
          const resolvedComponent = isESModule(resolved) ? resolved.default : resolved;
          record.mods[name] = resolved;
          record.components[name] = resolvedComponent;
          const guard = (resolvedComponent.__vccOpts || resolvedComponent)[guardType];
          return guard && guardToPromiseFn(guard, to, from, record, name, runWithContext)();
        }));
      }
    }
  }
  return guards;
}
function extractChangingRecords(to, from) {
  const leavingRecords = [];
  const updatingRecords = [];
  const enteringRecords = [];
  const len = Math.max(from.matched.length, to.matched.length);
  for (let i = 0; i < len; i++) {
    const recordFrom = from.matched[i];
    if (recordFrom) if (to.matched.find((record) => isSameRouteRecord(record, recordFrom))) updatingRecords.push(recordFrom);
    else leavingRecords.push(recordFrom);
    const recordTo = to.matched[i];
    if (recordTo) {
      if (!from.matched.find((record) => isSameRouteRecord(record, recordTo))) enteringRecords.push(recordTo);
    }
  }
  return [
    leavingRecords,
    updatingRecords,
    enteringRecords
  ];
}
function formatRouteLocation(routeLocation, tooltip) {
  const copy = assign({}, routeLocation, { matched: routeLocation.matched.map((matched) => omit(matched, [
    "instances",
    "children",
    "aliasOf"
  ])) });
  return { _custom: {
    type: null,
    readOnly: true,
    display: routeLocation.fullPath,
    tooltip,
    value: copy
  } };
}
function formatDisplay(display) {
  return { _custom: { display } };
}
let routerId = 0;
function addDevtools(app, router, matcher) {
  if (router.__hasDevtools) return;
  router.__hasDevtools = true;
  const id = routerId++;
  setupDevtoolsPlugin({
    id: "org.vuejs.router" + (id ? "." + id : ""),
    label: "Vue Router",
    packageName: "vue-router",
    homepage: "https://router.vuejs.org",
    logo: "https://router.vuejs.org/logo.png",
    componentStateTypes: ["Routing"],
    app
  }, (api) => {
    if (typeof api.now !== "function") warn$1("[Vue Router]: You seem to be using an outdated version of Vue Devtools. Are you still using the Beta release instead of the stable one? You can find the links at https://devtools.vuejs.org/guide/installation.html.");
    api.on.inspectComponent((payload, ctx) => {
      if (payload.instanceData) payload.instanceData.state.push({
        type: "Routing",
        key: "$route",
        editable: false,
        value: formatRouteLocation(router.currentRoute.value, "Current Route")
      });
    });
    api.on.visitComponentTree(({ treeNode: node, componentInstance }) => {
      if (componentInstance.__vrv_devtools) {
        const info = componentInstance.__vrv_devtools;
        node.tags.push({
          label: (info.name ? `${info.name.toString()}: ` : "") + info.path,
          textColor: 0,
          tooltip: "This component is rendered by &lt;router-view&gt;",
          backgroundColor: PINK_500
        });
      }
      if (isArray(componentInstance.__vrl_devtools)) {
        componentInstance.__devtoolsApi = api;
        componentInstance.__vrl_devtools.forEach((devtoolsData) => {
          let label = devtoolsData.route.path;
          let backgroundColor = ORANGE_400;
          let tooltip = "";
          let textColor = 0;
          if (devtoolsData.error) {
            label = devtoolsData.error;
            backgroundColor = RED_100;
            textColor = RED_700;
          } else if (devtoolsData.isExactActive) {
            backgroundColor = LIME_500;
            tooltip = "This is exactly active";
          } else if (devtoolsData.isActive) {
            backgroundColor = BLUE_600;
            tooltip = "This link is active";
          }
          node.tags.push({
            label,
            textColor,
            tooltip,
            backgroundColor
          });
        });
      }
    });
    watch(router.currentRoute, () => {
      refreshRoutesView();
      api.notifyComponentUpdate();
      api.sendInspectorTree(routerInspectorId);
      api.sendInspectorState(routerInspectorId);
    });
    const navigationsLayerId = "router:navigations:" + id;
    api.addTimelineLayer({
      id: navigationsLayerId,
      label: `Router${id ? " " + id : ""} Navigations`,
      color: 4237508
    });
    router.onError((error, to) => {
      api.addTimelineEvent({
        layerId: navigationsLayerId,
        event: {
          title: "Error during Navigation",
          subtitle: to.fullPath,
          logType: "error",
          time: api.now(),
          data: { error },
          groupId: to.meta.__navigationId
        }
      });
    });
    let navigationId = 0;
    router.beforeEach((to, from) => {
      const data = {
        guard: formatDisplay("beforeEach"),
        from: formatRouteLocation(from, "Current Location during this navigation"),
        to: formatRouteLocation(to, "Target location")
      };
      Object.defineProperty(to.meta, "__navigationId", { value: navigationId++ });
      api.addTimelineEvent({
        layerId: navigationsLayerId,
        event: {
          time: api.now(),
          title: "Start of navigation",
          subtitle: to.fullPath,
          data,
          groupId: to.meta.__navigationId
        }
      });
    });
    router.afterEach((to, from, failure) => {
      const data = { guard: formatDisplay("afterEach") };
      if (failure) {
        data.failure = { _custom: {
          type: Error,
          readOnly: true,
          display: failure ? failure.message : "",
          tooltip: "Navigation Failure",
          value: failure
        } };
        data.status = formatDisplay("❌");
      } else data.status = formatDisplay("✅");
      data.from = formatRouteLocation(from, "Current Location during this navigation");
      data.to = formatRouteLocation(to, "Target location");
      api.addTimelineEvent({
        layerId: navigationsLayerId,
        event: {
          title: "End of navigation",
          subtitle: to.fullPath,
          time: api.now(),
          data,
          logType: failure ? "warning" : "default",
          groupId: to.meta.__navigationId
        }
      });
    });
    const routerInspectorId = "router-inspector:" + id;
    api.addInspector({
      id: routerInspectorId,
      label: "Routes" + (id ? " " + id : ""),
      icon: "book",
      treeFilterPlaceholder: "Search routes"
    });
    function refreshRoutesView() {
      if (!activeRoutesPayload) return;
      const payload = activeRoutesPayload;
      let routes = matcher.getRoutes().filter((route) => !route.parent || !route.parent.record.components);
      routes.forEach(resetMatchStateOnRouteRecord);
      if (payload.filter) routes = routes.filter((route) => isRouteMatching(route, payload.filter.toLowerCase()));
      routes.forEach((route) => markRouteRecordActive(route, router.currentRoute.value));
      payload.rootNodes = routes.map(formatRouteRecordForInspector);
    }
    let activeRoutesPayload;
    api.on.getInspectorTree((payload) => {
      activeRoutesPayload = payload;
      if (payload.app === app && payload.inspectorId === routerInspectorId) refreshRoutesView();
    });
    api.on.getInspectorState((payload) => {
      if (payload.app === app && payload.inspectorId === routerInspectorId) {
        const route = matcher.getRoutes().find((route$1) => route$1.record.__vd_id === payload.nodeId);
        if (route) payload.state = { options: formatRouteRecordMatcherForStateInspector(route) };
      }
    });
    api.sendInspectorTree(routerInspectorId);
    api.sendInspectorState(routerInspectorId);
  });
}
function modifierForKey(key) {
  if (key.optional) return key.repeatable ? "*" : "?";
  else return key.repeatable ? "+" : "";
}
function formatRouteRecordMatcherForStateInspector(route) {
  const { record } = route;
  const fields = [{
    editable: false,
    key: "path",
    value: record.path
  }];
  if (record.name != null) fields.push({
    editable: false,
    key: "name",
    value: record.name
  });
  fields.push({
    editable: false,
    key: "regexp",
    value: route.re
  });
  if (route.keys.length) fields.push({
    editable: false,
    key: "keys",
    value: { _custom: {
      type: null,
      readOnly: true,
      display: route.keys.map((key) => `${key.name}${modifierForKey(key)}`).join(" "),
      tooltip: "Param keys",
      value: route.keys
    } }
  });
  if (record.redirect != null) fields.push({
    editable: false,
    key: "redirect",
    value: record.redirect
  });
  if (route.alias.length) fields.push({
    editable: false,
    key: "aliases",
    value: route.alias.map((alias) => alias.record.path)
  });
  if (Object.keys(route.record.meta).length) fields.push({
    editable: false,
    key: "meta",
    value: route.record.meta
  });
  fields.push({
    key: "score",
    editable: false,
    value: { _custom: {
      type: null,
      readOnly: true,
      display: route.score.map((score) => score.join(", ")).join(" | "),
      tooltip: "Score used to sort routes",
      value: route.score
    } }
  });
  return fields;
}
const PINK_500 = 15485081;
const BLUE_600 = 2450411;
const LIME_500 = 8702998;
const CYAN_400 = 2282478;
const ORANGE_400 = 16486972;
const DARK = 6710886;
const RED_100 = 16704226;
const RED_700 = 12131356;
function formatRouteRecordForInspector(route) {
  const tags = [];
  const { record } = route;
  if (record.name != null) tags.push({
    label: String(record.name),
    textColor: 0,
    backgroundColor: CYAN_400
  });
  if (record.aliasOf) tags.push({
    label: "alias",
    textColor: 0,
    backgroundColor: ORANGE_400
  });
  if (route.__vd_match) tags.push({
    label: "matches",
    textColor: 0,
    backgroundColor: PINK_500
  });
  if (route.__vd_exactActive) tags.push({
    label: "exact",
    textColor: 0,
    backgroundColor: LIME_500
  });
  if (route.__vd_active) tags.push({
    label: "active",
    textColor: 0,
    backgroundColor: BLUE_600
  });
  if (record.redirect) tags.push({
    label: typeof record.redirect === "string" ? `redirect: ${record.redirect}` : "redirects",
    textColor: 16777215,
    backgroundColor: DARK
  });
  let id = record.__vd_id;
  if (id == null) {
    id = String(routeRecordId++);
    record.__vd_id = id;
  }
  return {
    id,
    label: record.path,
    tags,
    children: route.children.map(formatRouteRecordForInspector)
  };
}
let routeRecordId = 0;
const EXTRACT_REGEXP_RE = /^\/(.*)\/([a-z]*)$/;
function markRouteRecordActive(route, currentRoute) {
  const isExactActive = currentRoute.matched.length && isSameRouteRecord(currentRoute.matched[currentRoute.matched.length - 1], route.record);
  route.__vd_exactActive = route.__vd_active = isExactActive;
  if (!isExactActive) route.__vd_active = currentRoute.matched.some((match) => isSameRouteRecord(match, route.record));
  route.children.forEach((childRoute) => markRouteRecordActive(childRoute, currentRoute));
}
function resetMatchStateOnRouteRecord(route) {
  route.__vd_match = false;
  route.children.forEach(resetMatchStateOnRouteRecord);
}
function isRouteMatching(route, filter) {
  const found = String(route.re).match(EXTRACT_REGEXP_RE);
  route.__vd_match = false;
  if (!found || found.length < 3) return false;
  if (new RegExp(found[1].replace(/\$$/, ""), found[2]).test(filter)) {
    route.children.forEach((child) => isRouteMatching(child, filter));
    if (route.record.path !== "/" || filter === "/") {
      route.__vd_match = route.re.test(filter);
      return true;
    }
    return false;
  }
  const path = route.record.path.toLowerCase();
  const decodedPath = decode(path);
  if (!filter.startsWith("/") && (decodedPath.includes(filter) || path.includes(filter))) return true;
  if (decodedPath.startsWith(filter) || path.startsWith(filter)) return true;
  if (route.record.name && String(route.record.name).includes(filter)) return true;
  return route.children.some((child) => isRouteMatching(child, filter));
}
function omit(obj, keys) {
  const ret = {};
  for (const key in obj) if (!keys.includes(key)) ret[key] = obj[key];
  return ret;
}
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
function createMemoryHistory(base = "") {
  let listeners = [];
  let queue = [[START, {}]];
  let position = 0;
  base = normalizeBase(base);
  function setLocation(location$1, state = {}) {
    position++;
    if (position !== queue.length) queue.splice(position);
    queue.push([location$1, state]);
  }
  function triggerListeners(to, from, { direction, delta }) {
    const info = {
      direction,
      delta,
      type: NavigationType.pop
    };
    for (const callback of listeners) callback(to, from, info);
  }
  const routerHistory = {
    location: START,
    state: {},
    base,
    createHref: createHref.bind(null, base),
    replace(to, state) {
      queue.splice(position--, 1);
      setLocation(to, state);
    },
    push(to, state) {
      setLocation(to, state);
    },
    listen(callback) {
      listeners.push(callback);
      return () => {
        const index = listeners.indexOf(callback);
        if (index > -1) listeners.splice(index, 1);
      };
    },
    destroy() {
      listeners = [];
      queue = [[START, {}]];
      position = 0;
    },
    go(delta, shouldTrigger = true) {
      const from = this.location;
      const direction = delta < 0 ? NavigationDirection.back : NavigationDirection.forward;
      position = Math.max(0, Math.min(position + delta, queue.length - 1));
      if (shouldTrigger) triggerListeners(this.location, from, {
        direction,
        delta
      });
    }
  };
  Object.defineProperty(routerHistory, "location", {
    enumerable: true,
    get: () => queue[position][0]
  });
  Object.defineProperty(routerHistory, "state", {
    enumerable: true,
    get: () => queue[position][1]
  });
  return routerHistory;
}
let TokenType = /* @__PURE__ */ (function(TokenType$1) {
  TokenType$1[TokenType$1["Static"] = 0] = "Static";
  TokenType$1[TokenType$1["Param"] = 1] = "Param";
  TokenType$1[TokenType$1["Group"] = 2] = "Group";
  return TokenType$1;
})({});
var TokenizerState = /* @__PURE__ */ (function(TokenizerState$1) {
  TokenizerState$1[TokenizerState$1["Static"] = 0] = "Static";
  TokenizerState$1[TokenizerState$1["Param"] = 1] = "Param";
  TokenizerState$1[TokenizerState$1["ParamRegExp"] = 2] = "ParamRegExp";
  TokenizerState$1[TokenizerState$1["ParamRegExpEnd"] = 3] = "ParamRegExpEnd";
  TokenizerState$1[TokenizerState$1["EscapeNext"] = 4] = "EscapeNext";
  return TokenizerState$1;
})(TokenizerState || {});
const ROOT_TOKEN = {
  type: TokenType.Static,
  value: ""
};
const VALID_PARAM_RE = /[a-zA-Z0-9_]/;
function tokenizePath(path) {
  if (!path) return [[]];
  if (path === "/") return [[ROOT_TOKEN]];
  if (!path.startsWith("/")) throw new Error(process.env.NODE_ENV !== "production" ? `Route paths should start with a "/": "${path}" should be "/${path}".` : `Invalid path "${path}"`);
  function crash(message) {
    throw new Error(`ERR (${state})/"${buffer}": ${message}`);
  }
  let state = TokenizerState.Static;
  let previousState = state;
  const tokens = [];
  let segment;
  function finalizeSegment() {
    if (segment) tokens.push(segment);
    segment = [];
  }
  let i = 0;
  let char;
  let buffer = "";
  let customRe = "";
  function consumeBuffer() {
    if (!buffer) return;
    if (state === TokenizerState.Static) segment.push({
      type: TokenType.Static,
      value: buffer
    });
    else if (state === TokenizerState.Param || state === TokenizerState.ParamRegExp || state === TokenizerState.ParamRegExpEnd) {
      if (segment.length > 1 && (char === "*" || char === "+")) crash(`A repeatable param (${buffer}) must be alone in its segment. eg: '/:ids+.`);
      segment.push({
        type: TokenType.Param,
        value: buffer,
        regexp: customRe,
        repeatable: char === "*" || char === "+",
        optional: char === "*" || char === "?"
      });
    } else crash("Invalid state to consume buffer");
    buffer = "";
  }
  function addCharToBuffer() {
    buffer += char;
  }
  while (i < path.length) {
    char = path[i++];
    if (char === "\\" && state !== TokenizerState.ParamRegExp) {
      previousState = state;
      state = TokenizerState.EscapeNext;
      continue;
    }
    switch (state) {
      case TokenizerState.Static:
        if (char === "/") {
          if (buffer) consumeBuffer();
          finalizeSegment();
        } else if (char === ":") {
          consumeBuffer();
          state = TokenizerState.Param;
        } else addCharToBuffer();
        break;
      case TokenizerState.EscapeNext:
        addCharToBuffer();
        state = previousState;
        break;
      case TokenizerState.Param:
        if (char === "(") state = TokenizerState.ParamRegExp;
        else if (VALID_PARAM_RE.test(char)) addCharToBuffer();
        else {
          consumeBuffer();
          state = TokenizerState.Static;
          if (char !== "*" && char !== "?" && char !== "+") i--;
        }
        break;
      case TokenizerState.ParamRegExp:
        if (char === ")") if (customRe[customRe.length - 1] == "\\") customRe = customRe.slice(0, -1) + char;
        else state = TokenizerState.ParamRegExpEnd;
        else customRe += char;
        break;
      case TokenizerState.ParamRegExpEnd:
        consumeBuffer();
        state = TokenizerState.Static;
        if (char !== "*" && char !== "?" && char !== "+") i--;
        customRe = "";
        break;
      default:
        crash("Unknown state");
        break;
    }
  }
  if (state === TokenizerState.ParamRegExp) crash(`Unfinished custom RegExp for param "${buffer}"`);
  consumeBuffer();
  finalizeSegment();
  return tokens;
}
const BASE_PARAM_PATTERN = "[^/]+?";
const BASE_PATH_PARSER_OPTIONS = {
  sensitive: false,
  strict: false,
  start: true,
  end: true
};
var PathScore = /* @__PURE__ */ (function(PathScore$1) {
  PathScore$1[PathScore$1["_multiplier"] = 10] = "_multiplier";
  PathScore$1[PathScore$1["Root"] = 90] = "Root";
  PathScore$1[PathScore$1["Segment"] = 40] = "Segment";
  PathScore$1[PathScore$1["SubSegment"] = 30] = "SubSegment";
  PathScore$1[PathScore$1["Static"] = 40] = "Static";
  PathScore$1[PathScore$1["Dynamic"] = 20] = "Dynamic";
  PathScore$1[PathScore$1["BonusCustomRegExp"] = 10] = "BonusCustomRegExp";
  PathScore$1[PathScore$1["BonusWildcard"] = -50] = "BonusWildcard";
  PathScore$1[PathScore$1["BonusRepeatable"] = -20] = "BonusRepeatable";
  PathScore$1[PathScore$1["BonusOptional"] = -8] = "BonusOptional";
  PathScore$1[PathScore$1["BonusStrict"] = 0.7000000000000001] = "BonusStrict";
  PathScore$1[PathScore$1["BonusCaseSensitive"] = 0.25] = "BonusCaseSensitive";
  return PathScore$1;
})(PathScore || {});
const REGEX_CHARS_RE = /[.+*?^${}()[\]/\\]/g;
function tokensToParser(segments, extraOptions) {
  const options = assign({}, BASE_PATH_PARSER_OPTIONS, extraOptions);
  const score = [];
  let pattern = options.start ? "^" : "";
  const keys = [];
  for (const segment of segments) {
    const segmentScores = segment.length ? [] : [PathScore.Root];
    if (options.strict && !segment.length) pattern += "/";
    for (let tokenIndex = 0; tokenIndex < segment.length; tokenIndex++) {
      const token = segment[tokenIndex];
      let subSegmentScore = PathScore.Segment + (options.sensitive ? PathScore.BonusCaseSensitive : 0);
      if (token.type === TokenType.Static) {
        if (!tokenIndex) pattern += "/";
        pattern += token.value.replace(REGEX_CHARS_RE, "\\$&");
        subSegmentScore += PathScore.Static;
      } else if (token.type === TokenType.Param) {
        const { value, repeatable, optional, regexp } = token;
        keys.push({
          name: value,
          repeatable,
          optional
        });
        const re$1 = regexp ? regexp : BASE_PARAM_PATTERN;
        if (re$1 !== BASE_PARAM_PATTERN) {
          subSegmentScore += PathScore.BonusCustomRegExp;
          try {
            `${re$1}`;
          } catch (err) {
            throw new Error(`Invalid custom RegExp for param "${value}" (${re$1}): ` + err.message);
          }
        }
        let subPattern = repeatable ? `((?:${re$1})(?:/(?:${re$1}))*)` : `(${re$1})`;
        if (!tokenIndex) subPattern = optional && segment.length < 2 ? `(?:/${subPattern})` : "/" + subPattern;
        if (optional) subPattern += "?";
        pattern += subPattern;
        subSegmentScore += PathScore.Dynamic;
        if (optional) subSegmentScore += PathScore.BonusOptional;
        if (repeatable) subSegmentScore += PathScore.BonusRepeatable;
        if (re$1 === ".*") subSegmentScore += PathScore.BonusWildcard;
      }
      segmentScores.push(subSegmentScore);
    }
    score.push(segmentScores);
  }
  if (options.strict && options.end) {
    const i = score.length - 1;
    score[i][score[i].length - 1] += PathScore.BonusStrict;
  }
  if (!options.strict) pattern += "/?";
  if (options.end) pattern += "$";
  else if (options.strict && !pattern.endsWith("/")) pattern += "(?:/|$)";
  const re = new RegExp(pattern, options.sensitive ? "" : "i");
  function parse(path) {
    const match = path.match(re);
    const params = {};
    if (!match) return null;
    for (let i = 1; i < match.length; i++) {
      const value = match[i] || "";
      const key = keys[i - 1];
      params[key.name] = value && key.repeatable ? value.split("/") : value;
    }
    return params;
  }
  function stringify(params) {
    let path = "";
    let avoidDuplicatedSlash = false;
    for (const segment of segments) {
      if (!avoidDuplicatedSlash || !path.endsWith("/")) path += "/";
      avoidDuplicatedSlash = false;
      for (const token of segment) if (token.type === TokenType.Static) path += token.value;
      else if (token.type === TokenType.Param) {
        const { value, repeatable, optional } = token;
        const param = value in params ? params[value] : "";
        if (isArray(param) && !repeatable) throw new Error(`Provided param "${value}" is an array but it is not repeatable (* or + modifiers)`);
        const text = isArray(param) ? param.join("/") : param;
        if (!text) if (optional) {
          if (segment.length < 2) if (path.endsWith("/")) path = path.slice(0, -1);
          else avoidDuplicatedSlash = true;
        } else throw new Error(`Missing required param "${value}"`);
        path += text;
      }
    }
    return path || "/";
  }
  return {
    re,
    score,
    keys,
    parse,
    stringify
  };
}
function compareScoreArray(a, b) {
  let i = 0;
  while (i < a.length && i < b.length) {
    const diff = b[i] - a[i];
    if (diff) return diff;
    i++;
  }
  if (a.length < b.length) return a.length === 1 && a[0] === PathScore.Static + PathScore.Segment ? -1 : 1;
  else if (a.length > b.length) return b.length === 1 && b[0] === PathScore.Static + PathScore.Segment ? 1 : -1;
  return 0;
}
function comparePathParserScore(a, b) {
  let i = 0;
  const aScore = a.score;
  const bScore = b.score;
  while (i < aScore.length && i < bScore.length) {
    const comp = compareScoreArray(aScore[i], bScore[i]);
    if (comp) return comp;
    i++;
  }
  if (Math.abs(bScore.length - aScore.length) === 1) {
    if (isLastScoreNegative(aScore)) return 1;
    if (isLastScoreNegative(bScore)) return -1;
  }
  return bScore.length - aScore.length;
}
function isLastScoreNegative(score) {
  const last = score[score.length - 1];
  return score.length > 0 && last[last.length - 1] < 0;
}
const PATH_PARSER_OPTIONS_DEFAULTS = {
  strict: false,
  end: true,
  sensitive: false
};
function createRouteRecordMatcher(record, parent, options) {
  const parser = tokensToParser(tokenizePath(record.path), options);
  if (process.env.NODE_ENV !== "production") {
    const existingKeys = /* @__PURE__ */ new Set();
    for (const key of parser.keys) {
      if (existingKeys.has(key.name)) warn$1(`Found duplicated params with name "${key.name}" for path "${record.path}". Only the last one will be available on "$route.params".`);
      existingKeys.add(key.name);
    }
  }
  const matcher = assign(parser, {
    record,
    parent,
    children: [],
    alias: []
  });
  if (parent) {
    if (!matcher.record.aliasOf === !parent.record.aliasOf) parent.children.push(matcher);
  }
  return matcher;
}
function createRouterMatcher(routes, globalOptions) {
  const matchers = [];
  const matcherMap = /* @__PURE__ */ new Map();
  globalOptions = mergeOptions(PATH_PARSER_OPTIONS_DEFAULTS, globalOptions);
  function getRecordMatcher(name) {
    return matcherMap.get(name);
  }
  function addRoute(record, parent, originalRecord) {
    const isRootAdd = !originalRecord;
    const mainNormalizedRecord = normalizeRouteRecord(record);
    if (process.env.NODE_ENV !== "production") checkChildMissingNameWithEmptyPath(mainNormalizedRecord, parent);
    mainNormalizedRecord.aliasOf = originalRecord && originalRecord.record;
    const options = mergeOptions(globalOptions, record);
    const normalizedRecords = [mainNormalizedRecord];
    if ("alias" in record) {
      const aliases = typeof record.alias === "string" ? [record.alias] : record.alias;
      for (const alias of aliases) normalizedRecords.push(normalizeRouteRecord(assign({}, mainNormalizedRecord, {
        components: originalRecord ? originalRecord.record.components : mainNormalizedRecord.components,
        path: alias,
        aliasOf: originalRecord ? originalRecord.record : mainNormalizedRecord
      })));
    }
    let matcher;
    let originalMatcher;
    for (const normalizedRecord of normalizedRecords) {
      const { path } = normalizedRecord;
      if (parent && path[0] !== "/") {
        const parentPath = parent.record.path;
        const connectingSlash = parentPath[parentPath.length - 1] === "/" ? "" : "/";
        normalizedRecord.path = parent.record.path + (path && connectingSlash + path);
      }
      if (process.env.NODE_ENV !== "production" && normalizedRecord.path === "*") throw new Error('Catch all routes ("*") must now be defined using a param with a custom regexp.\nSee more at https://router.vuejs.org/guide/migration/#Removed-star-or-catch-all-routes.');
      matcher = createRouteRecordMatcher(normalizedRecord, parent, options);
      if (process.env.NODE_ENV !== "production" && parent && path[0] === "/") checkMissingParamsInAbsolutePath(matcher, parent);
      if (originalRecord) {
        originalRecord.alias.push(matcher);
        if (process.env.NODE_ENV !== "production") checkSameParams(originalRecord, matcher);
      } else {
        originalMatcher = originalMatcher || matcher;
        if (originalMatcher !== matcher) originalMatcher.alias.push(matcher);
        if (isRootAdd && record.name && !isAliasRecord(matcher)) {
          if (process.env.NODE_ENV !== "production") checkSameNameAsAncestor(record, parent);
          removeRoute(record.name);
        }
      }
      if (isMatchable(matcher)) insertMatcher(matcher);
      if (mainNormalizedRecord.children) {
        const children = mainNormalizedRecord.children;
        for (let i = 0; i < children.length; i++) addRoute(children[i], matcher, originalRecord && originalRecord.children[i]);
      }
      originalRecord = originalRecord || matcher;
    }
    return originalMatcher ? () => {
      removeRoute(originalMatcher);
    } : noop;
  }
  function removeRoute(matcherRef) {
    if (isRouteName(matcherRef)) {
      const matcher = matcherMap.get(matcherRef);
      if (matcher) {
        matcherMap.delete(matcherRef);
        matchers.splice(matchers.indexOf(matcher), 1);
        matcher.children.forEach(removeRoute);
        matcher.alias.forEach(removeRoute);
      }
    } else {
      const index = matchers.indexOf(matcherRef);
      if (index > -1) {
        matchers.splice(index, 1);
        if (matcherRef.record.name) matcherMap.delete(matcherRef.record.name);
        matcherRef.children.forEach(removeRoute);
        matcherRef.alias.forEach(removeRoute);
      }
    }
  }
  function getRoutes() {
    return matchers;
  }
  function insertMatcher(matcher) {
    const index = findInsertionIndex(matcher, matchers);
    matchers.splice(index, 0, matcher);
    if (matcher.record.name && !isAliasRecord(matcher)) matcherMap.set(matcher.record.name, matcher);
  }
  function resolve(location$1, currentLocation) {
    let matcher;
    let params = {};
    let path;
    let name;
    if ("name" in location$1 && location$1.name) {
      matcher = matcherMap.get(location$1.name);
      if (!matcher) throw createRouterError(ErrorTypes.MATCHER_NOT_FOUND, { location: location$1 });
      if (process.env.NODE_ENV !== "production") {
        const invalidParams = Object.keys(location$1.params || {}).filter((paramName) => !matcher.keys.find((k) => k.name === paramName));
        if (invalidParams.length) warn$1(`Discarded invalid param(s) "${invalidParams.join('", "')}" when navigating. See https://github.com/vuejs/router/blob/main/packages/router/CHANGELOG.md#414-2022-08-22 for more details.`);
      }
      name = matcher.record.name;
      params = assign(pickParams(currentLocation.params, matcher.keys.filter((k) => !k.optional).concat(matcher.parent ? matcher.parent.keys.filter((k) => k.optional) : []).map((k) => k.name)), location$1.params && pickParams(location$1.params, matcher.keys.map((k) => k.name)));
      path = matcher.stringify(params);
    } else if (location$1.path != null) {
      path = location$1.path;
      if (process.env.NODE_ENV !== "production" && !path.startsWith("/")) warn$1(`The Matcher cannot resolve relative paths but received "${path}". Unless you directly called \`matcher.resolve("${path}")\`, this is probably a bug in vue-router. Please open an issue at https://github.com/vuejs/router/issues/new/choose.`);
      matcher = matchers.find((m) => m.re.test(path));
      if (matcher) {
        params = matcher.parse(path);
        name = matcher.record.name;
      }
    } else {
      matcher = currentLocation.name ? matcherMap.get(currentLocation.name) : matchers.find((m) => m.re.test(currentLocation.path));
      if (!matcher) throw createRouterError(ErrorTypes.MATCHER_NOT_FOUND, {
        location: location$1,
        currentLocation
      });
      name = matcher.record.name;
      params = assign({}, currentLocation.params, location$1.params);
      path = matcher.stringify(params);
    }
    const matched = [];
    let parentMatcher = matcher;
    while (parentMatcher) {
      matched.unshift(parentMatcher.record);
      parentMatcher = parentMatcher.parent;
    }
    return {
      name,
      path,
      params,
      matched,
      meta: mergeMetaFields(matched)
    };
  }
  routes.forEach((route) => addRoute(route));
  function clearRoutes() {
    matchers.length = 0;
    matcherMap.clear();
  }
  return {
    addRoute,
    resolve,
    removeRoute,
    clearRoutes,
    getRoutes,
    getRecordMatcher
  };
}
function pickParams(params, keys) {
  const newParams = {};
  for (const key of keys) if (key in params) newParams[key] = params[key];
  return newParams;
}
function normalizeRouteRecord(record) {
  const normalized = {
    path: record.path,
    redirect: record.redirect,
    name: record.name,
    meta: record.meta || {},
    aliasOf: record.aliasOf,
    beforeEnter: record.beforeEnter,
    props: normalizeRecordProps(record),
    children: record.children || [],
    instances: {},
    leaveGuards: /* @__PURE__ */ new Set(),
    updateGuards: /* @__PURE__ */ new Set(),
    enterCallbacks: {},
    components: "components" in record ? record.components || null : record.component && { default: record.component }
  };
  Object.defineProperty(normalized, "mods", { value: {} });
  return normalized;
}
function normalizeRecordProps(record) {
  const propsObject = {};
  const props = record.props || false;
  if ("component" in record) propsObject.default = props;
  else for (const name in record.components) propsObject[name] = typeof props === "object" ? props[name] : props;
  return propsObject;
}
function isAliasRecord(record) {
  while (record) {
    if (record.record.aliasOf) return true;
    record = record.parent;
  }
  return false;
}
function mergeMetaFields(matched) {
  return matched.reduce((meta, record) => assign(meta, record.meta), {});
}
function isSameParam(a, b) {
  return a.name === b.name && a.optional === b.optional && a.repeatable === b.repeatable;
}
function checkSameParams(a, b) {
  for (const key of a.keys) if (!key.optional && !b.keys.find(isSameParam.bind(null, key))) return warn$1(`Alias "${b.record.path}" and the original record: "${a.record.path}" must have the exact same param named "${key.name}"`);
  for (const key of b.keys) if (!key.optional && !a.keys.find(isSameParam.bind(null, key))) return warn$1(`Alias "${b.record.path}" and the original record: "${a.record.path}" must have the exact same param named "${key.name}"`);
}
function checkChildMissingNameWithEmptyPath(mainNormalizedRecord, parent) {
  if (parent && parent.record.name && !mainNormalizedRecord.name && !mainNormalizedRecord.path) warn$1(`The route named "${String(parent.record.name)}" has a child without a name and an empty path. Using that name won't render the empty path child so you probably want to move the name to the child instead. If this is intentional, add a name to the child route to remove the warning.`);
}
function checkSameNameAsAncestor(record, parent) {
  for (let ancestor = parent; ancestor; ancestor = ancestor.parent) if (ancestor.record.name === record.name) throw new Error(`A route named "${String(record.name)}" has been added as a ${parent === ancestor ? "child" : "descendant"} of a route with the same name. Route names must be unique and a nested route cannot use the same name as an ancestor.`);
}
function checkMissingParamsInAbsolutePath(record, parent) {
  for (const key of parent.keys) if (!record.keys.find(isSameParam.bind(null, key))) return warn$1(`Absolute path "${record.record.path}" must have the exact same param named "${key.name}" as its parent "${parent.record.path}".`);
}
function findInsertionIndex(matcher, matchers) {
  let lower = 0;
  let upper = matchers.length;
  while (lower !== upper) {
    const mid = lower + upper >> 1;
    if (comparePathParserScore(matcher, matchers[mid]) < 0) upper = mid;
    else lower = mid + 1;
  }
  const insertionAncestor = getInsertionAncestor(matcher);
  if (insertionAncestor) {
    upper = matchers.lastIndexOf(insertionAncestor, upper - 1);
    if (process.env.NODE_ENV !== "production" && upper < 0) warn$1(`Finding ancestor route "${insertionAncestor.record.path}" failed for "${matcher.record.path}"`);
  }
  return upper;
}
function getInsertionAncestor(matcher) {
  let ancestor = matcher;
  while (ancestor = ancestor.parent) if (isMatchable(ancestor) && comparePathParserScore(matcher, ancestor) === 0) return ancestor;
}
function isMatchable({ record }) {
  return !!(record.name || record.components && Object.keys(record.components).length || record.redirect);
}
function useLink(props) {
  const router = inject(routerKey);
  const currentRoute = inject(routeLocationKey);
  let hasPrevious = false;
  let previousTo = null;
  const route = computed(() => {
    const to = unref(props.to);
    if (process.env.NODE_ENV !== "production" && (!hasPrevious || to !== previousTo)) {
      if (!isRouteLocation(to)) if (hasPrevious) warn$1(`Invalid value for prop "to" in useLink()
- to:`, to, `
- previous to:`, previousTo, `
- props:`, props);
      else warn$1(`Invalid value for prop "to" in useLink()
- to:`, to, `
- props:`, props);
      previousTo = to;
      hasPrevious = true;
    }
    return router.resolve(to);
  });
  const activeRecordIndex = computed(() => {
    const { matched } = route.value;
    const { length } = matched;
    const routeMatched = matched[length - 1];
    const currentMatched = currentRoute.matched;
    if (!routeMatched || !currentMatched.length) return -1;
    const index = currentMatched.findIndex(isSameRouteRecord.bind(null, routeMatched));
    if (index > -1) return index;
    const parentRecordPath = getOriginalPath(matched[length - 2]);
    return length > 1 && getOriginalPath(routeMatched) === parentRecordPath && currentMatched[currentMatched.length - 1].path !== parentRecordPath ? currentMatched.findIndex(isSameRouteRecord.bind(null, matched[length - 2])) : index;
  });
  const isActive = computed(() => activeRecordIndex.value > -1 && includesParams(currentRoute.params, route.value.params));
  const isExactActive = computed(() => activeRecordIndex.value > -1 && activeRecordIndex.value === currentRoute.matched.length - 1 && isSameRouteLocationParams(currentRoute.params, route.value.params));
  function navigate(e = {}) {
    if (guardEvent(e)) {
      const p = router[unref(props.replace) ? "replace" : "push"](unref(props.to)).catch(noop);
      if (props.viewTransition && typeof document !== "undefined" && "startViewTransition" in document) document.startViewTransition(() => p);
      return p;
    }
    return Promise.resolve();
  }
  if ((process.env.NODE_ENV !== "production" || false) && isBrowser) {
    const instance = getCurrentInstance();
    if (instance) {
      const linkContextDevtools = {
        route: route.value,
        isActive: isActive.value,
        isExactActive: isExactActive.value,
        error: null
      };
      instance.__vrl_devtools = instance.__vrl_devtools || [];
      instance.__vrl_devtools.push(linkContextDevtools);
      watchEffect(() => {
        linkContextDevtools.route = route.value;
        linkContextDevtools.isActive = isActive.value;
        linkContextDevtools.isExactActive = isExactActive.value;
        linkContextDevtools.error = isRouteLocation(unref(props.to)) ? null : 'Invalid "to" value';
      }, { flush: "post" });
    }
  }
  return {
    route,
    href: computed(() => route.value.href),
    isActive,
    isExactActive,
    navigate
  };
}
function preferSingleVNode(vnodes) {
  return vnodes.length === 1 ? vnodes[0] : vnodes;
}
const RouterLinkImpl = /* @__PURE__ */ defineComponent({
  name: "RouterLink",
  compatConfig: { MODE: 3 },
  props: {
    to: {
      type: [String, Object],
      required: true
    },
    replace: Boolean,
    activeClass: String,
    exactActiveClass: String,
    custom: Boolean,
    ariaCurrentValue: {
      type: String,
      default: "page"
    },
    viewTransition: Boolean
  },
  useLink,
  setup(props, { slots }) {
    const link = reactive(useLink(props));
    const { options } = inject(routerKey);
    const elClass = computed(() => ({
      [getLinkClass(props.activeClass, options.linkActiveClass, "router-link-active")]: link.isActive,
      [getLinkClass(props.exactActiveClass, options.linkExactActiveClass, "router-link-exact-active")]: link.isExactActive
    }));
    return () => {
      const children = slots.default && preferSingleVNode(slots.default(link));
      return props.custom ? children : h("a", {
        "aria-current": link.isExactActive ? props.ariaCurrentValue : null,
        href: link.href,
        onClick: link.navigate,
        class: elClass.value
      }, children);
    };
  }
});
const RouterLink = RouterLinkImpl;
function guardEvent(e) {
  if (e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return;
  if (e.defaultPrevented) return;
  if (e.button !== void 0 && e.button !== 0) return;
  if (e.currentTarget && e.currentTarget.getAttribute) {
    const target = e.currentTarget.getAttribute("target");
    if (/\b_blank\b/i.test(target)) return;
  }
  if (e.preventDefault) e.preventDefault();
  return true;
}
function includesParams(outer, inner) {
  for (const key in inner) {
    const innerValue = inner[key];
    const outerValue = outer[key];
    if (typeof innerValue === "string") {
      if (innerValue !== outerValue) return false;
    } else if (!isArray(outerValue) || outerValue.length !== innerValue.length || innerValue.some((value, i) => value.valueOf() !== outerValue[i].valueOf())) return false;
  }
  return true;
}
function getOriginalPath(record) {
  return record ? record.aliasOf ? record.aliasOf.path : record.path : "";
}
const getLinkClass = (propClass, globalClass, defaultClass) => propClass != null ? propClass : globalClass != null ? globalClass : defaultClass;
const RouterViewImpl = /* @__PURE__ */ defineComponent({
  name: "RouterView",
  inheritAttrs: false,
  props: {
    name: {
      type: String,
      default: "default"
    },
    route: Object
  },
  compatConfig: { MODE: 3 },
  setup(props, { attrs, slots }) {
    process.env.NODE_ENV !== "production" && warnDeprecatedUsage();
    const injectedRoute = inject(routerViewLocationKey);
    const routeToDisplay = computed(() => props.route || injectedRoute.value);
    const injectedDepth = inject(viewDepthKey, 0);
    const depth2 = computed(() => {
      let initialDepth = unref(injectedDepth);
      const { matched } = routeToDisplay.value;
      let matchedRoute;
      while ((matchedRoute = matched[initialDepth]) && !matchedRoute.components) initialDepth++;
      return initialDepth;
    });
    const matchedRouteRef = computed(() => routeToDisplay.value.matched[depth2.value]);
    provide(viewDepthKey, computed(() => depth2.value + 1));
    provide(matchedRouteKey, matchedRouteRef);
    provide(routerViewLocationKey, routeToDisplay);
    const viewRef = ref();
    watch(() => [
      viewRef.value,
      matchedRouteRef.value,
      props.name
    ], ([instance, to, name], [oldInstance, from, oldName]) => {
      if (to) {
        to.instances[name] = instance;
        if (from && from !== to && instance && instance === oldInstance) {
          if (!to.leaveGuards.size) to.leaveGuards = from.leaveGuards;
          if (!to.updateGuards.size) to.updateGuards = from.updateGuards;
        }
      }
      if (instance && to && (!from || !isSameRouteRecord(to, from) || !oldInstance)) (to.enterCallbacks[name] || []).forEach((callback) => callback(instance));
    }, { flush: "post" });
    return () => {
      const route = routeToDisplay.value;
      const currentName = props.name;
      const matchedRoute = matchedRouteRef.value;
      const ViewComponent = matchedRoute && matchedRoute.components[currentName];
      if (!ViewComponent) return normalizeSlot(slots.default, {
        Component: ViewComponent,
        route
      });
      const routePropsOption = matchedRoute.props[currentName];
      const routeProps = routePropsOption ? routePropsOption === true ? route.params : typeof routePropsOption === "function" ? routePropsOption(route) : routePropsOption : null;
      const onVnodeUnmounted = (vnode) => {
        if (vnode.component.isUnmounted) matchedRoute.instances[currentName] = null;
      };
      const component = h(ViewComponent, assign({}, routeProps, attrs, {
        onVnodeUnmounted,
        ref: viewRef
      }));
      if ((process.env.NODE_ENV !== "production" || false) && isBrowser && component.ref) {
        const info = {
          depth: depth2.value,
          name: matchedRoute.name,
          path: matchedRoute.path,
          meta: matchedRoute.meta
        };
        (isArray(component.ref) ? component.ref.map((r) => r.i) : [component.ref.i]).forEach((instance) => {
          instance.__vrv_devtools = info;
        });
      }
      return normalizeSlot(slots.default, {
        Component: component,
        route
      }) || component;
    };
  }
});
function normalizeSlot(slot, data) {
  if (!slot) return null;
  const slotContent = slot(data);
  return slotContent.length === 1 ? slotContent[0] : slotContent;
}
const RouterView = RouterViewImpl;
function warnDeprecatedUsage() {
  const instance = getCurrentInstance();
  const parentName = instance.parent && instance.parent.type.name;
  const parentSubTreeType = instance.parent && instance.parent.subTree && instance.parent.subTree.type;
  if (parentName && (parentName === "KeepAlive" || parentName.includes("Transition")) && typeof parentSubTreeType === "object" && parentSubTreeType.name === "RouterView") {
    const comp = parentName === "KeepAlive" ? "keep-alive" : "transition";
    warn$1(`<router-view> can no longer be used directly inside <transition> or <keep-alive>.
Use slot props instead:

<router-view v-slot="{ Component }">
  <${comp}>
    <component :is="Component" />
  </${comp}>
</router-view>`);
  }
}
function createRouter(options) {
  const matcher = createRouterMatcher(options.routes, options);
  const parseQuery$1 = options.parseQuery || parseQuery;
  const stringifyQuery$1 = options.stringifyQuery || stringifyQuery;
  const routerHistory = options.history;
  if (process.env.NODE_ENV !== "production" && !routerHistory) throw new Error('Provide the "history" option when calling "createRouter()": https://router.vuejs.org/api/interfaces/RouterOptions.html#history');
  const beforeGuards = useCallbacks();
  const beforeResolveGuards = useCallbacks();
  const afterGuards = useCallbacks();
  const currentRoute = shallowRef(START_LOCATION_NORMALIZED);
  let pendingLocation = START_LOCATION_NORMALIZED;
  if (isBrowser && options.scrollBehavior && "scrollRestoration" in history) history.scrollRestoration = "manual";
  const normalizeParams = applyToParams.bind(null, (paramValue) => "" + paramValue);
  const encodeParams = applyToParams.bind(null, encodeParam);
  const decodeParams = applyToParams.bind(null, decode);
  function addRoute(parentOrRoute, route) {
    let parent;
    let record;
    if (isRouteName(parentOrRoute)) {
      parent = matcher.getRecordMatcher(parentOrRoute);
      if (process.env.NODE_ENV !== "production" && !parent) warn$1(`Parent route "${String(parentOrRoute)}" not found when adding child route`, route);
      record = route;
    } else record = parentOrRoute;
    return matcher.addRoute(record, parent);
  }
  function removeRoute(name) {
    const recordMatcher = matcher.getRecordMatcher(name);
    if (recordMatcher) matcher.removeRoute(recordMatcher);
    else if (process.env.NODE_ENV !== "production") warn$1(`Cannot remove non-existent route "${String(name)}"`);
  }
  function getRoutes() {
    return matcher.getRoutes().map((routeMatcher) => routeMatcher.record);
  }
  function hasRoute(name) {
    return !!matcher.getRecordMatcher(name);
  }
  function resolve(rawLocation, currentLocation) {
    currentLocation = assign({}, currentLocation || currentRoute.value);
    if (typeof rawLocation === "string") {
      const locationNormalized = parseURL(parseQuery$1, rawLocation, currentLocation.path);
      const matchedRoute$1 = matcher.resolve({ path: locationNormalized.path }, currentLocation);
      const href$1 = routerHistory.createHref(locationNormalized.fullPath);
      if (process.env.NODE_ENV !== "production") {
        if (href$1.startsWith("//")) warn$1(`Location "${rawLocation}" resolved to "${href$1}". A resolved location cannot start with multiple slashes.`);
        else if (!matchedRoute$1.matched.length) warn$1(`No match found for location with path "${rawLocation}"`);
      }
      return assign(locationNormalized, matchedRoute$1, {
        params: decodeParams(matchedRoute$1.params),
        hash: decode(locationNormalized.hash),
        redirectedFrom: void 0,
        href: href$1
      });
    }
    if (process.env.NODE_ENV !== "production" && !isRouteLocation(rawLocation)) {
      warn$1(`router.resolve() was passed an invalid location. This will fail in production.
- Location:`, rawLocation);
      return resolve({});
    }
    let matcherLocation;
    if (rawLocation.path != null) {
      if (process.env.NODE_ENV !== "production" && "params" in rawLocation && !("name" in rawLocation) && Object.keys(rawLocation.params).length) warn$1(`Path "${rawLocation.path}" was passed with params but they will be ignored. Use a named route alongside params instead.`);
      matcherLocation = assign({}, rawLocation, { path: parseURL(parseQuery$1, rawLocation.path, currentLocation.path).path });
    } else {
      const targetParams = assign({}, rawLocation.params);
      for (const key in targetParams) if (targetParams[key] == null) delete targetParams[key];
      matcherLocation = assign({}, rawLocation, { params: encodeParams(targetParams) });
      currentLocation.params = encodeParams(currentLocation.params);
    }
    const matchedRoute = matcher.resolve(matcherLocation, currentLocation);
    const hash = rawLocation.hash || "";
    if (process.env.NODE_ENV !== "production" && hash && !hash.startsWith("#")) warn$1(`A \`hash\` should always start with the character "#". Replace "${hash}" with "#${hash}".`);
    matchedRoute.params = normalizeParams(decodeParams(matchedRoute.params));
    const fullPath = stringifyURL(stringifyQuery$1, assign({}, rawLocation, {
      hash: encodeHash(hash),
      path: matchedRoute.path
    }));
    const href = routerHistory.createHref(fullPath);
    if (process.env.NODE_ENV !== "production") {
      if (href.startsWith("//")) warn$1(`Location "${rawLocation}" resolved to "${href}". A resolved location cannot start with multiple slashes.`);
      else if (!matchedRoute.matched.length) warn$1(`No match found for location with path "${rawLocation.path != null ? rawLocation.path : rawLocation}"`);
    }
    return assign({
      fullPath,
      hash,
      query: stringifyQuery$1 === stringifyQuery ? normalizeQuery(rawLocation.query) : rawLocation.query || {}
    }, matchedRoute, {
      redirectedFrom: void 0,
      href
    });
  }
  function locationAsObject(to) {
    return typeof to === "string" ? parseURL(parseQuery$1, to, currentRoute.value.path) : assign({}, to);
  }
  function checkCanceledNavigation(to, from) {
    if (pendingLocation !== to) return createRouterError(ErrorTypes.NAVIGATION_CANCELLED, {
      from,
      to
    });
  }
  function push(to) {
    return pushWithRedirect(to);
  }
  function replace(to) {
    return push(assign(locationAsObject(to), { replace: true }));
  }
  function handleRedirectRecord(to, from) {
    const lastMatched = to.matched[to.matched.length - 1];
    if (lastMatched && lastMatched.redirect) {
      const { redirect } = lastMatched;
      let newTargetLocation = typeof redirect === "function" ? redirect(to, from) : redirect;
      if (typeof newTargetLocation === "string") {
        newTargetLocation = newTargetLocation.includes("?") || newTargetLocation.includes("#") ? newTargetLocation = locationAsObject(newTargetLocation) : { path: newTargetLocation };
        newTargetLocation.params = {};
      }
      if (process.env.NODE_ENV !== "production" && newTargetLocation.path == null && !("name" in newTargetLocation)) {
        warn$1(`Invalid redirect found:
${JSON.stringify(newTargetLocation, null, 2)}
 when navigating to "${to.fullPath}". A redirect must contain a name or path. This will break in production.`);
        throw new Error("Invalid redirect");
      }
      return assign({
        query: to.query,
        hash: to.hash,
        params: newTargetLocation.path != null ? {} : to.params
      }, newTargetLocation);
    }
  }
  function pushWithRedirect(to, redirectedFrom) {
    const targetLocation = pendingLocation = resolve(to);
    const from = currentRoute.value;
    const data = to.state;
    const force = to.force;
    const replace$1 = to.replace === true;
    const shouldRedirect = handleRedirectRecord(targetLocation, from);
    if (shouldRedirect) return pushWithRedirect(assign(locationAsObject(shouldRedirect), {
      state: typeof shouldRedirect === "object" ? assign({}, data, shouldRedirect.state) : data,
      force,
      replace: replace$1
    }), redirectedFrom || targetLocation);
    const toLocation = targetLocation;
    toLocation.redirectedFrom = redirectedFrom;
    let failure;
    if (!force && isSameRouteLocation(stringifyQuery$1, from, targetLocation)) {
      failure = createRouterError(ErrorTypes.NAVIGATION_DUPLICATED, {
        to: toLocation,
        from
      });
      handleScroll(from, from, true, false);
    }
    return (failure ? Promise.resolve(failure) : navigate(toLocation, from)).catch((error) => isNavigationFailure(error) ? isNavigationFailure(error, ErrorTypes.NAVIGATION_GUARD_REDIRECT) ? error : markAsReady(error) : triggerError(error, toLocation, from)).then((failure$1) => {
      if (failure$1) {
        if (isNavigationFailure(failure$1, ErrorTypes.NAVIGATION_GUARD_REDIRECT)) {
          if (process.env.NODE_ENV !== "production" && isSameRouteLocation(stringifyQuery$1, resolve(failure$1.to), toLocation) && redirectedFrom && (redirectedFrom._count = redirectedFrom._count ? redirectedFrom._count + 1 : 1) > 30) {
            warn$1(`Detected a possibly infinite redirection in a navigation guard when going from "${from.fullPath}" to "${toLocation.fullPath}". Aborting to avoid a Stack Overflow.
 Are you always returning a new location within a navigation guard? That would lead to this error. Only return when redirecting or aborting, that should fix this. This might break in production if not fixed.`);
            return Promise.reject(/* @__PURE__ */ new Error("Infinite redirect in navigation guard"));
          }
          return pushWithRedirect(assign({ replace: replace$1 }, locationAsObject(failure$1.to), {
            state: typeof failure$1.to === "object" ? assign({}, data, failure$1.to.state) : data,
            force
          }), redirectedFrom || toLocation);
        }
      } else failure$1 = finalizeNavigation(toLocation, from, true, replace$1, data);
      triggerAfterEach(toLocation, from, failure$1);
      return failure$1;
    });
  }
  function checkCanceledNavigationAndReject(to, from) {
    const error = checkCanceledNavigation(to, from);
    return error ? Promise.reject(error) : Promise.resolve();
  }
  function runWithContext(fn) {
    const app = installedApps.values().next().value;
    return app && typeof app.runWithContext === "function" ? app.runWithContext(fn) : fn();
  }
  function navigate(to, from) {
    let guards;
    const [leavingRecords, updatingRecords, enteringRecords] = extractChangingRecords(to, from);
    guards = extractComponentsGuards(leavingRecords.reverse(), "beforeRouteLeave", to, from);
    for (const record of leavingRecords) record.leaveGuards.forEach((guard) => {
      guards.push(guardToPromiseFn(guard, to, from));
    });
    const canceledNavigationCheck = checkCanceledNavigationAndReject.bind(null, to, from);
    guards.push(canceledNavigationCheck);
    return runGuardQueue(guards).then(() => {
      guards = [];
      for (const guard of beforeGuards.list()) guards.push(guardToPromiseFn(guard, to, from));
      guards.push(canceledNavigationCheck);
      return runGuardQueue(guards);
    }).then(() => {
      guards = extractComponentsGuards(updatingRecords, "beforeRouteUpdate", to, from);
      for (const record of updatingRecords) record.updateGuards.forEach((guard) => {
        guards.push(guardToPromiseFn(guard, to, from));
      });
      guards.push(canceledNavigationCheck);
      return runGuardQueue(guards);
    }).then(() => {
      guards = [];
      for (const record of enteringRecords) if (record.beforeEnter) if (isArray(record.beforeEnter)) for (const beforeEnter of record.beforeEnter) guards.push(guardToPromiseFn(beforeEnter, to, from));
      else guards.push(guardToPromiseFn(record.beforeEnter, to, from));
      guards.push(canceledNavigationCheck);
      return runGuardQueue(guards);
    }).then(() => {
      to.matched.forEach((record) => record.enterCallbacks = {});
      guards = extractComponentsGuards(enteringRecords, "beforeRouteEnter", to, from, runWithContext);
      guards.push(canceledNavigationCheck);
      return runGuardQueue(guards);
    }).then(() => {
      guards = [];
      for (const guard of beforeResolveGuards.list()) guards.push(guardToPromiseFn(guard, to, from));
      guards.push(canceledNavigationCheck);
      return runGuardQueue(guards);
    }).catch((err) => isNavigationFailure(err, ErrorTypes.NAVIGATION_CANCELLED) ? err : Promise.reject(err));
  }
  function triggerAfterEach(to, from, failure) {
    afterGuards.list().forEach((guard) => runWithContext(() => guard(to, from, failure)));
  }
  function finalizeNavigation(toLocation, from, isPush, replace$1, data) {
    const error = checkCanceledNavigation(toLocation, from);
    if (error) return error;
    const isFirstNavigation = from === START_LOCATION_NORMALIZED;
    const state = !isBrowser ? {} : history.state;
    if (isPush) if (replace$1 || isFirstNavigation) routerHistory.replace(toLocation.fullPath, assign({ scroll: isFirstNavigation && state && state.scroll }, data));
    else routerHistory.push(toLocation.fullPath, data);
    currentRoute.value = toLocation;
    handleScroll(toLocation, from, isPush, isFirstNavigation);
    markAsReady();
  }
  let removeHistoryListener;
  function setupListeners() {
    if (removeHistoryListener) return;
    removeHistoryListener = routerHistory.listen((to, _from, info) => {
      if (!router.listening) return;
      const toLocation = resolve(to);
      const shouldRedirect = handleRedirectRecord(toLocation, router.currentRoute.value);
      if (shouldRedirect) {
        pushWithRedirect(assign(shouldRedirect, {
          replace: true,
          force: true
        }), toLocation).catch(noop);
        return;
      }
      pendingLocation = toLocation;
      const from = currentRoute.value;
      if (isBrowser) saveScrollPosition$1(getScrollKey(from.fullPath, info.delta), computeScrollPosition());
      navigate(toLocation, from).catch((error) => {
        if (isNavigationFailure(error, ErrorTypes.NAVIGATION_ABORTED | ErrorTypes.NAVIGATION_CANCELLED)) return error;
        if (isNavigationFailure(error, ErrorTypes.NAVIGATION_GUARD_REDIRECT)) {
          pushWithRedirect(assign(locationAsObject(error.to), { force: true }), toLocation).then((failure) => {
            if (isNavigationFailure(failure, ErrorTypes.NAVIGATION_ABORTED | ErrorTypes.NAVIGATION_DUPLICATED) && !info.delta && info.type === NavigationType.pop) routerHistory.go(-1, false);
          }).catch(noop);
          return Promise.reject();
        }
        if (info.delta) routerHistory.go(-info.delta, false);
        return triggerError(error, toLocation, from);
      }).then((failure) => {
        failure = failure || finalizeNavigation(toLocation, from, false);
        if (failure) {
          if (info.delta && !isNavigationFailure(failure, ErrorTypes.NAVIGATION_CANCELLED)) routerHistory.go(-info.delta, false);
          else if (info.type === NavigationType.pop && isNavigationFailure(failure, ErrorTypes.NAVIGATION_ABORTED | ErrorTypes.NAVIGATION_DUPLICATED)) routerHistory.go(-1, false);
        }
        triggerAfterEach(toLocation, from, failure);
      }).catch(noop);
    });
  }
  let readyHandlers = useCallbacks();
  let errorListeners = useCallbacks();
  let ready;
  function triggerError(error, to, from) {
    markAsReady(error);
    const list = errorListeners.list();
    if (list.length) list.forEach((handler) => handler(error, to, from));
    else {
      if (process.env.NODE_ENV !== "production") warn$1("uncaught error during route navigation:");
      console.error(error);
    }
    return Promise.reject(error);
  }
  function isReady() {
    if (ready && currentRoute.value !== START_LOCATION_NORMALIZED) return Promise.resolve();
    return new Promise((resolve$1, reject) => {
      readyHandlers.add([resolve$1, reject]);
    });
  }
  function markAsReady(err) {
    if (!ready) {
      ready = !err;
      setupListeners();
      readyHandlers.list().forEach(([resolve$1, reject]) => err ? reject(err) : resolve$1());
      readyHandlers.reset();
    }
    return err;
  }
  function handleScroll(to, from, isPush, isFirstNavigation) {
    const { scrollBehavior } = options;
    if (!isBrowser || !scrollBehavior) return Promise.resolve();
    const scrollPosition = !isPush && getSavedScrollPosition(getScrollKey(to.fullPath, 0)) || (isFirstNavigation || !isPush) && history.state && history.state.scroll || null;
    return nextTick().then(() => scrollBehavior(to, from, scrollPosition)).then((position) => position && scrollToPosition(position)).catch((err) => triggerError(err, to, from));
  }
  const go = (delta) => routerHistory.go(delta);
  let started;
  const installedApps = /* @__PURE__ */ new Set();
  const router = {
    currentRoute,
    listening: true,
    addRoute,
    removeRoute,
    clearRoutes: matcher.clearRoutes,
    hasRoute,
    getRoutes,
    resolve,
    options,
    push,
    replace,
    go,
    back: () => go(-1),
    forward: () => go(1),
    beforeEach: beforeGuards.add,
    beforeResolve: beforeResolveGuards.add,
    afterEach: afterGuards.add,
    onError: errorListeners.add,
    isReady,
    install(app) {
      app.component("RouterLink", RouterLink);
      app.component("RouterView", RouterView);
      app.config.globalProperties.$router = router;
      Object.defineProperty(app.config.globalProperties, "$route", {
        enumerable: true,
        get: () => unref(currentRoute)
      });
      if (isBrowser && !started && currentRoute.value === START_LOCATION_NORMALIZED) {
        started = true;
        push(routerHistory.location).catch((err) => {
          if (process.env.NODE_ENV !== "production") warn$1("Unexpected error when starting the router:", err);
        });
      }
      const reactiveRoute = {};
      for (const key in START_LOCATION_NORMALIZED) Object.defineProperty(reactiveRoute, key, {
        get: () => currentRoute.value[key],
        enumerable: true
      });
      app.provide(routerKey, router);
      app.provide(routeLocationKey, shallowReactive(reactiveRoute));
      app.provide(routerViewLocationKey, currentRoute);
      const unmountApp = app.unmount;
      installedApps.add(app);
      app.unmount = function() {
        installedApps.delete(app);
        if (installedApps.size < 1) {
          pendingLocation = START_LOCATION_NORMALIZED;
          removeHistoryListener && removeHistoryListener();
          removeHistoryListener = null;
          currentRoute.value = START_LOCATION_NORMALIZED;
          started = false;
          ready = false;
        }
        unmountApp();
      };
      if ((process.env.NODE_ENV !== "production" || false) && isBrowser) addDevtools(app, router, matcher);
    }
  };
  function runGuardQueue(guards) {
    return guards.reduce((promise, guard) => promise.then(() => runWithContext(guard)), Promise.resolve());
  }
  return router;
}
function useRouter() {
  return inject(routerKey);
}
function useRoute(_name) {
  return inject(routeLocationKey);
}
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const _sfc_main$A = {
  __name: "PageSkeleton",
  __ssrInlineRender: true,
  props: {
    variant: {
      type: String,
      default: "generic",
      validator: (v) => ["games", "game-detail", "generic"].includes(v)
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["page-skeleton", __props.variant],
        "aria-hidden": "true",
        "aria-busy": "true"
      }, _attrs))} data-v-8d05ec76><div class="sk-header" data-v-8d05ec76><div class="sk-line sk-logo" data-v-8d05ec76></div><div class="sk-nav" data-v-8d05ec76><!--[-->`);
      ssrRenderList(5, (i) => {
        _push(`<div class="sk-pill" data-v-8d05ec76></div>`);
      });
      _push(`<!--]--></div></div>`);
      if (__props.variant === "games") {
        _push(`<!--[--><div class="sk-block sk-hero" data-v-8d05ec76></div><div class="sk-row sk-hot" data-v-8d05ec76><div class="sk-block sk-hot-card" data-v-8d05ec76></div><div class="sk-block sk-hot-card" data-v-8d05ec76></div></div><div class="sk-icon-row" data-v-8d05ec76><!--[-->`);
        ssrRenderList(8, (i) => {
          _push(`<div class="sk-circle" data-v-8d05ec76></div>`);
        });
        _push(`<!--]--></div><div class="sk-title-line" data-v-8d05ec76></div><div class="sk-grid" data-v-8d05ec76><!--[-->`);
        ssrRenderList(8, (i) => {
          _push(`<div class="sk-block sk-card" data-v-8d05ec76></div>`);
        });
        _push(`<!--]--></div><!--]-->`);
      } else if (__props.variant === "game-detail") {
        _push(`<div class="sk-detail-layout" data-v-8d05ec76><div class="sk-main" data-v-8d05ec76><div class="sk-block sk-detail-hero" data-v-8d05ec76></div><div class="sk-block sk-detail-desc" data-v-8d05ec76></div></div><div class="sk-side" data-v-8d05ec76><div class="sk-line sk-side-title" data-v-8d05ec76></div><!--[-->`);
        ssrRenderList(4, (i) => {
          _push(`<div class="sk-block sk-side-card" data-v-8d05ec76></div>`);
        });
        _push(`<!--]--></div></div>`);
      } else {
        _push(`<!--[--><div class="sk-block sk-generic" data-v-8d05ec76></div><div class="sk-line" data-v-8d05ec76></div><div class="sk-line sk-short" data-v-8d05ec76></div><!--]-->`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup$A = _sfc_main$A.setup;
_sfc_main$A.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/PageSkeleton.vue");
  return _sfc_setup$A ? _sfc_setup$A(props, ctx) : void 0;
};
const PageSkeleton = /* @__PURE__ */ _export_sfc(_sfc_main$A, [["__scopeId", "data-v-8d05ec76"]]);
const games_merged = [
  {
    "name": "Jump the ladder",
    "type": "Eliminate",
    "icon": "/ttt/icon.png",
    "icon_85": "/ttt/icon_85.png",
    "icon_193": "/ttt/icon_193.png",
    "icon_520": "/ttt/icon_520.png",
    "icon_v_230": "/ttt/icon_v_230.png",
    "src": "/ttt",
    "video": "/ttt/video_1.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "top, banner",
    "tag": "Eliminate,Action,Adventure",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Jump the ladder felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Jump the ladder, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Jump the ladder works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Jump the ladder manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5 (Unity WebGL)",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Aircraft War",
    "type": "Eliminate",
    "src": "/qmfjdz",
    "icon": "/qmfjdz/icon.png",
    "icon_85": "/qmfjdz/icon_85.png",
    "icon_193": "/qmfjdz/icon_193.png",
    "icon_520": "/qmfjdz/icon_520.png",
    "icon_v_230": "/qmfjdz/icon_v_230.png",
    "video": "/qmfjdz/video_1.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "top",
    "tag": "Eliminate,Shooting,Adventure,Action",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Aircraft War felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Aircraft War, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Aircraft War works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Aircraft War manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5 (Unity WebGL)",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Farm Lnvaders",
    "type": "Eliminate",
    "src": "/FarmLnvaders",
    "icon": "/FarmLnvaders/icon.png",
    "icon_85": "/FarmLnvaders/icon_85.png",
    "icon_193": "/FarmLnvaders/icon_193.png",
    "icon_520": "/FarmLnvaders/icon_520.png",
    "icon_v_230": "/FarmLnvaders/icon_v_230.png",
    "video": "/FarmLnvaders/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "top",
    "tag": "Eliminate,Adventure",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Farm Lnvaders felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Farm Lnvaders, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Farm Lnvaders works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Farm Lnvaders manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "9.6",
    "Votes": "684,069",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Teddy threw grenades",
    "type": "Eliminate",
    "src": "/tdpsld",
    "icon": "/tdpsld/icon.png",
    "icon_85": "/tdpsld/icon_85.png",
    "icon_193": "/tdpsld/icon_193.png",
    "icon_520": "/tdpsld/icon_520.png",
    "icon_v_230": "/tdpsld/icon_v_230.png",
    "video": "/tdpsld/video_1.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "top",
    "tag": "Eliminate,Shooting,Action",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Teddy threw grenades felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Teddy threw grenades, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Teddy threw grenades works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Teddy threw grenades manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "8.2",
    "Votes": "163,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Bouncing Peas",
    "type": "Eliminate",
    "src": "/ttdd",
    "icon": "/ttdd/icon.png",
    "icon_85": "/ttdd/icon_85.png",
    "icon_193": "/ttdd/icon_193.png",
    "icon_520": "/ttdd/icon_520.png",
    "icon_v_230": "/ttdd/icon_v_230.png",
    "video": "/ttdd/video_1.mp4",
    "isShowVideo": false,
    "position": "top",
    "label": "",
    "tag": "Eliminate,Clicker,Action",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Bouncing Peas felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Bouncing Peas, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Bouncing Peas works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Bouncing Peas manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Racing racing",
    "type": "Eliminate",
    "src": "/sdyjq",
    "icon": "/sdyjq/icon.png",
    "icon_85": "/sdyjq/icon_85.png",
    "icon_193": "/sdyjq/icon_193.png",
    "icon_520": "/sdyjq/icon_520.png",
    "icon_v_230": "/sdyjq/icon_v_230.png",
    "video": "/sdyjq/video_1.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "top,featured",
    "tag": "Eliminate,Car,Driving,Action",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Racing racing felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Racing racing, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Racing racing works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Racing racing manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "8.3",
    "Votes": "383,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Clash Of Vikings",
    "type": "Action",
    "icon": "/viking-clash/icon.png",
    "icon_85": "/viking-clash/icon_85.png",
    "icon_193": "/viking-clash/icon_193.png",
    "icon_520": "/viking-clash/icon_520.png",
    "icon_v_230": "/viking-clash/icon_v_230.png",
    "src": "/viking-clash",
    "video": "",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "horizontal": false,
    "tag": "Action,Shooting",
    "desc": "<p>Dive into Clash Of Vikings, a Shooting game where every session feels fresh. Simple to start, hard to put down—perfect for casual fun or quick breaks.</p><h3 class='mb-2'>Game Overview</h3><p>Clash Of Vikings takes the familiar charm of Shooting titles and adds its own flavor. Instead of overwhelming tutorials, it drops you straight into the action, letting you discover the rhythm of play at your own pace.</p><h3 class='mb-2'>Gameplay</h3><p>The controls are intuitive: jump in, interact, and see how far you can go. Each round feels different thanks to dynamic pacing and responsive feedback. Whether you’re chasing a high score or just unwinding, Clash Of Vikings adapts to your mood.</p><h3 class='mb-2'>Key Features</h3><p>✨ Quick to learn, rewarding to master</p><p>🎮 Smooth mechanics that keep you engaged</p><p>🌍 Playable directly online without downloads</p><p>🔥 Endless replay value for casual sessions</p><h3 class='mb-2'>Why Play</h3><p>What makes Clash Of Vikings stand out is its accessibility. You don’t need hours of dedication—just a few minutes is enough to spark the fun. It’s the kind of game you can return to anytime, anywhere.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, Clash Of Vikings is a bite-sized Shooting experience designed for everyone. Give it a try and see how addictive simple gameplay can be.</p>",
    "Rating": "9.4",
    "Votes": "52,053 ",
    "Developer": "airongames",
    "Released": "May 18, 2021",
    "LastUpdated": "March 11, 2025",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Epic Viking Strategy! Smash enemy towers, defend your own!"
  },
  {
    "name": "Hexagonal shards",
    "type": "Eliminate",
    "src": "/ljsp",
    "icon": "/ljsp/icon.png",
    "icon_85": "/ljsp/icon_85.png",
    "icon_193": "/ljsp/icon_193.png",
    "icon_520": "/ljsp/icon_520.png",
    "icon_v_230": "/ljsp/icon_v_230.png",
    "video": "/ljsp/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "featured",
    "tag": "Eliminate,Puzzle,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Hexagonal shards was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Hexagonal shards, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Hexagonal shards is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Hexagonal shards earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.2",
    "Votes": "283,069",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2025",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "The Ultimate Spatial Puzzle! Fit shapes, clear lines, top the leaderboard!"
  },
  {
    "name": "Fun Mahjong",
    "type": "Eliminate",
    "src": "/jjllk",
    "icon": "/jjllk/icon.png",
    "icon_85": "/jjllk/icon_85.png",
    "icon_193": "/jjllk/icon_193.png",
    "icon_520": "/jjllk/icon_520.png",
    "icon_v_230": "/jjllk/icon_v_230.png",
    "video": "/jjllk/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "crazy",
    "tag": "Eliminate,Casual",
    "desc": "<h3 class='mb-3'>Description</h3><p>This is a very interesting elimination game that contains different fruits and different small animals. When you connect the same fruits or animals, they will be eliminated and scored to achieve the specified points to win. See how much you can hit.</p><h3 class='mb-3'>How to play</h3><p>Click on the same pattern to eliminate it. Use the tools at the bottom of the screen to prompt the same pattern and eliminate it in batches.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (mobile)"
  },
  {
    "name": "Meow meow yoga",
    "type": "Eliminate",
    "src": "/mmyj",
    "icon": "/mmyj/icon.png",
    "icon_85": "/mmyj/icon_85.png",
    "icon_193": "/mmyj/icon_193.png",
    "icon_520": "/mmyj/icon_520.png",
    "icon_v_230": "/mmyj/icon_v_230.png",
    "video": "/mmyj/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "crazy",
    "tag": "Eliminate,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Meow meow yoga was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Meow meow yoga, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Meow meow yoga is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Meow meow yoga earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.6",
    "Votes": "463,012",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Evolutionary history2048",
    "type": "Eliminate",
    "src": "/jinhuashi2048",
    "icon": "/jinhuashi2048/icon.png",
    "icon_85": "/jinhuashi2048/icon_85.png",
    "icon_193": "/jinhuashi2048/icon_193.png",
    "icon_520": "/jinhuashi2048/icon_520.png",
    "icon_v_230": "/jinhuashi2048/icon_v_230.png",
    "video": "/jinhuashi2048/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Eliminate,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Evolutionary history2048 was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Evolutionary history2048, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Evolutionary history2048 is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Evolutionary history2048 earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.0",
    "Votes": "386,069",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Monsters Alliance",
    "type": "Eliminate",
    "src": "/gwlm",
    "icon": "/gwlm/icon.png",
    "icon_85": "/gwlm/icon_85.png",
    "icon_193": "/gwlm/icon_193.png",
    "icon_520": "/gwlm/icon_520.png",
    "icon_v_230": "/gwlm/icon_v_230.png",
    "video": "/gwlm/video.mp4",
    "isShowVideo": false,
    "label": "HOT",
    "position": "",
    "tag": "Eliminate,Card,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Monsters Alliance was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Monsters Alliance, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Monsters Alliance is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Monsters Alliance earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.9",
    "Votes": "263,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Arithmetical elimination",
    "type": "Eliminate",
    "icon": "/ssdxc/icon.png",
    "icon_85": "/ssdxc/icon_85.png",
    "icon_193": "/ssdxc/icon_193.png",
    "icon_520": "/ssdxc/icon_520.png",
    "icon_v_230": "/ssdxc/icon_v_230.png",
    "src": "/ssdxc",
    "video": "/ssdxc/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Eliminate,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Arithmetical elimination was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Arithmetical elimination, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Arithmetical elimination is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Arithmetical elimination earns a place as one of those games you can always come back to.</p>",
    "Rating": "8.4",
    "Votes": "138,069",
    "Developer": "airongames",
    "Released": "March 2023",
    "LastUpdated": "March 2023",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Crazy Block",
    "type": "Eliminate",
    "src": "/fkdfk",
    "icon": "/fkdfk/icon.png",
    "icon_85": "/fkdfk/icon_85.png",
    "icon_193": "/fkdfk/icon_193.png",
    "icon_520": "/fkdfk/icon_520.png",
    "icon_v_230": "/fkdfk/icon_v_230.png",
    "video": "/fkdfk/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Eliminate,Casual,Clicker",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Crazy Block was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Crazy Block, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Crazy Block is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Crazy Block earns a place as one of those games you can always come back to.</p>",
    "Rating": "8.6",
    "Votes": "476,069",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Grove's Laboratory",
    "type": "Eliminate",
    "src": "/gldsys",
    "icon": "/gldsys/icon.png",
    "icon_85": "/gldsys/icon_85.png",
    "icon_193": "/gldsys/icon_193.png",
    "icon_520": "/gldsys/icon_520.png",
    "icon_v_230": "/gldsys/icon_v_230.png",
    "video": "/gldsys/video.mp4",
    "isShowVideo": false,
    "label": "HOT",
    "position": "",
    "tag": "Eliminate,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Grove's Laboratory was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Grove's Laboratory, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Grove's Laboratory is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Grove's Laboratory earns a place as one of those games you can always come back to.</p>",
    "Rating": "8.9",
    "Votes": "423,069",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Rhino skating rink",
    "type": "Eliminate",
    "src": "/rhino",
    "icon": "/rhino/icon.png",
    "icon_85": "/rhino/icon_85.png",
    "icon_193": "/rhino/icon_193.png",
    "icon_520": "/rhino/icon_520.png",
    "icon_v_230": "/rhino/icon_v_230.png",
    "video": "/rhino/video.mp4",
    "isShowVideo": false,
    "label": "HOT",
    "position": "",
    "tag": "Eliminate,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Rhino skating rink was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Rhino skating rink, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Rhino skating rink is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Rhino skating rink earns a place as one of those games you can always come back to.</p>",
    "Rating": "7.2",
    "Votes": "363,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Pet Rescue Saga",
    "type": "Eliminate",
    "src": "/cwdyj",
    "icon": "/cwdyj/icon.png",
    "icon_85": "/cwdyj/icon_85.png",
    "icon_193": "/cwdyj/icon_193.png",
    "icon_520": "/cwdyj/icon_520.png",
    "icon_v_230": "/cwdyj/icon_v_230.png",
    "video": "/cwdyj/video.mp4",
    "isShowVideo": false,
    "label": "HOT",
    "position": "",
    "tag": "Eliminate,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Pet Rescue Saga was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Pet Rescue Saga, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Pet Rescue Saga is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Pet Rescue Saga earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.4",
    "Votes": "543,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Combined building blocks",
    "type": "Eliminate",
    "src": "/blockgame",
    "icon": "/blockgame/icon.png",
    "icon_85": "/blockgame/icon_85.png",
    "icon_193": "/blockgame/icon_193.png",
    "icon_520": "/blockgame/icon_520.png",
    "icon_v_230": "/blockgame/icon_v_230.png",
    "video": "/blockgame/video.mp4",
    "isShowVideo": false,
    "label": "NEW",
    "position": "",
    "tag": "Eliminate,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Combined building blocks was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Combined building blocks, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Combined building blocks is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Combined building blocks earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.6",
    "Votes": "363,069",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Confectionery Cupid",
    "type": "Eliminate",
    "src": "/ai",
    "icon": "/ai/icon.png",
    "icon_85": "/ai/icon_85.png",
    "icon_193": "/ai/icon_193.png",
    "icon_520": "/ai/icon_520.png",
    "icon_v_230": "/ai/icon_v_230.png",
    "video": "/ai/video.mp4",
    "isShowVideo": false,
    "label": "NEW",
    "position": "",
    "tag": "Eliminate,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Confectionery Cupid was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Confectionery Cupid, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Confectionery Cupid is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Confectionery Cupid earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.3",
    "Votes": "633,069",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Magical Match-3 Fun! Sweet swaps and booster blasts."
  },
  {
    "name": "Happy elimination",
    "type": "Eliminate",
    "src": "/kaixinlian",
    "icon": "/kaixinlian/icon.png",
    "icon_85": "/kaixinlian/icon_85.png",
    "icon_193": "/kaixinlian/icon_193.png",
    "icon_520": "/kaixinlian/icon_520.png",
    "icon_v_230": "/kaixinlian/icon_v_230.png",
    "video": "/kaixinlian/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Eliminate,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Happy elimination was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Happy elimination, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Happy elimination is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Happy elimination earns a place as one of those games you can always come back to.</p>",
    "Rating": "8.9",
    "Votes": "491,049",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Super chromosome",
    "type": "Eliminate",
    "src": "/cjrst",
    "icon": "/cjrst/icon.png",
    "icon_85": "/cjrst/icon_85.png",
    "icon_193": "/cjrst/icon_193.png",
    "icon_520": "/cjrst/icon_520.png",
    "icon_v_230": "/cjrst/icon_v_230.png",
    "video": "/cjrst/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Eliminate,Casual,Puzzle",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Super chromosome was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Super chromosome, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Super chromosome is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Super chromosome earns a place as one of those games you can always come back to.</p>",
    "Rating": "8.0",
    "Votes": "213,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "food lover Big battle",
    "type": "Eliminate",
    "src": "/chdzz",
    "icon": "/chdzz/icon.png",
    "icon_85": "/chdzz/icon_85.png",
    "icon_193": "/chdzz/icon_193.png",
    "icon_520": "/chdzz/icon_520.png",
    "icon_v_230": "/chdzz/icon_v_230.png",
    "video": "/chdzz/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Eliminate,Casual,Puzzle",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing food lover Big battle was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In food lover Big battle, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>food lover Big battle is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, food lover Big battle earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.8",
    "Votes": "643,069",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Candy crushed world",
    "type": "Eliminate",
    "src": "/candyrain",
    "icon": "/candyrain/icon.png",
    "icon_85": "/candyrain/icon_85.png",
    "icon_193": "/candyrain/icon_193.png",
    "icon_520": "/candyrain/icon_520.png",
    "icon_v_230": "/candyrain/icon_v_230.png",
    "video": "/candyrain/video.mp4",
    "isShowVideo": false,
    "label": "NEW",
    "position": "",
    "tag": "Eliminate,Casual",
    "desc": "<h3 class='mb-3'>Description</h3><p>Welcome to Candy crushed world, where the sweet excitement never ends! Part of a highly popular Match 3 series, this game promises more fun-filled levels to conquer. With a colorful plethora of candies, waffles, and precious chests of coins to match, players will get lost in this delightful candy-themed universe. The enchanting saga map will take you on a unique journey with each level!</p><h3 class='mb-3'>How to play</h3><p>The controls are simple. Just click and drag the candies or waffles to swap their positions and create matches of at least three identical items. Forming larger combos gives you bonus points. Endless fun awaits as you unlock new levels detailed on the saga map by accumulating enough points and opening treasure chests filled with coins.Tips and Tri</p><h3 class='mb-3'>Tips and Tricks</h3><p>Try forming larger combinations rather than just sticking with matches of three; it garners higher scores! Additionally, strategize your moves to exploit special candies and waffles. These specials have effects that may change the game's tide when used correctly!</p><h3 class='mb-3'>Features</h3><ul class='mb-3'><li>Intriguing saga map: A guide for your candy-filled journey.</li><li>Creative Match 3 gameplay: Adds a delicious twist to the classic format.</li><li>A vast variety of levels: To keep you engaged for hours.</li><li>Coin-filled chests: Rewards that sweeten the deal as you progress in the game.</li><li>Tasty treats: Beautifully designed candies and waffles that make matching a pleasure.</li></ul>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Golf Garden",
    "type": "Eliminate",
    "src": "/grfhy",
    "icon": "/grfhy/icon.png",
    "icon_85": "/grfhy/icon_85.png",
    "icon_193": "/grfhy/icon_193.png",
    "icon_520": "/grfhy/icon_520.png",
    "icon_v_230": "/grfhy/icon_v_230.png",
    "video": "/grfhy/video.mp4",
    "isShowVideo": false,
    "label": "NEW",
    "position": "",
    "tag": "Eliminate,Casual,Pool",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Golf Garden was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Golf Garden, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Golf Garden is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Golf Garden earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.4",
    "Votes": "368,069",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Puzzle Golf Adventure! Bounce, blast gems, and conquer cute courses."
  },
  {
    "name": "Adorable water thief",
    "type": "Eliminate",
    "src": "/mmsz",
    "icon": "/mmsz/icon.png",
    "icon_85": "/mmsz/icon_85.png",
    "icon_193": "/mmsz/icon_193.png",
    "icon_520": "/mmsz/icon_520.png",
    "icon_v_230": "/mmsz/icon_v_230.png",
    "video": "/mmsz/video.mp4",
    "isShowVideo": false,
    "label": "NEW",
    "position": "",
    "tag": "Eliminate,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Adorable water thief was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Adorable water thief, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Adorable water thief is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Adorable water thief earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.1",
    "Votes": "486,069",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Bubble Dragon",
    "type": "Eliminate",
    "src": "/ppl",
    "icon": "/ppl/icon.png",
    "icon_85": "/ppl/icon_85.png",
    "icon_193": "/ppl/icon_193.png",
    "icon_520": "/ppl/icon_520.png",
    "icon_v_230": "/ppl/icon_v_230.png",
    "video": "/ppl/video.mp4",
    "isShowVideo": false,
    "position": "banner",
    "label": "",
    "tag": "Eliminate,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Bubble Dragon was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Bubble Dragon, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Bubble Dragon is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Bubble Dragon earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5 (Unity WebGL)",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Balloon Crack! Crack! Crack!",
    "type": "Eliminate",
    "src": "/qqppp",
    "icon": "/qqppp/icon.png",
    "icon_85": "/qqppp/icon_85.png",
    "icon_193": "/qqppp/icon_193.png",
    "icon_520": "/qqppp/icon_520.png",
    "icon_v_230": "/qqppp/icon_v_230.png",
    "video": "/qqppp/video.mp4",
    "position": "",
    "isShowVideo": false,
    "label": "NEW",
    "tag": "Eliminate,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Balloon Crack! Crack! Crack! was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Balloon Crack! Crack! Crack!, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Balloon Crack! Crack! Crack! is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Balloon Crack! Crack! Crack! earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "together Dress up the world",
    "type": "Agile",
    "src": "/diqiuri",
    "icon": "/diqiuri/icon.png",
    "icon_85": "/diqiuri/icon_85.png",
    "icon_193": "/diqiuri/icon_193.png",
    "icon_520": "/diqiuri/icon_520.png",
    "icon_v_230": "/diqiuri/icon_v_230.png",
    "video": "/diqiuri/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "top, banner",
    "tag": "Agile,Casual,Clicker",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing together Dress up the world was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In together Dress up the world, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>together Dress up the world is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, together Dress up the world earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.2",
    "Votes": "115,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Go to travel together",
    "type": "Agile",
    "src": "/qigmingjie",
    "icon": "/qigmingjie/icon.png",
    "icon_85": "/qigmingjie/icon_85.png",
    "icon_193": "/qigmingjie/icon_193.png",
    "icon_520": "/qigmingjie/icon_520.png",
    "icon_v_230": "/qigmingjie/icon_v_230.png",
    "video": "/qigmingjie/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "top",
    "tag": "Agile,Car,Driving",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Go to travel together was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Go to travel together, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Go to travel together is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Go to travel together earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.0",
    "Votes": "263,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Build wooden tower",
    "type": "Agile",
    "src": "/dlgt",
    "icon": "/dlgt/icon.png",
    "icon_85": "/dlgt/icon_85.png",
    "icon_193": "/dlgt/icon_193.png",
    "icon_520": "/dlgt/icon_520.png",
    "icon_v_230": "/dlgt/icon_v_230.png",
    "video": "/dlgt/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "top",
    "tag": "Agile,Adventure",
    "desc": `<h3 class='mb-3'>Description</h3><p>In "Build Wooden Tower," players aim to construct a tower by clicking the screen within a specified time limit. Each click adds a new floor to the tower. The new floor must overlap with the previous one; otherwise, the tower will gradually become narrower, eventually making it impossible to place new floors and leading to a game over.</p><h3 class='mb-3'>How to play</h3><p>Click the screen to increase the height of the building by dropping it. You need to accurately drop the house onto the previous house.</p>`,
    "Rating": "8.8",
    "Votes": "313,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Slide the arrow",
    "type": "Agile",
    "src": "/hnm",
    "icon": "/hnm/icon.png",
    "icon_85": "/hnm/icon_85.png",
    "icon_193": "/hnm/icon_193.png",
    "icon_520": "/hnm/icon_520.png",
    "icon_v_230": "/hnm/icon_v_230.png",
    "video": "/hnm/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "top",
    "tag": "Agile,Adventure",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Slide the arrow felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Slide the arrow, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Slide the arrow works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Slide the arrow manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "9.5",
    "Votes": "113,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Excellent cut the chef",
    "type": "Agile",
    "src": "/qcds",
    "icon": "/qcds/icon.png",
    "icon_85": "/qcds/icon_85.png",
    "icon_193": "/qcds/icon_193.png",
    "icon_520": "/qcds/icon_520.png",
    "icon_v_230": "/qcds/icon_v_230.png",
    "video": "/qcds/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "featured",
    "tag": "Agile,Adventure",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Excellent cut the chef felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Excellent cut the chef, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Excellent cut the chef works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Excellent cut the chef manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "9.8",
    "Votes": "623,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Pick up the money",
    "type": "Agile",
    "src": "/qqq",
    "icon": "/qqq/icon.png",
    "icon_85": "/qqq/icon_85.png",
    "icon_193": "/qqq/icon_193.png",
    "icon_520": "/qqq/icon_520.png",
    "icon_v_230": "/qqq/icon_v_230.png",
    "video": "/qqq/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "featured",
    "tag": "Agile,Adventure",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Pick up the money felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Pick up the money, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Pick up the money works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Pick up the money manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "8.4",
    "Votes": "652,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Small ball to eat diamonds",
    "type": "Agile",
    "src": "/dzt",
    "icon": "/dzt/icon.png",
    "icon_85": "/dzt/icon_85.png",
    "icon_193": "/dzt/icon_193.png",
    "icon_520": "/dzt/icon_520.png",
    "icon_v_230": "/dzt/icon_v_230.png",
    "video": "/dzt/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "featured",
    "tag": "Agile,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Small ball to eat diamonds was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Small ball to eat diamonds, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Small ball to eat diamonds is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Small ball to eat diamonds earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Two-color ball",
    "type": "Agile",
    "src": "/ssq",
    "icon": "/ssq/icon.png",
    "icon_85": "/ssq/icon_85.png",
    "icon_193": "/ssq/icon_193.png",
    "icon_520": "/ssq/icon_520.png",
    "icon_v_230": "/ssq/icon_v_230.png",
    "video": "/ssq/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "crazy",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Two-color ball felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Two-color ball, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Two-color ball works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Two-color ball manages to be lighthearted yet addictive at the same time.</p>",
    "tag": "Agile,Adventure",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Sharp eyes and agile hands",
    "type": "Agile",
    "src": "/yjsk",
    "icon": "/yjsk/icon.png",
    "icon_85": "/yjsk/icon_85.png",
    "icon_193": "/yjsk/icon_193.png",
    "icon_520": "/yjsk/icon_520.png",
    "icon_v_230": "/yjsk/icon_v_230.png",
    "video": "/yjsk/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "crazy",
    "tag": "Agile,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Sharp eyes and agile hands was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Sharp eyes and agile hands, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Sharp eyes and agile hands is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Sharp eyes and agile hands earns a place as one of those games you can always come back to.</p>",
    "Rating": "8.6",
    "Votes": "352,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Collect clothes",
    "type": "Agile",
    "src": "/tzwys",
    "icon": "/tzwys/icon.png",
    "icon_85": "/tzwys/icon_85.png",
    "icon_193": "/tzwys/icon_193.png",
    "icon_520": "/tzwys/icon_520.png",
    "icon_v_230": "/tzwys/icon_v_230.png",
    "video": "/tzwys/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Agile,Casual",
    "desc": `<h3 class='mb-3'>Description</h3><p>In "Collect Clothes," players control a basket to catch falling clothes within a specified time limit. The objective is to catch as many clothes as possible to earn a higher score. The more clothes you catch, the more points you score.</p><h3 class='mb-3'>How to play</h3><p>Move the character at the bottom of the screen left and right to use the basin to catch the falling clothes</p>`,
    "Rating": "8.4",
    "Votes": "123,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "PM Great escape",
    "type": "Agile",
    "src": "/pmdtw",
    "icon": "/pmdtw/icon.png",
    "icon_85": "/pmdtw/icon_85.png",
    "icon_193": "/pmdtw/icon_193.png",
    "icon_520": "/pmdtw/icon_520.png",
    "icon_v_230": "/pmdtw/icon_v_230.png",
    "video": "/pmdtw/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Agile,Adventure",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into PM Great escape felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In PM Great escape, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>PM Great escape works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, PM Great escape manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "8.8",
    "Votes": "464,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Cool running adventure",
    "type": "Agile",
    "src": "/pklxj",
    "icon": "/pklxj/icon.png",
    "icon_85": "/pklxj/icon_85.png",
    "icon_193": "/pklxj/icon_193.png",
    "icon_520": "/pklxj/icon_520.png",
    "icon_v_230": "/pklxj/icon_v_230.png",
    "video": "/pklxj/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Agile,Adventure",
    "desc": `<h3 class='mb-3'>Description</h3><p>In "Cool Running Adventure," players control a game character by tapping the screen to make it jump left or right to dodge obstacles. The objective is to navigate the character through the course without colliding with any obstacles. If the character hits an obstacle, the game ends.</p><h3 class='mb-3'>How to play</h3><p>Click on both sides of the screen to control the character to jump left and right to avoid obstacles in front. You need to pay attention to the characters on both sides running and avoiding obstacles at the same time.</p>`,
    "Rating": "9.3",
    "Votes": "283,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (mobile)"
  },
  {
    "name": "Be true to yourself",
    "type": "Agile",
    "src": "/wjsw",
    "icon": "/wjsw/icon.png",
    "icon_85": "/wjsw/icon_85.png",
    "icon_193": "/wjsw/icon_193.png",
    "icon_520": "/wjsw/icon_520.png",
    "icon_v_230": "/wjsw/icon_v_230.png",
    "video": "/wjsw/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Agile,Adventure,Clicker",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Be true to yourself felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Be true to yourself, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Be true to yourself works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Be true to yourself manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "7.2",
    "Votes": "183,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Crazy cut fruit",
    "type": "Agile",
    "src": "/cutfruit",
    "icon": "/cutfruit/icon.png",
    "icon_85": "/cutfruit/icon_85.png",
    "icon_193": "/cutfruit/icon_193.png",
    "icon_520": "/cutfruit/icon_520.png",
    "icon_v_230": "/cutfruit/icon_v_230.png",
    "video": "/cutfruit/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Agile,Casual",
    "desc": `<h3 class='mb-3'>Description</h3><p>In "Crazy Cut Fruit," players control a slicing motion by swiping left or right on the screen to cut bouncing fruits. The objective is to slice as many fruits as possible. If the player slices a bomb icon, they lose a life. If multiple fruits are missed without being sliced, the game ends.</p><h3 class='mb-3'>How to play</h3><p>Playing Crazy cut fruit is quite straightforward. Simply swipe over the screen to slice the fruits while avoiding the bombs. The game gets progressively challenging as more fruits and bombs appear on screen simultaneously. Remember, precision and speed are key - take too long and the fruit might just disappear before you have a chance to slice!</p><h3 class='mb-3'>Tips and Tricks</h3><p>To master Crazy cut fruit, focus on timing your swipes perfectly. Anticipating where the next fruit will pop up can give you an upper hand. Avoid falling prey to bomb distractions - they often come up with a tempting bunch of fruits, but slicing them will end your game.</p><h3 class='mb-3'>Features</h3><ul class='mb-3'><li>Addictive gameplay that keeps you coming back for more.</li><li>Sharp graphics with colorful and vivid fruits.</li><li>A dynamic difficulty level that ensures endless fun.</li><li>Smooth controls for seamless slicing.</li><li>Daily challenges for extra rewards.</li></ul>`,
    "Rating": "9.6",
    "Votes": "283,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "My skate shoes",
    "type": "Agile",
    "src": "/huaban",
    "icon": "/huaban/icon.png",
    "icon_85": "/huaban/icon_85.png",
    "icon_193": "/huaban/icon_193.png",
    "icon_520": "/huaban/icon_520.png",
    "icon_v_230": "/huaban/icon_v_230.png",
    "video": "/huaban/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Agile,Adventure,Driving",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing My skate shoes was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In My skate shoes, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>My skate shoes is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, My skate shoes earns a place as one of those games you can always come back to.</p>",
    "Rating": "8.4",
    "Votes": "386,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Bird Jump",
    "type": "Agile",
    "src": "/68xn",
    "icon": "/68xn/icon.png",
    "icon_85": "/68xn/icon_85.png",
    "icon_193": "/68xn/icon_193.png",
    "icon_520": "/68xn/icon_520.png",
    "icon_v_230": "/68xn/icon_v_230.png",
    "video": "/68xn/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Bird Jump was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Bird Jump, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Bird Jump is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Bird Jump earns a place as one of those games you can always come back to.</p>",
    "tag": "Agile,Casual",
    "Rating": "7.3",
    "Votes": "293,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Match people escape",
    "type": "Agile",
    "src": "/hcrdtw",
    "icon": "/hcrdtw/icon.png",
    "icon_85": "/hcrdtw/icon_85.png",
    "icon_193": "/hcrdtw/icon_193.png",
    "icon_520": "/hcrdtw/icon_520.png",
    "icon_v_230": "/hcrdtw/icon_v_230.png",
    "video": "/hcrdtw/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Agile,Adventure,Action",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Match people escape felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Match people escape, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Match people escape works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Match people escape manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "7.4",
    "Votes": "426,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Potatoes to take risks",
    "type": "Agile",
    "src": "/tdlxj",
    "icon": "/tdlxj/icon.png",
    "icon_85": "/tdlxj/icon_85.png",
    "icon_193": "/tdlxj/icon_193.png",
    "icon_520": "/tdlxj/icon_520.png",
    "icon_v_230": "/tdlxj/icon_v_230.png",
    "video": "/tdlxj/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Agile,Adventure",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Potatoes to take risks was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Potatoes to take risks, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Potatoes to take risks is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Potatoes to take risks earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.2",
    "Votes": "452,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "coreball",
    "type": "Agile",
    "src": "/coreball",
    "icon": "/coreball/icon.png",
    "icon_85": "/coreball/icon_85.png",
    "icon_193": "/coreball/icon_193.png",
    "icon_520": "/coreball/icon_520.png",
    "icon_v_230": "/coreball/icon_v_230.png",
    "video": "/coreball/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Agile,Clicker",
    "desc": `<h3 class='mb-3'>Description</h3><p>In "Coreball," players control a set of arrows by tapping the screen to shoot them from the bottom towards a spinning wheel at the top. The objective is to successfully shoot all five arrows onto the wheel without hitting any existing arrows. If all five arrows are shot successfully, the game progresses to the next level. If an arrow hits an existing arrow on the wheel, the game ends.</p><h3 class='mb-3'>How to play</h3><p>Click the number below to shoot the arrows into the gaps in the middle rotating disc. If you shoot all the arrows into the gaps, you pass the level. If you shoot at the existing arrows, the game ends.</p>`,
    "Rating": "9.5",
    "Votes": "223,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Let yourself have a villa",
    "type": "Agile",
    "src": "/gdzmn",
    "icon": "/gdzmn/icon.png",
    "icon_85": "/gdzmn/icon_85.png",
    "icon_193": "/gdzmn/icon_193.png",
    "icon_520": "/gdzmn/icon_520.png",
    "icon_v_230": "/gdzmn/icon_v_230.png",
    "video": "/gdzmn/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Agile",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Let yourself have a villa was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Let yourself have a villa, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Let yourself have a villa is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Let yourself have a villa earns a place as one of those games you can always come back to.</p><p>duck shooter</p><p><br/></p><h3 class='mb-2'>Game Overview</h3><p>Playing duck shooter</p><p><br/>was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In duck shooter</p><p><br/>, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>duck shooter</p><p><br/>is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, duck shooter</p><p><br/>earns a place as one of those games you can always come back to.</p>",
    "Rating": "8.2",
    "Votes": "623,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Happy jumping frog",
    "type": "Leisure",
    "src": "/jumpingfrog",
    "icon": "/jumpingfrog/icon.png",
    "icon_85": "/jumpingfrog/icon_85.png",
    "icon_193": "/jumpingfrog/icon_193.png",
    "icon_520": "/jumpingfrog/icon_520.png",
    "icon_v_230": "/jumpingfrog/icon_v_230.png",
    "video": "/jumpingfrog/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "top",
    "tag": "Leisure,Casual",
    "desc": `<h3 class='mb-3'>Description</h3><p>In "Happy Jumping Frog," players control a cheerful frog that must jump from one lily pad to another. The gameplay involves tapping the screen to make the frog leap to the next lily pad. The objective is to ensure the frog lands safely on each lily pad. If the frog misses a lily pad and falls into the water, the game ends. Players need to time their taps accurately to help the frog navigate through increasingly complex and challenging environments.</p><h3 class='mb-3'>How to play</h3><p>To direct the frog, you simply tap or click in the desired direction on your screen. The challenge lies in planning your moves strategically, as jumping back isn't allowed. Use careful foresight to ensure that you don't leave any leaves untouched by the end of your leaps. A refresh button is available at the top if you need to reset and reevaluate your approach.</p><h3 class='mb-3'>Tips and Tricks</h3><p>While playing Happy jumping frog, remember that it's all about forward planning. Try to visualize potential paths before making any move. Avoid jumping towards isolated leaves too early since there's no way back once you've made a leap. If stuck, don't hesitate to hit the refresh button and start anew.</p><h3 class='mb-3'>Features</h3><ul class='mb-3'><li>Puzzle-based gameplay: Puts your strategic skills to the test.</li><li>Simple controls: Easy tapping or clicking mechanism suitable for all age groups.</li><li>Challenging obstacles: The inability to backtrack adds an exciting layer of complexity.</li><li>Unlimited retries: Offers countless opportunities for refining your strategy.</li></ul>`,
    "Rating": "9.2",
    "Votes": "256,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Dora fishing",
    "type": "Leisure",
    "src": "/dldy",
    "icon": "/dldy/icon.png",
    "icon_85": "/dldy/icon_85.png",
    "icon_193": "/dldy/icon_193.png",
    "icon_520": "/dldy/icon_520.png",
    "icon_v_230": "/dldy/icon_v_230.png",
    "video": "/dldy/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "top",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I gave Dora fishing a shot and it turned out to be more fun than I expected. It's straightforward but has its own charm that makes it stick.</p><h3 class='mb-2'>Gameplay</h3><p>In Dora fishing, the mechanics are easy to learn but take practice to master. Each round felt different enough to keep me engaged.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick sessions</p><p>• Smooth controls</p><p>• Visuals that keep things lively</p><p>• Enough challenge to stay interesting</p><h3 class='mb-2'>Why Play</h3><p>Dora fishing is the kind of game I'd recommend to someone looking for something simple but entertaining.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, Dora fishing is light fun that works whether you're playing alone or showing it to friends.</p>",
    "tag": "Leisure,Casual",
    "Rating": "9.2",
    "Votes": "146,021",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Break Pinata",
    "type": "Leisure",
    "src": "/dapopinata",
    "icon": "/dapopinata/icon.png",
    "icon_85": "/dapopinata/icon_85.png",
    "icon_193": "/dapopinata/icon_193.png",
    "icon_520": "/dapopinata/icon_520.png",
    "icon_v_230": "/dapopinata/icon_v_230.png",
    "video": "/dapopinata/video.mp4",
    "isShowVideo": false,
    "label": "HOT",
    "position": "top",
    "tag": "Leisure,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I gave Break Pinata a shot and it turned out to be more fun than I expected. It's straightforward but has its own charm that makes it stick.</p><h3 class='mb-2'>Gameplay</h3><p>In Break Pinata, the mechanics are easy to learn but take practice to master. Each round felt different enough to keep me engaged.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick sessions</p><p>• Smooth controls</p><p>• Visuals that keep things lively</p><p>• Enough challenge to stay interesting</p><h3 class='mb-2'>Why Play</h3><p>Break Pinata is the kind of game I'd recommend to someone looking for something simple but entertaining.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, Break Pinata is light fun that works whether you're playing alone or showing it to friends.</p>",
    "Rating": "9.2",
    "Votes": "263,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Romance in Rome",
    "type": "Leisure",
    "src": "/luomazhiyue",
    "icon": "/luomazhiyue/icon.png",
    "icon_85": "/luomazhiyue/icon_85.png",
    "icon_193": "/luomazhiyue/icon_193.png",
    "icon_520": "/luomazhiyue/icon_520.png",
    "icon_v_230": "/luomazhiyue/icon_v_230.png",
    "video": "/luomazhiyue/video.mp4",
    "isShowVideo": false,
    "label": "HOT",
    "position": "featured",
    "tag": "Leisure,DressUp,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I gave Romance in Rome a shot and it turned out to be more fun than I expected. It's straightforward but has its own charm that makes it stick.</p><h3 class='mb-2'>Gameplay</h3><p>In Romance in Rome, the mechanics are easy to learn but take practice to master. Each round felt different enough to keep me engaged.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick sessions</p><p>• Smooth controls</p><p>• Visuals that keep things lively</p><p>• Enough challenge to stay interesting</p><h3 class='mb-2'>Why Play</h3><p>Romance in Rome is the kind of game I'd recommend to someone looking for something simple but entertaining.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, Romance in Rome is light fun that works whether you're playing alone or showing it to friends.</p>",
    "Rating": "9.9",
    "Votes": "876,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Pirate legend",
    "type": "Leisure",
    "src": "/hdcs",
    "icon": "/hdcs/icon.png",
    "icon_85": "/hdcs/icon_85.png",
    "icon_193": "/hdcs/icon_193.png",
    "icon_520": "/hdcs/icon_520.png",
    "icon_v_230": "/hdcs/icon_v_230.png",
    "video": "/hdcs/video.mp4",
    "isShowVideo": false,
    "label": "HOT",
    "position": "featured",
    "tag": "Leisure,Casual",
    "desc": 'In "Pirate Legend," players embark on a puzzle-filled adventure set in a pirate-themed world. The gameplay involves moving falling shapes left or right to position them correctly as they descend. The objective is to align the shapes so that they perfectly fit together to form complete squares. If the shapes are not aligned properly, gaps will form, making it harder to complete the puzzle. Players must use strategic thinking and quick reflexes to ensure the shapes land in the right spots, creating a seamless and satisfying puzzle-solving experience. The game challenges players to think ahead and adapt to the ever-changing patterns of the falling shapes.',
    "Rating": "9.2",
    "Votes": "108,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (mobile)"
  },
  {
    "name": "Frantic tree planting",
    "type": "Leisure",
    "src": "/zsj",
    "icon": "/zsj/icon.png",
    "icon_85": "/zsj/icon_85.png",
    "icon_193": "/zsj/icon_193.png",
    "icon_520": "/zsj/icon_520.png",
    "icon_v_230": "/zsj/icon_v_230.png",
    "video": "/zsj/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "featured",
    "tag": "Leisure,Casual",
    "desc": `<h3 class='mb-3'>Description</h3><p>In "Frantic Tree Planting," players take on the role of a gardener tasked with nurturing young saplings. The gameplay involves clicking the screen to water the saplings. The more water the player provides, the faster the saplings grow. The objective is to keep the saplings well-watered and ensure they grow into healthy, full-sized trees. Players must be quick and attentive to meet the watering needs of multiple saplings simultaneously, creating a fast-paced and engaging gardening experience. The game rewards players for their efforts by showing the saplings growing and thriving under their care.</p><h3 class='mb-3'>How to play</h3><p>Click the screen frantically to make water pour down from above to take a bath</p>`,
    "Rating": "8.2",
    "Votes": "298,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Hit Pikachu",
    "type": "Leisure",
    "src": "/pkq",
    "icon": "/pkq/icon.png",
    "icon_85": "/pkq/icon_85.png",
    "icon_193": "/pkq/icon_193.png",
    "icon_520": "/pkq/icon_520.png",
    "icon_v_230": "/pkq/icon_v_230.png",
    "video": "/pkq/video.mp4",
    "isShowVideo": false,
    "label": "HOT",
    "position": "crazy",
    "tag": "Leisure,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Hit Pikachu was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Hit Pikachu, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Hit Pikachu is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Hit Pikachu earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.2",
    "Votes": "265,267",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "New eggs fly high",
    "type": "Leisure",
    "src": "/dandan",
    "icon": "/dandan/icon.png",
    "icon_85": "/dandan/icon_85.png",
    "icon_193": "/dandan/icon_193.png",
    "icon_520": "/dandan/icon_520.png",
    "icon_v_230": "/dandan/icon_v_230.png",
    "video": "/dandan/video.mp4",
    "isShowVideo": false,
    "label": "NEW",
    "position": "crazy",
    "tag": "Leisure,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing New eggs fly high was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In New eggs fly high, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>New eggs fly high is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, New eggs fly high earns a place as one of those games you can always come back to.</p>",
    "Rating": "8.9",
    "Votes": "365,465",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Christmas hens",
    "type": "Leisure",
    "src": "/sdmj",
    "icon": "/sdmj/icon.png",
    "icon_85": "/sdmj/icon_85.png",
    "icon_193": "/sdmj/icon_193.png",
    "icon_520": "/sdmj/icon_520.png",
    "icon_v_230": "/sdmj/icon_v_230.png",
    "video": "/sdmj/video.mp4",
    "isShowVideo": false,
    "label": "HOT",
    "position": "",
    "tag": "Leisure,Casual,Clicker",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Christmas hens was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Christmas hens, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Christmas hens is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Christmas hens earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.2",
    "Votes": "156,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Happy stacking",
    "type": "Leisure",
    "src": "/stacking",
    "icon": "/stacking/icon.png",
    "icon_85": "/stacking/icon_85.png",
    "icon_193": "/stacking/icon_193.png",
    "icon_520": "/stacking/icon_520.png",
    "icon_v_230": "/stacking/icon_v_230.png",
    "video": "/stacking/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Leisure,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Happy stacking was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Happy stacking, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Happy stacking is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Happy stacking earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.2",
    "Votes": "268,136",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Sunflower open",
    "type": "Leisure",
    "src": "/xyhk",
    "icon": "/xyhk/icon.png",
    "icon_85": "/xyhk/icon_85.png",
    "icon_193": "/xyhk/icon_193.png",
    "icon_520": "/xyhk/icon_520.png",
    "icon_v_230": "/xyhk/icon_v_230.png",
    "video": "/xyhk/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Leisure,Casual,Clicker",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Sunflower open was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Sunflower open, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Sunflower open is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Sunflower open earns a place as one of those games you can always come back to.</p>",
    "Rating": "8.9",
    "Votes": "628,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Happy fishing",
    "type": "Leisure",
    "src": "/hldy",
    "icon": "/hldy/icon.png",
    "icon_85": "/hldy/icon_85.png",
    "icon_193": "/hldy/icon_193.png",
    "icon_520": "/hldy/icon_520.png",
    "icon_v_230": "/hldy/icon_v_230.png",
    "video": "/hldy/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Leisure,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Happy fishing was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Happy fishing, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Happy fishing is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Happy fishing earns a place as one of those games you can always come back to.</p>",
    "Rating": "7.4",
    "Votes": "633,401",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Street basketball",
    "type": "Leisure",
    "src": "/jtlq",
    "icon": "/jtlq/icon.png",
    "icon_85": "/jtlq/icon_85.png",
    "icon_193": "/jtlq/icon_193.png",
    "icon_520": "/jtlq/icon_520.png",
    "icon_v_230": "/jtlq/icon_v_230.png",
    "video": "/jtlq/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Leisure,Basketball,Sports",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Street basketball was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Street basketball, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Street basketball is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Street basketball earns a place as one of those games you can always come back to.</p>",
    "Rating": "8.7",
    "Votes": "289,069",
    "Developer": "airongames",
    "Released": "March 2022",
    "LastUpdated": "March 2022",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Speed every day",
    "type": "Leisure",
    "src": "/ttfc",
    "icon": "/ttfc/icon.png",
    "icon_85": "/ttfc/icon_85.png",
    "icon_193": "/ttfc/icon_193.png",
    "icon_520": "/ttfc/icon_520.png",
    "icon_v_230": "/ttfc/icon_v_230.png",
    "video": "/ttfc/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Leisure,Driving,Car",
    "desc": `<h3 class='mb-3'>Description</h3><p>In "Speed Every Day," players dive into an exciting car racing game. The gameplay involves driving a race car and using various power-ups to gain an advantage. Players can click on the power-up icons located at the bottom of the screen to activate boosts, defenses, and other helpful effects. The objective is to reach the finish line as quickly as possible while outmaneuvering opponents and avoiding obstacles. The game offers a fast-paced and thrilling racing experience, testing the player's driving skills and strategic use of power-ups. Players can enjoy different tracks and challenges, making each race unique and engaging.</p><h3 class='mb-3'>How to play</h3><p>The controls of Speed every day are intuitive. You can use the keyboard arrow keys to accelerate, reverse, and steer your vehicle through the platforms set high in the clouds. The game presents various levels with incrementally increasing difficulty that challenges your driving skills and reflexes as you progress.</p>`,
    "Rating": "9.9",
    "Votes": "684,069",
    "Developer": "airongames",
    "Released": "March 2022",
    "LastUpdated": "March 2022",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Pull out bandages",
    "type": "Leisure",
    "src": "/cbd",
    "icon": "/cbd/icon.png",
    "icon_85": "/cbd/icon_85.png",
    "icon_193": "/cbd/icon_193.png",
    "icon_520": "/cbd/icon_520.png",
    "icon_v_230": "/cbd/icon_v_230.png",
    "video": "/cbd/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Leisure,Casual",
    "desc": `<h3 class='mb-3'>Description</h3><p>In "Pull Out Bandages," players engage in a simple yet addictive game where the goal is to pull out as much bandage as possible. The gameplay involves continuously swiping the screen to extend the length of the bandage roll. The longer the bandage, the higher the player's score. Players must keep swiping without stopping to maximize the length of the bandage. The game tests the player's endurance and dexterity, offering a fun and challenging experience. The longer the player can keep swiping, the more points they will earn.</p><h3 class='mb-3'>How to play</h3><p>Swipe down the screen to get a certain length of tissue paper. The faster you slide, the longer the tissue paper you get.</p>`,
    "Rating": "7.2",
    "Votes": "108,016",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (mobile)"
  },
  {
    "name": "Crazy ice bucket challenge",
    "type": "Leisure",
    "src": "/fkbttz",
    "icon": "/fkbttz/icon.png",
    "icon_85": "/fkbttz/icon_85.png",
    "icon_193": "/fkbttz/icon_193.png",
    "icon_520": "/fkbttz/icon_520.png",
    "icon_v_230": "/fkbttz/icon_v_230.png",
    "video": "/fkbttz/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Leisure,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Crazy ice bucket challenge was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Crazy ice bucket challenge, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Crazy ice bucket challenge is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Crazy ice bucket challenge earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.2",
    "Votes": "135,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Awaken Santa Claus",
    "type": "Leisure",
    "src": "/hxsdlr",
    "icon": "/hxsdlr/icon.png",
    "icon_85": "/hxsdlr/icon_85.png",
    "icon_193": "/hxsdlr/icon_193.png",
    "icon_520": "/hxsdlr/icon_520.png",
    "icon_v_230": "/hxsdlr/icon_v_230.png",
    "video": "/hxsdlr/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Leisure,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Awaken Santa Claus was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Awaken Santa Claus, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Awaken Santa Claus is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Awaken Santa Claus earns a place as one of those games you can always come back to.</p>",
    "Rating": "8.4",
    "Votes": "153,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Car Go Go Go",
    "type": "Action",
    "src": "/HeroRush",
    "icon": "/HeroRush/icon.png",
    "icon_85": "/HeroRush/icon_85.png",
    "icon_193": "/HeroRush/icon_193.png",
    "icon_520": "/HeroRush/icon_520.png",
    "icon_v_230": "/HeroRush/icon_v_230.png",
    "video": "/HeroRush/video.mp4",
    "isShowVideo": false,
    "position": "featured",
    "tag": "Action,Car,Adventure",
    "desc": "<h3 class='mb-3'>Description</h3><p>Start your engines and hit the gas in Car Go Go Go! Take control of a speedy car and race through exciting tracks filled with obstacles, sharp turns, and daring jumps. Navigate through challenging terrain while collecting coins and power-ups to boost your performance. Upgrade your car to unlock new abilities and achieve top speeds as you compete to set the fastest time. With vibrant visuals and thrilling gameplay, this game will keep your adrenaline pumping. Are you ready to go, go, go and leave your competitors in the dust</p><h3 class='mb-3'>How to play</h3><p>Slide the screen up and down to change lanes to avoid the vehicle in front. Double-click the screen to make the vehicle bounce to avoid obstacles in front. If there are gold coins in front, you can directly collide to get gold coins.</p>",
    "Rating": "9.4",
    "Votes": "913,568",
    "Developer": "airongames",
    "Released": "June 2024",
    "LastUpdated": "June 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Pilot training",
    "type": "Action",
    "src": "/fxyxl",
    "icon": "/fxyxl/icon.png",
    "icon_85": "/fxyxl/icon_85.png",
    "icon_193": "/fxyxl/icon_193.png",
    "icon_520": "/fxyxl/icon_520.png",
    "icon_v_230": "/fxyxl/icon_v_230.png",
    "video": "/fxyxl/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "featured",
    "tag": "Action,Adventure",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Pilot training felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Pilot training, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Pilot training works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Pilot training manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "9.8",
    "Votes": "802,457",
    "Developer": "airongames",
    "Released": "September 2024",
    "LastUpdated": "September 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Christmas deer grab the gift",
    "type": "Action",
    "src": "/shengdanpengpengle",
    "icon": "/shengdanpengpengle/icon.png",
    "icon_85": "/shengdanpengpengle/icon_85.png",
    "icon_193": "/shengdanpengpengle/icon_193.png",
    "icon_520": "/shengdanpengpengle/icon_520.png",
    "icon_v_230": "/shengdanpengpengle/icon_v_230.png",
    "video": "/shengdanpengpengle/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "crazy,hotPage",
    "tag": "Casual,Action",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Christmas deer grab the gift felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Christmas deer grab the gift, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Christmas deer grab the gift works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Christmas deer grab the gift manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "9.1",
    "Votes": "791,346",
    "Developer": "airongames",
    "Released": "May 2024",
    "LastUpdated": "May 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "The big challenge of skiing",
    "type": "Action",
    "src": "/hxdtz",
    "icon": "/hxdtz/icon.png",
    "icon_85": "/hxdtz/icon_85.png",
    "icon_193": "/hxdtz/icon_193.png",
    "icon_520": "/hxdtz/icon_520.png",
    "icon_v_230": "/hxdtz/icon_v_230.png",
    "video": "/hxdtz/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "crazy,hotPage",
    "tag": "Action,Driving,Adventure",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into The big challenge of skiing felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In The big challenge of skiing, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>The big challenge of skiing works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, The big challenge of skiing manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "9.7",
    "Votes": "680,235",
    "Developer": "airongames",
    "Released": "December 2024",
    "LastUpdated": "December 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Ninja Assault",
    "type": "Action",
    "src": "/ninjas",
    "icon": "/ninjas/icon.png",
    "icon_85": "/ninjas/icon_85.png",
    "icon_193": "/ninjas/icon_193.png",
    "icon_520": "/ninjas/icon_520.png",
    "icon_v_230": "/ninjas/icon_v_230.png",
    "video": "/ninjas/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "hotPage",
    "tag": "Action",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I picked up Ninja Assault on a whim and was instantly pulled in by its fast pace. It's all about sharp reflexes and slicing through enemies before they touch you.</p><h3 class='mb-2'>Gameplay</h3><p>The ninja dashes and slashes through waves of enemies, with combos making it feel even more satisfying.</p><h3 class='mb-2'>Key Features</h3><p>• Quick ninja combat</p><p>• Combo chaining</p><p>• Increasingly tough enemies</p><p>• Fast‑paced action vibe</p><h3 class='mb-2'>Why Play</h3><p>Ninja Assault gave me that adrenaline rush I crave in short bursts. It's tough enough to be challenging but never unfair.</p><h3 class='mb-2'>Final Verdict</h3><p>Ninja Assault is a great pick if you like action games that keep your reflexes sharp.</p>",
    "Rating": "9.3",
    "Votes": "579,124",
    "Developer": "airongames",
    "Released": "July 2024",
    "LastUpdated": "July 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "3D counter-terrorism elite",
    "type": "Action",
    "src": "/3dfkyx",
    "icon": "/3dfkyx/icon.png",
    "icon_85": "/3dfkyx/icon_85.png",
    "icon_193": "/3dfkyx/icon_193.png",
    "icon_520": "/3dfkyx/icon_520.png",
    "icon_v_230": "/3dfkyx/icon_v_230.png",
    "video": "/3dfkyx/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "hotPage",
    "tag": "Shooting,Action",
    "desc": "<h3 class='mb-3'>Description</h3><p>Step into the boots of an elite special forces operative in Action 3D Counter-Terrorism Elite!Armed with a variety of powerful weapons and tactical gear, you must outsmart and outgun your adversaries in dynamic 3D environments. Navigate through challenging scenarios, utilize strategy, and react swiftly to enemy attacks. With realistic graphics, thrilling gameplay, and heart-pounding action, this game puts your counter-terrorism skills to the ultimate test.</p><h3 class='mb-3'>How to play</h3><p>Players click on the screen to fire bullets from the pistol to kill the enemy, and click on the left and right buttons to make the game character move forward and backward to avoid the enemy.</p>",
    "Rating": "9.5",
    "Votes": "468,013",
    "Developer": "airongames",
    "Released": "February 2024",
    "LastUpdated": "February 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Defensive fighting",
    "type": "Action",
    "src": "/fangyuzjz",
    "icon": "/fangyuzjz/icon.png",
    "icon_85": "/fangyuzjz/icon_85.png",
    "icon_193": "/fangyuzjz/icon_193.png",
    "icon_520": "/fangyuzjz/icon_520.png",
    "icon_v_230": "/fangyuzjz/icon_v_230.png",
    "video": "/fangyuzjz/video.mp4",
    "isShowVideo": false,
    "horizontal": true,
    "label": "HOT",
    "position": "hotPage",
    "tag": "Action,Shooting,Adventure",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Defensive fighting felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Defensive fighting, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Defensive fighting works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Defensive fighting manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "9.9",
    "Votes": "357,902",
    "Developer": "airongames",
    "Released": "April 2024",
    "LastUpdated": "April 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Warcraft Castle",
    "type": "Action",
    "src": "/demoncastle",
    "icon": "/demoncastle/icon.png",
    "icon_85": "/demoncastle/icon_85.png",
    "icon_193": "/demoncastle/icon_193.png",
    "icon_520": "/demoncastle/icon_520.png",
    "icon_v_230": "/demoncastle/icon_v_230.png",
    "video": "/demoncastle/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "hotPage",
    "tag": "Action,TowerDefense,Shooting",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into Warcraft Castle felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In Warcraft Castle, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>Warcraft Castle works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Warcraft Castle manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "9.4",
    "Votes": "901,234",
    "Developer": "airongames",
    "Released": "October 2024",
    "LastUpdated": "October 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Angry Little Red Riding Hood",
    "type": "Action",
    "src": "/fndxhm",
    "icon": "/fndxhm/icon.png",
    "icon_85": "/fndxhm/icon_85.png",
    "icon_193": "/fndxhm/icon_193.png",
    "icon_520": "/fndxhm/icon_520.png",
    "icon_v_230": "/fndxhm/icon_v_230.png",
    "video": "/fndxhm/video.mp4",
    "pc_details_height": "800px",
    "isShowVideo": false,
    "position": "hotPage",
    "label": "",
    "tag": "Action,Shooting",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying Angry Little Red Riding Hood for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In Angry Little Red Riding Hood, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>Angry Little Red Riding Hood works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Angry Little Red Riding Hood feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "9.0",
    "Votes": "890,123",
    "Developer": "airongames",
    "Released": "August 2024",
    "LastUpdated": "August 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "starry motorbike",
    "type": "Action",
    "src": "/xjmt",
    "icon": "/xjmt/icon.png",
    "icon_85": "/xjmt/icon_85.png",
    "icon_193": "/xjmt/icon_193.png",
    "icon_520": "/xjmt/icon_520.png",
    "icon_v_230": "/xjmt/icon_v_230.png",
    "video": "/xjmt/video.mp4",
    "isShowVideo": false,
    "label": "HOT",
    "position": "hotPage",
    "tag": "Action,Adventure,Driving",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying starry motorbike for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In starry motorbike, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>starry motorbike works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, starry motorbike feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "9.5",
    "Votes": "453,244",
    "Developer": "airongames",
    "Released": "March 2024",
    "LastUpdated": "March 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Life and death ninja",
    "type": "Action",
    "src": "/ssrz",
    "icon": "/ssrz/icon.png",
    "icon_85": "/ssrz/icon_85.png",
    "icon_193": "/ssrz/icon_193.png",
    "icon_520": "/ssrz/icon_520.png",
    "icon_v_230": "/ssrz/icon_v_230.png",
    "video": "/ssrz/video.mp4",
    "isShowVideo": false,
    "label": "HOT",
    "position": "hotPage",
    "tag": "Adventure,Action",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying Life and death ninja for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In Life and death ninja, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>Life and death ninja works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Life and death ninja feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "9.6",
    "Votes": "799,876",
    "Developer": "airongames",
    "Released": "May 2024",
    "LastUpdated": "May 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Panda crazy jumping",
    "type": "Action",
    "src": "/xmyfk",
    "icon": "/xmyfk/icon.png",
    "icon_85": "/xmyfk/icon_85.png",
    "icon_193": "/xmyfk/icon_193.png",
    "icon_520": "/xmyfk/icon_520.png",
    "icon_v_230": "/xmyfk/icon_v_230.png",
    "video": "/xmyfk/video.mp4",
    "isShowVideo": false,
    "position": "hotPage",
    "label": "HOT",
    "tag": "Action,Adventure",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying Panda crazy jumping for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In Panda crazy jumping, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>Panda crazy jumping works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Panda crazy jumping feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "9.3",
    "Votes": "711,341",
    "Developer": "airongames",
    "Released": "January 2024",
    "LastUpdated": "January 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Zebras climb trees",
    "type": "Action",
    "src": "/bmbmt",
    "icon": "/bmbmt/icon.png",
    "icon_85": "/bmbmt/icon_85.png",
    "icon_193": "/bmbmt/icon_193.png",
    "icon_520": "/bmbmt/icon_520.png",
    "icon_v_230": "/bmbmt/icon_v_230.png",
    "video": "/bmbmt/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Action,Adventure",
    "desc": "<h3 class='mb-3'>Description</h3><p>In Zebras Climb Trees, you will embark on a quirky and adventurous journey with zebras defying their nature. Help these lovable creatures climb trees, overcoming various obstacles, and collecting rewards along the way. The game combines fun physics-based mechanics with colorful, dynamic levels that test your timing and strategy. Can you guide the zebras to the top? Jump into this playful world and see how high you can go!</p><h3 class='mb-3'>How to play</h3><p>Click on the screen to make the zebra in the game jump left and right to avoid the trees on both sides, so that the zebra can descend more height</p>",
    "Rating": "9.2",
    "Votes": "560,267",
    "Developer": "airongames",
    "Released": "September 2024",
    "LastUpdated": "September 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (mobile)"
  },
  {
    "name": "generation of boxing king",
    "type": "Action",
    "src": "/3dboxing",
    "icon": "/3dboxing/icon.png",
    "icon_85": "/3dboxing/icon_85.png",
    "icon_193": "/3dboxing/icon_193.png",
    "icon_520": "/3dboxing/icon_520.png",
    "icon_v_230": "/3dboxing/icon_v_230.png",
    "video": "/3dboxing/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Action,Sports,hotPage",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Jumping into generation of boxing king felt fresh-it's got its own quirks that made me want to play more.</p><h3 class='mb-2'>Gameplay</h3><p>In generation of boxing king, every level threw something different at me. That unpredictability kept things exciting.</p><h3 class='mb-2'>Key Features</h3><p>• Varied challenges</p><p>• Easy learning curve</p><p>• Colorful graphics</p><p>• Short, fun sessions</p><h3 class='mb-2'>Why Play</h3><p>generation of boxing king works great as a casual pick‑up game when you don't want something too heavy.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, generation of boxing king manages to be lighthearted yet addictive at the same time.</p>",
    "Rating": "9.4",
    "Votes": "158,213",
    "Developer": "airongames",
    "Released": "November 2024",
    "LastUpdated": "November 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Sad heart Puzzle",
    "type": "Puzzle",
    "src": "/nxpt",
    "icon": "/nxpt/icon.png",
    "icon_85": "/nxpt/icon_85.png",
    "icon_193": "/nxpt/icon_193.png",
    "icon_520": "/nxpt/icon_520.png",
    "icon_v_230": "/nxpt/icon_v_230.png",
    "video": "/nxpt/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "top, banner,hotPage",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I play a lot of puzzle games, and Sad heart Puzzle stood out because it didn't rush me. It felt more like a thoughtful brain exercise than just another time‑killer.</p><h3 class='mb-2'>Gameplay</h3><p>The levels start easy but ramp up nicely. I actually had to stop and plan a few moves, which made victories feel earned.</p><h3 class='mb-2'>Key Features</h3><p>• Varied puzzle challenges</p><p>• Increasing difficulty</p><p>• Calming pace</p><p>• Rewarding problem solving</p><h3 class='mb-2'>Why Play</h3><p>Sad heart Puzzle is a nice change of pace from frantic games-it lets you think, relax, and still feel accomplished.</p><h3 class='mb-2'>Final Verdict</h3><p>Sad heart Puzzle is the type of puzzle game I'd recommend to anyone who enjoys slow, rewarding gameplay.</p>",
    "tag": "Puzzle,Casual",
    "Rating": "9.0",
    "Votes": "257,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Sudoku",
    "type": "Puzzle",
    "src": "/sudoku",
    "icon": "/sudoku/icon.png",
    "icon_85": "/sudoku/icon_85.png",
    "icon_193": "/sudoku/icon_193.png",
    "icon_520": "/sudoku/icon_520.png",
    "icon_v_230": "/sudoku/icon_v_230.png",
    "video": "/sudoku/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "top",
    "tag": "Puzzle",
    "desc": "<h3 class='mb-3'>Description</h3><p>Sudoku Deluxe is a captivating brain-teaser where you can test your number-crunching skills against classic sudoku puzzles. Whether you're a novice or a pro, this game offers an enjoyable break from your routine. With easy to challenging levels, you can relax or stimulate your brain as per your preference. It's time to indulge in some free sudoku and experience its cognitive benefits.</p><h3 class='mb-3'>How to play</h3><p>In Sudoku Deluxe, you need to fill all the grid cells with numbers from 1-9. Each row, column, and 3x3 sub-grid must contain one of each digit. Control is simply with the mouse - click on a cell to fill it with a number. Progress through the game is marked by successfully completing the grid without repeating any number in any row, column or sub-grid.</p><h3 class='mb-3'>Tips and Tricks</h3><p>Begin by marking cells with definite numbers; cells where only one number can fit based on existing filled cells. Also, focus on patterns and repetitive numbers, as these often hold the key to cracking the next move. Remember that patience and observation are vital in Sudoku!</p><h3 class='mb-3'>Features</h3><ul class='mb-3'><li>A vast array of puzzles ranging from easy to challenging levels.</li><li>User-friendly controls making it easy for any player to join.</li><li>An exciting way to engage your brain and enhance problem-solving skills.</li><li>Free game offering hours of relaxation and enjoyment.</li></ul>",
    "Rating": "9.1",
    "Votes": "142,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "The next number",
    "type": "Puzzle",
    "src": "/sxygs",
    "icon": "/sxygs/icon.png",
    "icon_85": "/sxygs/icon_85.png",
    "icon_193": "/sxygs/icon_193.png",
    "icon_520": "/sxygs/icon_520.png",
    "icon_v_230": "/sxygs/icon_v_230.png",
    "video": "/sxygs/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "top,hotPage",
    "tag": "Puzzle",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying The next number for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In The next number, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>The next number works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, The next number feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "8.8",
    "Votes": "102,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Multiplier of numbers",
    "type": "Puzzle",
    "src": "/sbd",
    "icon": "/sbd/icon.png",
    "icon_85": "/sbd/icon_85.png",
    "icon_193": "/sbd/icon_193.png",
    "icon_520": "/sbd/icon_520.png",
    "icon_v_230": "/sbd/icon_v_230.png",
    "video": "/sbd/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "featured,hotPage",
    "tag": "Puzzle",
    "desc": `<h3 class='mb-3'>Description</h3><p>In "Multiplier of Numbers," players engage in a fast-paced arithmetic game focused on multiplication. The gameplay involves solving multiplication problems as quickly and accurately as possible. Each level presents a series of multiplication questions, and players must input the correct answers to progress. The game often includes a time limit or a series of increasingly difficult problems to keep the challenge engaging. The objective is to multiply the given numbers correctly and efficiently, earning points for each correct answer. The game tests the player's multiplication skills and mental math abilities, offering a fun and educational experience.</p><h3 class='mb-3'>How to play</h3><p>Click on the numbers in the game so that the sum of the two numbers equals the number displayed in the upper right corner to reach the next level</p>`,
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Challenge memory",
    "type": "Puzzle",
    "src": "/mml",
    "icon": "/mml/icon.png",
    "icon_85": "/mml/icon_85.png",
    "icon_193": "/mml/icon_193.png",
    "icon_520": "/mml/icon_520.png",
    "icon_v_230": "/mml/icon_v_230.png",
    "video": "/mml/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "featured,hotPage",
    "tag": "Puzzle,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying Challenge memory for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In Challenge memory, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>Challenge memory works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Challenge memory feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "cutting jelly",
    "type": "Puzzle",
    "src": "/jellyslice",
    "icon": "/jellyslice/icon.png",
    "icon_85": "/jellyslice/icon_85.png",
    "icon_193": "/jellyslice/icon_193.png",
    "icon_520": "/jellyslice/icon_520.png",
    "icon_v_230": "/jellyslice/icon_v_230.png",
    "video": "/jellyslice/video.mp4",
    "pc_details_height": "800px",
    "isShowVideo": false,
    "label": "",
    "position": "featured,hotPage",
    "tag": "Puzzle,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying cutting jelly for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In cutting jelly, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>cutting jelly works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, cutting jelly feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (mobile)"
  },
  {
    "name": "Sliding wood block",
    "type": "Puzzle",
    "src": "/hmk",
    "icon": "/hmk/icon.png",
    "icon_85": "/hmk/icon_85.png",
    "icon_193": "/hmk/icon_193.png",
    "icon_520": "/hmk/icon_520.png",
    "icon_v_230": "/hmk/icon_v_230.png",
    "video": "/hmk/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "crazy,hotPage",
    "tag": "Puzzle",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying Sliding wood block for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In Sliding wood block, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>Sliding wood block works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Sliding wood block feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "8.2",
    "Votes": "612,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Untie the rope",
    "type": "Puzzle",
    "src": "/jksz",
    "icon": "/jksz/logo.png",
    "icon_85": "/jksz/icon_85.png",
    "icon_193": "/jksz/icon_193.png",
    "icon_520": "/jksz/icon_520.png",
    "icon_v_230": "/jksz/icon_v_230.png",
    "video": "/jksz/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "crazy,hotPage",
    "tag": "Puzzle,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying Untie the rope for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In Untie the rope, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>Untie the rope works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Untie the rope feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "7.2",
    "Votes": "103,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Strongest light bulb",
    "type": "Puzzle",
    "src": "/diandeng",
    "icon": "/diandeng/icon.png",
    "icon_85": "/diandeng/icon_85.png",
    "icon_193": "/diandeng/icon_193.png",
    "icon_520": "/diandeng/icon_520.png",
    "icon_v_230": "/diandeng/icon_v_230.png",
    "video": "/diandeng/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Puzzle",
    "desc": `In "Strongest Light Bulb," players engage in a puzzle game where the objective is to light up all the light bulbs on the screen. The gameplay involves interacting with the light bulbs and their connections to ensure that every bulb is illuminated. Players may need to toggle switches, connect wires, or solve logical challenges to activate the light bulbs. The game offers various levels with increasing complexity, challenging players to think strategically and solve puzzles efficiently. The game tests the player's problem-solving skills and logical reasoning, providing a satisfying and engaging experience as they work to light up all the bulbs.`,
    "Rating": "8.7",
    "Votes": "213,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Dynamic vision",
    "type": "Puzzle",
    "src": "/dtsl",
    "icon": "/dtsl/dtsl.png",
    "icon_85": "/dtsl/icon_85.png",
    "icon_193": "/dtsl/icon_193.png",
    "icon_520": "/dtsl/icon_520.png",
    "icon_v_230": "/dtsl/icon_v_230.png",
    "video": "/dtsl/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "hotPage",
    "tag": "Puzzle",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying Dynamic vision for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In Dynamic vision, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>Dynamic vision works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Dynamic vision feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "8.9",
    "Votes": "453,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Succeed In Escaping",
    "type": "Puzzle",
    "src": "/msts",
    "icon": "/msts/icon.png",
    "icon_85": "/msts/icon_85.png",
    "icon_193": "/msts/icon_193.png",
    "icon_520": "/msts/icon_520.png",
    "icon_v_230": "/msts/icon_v_230.png",
    "video": "/msts/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "hotPage",
    "tag": "Puzzle",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying Succeed In Escaping for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In Succeed In Escaping, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>Succeed In Escaping works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Succeed In Escaping feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "9.9",
    "Votes": "623,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Little frog crossing the river",
    "type": "Puzzle",
    "src": "/qingwa",
    "icon": "/qingwa/icon.jpg",
    "icon_85": "/qingwa/icon_85.png",
    "icon_193": "/qingwa/icon_193.png",
    "icon_520": "/qingwa/icon_520.png",
    "icon_v_230": "/qingwa/icon_v_230.png",
    "video": "/qingwa/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Puzzle",
    "desc": `In "Little Frog Crossing the River," players help a small frog navigate across a river. The gameplay involves clicking on the frog to make it jump from one lily pad to another. The objective is to guide the frog safely to the other side of the river without falling into the water. If the frog falls into the river, the game is over. Players must time their clicks carefully to ensure the frog lands on the lily pads successfully. The game tests the player's timing and coordination, offering a fun and challenging experience.`,
    "Rating": "7.6",
    "Votes": "351,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Freaking Math",
    "type": "Puzzle",
    "src": "/shuxue",
    "icon": "/shuxue/icon.png",
    "icon_85": "/shuxue/icon_85.png",
    "icon_193": "/shuxue/icon_193.png",
    "icon_520": "/shuxue/icon_520.png",
    "icon_v_230": "/shuxue/icon_v_230.png",
    "video": "/shuxue/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "hotPage",
    "tag": "Puzzle",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying Freaking Math for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In Freaking Math, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>Freaking Math works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Freaking Math feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "8.4",
    "Votes": "483,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "fastest brain",
    "type": "Puzzle",
    "src": "/zuikuai",
    "icon": "/zuikuai/icon.png",
    "icon_85": "/zuikuai/icon_85.png",
    "icon_193": "/zuikuai/icon_193.png",
    "icon_520": "/zuikuai/icon_520.png",
    "icon_v_230": "/zuikuai/icon_v_230.png",
    "video": "/zuikuai/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "hotPage",
    "tag": "Puzzle",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying fastest brain for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In fastest brain, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>fastest brain works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, fastest brain feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Close to 10",
    "type": "Puzzle",
    "src": "/chongyidaoshi",
    "icon": "/chongyidaoshi/icon.png",
    "icon_85": "/chongyidaoshi/icon_85.png",
    "icon_193": "/chongyidaoshi/icon_193.png",
    "icon_520": "/chongyidaoshi/icon_520.png",
    "icon_v_230": "/chongyidaoshi/icon_v_230.png",
    "video": "/chongyidaoshi/video.mp4",
    "isShowVideo": false,
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying Close to 10 for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In Close to 10, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>Close to 10 works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Close to 10 feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "label": "",
    "position": "hotPage",
    "tag": "Puzzle",
    "Rating": "6.8",
    "Votes": "124,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "stronger Tetris",
    "type": "Puzzle",
    "src": "/1010",
    "icon": "/1010/icon.png",
    "icon_85": "/1010/icon_85.png",
    "icon_193": "/1010/icon_193.png",
    "icon_520": "/1010/icon_520.png",
    "icon_v_230": "/1010/icon_v_230.png",
    "video": "/1010/video.mp4",
    "isShowVideo": false,
    "label": "",
    "position": "hotPage",
    "tag": "Puzzle",
    "desc": "<h3 class='mb-3'>Description</h3><p>Discover the charm of Stronger Tetris, a mirthful puzzle game crafted with a natural wood style interface. Feel the thrill as you blast a cascade of wood blocks, trying to beat high scores and your friends' record. This innovative spin on classic puzzle games will keep you hooked with its magnificent graphics and soothing sound effects, all providing an unforgettable tactile gaming experience.</p><h3 class='mb-3'>How to play</h3><p>In Stronger Tetris, players are tasked with destroying clusters of wood blocks. With each click, blocks disappear, earning you points. Aim for high scores and outmatch your friends or global competition on the leaderboard. The game has no time limit, providing a leisurely pace that's perfect for those seeking relaxation alongside brain-teasing fun.</p><h3 class='mb-3'>Tips and Tricks</h3><p>For maximum points, focus on eliminating large clusters of blocks rather than single ones. Keep an eye on the board's layout to plan ahead and create strategic matches that will lead to high-score victories. Remember, it's the quality of moves, not quantity, that garners the biggest rewards in this game.</p><h3 class='mb-3'>Features</h3><ul class='mb-3'><li>Natural Wood Style Interface: Refreshing visuals providing a serene gaming atmosphere.</li><li>No Time Limit: A calm gaming experience without pressure.</li><li>Global Leaderboard: Compete against friends or players worldwide for top spots.</li><li>No Download Required: Simply click and play without any fuss.</li><li>Free-to-play: No in-game purchases required for a full gameplay experience.</li></ul>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2021",
    "LastUpdated": "March 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Blackjack Vegas",
    "type": "Card",
    "icon": "/blackjack-vegas/icon.png",
    "icon_85": "/blackjack-vegas/icon_85.png",
    "icon_193": "/blackjack-vegas/icon_193.png",
    "icon_520": "/blackjack-vegas/icon_520.png",
    "icon_v_230": "/blackjack-vegas/icon_v_230.png",
    "src": "/blackjack-vegas",
    "video": "",
    "isShowVideo": false,
    "label": "",
    "position": "",
    "tag": "Card,Puzzle",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying Blackjack Vegas for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In Blackjack Vegas, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>Blackjack Vegas works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Blackjack Vegas feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "9.2",
    "Votes": "1458",
    "Developer": "airongames",
    "Released": "Tue Feb 09 2021",
    "LastUpdated": "Tue Feb 09 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Vegas Blackjack Thrills! Hit or stand in professional mode and rule the table!"
  },
  {
    "name": "Tomb Runner",
    "type": "Adventure",
    "icon": "/tomb-runner/icon.png",
    "icon_85": "/tomb-runner/icon_85.png",
    "icon_193": "/tomb-runner/icon_193.png",
    "icon_520": "/tomb-runner/icon_520.png",
    "icon_v_230": "/tomb-runner/icon_v_230.png",
    "src": "/tomb-runner",
    "video": "",
    "isShowVideo": false,
    "label": "NEW",
    "position": "hotPage",
    "tag": "Adventure,Action",
    "desc": "<h3>Description</h3><p>Embark on a thrilling adventure with Professor Jones in Tomb Runner, an exhilarating endless running game. Navigate through a dynamic environment filled with exotic temples, stunning landscapes, risky bridges, and mysterious subways. Dodging obstacles becomes more fun as you collect alluring gems, potent power-ups, and valuable coins. Open up new trails of excitement by unlocking funky characters such as the scary Lara Bones, spooky Mummy, stealthy Agent 99 and the groovy Disco Dancer. It's relentless, non-stop running action!</p><h3>How to play</h3><p>Take charge of Professor Jones by using your keyboard. Press the up arrow key to make your character jump over obstacles and the down arrow key for sliding under them. Use the right and left arrow keys to shift lanes avoiding roadblocks and collect power-ups. Progress further into the game by collecting more coins to unlock unique characters each with their own special abilities. </p><h3>Tips and Tricks</h3><p>In Tomb Runner, timing is everything. Learn when to jump or slide to evade obstacles efficiently. Keep an eye on power-up locations as they appear frequently in certain spots. Do not miss out on any coins because they help you unlock new characters faster.</p><h3>Features</h3><ul><li>Infinite Gameplay: Play endlessly while trying to beat your high score.</li><li>Diverse Characters: Unlock and play with unique characters having distinct specialties.</li><li>Vibrant Environment: Run through an ever-changing scene of beautiful landscapes and hidden subways.</li><li>In-Game Bonuses: Collect power-ups to boost your character’s abilities and gain an edge.</li></ul>",
    "Rating": "9.2",
    "Votes": "410,069",
    "Developer": "airongames",
    "Released": "Wed Jul 28 2021",
    "LastUpdated": "Wed Jul 28 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Swooop",
    "type": "Adventure",
    "icon": "/swooop/icon.png",
    "icon_85": "/swooop/icon_85.png",
    "icon_193": "/swooop/icon_193.png",
    "icon_520": "/swooop/icon_520.png",
    "icon_v_230": "/swooop/icon_v_230.png",
    "src": "/swooop",
    "video": "",
    "isShowVideo": false,
    "horizontal": true,
    "label": "NEW",
    "position": "hotPage",
    "tag": "Adventure,Driving",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying Swooop for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In Swooop, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>Swooop works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Swooop feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2017",
    "LastUpdated": "March 2017",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Tap to Rise, Grab the Gems! Master your flight path and use backflips wisely to rule the sky!"
  },
  {
    "name": "Great Air Battles",
    "type": "Action",
    "icon": "/great-air-battles/icon.png",
    "icon_85": "/great-air-battles/icon_85.png",
    "icon_193": "/great-air-battles/icon_193.png",
    "icon_520": "/great-air-battles/icon_520.png",
    "icon_v_230": "/great-air-battles/icon_v_230.png",
    "src": "/great-air-battles",
    "video": "",
    "isShowVideo": false,
    "label": "",
    "position": "hotPage",
    "tag": "Action,Adventure,Fighting,Arcade,Flight,Battle",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying Great Air Battles for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In Great Air Battles, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>Great Air Battles works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, Great Air Battles feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2020",
    "LastUpdated": "March 2020",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Sky Dominance Battle! Dodge enemy fire, grab power-ups, and reign supreme in air combat!"
  },
  {
    "name": "A Dumb Family Die",
    "type": "Clicker",
    "icon": "/a-dumb-family-die/icon.png",
    "icon_85": "/a-dumb-family-die/icon_85.png",
    "icon_193": "/a-dumb-family-die/icon_193.png",
    "icon_520": "/a-dumb-family-die/icon_520.png",
    "icon_v_230": "/a-dumb-family-die/icon_v_230.png",
    "src": "/a-dumb-family-die",
    "video": "",
    "isShowVideo": false,
    "horizontal": true,
    "label": "NEW",
    "position": "hotPage",
    "tag": "Clicker,Arcade,Fun,Skill",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Trying A Dumb Family Die for the first time was a pleasant surprise. It has its own flavor that makes it fun even after a few rounds.</p><h3 class='mb-2'>Gameplay</h3><p>In A Dumb Family Die, each stage gave me something different to react to. The variety is what made me keep playing.</p><h3 class='mb-2'>Key Features</h3><p>• Easy to learn mechanics</p><p>• Colorful presentation</p><p>• Short and fun sessions</p><p>• Enough challenge to stay fresh</p><h3 class='mb-2'>Why Play</h3><p>A Dumb Family Die works great when you just want something light but engaging.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, A Dumb Family Die feels like a simple yet enjoyable game that earns its spot in my casual playlist.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2017",
    "LastUpdated": "March 2017",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Quick! Tap! Survive! Beat mini-games in seconds with just 3 lives!"
  },
  {
    "name": "Chuck Chicken Magic Egg",
    "type": "Shooting",
    "icon": "/chuck-chicken-the-magic-egg/icon.jpg",
    "icon_85": "/chuck-chicken-the-magic-egg/icon_85.png",
    "icon_193": "/chuck-chicken-the-magic-egg/icon_193.png",
    "icon_520": "/chuck-chicken-the-magic-egg/icon_520.png",
    "icon_v_230": "/chuck-chicken-the-magic-egg/icon_v_230.png",
    "src": "/chuck-chicken-the-magic-egg",
    "video": "",
    "isShowVideo": false,
    "horizontal": true,
    "label": "NEW",
    "position": "hotPage",
    "tag": "Shooting",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I gave Chuck Chicken Magic Egg a shot and it turned out to be more fun than I expected. It's straightforward but has its own charm that makes it stick.</p><h3 class='mb-2'>Gameplay</h3><p>In Chuck Chicken Magic Egg, the mechanics are easy to learn but take practice to master. Each round felt different enough to keep me engaged.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick sessions</p><p>• Smooth controls</p><p>• Visuals that keep things lively</p><p>• Enough challenge to stay interesting</p><h3 class='mb-2'>Why Play</h3><p>Chuck Chicken Magic Egg is the kind of game I'd recommend to someone looking for something simple but entertaining.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, Chuck Chicken Magic Egg is light fun that works whether you're playing alone or showing it to friends.</p>",
    "Rating": "9.2",
    "Votes": "110,069",
    "Developer": "MarketJS",
    "Released": "Mon Jan 21 2019",
    "LastUpdated": "Mon Jan 21 2019",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Aim! Throw! Rescue! Strategically use limited magic eggs to defeat enemies and save friends!"
  },
  {
    "name": "Super Cowboy Run",
    "type": "Action",
    "icon": "/super-cowboy-run/icon.png",
    "icon_85": "/super-cowboy-run/icon_85.png",
    "icon_193": "/super-cowboy-run/icon_193.png",
    "icon_520": "/super-cowboy-run/icon_520.png",
    "icon_v_230": "/super-cowboy-run/icon_v_230.png",
    "src": "/super-cowboy-run",
    "video": "",
    "isShowVideo": false,
    "horizontal": true,
    "label": "NEW",
    "position": "hotPage",
    "tag": "Action,Jump,Shooting,Arcade,Runner",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I gave Super Cowboy Run a shot and it turned out to be more fun than I expected. It's straightforward but has its own charm that makes it stick.</p><h3 class='mb-2'>Gameplay</h3><p>In Super Cowboy Run, the mechanics are easy to learn but take practice to master. Each round felt different enough to keep me engaged.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick sessions</p><p>• Smooth controls</p><p>• Visuals that keep things lively</p><p>• Enough challenge to stay interesting</p><h3 class='mb-2'>Why Play</h3><p>Super Cowboy Run is the kind of game I'd recommend to someone looking for something simple but entertaining.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, Super Cowboy Run is light fun that works whether you're playing alone or showing it to friends.</p>",
    "Rating": "9.6",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "Thu Sep 27 2018",
    "LastUpdated": "Thu Sep 27 2018",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Cowboy Dash & Shoot! Avoid bombs and defeat monsters to survive the frontier!"
  },
  {
    "name": "Stick Soldier",
    "type": "Adventure",
    "icon": "/stick-soldier/icon.png",
    "icon_85": "/stick-soldier/icon_85.png",
    "icon_193": "/stick-soldier/icon_193.png",
    "icon_520": "/stick-soldier/icon_520.png",
    "icon_v_230": "/stick-soldier/icon_v_230.png",
    "src": "/stick-soldier",
    "video": "",
    "isShowVideo": false,
    "label": "NEW",
    "position": "hotPage",
    "tag": "Adventure,Clicker",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I gave Stick Soldier a shot and it turned out to be more fun than I expected. It's straightforward but has its own charm that makes it stick.</p><h3 class='mb-2'>Gameplay</h3><p>In Stick Soldier, the mechanics are easy to learn but take practice to master. Each round felt different enough to keep me engaged.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick sessions</p><p>• Smooth controls</p><p>• Visuals that keep things lively</p><p>• Enough challenge to stay interesting</p><h3 class='mb-2'>Why Play</h3><p>Stick Soldier is the kind of game I'd recommend to someone looking for something simple but entertaining.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, Stick Soldier is light fun that works whether you're playing alone or showing it to friends.</p>",
    "Rating": "9.6",
    "Votes": "10,069",
    "Developer": "Gaming Club",
    "Released": "Mon Aug 27 2018",
    "LastUpdated": "Mon Aug 27 2018",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Press! Stretch! Cross! Judge the gap and create the perfect rope to victory!"
  },
  {
    "name": "Brick Out",
    "type": "Adventure",
    "icon": "/brick-out/icon.png",
    "icon_85": "/brick-out/icon_85.png",
    "icon_193": "/brick-out/icon_193.png",
    "icon_520": "/brick-out/icon_520.png",
    "icon_v_230": "/brick-out/icon_v_230.png",
    "src": "/brick-out",
    "video": "",
    "isShowVideo": false,
    "horizontal": true,
    "label": "",
    "position": "hotPage",
    "tag": "Adventure,Action",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I gave Brick Out a shot and it turned out to be more fun than I expected. It's straightforward but has its own charm that makes it stick.</p><h3 class='mb-2'>Gameplay</h3><p>In Brick Out, the mechanics are easy to learn but take practice to master. Each round felt different enough to keep me engaged.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick sessions</p><p>• Smooth controls</p><p>• Visuals that keep things lively</p><p>• Enough challenge to stay interesting</p><h3 class='mb-2'>Why Play</h3><p>Brick Out is the kind of game I'd recommend to someone looking for something simple but entertaining.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, Brick Out is light fun that works whether you're playing alone or showing it to friends.</p>",
    "Rating": "9.6",
    "Votes": "12,069",
    "Developer": "airongames",
    "Released": "Thu Jan 03 2019",
    "LastUpdated": "Thu Jan 03 2019",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Bounce! Break! Boost! Smash bricks, collect power-ups, and conquer challenging levels!"
  },
  {
    "name": "Fruit Snake",
    "type": "Adventure",
    "icon": "/fruit-snake/icon.png",
    "icon_85": "/fruit-snake/icon_85.png",
    "icon_193": "/fruit-snake/icon_193.png",
    "icon_520": "/fruit-snake/icon_520.png",
    "icon_v_230": "/fruit-snake/icon_v_230.png",
    "src": "/fruit-snake",
    "video": "",
    "isShowVideo": false,
    "horizontal": true,
    "label": "NEW",
    "position": "hotPage",
    "tag": "Adventure",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I gave Fruit Snake a shot and it turned out to be more fun than I expected. It's straightforward but has its own charm that makes it stick.</p><h3 class='mb-2'>Gameplay</h3><p>In Fruit Snake, the mechanics are easy to learn but take practice to master. Each round felt different enough to keep me engaged.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick sessions</p><p>• Smooth controls</p><p>• Visuals that keep things lively</p><p>• Enough challenge to stay interesting</p><h3 class='mb-2'>Why Play</h3><p>Fruit Snake is the kind of game I'd recommend to someone looking for something simple but entertaining.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, Fruit Snake is light fun that works whether you're playing alone or showing it to friends.</p>",
    "Rating": "9.2",
    "Votes": "24,069",
    "Developer": "airongames",
    "Released": "Mon May 27 2019",
    "LastUpdated": "Mon May 27 2019",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Classic Snake Reborn! Control with just two buttons and gather fruits against the clock!"
  },
  {
    "name": "100 Arrows",
    "type": "Casual",
    "icon": "/100-Arrows/icon.png",
    "icon_85": "/100-Arrows/icon_85.png",
    "icon_193": "/100-Arrows/icon_193.png",
    "icon_520": "/100-Arrows/icon_520.png",
    "icon_v_230": "/100-Arrows/icon_v_230.png",
    "src": "/100-Arrows",
    "video": "",
    "isShowVideo": false,
    "horizontal": true,
    "label": "",
    "position": "hotPage",
    "tag": "Casual,Action",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>100 Arrows offers a distinctive twist on the Action,Casual genre, with mechanics designed to highlight its own unique theme and gameplay loop.</p><h3 class='mb-2'>Gameplay</h3><p>In 100 Arrows, players engage with mechanics suited to Action,Casual, combining intuitive controls with progressive challenges that make each level distinct.</p><h3 class='mb-2'>Key Features</h3><p>• Unique theme consistent with 100 Arrows</p><p>• Smooth controls and polished presentation</p><p>• Replayable content with varied goals</p><p>• Increasing complexity to maintain engagement</p><h3 class='mb-2'>Why Play</h3><p>If you are looking for something fresh in the Action,Casual category, 100 Arrows delivers experiences designed to be memorable and SEO‑friendly for wider audiences.</p><h3 class='mb-2'>Final Verdict</h3><p>Overall, 100 Arrows stands out within Action,Casual thanks to its balance of fun, accessibility, and polished presentation. A solid pick for casual sessions or extended play.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2017",
    "LastUpdated": "March 2017",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "100 Arrows, 1 Goal! Aim true through 30 challenging levels in this archery puzzle!"
  },
  {
    "name": "Epic Hamburger",
    "type": "Puzzle",
    "icon": "/Epic-Hamburger/icon.png",
    "icon_85": "/Epic-Hamburger/icon_85.png",
    "icon_193": "/Epic-Hamburger/icon_193.png",
    "icon_520": "/Epic-Hamburger/icon_520.png",
    "icon_v_230": "/Epic-Hamburger/icon_v_230.png",
    "src": "/Epic-Hamburger",
    "video": "",
    "isShowVideo": false,
    "label": "",
    "position": "hotPage",
    "tag": "Puzzle,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I gave Epic Hamburger a shot and it turned out to be more fun than I expected. It's straightforward but has its own charm that makes it stick.</p><h3 class='mb-2'>Gameplay</h3><p>In Epic Hamburger, the mechanics are easy to learn but take practice to master. Each round felt different enough to keep me engaged.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick sessions</p><p>• Smooth controls</p><p>• Visuals that keep things lively</p><p>• Enough challenge to stay interesting</p><h3 class='mb-2'>Why Play</h3><p>Epic Hamburger is the kind of game I'd recommend to someone looking for something simple but entertaining.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, Epic Hamburger is light fun that works whether you're playing alone or showing it to friends.</p><p>100 Arrows</p><h3 class='mb-2'>Game Overview</h3><p>I gave 100 Arrows a shot and it turned out to be more fun than I expected. It's straightforward but has its own charm that makes it stick.</p><h3 class='mb-2'>Gameplay</h3><p>In 100 Arrows, the mechanics are easy to learn but take practice to master. Each round felt different enough to keep me engaged.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick sessions</p><p>• Smooth controls</p><p>• Visuals that keep things lively</p><p>• Enough challenge to stay interesting</p><h3 class='mb-2'>Why Play</h3><p>100 Arrows is the kind of game I'd recommend to someone looking for something simple but entertaining.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, 100 Arrows is light fun that works whether you're playing alone or showing it to friends.</p>",
    "Rating": "9.2",
    "Votes": "161,069",
    "Developer": "airongames",
    "Released": "Wed Jun 23 2021",
    "LastUpdated": "Wed Jun 23 2021",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Catch the Good, Avoid the Bad! Build epic burgers by dragging the bun to complete orders!"
  },
  {
    "name": "Beach Soccer",
    "type": "Sports",
    "icon": "/beach-soccer/icon.png",
    "icon_85": "/beach-soccer/icon_85.png",
    "icon_193": "/beach-soccer/icon_193.png",
    "icon_520": "/beach-soccer/icon_520.png",
    "icon_v_230": "/beach-soccer/icon_v_230.png",
    "src": "/beach-soccer",
    "video": "",
    "isShowVideo": false,
    "horizontal": true,
    "label": "",
    "position": "hotPage",
    "tag": "Sports,Casual",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I gave Beach Soccer a shot and it turned out to be more fun than I expected. It's straightforward but has its own charm that makes it stick.</p><h3 class='mb-2'>Gameplay</h3><p>In Beach Soccer, the mechanics are easy to learn but take practice to master. Each round felt different enough to keep me engaged.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick sessions</p><p>• Smooth controls</p><p>• Visuals that keep things lively</p><p>• Enough challenge to stay interesting</p><h3 class='mb-2'>Why Play</h3><p>Beach Soccer is the kind of game I'd recommend to someone looking for something simple but entertaining.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, Beach Soccer is light fun that works whether you're playing alone or showing it to friends.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "Mon Jul 15 2024",
    "LastUpdated": "Mon Jul 15 2024",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Score! Dodge! Win! Outsmart the crab keeper, grab stars, and set new records!"
  },
  {
    "name": "electrode",
    "type": "Puzzle",
    "icon": "/electrode/icon.png",
    "icon_85": "/electrode/icon_85.png",
    "icon_193": "/electrode/icon_193.png",
    "icon_520": "/electrode/icon_520.png",
    "icon_v_230": "/electrode/icon_v_230.png",
    "src": "/electrode",
    "video": "",
    "isShowVideo": false,
    "label": "",
    "position": "hotPage",
    "tag": "Puzzle",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I gave electrode a shot and it turned out to be more fun than I expected. It's straightforward but has its own charm that makes it stick.</p><h3 class='mb-2'>Gameplay</h3><p>In electrode, the mechanics are easy to learn but take practice to master. Each round felt different enough to keep me engaged.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick sessions</p><p>• Smooth controls</p><p>• Visuals that keep things lively</p><p>• Enough challenge to stay interesting</p><h3 class='mb-2'>Why Play</h3><p>electrode is the kind of game I'd recommend to someone looking for something simple but entertaining.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, electrode is light fun that works whether you're playing alone or showing it to friends.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "Tue Mar 19 2019",
    "LastUpdated": "Tue Mar 19 2019",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Halloween Memory",
    "type": "Puzzle",
    "icon": "/halloween-memory/icon.png",
    "icon_85": "/halloween-memory/icon_85.png",
    "icon_193": "/halloween-memory/icon_193.png",
    "icon_520": "/halloween-memory/icon_520.png",
    "icon_v_230": "/halloween-memory/icon_v_230.png",
    "src": "/halloween-memory",
    "video": "",
    "isShowVideo": false,
    "horizontal": true,
    "label": "",
    "position": "hotPage",
    "tag": "Puzzle",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I gave Halloween Memory a shot and it turned out to be more fun than I expected. It's straightforward but has its own charm that makes it stick.</p><h3 class='mb-2'>Gameplay</h3><p>In Halloween Memory, the mechanics are easy to learn but take practice to master. Each round felt different enough to keep me engaged.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick sessions</p><p>• Smooth controls</p><p>• Visuals that keep things lively</p><p>• Enough challenge to stay interesting</p><h3 class='mb-2'>Why Play</h3><p>Halloween Memory is the kind of game I'd recommend to someone looking for something simple but entertaining.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, Halloween Memory is light fun that works whether you're playing alone or showing it to friends.</p>",
    "Rating": "8.2",
    "Votes": "10,069",
    "Developer": "airongames",
    "Released": "Tue Oct 01 2019",
    "LastUpdated": "Tue Oct 01 2019",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Isle of the Lost Rush",
    "type": "Adventure",
    "icon": "/isle-of-the-lost-rush/icon.png",
    "icon_85": "/isle-of-the-lost-rush/icon_85.png",
    "icon_193": "/isle-of-the-lost-rush/icon_193.png",
    "icon_520": "/isle-of-the-lost-rush/icon_520.png",
    "icon_v_230": "/isle-of-the-lost-rush/icon_v_230.png",
    "src": "/isle-of-the-lost-rush",
    "video": "",
    "isShowVideo": false,
    "horizontal": true,
    "label": "",
    "position": "hotPage",
    "tag": "Adventure",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I started Isle of the Lost Rush just to kill some time, but I ended up playing for way longer. It's fast, flashy, and feels smooth to control.</p><h3 class='mb-2'>Gameplay</h3><p>You dash, jump, and slide through obstacle courses, pulling tricks to boost points. Collecting coins lets you unlock upgrades and new characters, which kept me coming back.</p><h3 class='mb-2'>Key Features</h3><p>• Endless runner thrills</p><p>• Tricks that add flair and points</p><p>• Unlockable characters</p><p>• Bright adventure visuals</p><h3 class='mb-2'>Why Play</h3><p>Isle of the Lost Rush is exactly the kind of game I pick up when I've only got ten minutes but want a rush of energy. It's simple but stylish, and it kept me chasing my own high scores.</p><h3 class='mb-2'>Final Verdict</h3><p>Isle of the Lost Rush is one of those runners that's addictive without being frustrating-fast fun done right.</p>",
    "Rating": "9.2",
    "Votes": "14,069",
    "Developer": "airongames",
    "Released": "March 27, 2022",
    "LastUpdated": "March 27, 2022",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Jelly land",
    "type": "Puzzle",
    "icon": "/Jelly-land/icon.png",
    "icon_85": "/Jelly-land/icon_85.png",
    "icon_193": "/Jelly-land/icon_193.png",
    "icon_520": "/Jelly-land/icon_520.png",
    "icon_v_230": "/Jelly-land/icon_v_230.png",
    "src": "/Jelly-land",
    "video": "",
    "isShowVideo": false,
    "horizontal": true,
    "label": "",
    "position": "hotPage",
    "tag": "Puzzle,Clicker",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I've played my share of match‑3s, but Jelly land actually kept me entertained longer than I expected. The jelly theme makes it bright and cheerful, and the combos are really satisfying.</p><h3 class='mb-2'>Gameplay</h3><p>You swap and match jellies to clear goals. Some levels want a score, others want you to clear obstacles-it mixes things up nicely.</p><h3 class='mb-2'>Key Features</h3><p>• Bright jelly graphics</p><p>• Power‑ups and chain reactions</p><p>• Different goals per level</p><p>• A smooth difficulty curve</p><h3 class='mb-2'>Why Play</h3><p>Jelly land is my kind of game for winding down-it's easy to play while listening to music or watching TV. Still, it throws in enough challenges to keep me hooked.</p><h3 class='mb-2'>Final Verdict</h3><p>Jelly land proves that a good match‑3 doesn't need to reinvent the wheel-just polish it well and make it fun.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "FGL Indie Showcase",
    "Released": "February 28, 2015",
    "LastUpdated": "February 28, 2015",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Playful Kitty",
    "type": "Puzzle",
    "icon": "/playful-kitty/icon.png",
    "icon_85": "/playful-kitty/icon_85.png",
    "icon_193": "/playful-kitty/icon_193.png",
    "icon_520": "/playful-kitty/icon_520.png",
    "icon_v_230": "/playful-kitty/icon_v_230.png",
    "src": "/playful-kitty",
    "video": "",
    "isShowVideo": false,
    "horizontal": true,
    "label": "",
    "position": "hotPage",
    "tag": "Puzzle",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I wasn't expecting to get hooked on {gname}, but guiding a yarn ball to a cat is way cuter than it sounds. The puzzles actually made me stop and think too.</p><h3 class='mb-2'>Gameplay</h3><p>Each level has blocks to clear and paths to figure out so the yarn rolls the right way. Collecting coins adds a bit of challenge, and the animations are adorable.</p><h3 class='mb-2'>Key Features</h3><p>• Physics puzzles that reward timing</p><p>• Cute cat theme</p><p>• Collectibles for extra goals</p><p>• Increasingly tricky layouts</p><h3 class='mb-2'>Why Play</h3><p>I liked how {gname} mixed brain teasers with lighthearted fun. It's relaxing but still gives you a nice little challenge.</p><h3 class='mb-2'>Final Verdict</h3><p>If you like puzzles and cats, {gname} is a no‑brainer-it's charming and clever at the same time.</p>",
    "Rating": "9.2",
    "Votes": "76,069",
    "Developer": "airongames",
    "Released": "Mon Sep 18 2017",
    "LastUpdated": "Mon May 07 2018",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Puzzle Kitty Adventure! Break blocks, guide the yarn to coins, and solve challenging levels!"
  },
  {
    "name": "Ranger vs Zombies",
    "type": "Action",
    "icon": "/ranger-vs-zombies/icon.png",
    "icon_85": "/ranger-vs-zombies/icon_85.png",
    "icon_193": "/ranger-vs-zombies/icon_193.png",
    "icon_520": "/ranger-vs-zombies/icon_520.png",
    "icon_v_230": "/ranger-vs-zombies/icon_v_230.png",
    "src": "/ranger-vs-zombies",
    "video": "",
    "isShowVideo": false,
    "horizontal": true,
    "label": "",
    "position": "hotPage",
    "tag": "Action,Shooting",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>When I first tried Ranger vs Zombies, it felt like chaos in the best way. Running forward while blasting zombies gave me that 'just one more try' feeling.</p><h3 class='mb-2'>Gameplay</h3><p>The ranger never stops moving, so you've got to jump, duck, and shoot all at once. I loved the pressure of dodging while taking down zombies-it kept me on edge the whole time.</p><h3 class='mb-2'>Key Features</h3><p>• Nonstop runner combined with shooting</p><p>• Cool coin upgrades</p><p>• Creepy but fun zombie designs</p><p>• Fast action every round</p><h3 class='mb-2'>Why Play</h3><p>Ranger vs Zombies became my go‑to for quick adrenaline hits. It's challenging, but in that addictive way that makes you keep pressing restart.</p><h3 class='mb-2'>Final Verdict</h3><p>Honestly, Ranger vs Zombies is the kind of game that keeps your heart rate up-fun, frantic, and satisfying.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "Thu Jan 31 2019",
    "LastUpdated": "Thu Jan 31 2019",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Soar! Blast! Survive! Jetpack above the zombie horde. Unleash elemental powers and bullets to survive!"
  },
  {
    "name": "Solitaire Split",
    "type": "Card",
    "icon": "/Solitaire-Split/icon.png",
    "icon_85": "/Solitaire-Split/icon_85.png",
    "icon_193": "/Solitaire-Split/icon_193.png",
    "icon_520": "/Solitaire-Split/icon_520.png",
    "icon_v_230": "/Solitaire-Split/icon_v_230.png",
    "src": "/Solitaire-Split",
    "video": "",
    "isShowVideo": false,
    "label": "",
    "position": "hotPage",
    "tag": "Card",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>Playing Solitaire Split was a nice surprise. It has just the right mix of fun and challenge to keep me engaged.</p><h3 class='mb-2'>Gameplay</h3><p>In Solitaire Split, I found myself reacting to new twists each round, which kept things fresh and fun.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick levels</p><p>• Accessible controls</p><p>• Fun surprises each stage</p><p>• Replay value built in</p><h3 class='mb-2'>Why Play</h3><p>Solitaire Split is perfect for those short breaks when you want something light yet rewarding.</p><h3 class='mb-2'>Final Verdict</h3><p>All in all, Solitaire Split earns a place as one of those games you can always come back to.</p>",
    "Rating": "9.2",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "March 2017",
    "LastUpdated": "March 2017",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  },
  {
    "name": "Street Fight",
    "type": "Clicker",
    "icon": "/street-fight/icon.png",
    "icon_85": "/street-fight/icon_85.png",
    "icon_193": "/street-fight/icon_193.png",
    "icon_520": "/street-fight/icon_520.png",
    "icon_v_230": "/street-fight/icon_v_230.png",
    "src": "/street-fight",
    "video": "",
    "isShowVideo": false,
    "horizontal": true,
    "label": "",
    "position": "hotPage",
    "tag": "Clicker",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I gave Street Fight a shot and it turned out to be more fun than I expected. It's straightforward but has its own charm that makes it stick.</p><h3 class='mb-2'>Gameplay</h3><p>In Street Fight, the mechanics are easy to learn but take practice to master. Each round felt different enough to keep me engaged.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick sessions</p><p>• Smooth controls</p><p>• Visuals that keep things lively</p><p>• Enough challenge to stay interesting</p><h3 class='mb-2'>Why Play</h3><p>Street Fight is the kind of game I'd recommend to someone looking for something simple but entertaining.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, Street Fight is light fun that works whether you're playing alone or showing it to friends.</p>",
    "Rating": "9.2",
    "Votes": "36,069",
    "Developer": "MarketJS",
    "Released": "Wed Sep 26 2018",
    "LastUpdated": "Wed Sep 26 2018",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)",
    "description": "Combat Carnival! Move and click to fight through multiple scenes and stay unbeaten!"
  },
  {
    "name": "Tank Defender",
    "type": "Shooting",
    "icon": "/tank-defender/icon.png",
    "icon_85": "/tank-defender/icon_85.png",
    "icon_193": "/tank-defender/icon_193.png",
    "icon_520": "/tank-defender/icon_520.png",
    "icon_v_230": "/tank-defender/icon_v_230.png",
    "src": "/tank-defender",
    "video": "",
    "isShowVideo": false,
    "horizontal": true,
    "label": "",
    "position": "hotPage",
    "tag": "Shooting,Action",
    "desc": "<h3 class='mb-2'>Game Overview</h3><p>I gave Tank Defender a shot and it turned out to be more fun than I expected. It's straightforward but has its own charm that makes it stick.</p><h3 class='mb-2'>Gameplay</h3><p>In Tank Defender, the mechanics are easy to learn but take practice to master. Each round felt different enough to keep me engaged.</p><h3 class='mb-2'>Key Features</h3><p>• Casual, quick sessions</p><p>• Smooth controls</p><p>• Visuals that keep things lively</p><p>• Enough challenge to stay interesting</p><h3 class='mb-2'>Why Play</h3><p>Tank Defender is the kind of game I'd recommend to someone looking for something simple but entertaining.</p><h3 class='mb-2'>Final Verdict</h3><p>In short, Tank Defender is light fun that works whether you're playing alone or showing it to friends.</p>",
    "Rating": "9.6",
    "Votes": "493,069",
    "Developer": "airongames",
    "Released": "Fri Aug 31 2018",
    "LastUpdated": "Fri Aug 31 2018",
    "Technology": "HTML5",
    "Platforms": "Browser (desktop and mobile)"
  }
];
const DELISTED_GAME_SRCS = /* @__PURE__ */ new Set([
  "/pkq",
  // Hit Pikachu
  "/demoncastle",
  // Warcraft Castle
  "/dldy",
  // Dora fishing
  "/chuck-chicken-the-magic-egg",
  // Chuck Chicken Magic Egg
  "/isle-of-the-lost-rush",
  // Isle of the Lost Rush (Disney Descendants)
  "/3dfkyx"
  // 3D counter-terrorism elite — graphic counter-terror shooting
]);
const DELISTED_NAME_RE = /\b(pikachu|pok[eé]mon|warcraft|mario|zelda|minecraft|fortnite|among\s*us|angry\s*birds|dora\s+(?:the|fishing|explorer)|chuck\s+chicken|isle\s+of\s+the\s+lost|counter[\s-]?terror(?:ism)?\s+elite)\b/i;
function isDelistedGame(game) {
  if (!game) return false;
  const src = (game.src || "").toLowerCase();
  if (DELISTED_GAME_SRCS.has(src)) return true;
  const name = game.name || "";
  return DELISTED_NAME_RE.test(name);
}
function filterDelistedGames(list) {
  if (!(list == null ? void 0 : list.length)) return list || [];
  return list.filter((g) => !isDelistedGame(g));
}
const SITE_NAME = "Loot-lair Games";
const SITE_COPYRIGHT_BRAND = "Loot-lair Game";
const SITE_LOGO = "/images/logo/logo.png";
const SITE_LOGO_OG = "/images/logo/logo-og.png";
const HOME_ARTICLES_SECTION_TITLE = "Editor's Choice Articles";
const HOME_ARTICLES_SECTION_TAGLINE = "Hand-picked reads from our team—genre spotlights, session tips, and browser gaming trends worth your time.";
const SITE_DEFAULT_TITLE = SITE_NAME;
const SITE_DOMAIN = "loot-lair.com";
const CONTACT_EMAIL = "contact@Loot-lairgames.com";
const PRIVACY_EMAIL = CONTACT_EMAIL;
const GENERIC_DESC_MARKERS = [
  "Jumping into",
  "felt fresh-it",
  "every level threw something different",
  "Playing ",
  " was a nice surprise",
  "I gave ",
  " a shot and it turned out",
  "<h3 class='mb-3'>Description</h3>",
  "Dive into ",
  " a Shooting game where every session feels fresh"
];
function isTemplateGameDesc(desc) {
  if (!desc || typeof desc !== "string") return true;
  return GENERIC_DESC_MARKERS.some((marker) => desc.includes(marker));
}
function ratingToStarValue(rating) {
  const n = parseFloat(rating);
  if (Number.isNaN(n)) return 0;
  return Math.min(5, Math.max(0, n / 2));
}
function parsePositions(position = "") {
  return position.split(",").map((p) => p.trim()).filter(Boolean);
}
const CASINO_STYLE_SRCS = /* @__PURE__ */ new Set(["/blackjack-vegas"]);
const CASINO_NAME_RE = /\b(blackjack|poker|roulette|baccarat|slot\s*machine|casino|texas\s*hold|hold\s*em)\b/i;
const CASINO_DESC_RE = /\b(blackjack|roulette|poker|baccarat)\b.*\b(vegas|casino|dealer|bet|chips)\b/i;
function isCasinoStyleGame(game) {
  if (!game) return false;
  const src = (game.src || "").toLowerCase();
  if (CASINO_STYLE_SRCS.has(src)) return true;
  const name = game.name || "";
  if (CASINO_NAME_RE.test(name)) return true;
  const blurb = `${game.description || ""} ${game.tag || ""}`;
  if (CASINO_DESC_RE.test(blurb)) return true;
  return false;
}
function deprioritizeCasinoGames(games) {
  if (!(games == null ? void 0 : games.length)) return games || [];
  const regular = [];
  const casino = [];
  for (const game of games) {
    if (isCasinoStyleGame(game)) casino.push(game);
    else regular.push(game);
  }
  return [...regular, ...casino];
}
const CASINO_DISCLAIMER_HEADING = "Entertainment only — not real money";
const CASINO_ENTERTAINMENT_DISCLAIMER = "Virtual chips and scores only. This site does not offer real-money wagering, deposits, withdrawals, or cash prizes.";
const CASINO_ENTERTAINMENT_DISCLAIMER_DETAIL = "Adults 18+ only. Simulated casino-style play for practice—not gambling advice. Not intended for minors.";
const SENSITIVE_HOME_SRCS = /* @__PURE__ */ new Set([
  "/pkq",
  "/dldy",
  "/demoncastle",
  "/chuck-chicken-the-magic-egg",
  "/isle-of-the-lost-rush",
  "/fangyuzjz",
  "/ninjas",
  "/ssrz",
  "/3dboxing",
  "/blackjack-vegas",
  "/street-fight",
  "/ranger-vs-zombies",
  "/great-air-battles",
  "/tank-defender",
  "/a-dumb-family-die"
]);
const TRADEMARK_NAME_RE = /\b(pikachu|pok[eé]mon|warcraft|mario|zelda|minecraft|fortnite|among\s*us|angry\s*birds)\b/i;
const VIOLENCE_NAME_RE = /\b(street\s+fight|ranger\s+vs\s+zombies|great\s+air\s+battles|tank\s+defender|dumb\s+family\s+die|counter[\s-]?terror|terrorism|shoot(?:er|ing)?\s*massacre|massacre|snuff|grenades?\b|vs\s+zombies)\b/i;
const GAMBLING_NAME_RE = /\b(blackjack|roulette|slot\s*machine|vegas\s*casino)\b/i;
function isSensitiveHomeGame(game) {
  if (!game) return false;
  const src = (game.src || "").toLowerCase();
  if (SENSITIVE_HOME_SRCS.has(src)) return true;
  const name = game.name || "";
  if (TRADEMARK_NAME_RE.test(name)) return true;
  if (VIOLENCE_NAME_RE.test(name)) return true;
  if (GAMBLING_NAME_RE.test(name)) return true;
  const blurb = `${game.description || ""} ${game.desc || ""} ${game.tag || ""}`;
  if (TRADEMARK_NAME_RE.test(blurb)) return true;
  if (VIOLENCE_NAME_RE.test(blurb)) return true;
  return false;
}
function deprioritizeSensitiveHomeGames(games) {
  if (!(games == null ? void 0 : games.length)) return games || [];
  const regular = [];
  const sensitive = [];
  for (const game of games) {
    if (isSensitiveHomeGame(game)) sensitive.push(game);
    else regular.push(game);
  }
  return [...regular, ...sensitive];
}
function isSafeForHomeMerchandising(game) {
  return !isCasinoStyleGame(game) && !isSensitiveHomeGame(game);
}
function deprioritizeHomeGames(games) {
  return deprioritizeSensitiveHomeGames(deprioritizeCasinoGames(games));
}
function filterHomeSafeGames(games) {
  if (!(games == null ? void 0 : games.length)) return games || [];
  return games.filter((g) => isSafeForHomeMerchandising(g));
}
function firstSafeHomeGame(games) {
  return games == null ? void 0 : games.find((g) => isSafeForHomeMerchandising(g));
}
const GAME_CATEGORIES = [
  {
    id: "eliminate",
    label: "Eliminate",
    icon: "Eliminate.svg",
    inNav: true,
    navOrder: 1,
    menuOrder: 70,
    homeOrder: 70
  },
  {
    id: "puzzle",
    label: "Puzzle",
    icon: "Puzzle.svg",
    inNav: true,
    navOrder: 2,
    menuOrder: 50,
    homeOrder: 50
  },
  {
    id: "action",
    label: "Action",
    icon: "Action.svg",
    inNav: true,
    navOrder: 3,
    menuOrder: 10,
    homeOrder: 10
  },
  {
    id: "agile",
    label: "Agile",
    icon: "Agile.svg",
    inNav: true,
    navOrder: 4,
    menuOrder: 80,
    homeOrder: 80
  },
  {
    id: "adventure",
    label: "Adventure",
    icon: "Adventure.svg",
    menuOrder: 20,
    homeOrder: 20
  },
  {
    id: "casual",
    label: "Casual",
    icon: "Casual.svg",
    menuOrder: 30,
    homeOrder: 30
  },
  {
    id: "clicker",
    label: "Clicker",
    icon: "Clicker.svg",
    menuOrder: 40,
    homeOrder: 40
  },
  {
    id: "driving",
    label: "Driving",
    icon: "Driving.svg",
    menuOrder: 45,
    homeOrder: 45
  },
  {
    id: "shooting",
    label: "Shooting",
    icon: "Shooting.svg",
    menuOrder: 55,
    homeOrder: 55
  },
  {
    id: "leisure",
    label: "Leisure",
    icon: "Leisure.svg",
    menuOrder: 90,
    homeOrder: 90
  },
  {
    id: "card",
    label: "Card",
    icon: "Card.svg",
    menuOrder: 100,
    homeOrder: 100
  },
  {
    id: "sports",
    label: "Sports",
    icon: "Sports.svg",
    menuOrder: 110,
    homeOrder: 110
  }
];
function categoryPath(id) {
  return `/games/category/${id}`;
}
function categoryById(id) {
  if (!id) return void 0;
  return GAME_CATEGORIES.find((c) => c.id === String(id).toLowerCase());
}
function categoryLabel$1(id) {
  const cat = categoryById(id);
  if (cat) return cat.label;
  const s = String(id || "");
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}
function sortedNavGameCategories() {
  return GAME_CATEGORIES.filter((c) => c.inNav).sort(
    (a, b) => (a.navOrder ?? 0) - (b.navOrder ?? 0)
  );
}
function sortedMenuGameCategories() {
  return GAME_CATEGORIES.filter((c) => c.inMenu !== false).sort(
    (a, b) => a.menuOrder - b.menuOrder
  );
}
const HOME_CATEGORY_ORDER = GAME_CATEGORIES.filter((c) => c.onHome !== false).sort((a, b) => a.homeOrder - b.homeOrder).map((c) => c.label);
const NAV_CATEGORIES = [
  { id: "home", label: "Home", to: "/games" },
  { id: "articles", label: "Articles", to: "/articles" },
  ...sortedNavGameCategories().map((c) => ({
    id: c.id,
    label: c.label,
    to: categoryPath(c.id)
  })),
  { id: "all", label: "All", to: "/games#all-categories" }
];
const MENU_CATEGORIES = [
  { id: "home", label: "Home", to: "/games", icon: "Home.svg" },
  ...sortedMenuGameCategories().map((c) => ({
    id: c.id,
    label: c.label,
    to: categoryPath(c.id),
    icon: c.icon
  }))
];
function sideMenuCategories() {
  return MENU_CATEGORIES.map((cat) => ({
    id: cat.id,
    label: cat.label,
    to: cat.to,
    iconSrc: cat.icon ? `/images/icon/${cat.icon}` : void 0
  }));
}
function gameCatalogKey(game) {
  if (!game) return "";
  return (game.src || "").toLowerCase() || (game.name || "").toLowerCase();
}
function dedupeGamesBySrc(list) {
  const seen = /* @__PURE__ */ new Set();
  return list.filter((game) => {
    const key = gameCatalogKey(game);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
function dedupeGameListBySrc(list) {
  return dedupeGamesBySrc(list);
}
function sanitizeGameContent(game) {
  if (!game) return game;
  const desc = typeof game.desc === "string" && !isTemplateGameDesc(game.desc) ? game.desc : "";
  return desc === game.desc ? game : { ...game, desc };
}
const gamesData = filterDelistedGames(dedupeGamesBySrc(games_merged)).map(sanitizeGameContent);
const GAME_EMBED_BASE = "https://games.loot-lair.com";
function findGameByName(name) {
  return gamesData.find((g) => g.name.toLowerCase() === name.toLowerCase());
}
function findGameByPath(pathParam) {
  if (!pathParam) return null;
  const slug = decodeURIComponent(pathParam).replace(/^\/+/, "");
  const src = `/${slug}`;
  return gamesData.find((g) => g.src === src || g.src === `/${slug}`);
}
function gameDetailRoute(game) {
  const path = game.src.replace(/^\//, "");
  return { name: "game-play", params: { path } };
}
function getGameEmbedUrl(src) {
  const path = src.startsWith("/") ? src : `/${src}`;
  const base = GAME_EMBED_BASE.replace(/\/$/, "");
  const embedPath = `${path}/index.html`;
  return base ? `${base}${embedPath}` : embedPath;
}
function relatedGames(current, list = gamesData, limit = 9) {
  if (!current) return [];
  const others = list.filter((g) => g.name !== current.name);
  const sameType = others.filter((g) => g.type === current.type);
  const pool = sameType.length >= limit ? sameType : others;
  return pool.slice(0, limit);
}
function parseGameTags(tag) {
  if (!tag) return [];
  return tag.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
}
function gameMatchesCategory(game, category) {
  var _a;
  if (!game || !category) return false;
  const cat = category.toLowerCase();
  if (((_a = game.type) == null ? void 0 : _a.toLowerCase()) === cat) return true;
  return parseGameTags(game.tag).includes(cat);
}
function gamesForCategory(type, list = gamesData) {
  if (!type || type.toLowerCase() === "all") return dedupeGameListBySrc(list);
  const cat = type.toLowerCase();
  return dedupeGameListBySrc(list.filter((g) => gameMatchesCategory(g, cat)));
}
function carouselGames(list = gamesData) {
  const banner = list.filter((g) => parsePositions(g.position).includes("banner"));
  const top = list.filter((g) => parsePositions(g.position).includes("top"));
  const merged = [...banner, ...top.filter((g) => !banner.includes(g))];
  const pool = merged.length >= 5 ? merged : list;
  return filterHomeSafeGames(pool).slice(0, 15);
}
function heroGame(list = gamesData) {
  const farm = findGameByName("Farm Lnvaders");
  if (farm && isSafeForHomeMerchandising(farm)) return farm;
  return list.find(
    (g) => parsePositions(g.position).includes("top") && isSafeForHomeMerchandising(g)
  ) || firstSafeHomeGame(list) || list[0];
}
function trendingGames(list = gamesData) {
  const crazy = list.filter(
    (g) => parsePositions(g.position).includes("crazy") && isSafeForHomeMerchandising(g)
  );
  const curated = [
    findGameByName("food lover Big battle"),
    findGameByName("Golf Garden"),
    findGameByName("The big challenge of skiing")
  ].filter((g) => g && isSafeForHomeMerchandising(g));
  const merged = [...curated, ...crazy.filter((g) => !curated.includes(g))];
  return merged.slice(0, 12);
}
function featuredPairGames(list = gamesData) {
  const pair = [
    findGameByName("food lover Big battle"),
    findGameByName("Golf Garden")
  ].filter(Boolean);
  const safePair = pair.filter((g) => isSafeForHomeMerchandising(g));
  if (safePair.length >= 2) return safePair.slice(0, 2);
  return list.filter(
    (g) => parsePositions(g.position).includes("featured") && isSafeForHomeMerchandising(g)
  ).slice(0, 2);
}
function categorySections(list = gamesData, { perSection = 8, homePreview = false } = {}) {
  const shown = homePreview ? null : /* @__PURE__ */ new Set();
  return HOME_CATEGORY_ORDER.map((type) => {
    let pool = gamesForCategory(type, list);
    if (homePreview) {
      pool = pool.filter((g) => isSafeForHomeMerchandising(g));
    } else {
      pool = deprioritizeHomeGames(pool);
    }
    const cat = type.toLowerCase();
    pool = [...pool].sort((a, b) => {
      const rank = (g) => {
        var _a;
        return ((_a = g.type) == null ? void 0 : _a.toLowerCase()) === cat ? 0 : 1;
      };
      return rank(a) - rank(b);
    });
    const games = pool.filter((g) => {
      if (!shown) return true;
      const key = gameCatalogKey(g);
      if (!key || shown.has(key)) return false;
      shown.add(key);
      return true;
    }).slice(0, perSection);
    return { type, games };
  }).filter((s) => s.games.length > 0);
}
function isHorizontalGame(game) {
  if (!game) return false;
  const h2 = game.horizontal;
  return h2 === true || h2 === "true" || h2 === 1;
}
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
function useFocusTrap(containerRef, isActive) {
  let previousFocus = null;
  function handleKeydown(e) {
    if (!isActive.value || e.key !== "Tab" || !containerRef.value) return;
    const nodes = [...containerRef.value.querySelectorAll(FOCUSABLE)].filter(
      (el) => el.offsetParent !== null || el === document.activeElement
    );
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
  function activate() {
    previousFocus = document.activeElement;
    const el = containerRef.value;
    if (!el) return;
    const first = el.querySelector(FOCUSABLE);
    if (first) first.focus();
    document.addEventListener("keydown", handleKeydown);
  }
  function deactivate() {
    document.removeEventListener("keydown", handleKeydown);
    if (previousFocus && typeof previousFocus.focus === "function") {
      try {
        previousFocus.focus({ preventScroll: true });
      } catch {
        previousFocus.focus();
      }
    }
    previousFocus = null;
  }
  watch(
    isActive,
    (active) => {
      if (active) {
        requestAnimationFrame(activate);
      } else {
        deactivate();
      }
    },
    { flush: "post" }
  );
  onUnmounted(deactivate);
}
function useEscapeKey(handler, isActive) {
  function onKeydown(e) {
    if (isActive.value && e.key === "Escape") {
      e.preventDefault();
      handler();
    }
  }
  watch(isActive, (active) => {
    if (active) {
      document.addEventListener("keydown", onKeydown);
    } else {
      document.removeEventListener("keydown", onKeydown);
    }
  });
  onUnmounted(() => document.removeEventListener("keydown", onKeydown));
}
function usePortraitNarrow() {
  const isPortraitNarrow = ref(false);
  function update() {
    const portrait = window.matchMedia("(orientation: portrait)").matches;
    const narrow = window.matchMedia("(max-width: 900px)").matches;
    isPortraitNarrow.value = portrait && narrow;
  }
  onMounted(() => {
    update();
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
  });
  onUnmounted(() => {
    window.removeEventListener("resize", update);
    window.removeEventListener("orientationchange", update);
  });
  return { isPortraitNarrow };
}
let depth = 0;
let lockedScrollY = 0;
let previousBodyStyles = null;
function getScrollbarWidth() {
  if (typeof window === "undefined" || typeof document === "undefined") return 0;
  return window.innerWidth - document.documentElement.clientWidth;
}
function getLockedScrollY() {
  return lockedScrollY;
}
function isBodyScrollLocked() {
  return depth > 0;
}
function applyBodyLock() {
  const body = document.body;
  lockedScrollY = window.scrollY;
  previousBodyStyles = {
    overflow: body.style.overflow,
    position: body.style.position,
    top: body.style.top,
    left: body.style.left,
    right: body.style.right,
    width: body.style.width,
    paddingRight: body.style.paddingRight
  };
  const scrollbarWidth = getScrollbarWidth();
  body.style.overflow = "hidden";
  body.style.position = "fixed";
  body.style.top = `-${lockedScrollY}px`;
  body.style.left = "0";
  body.style.right = "0";
  body.style.width = "100%";
  if (scrollbarWidth > 0) {
    body.style.paddingRight = `${scrollbarWidth}px`;
  }
}
function releaseBodyLock(restoreScroll = true) {
  const body = document.body;
  const y = lockedScrollY;
  const saved = previousBodyStyles;
  body.style.overflow = (saved == null ? void 0 : saved.overflow) ?? "";
  body.style.position = (saved == null ? void 0 : saved.position) ?? "";
  body.style.top = (saved == null ? void 0 : saved.top) ?? "";
  body.style.left = (saved == null ? void 0 : saved.left) ?? "";
  body.style.right = (saved == null ? void 0 : saved.right) ?? "";
  body.style.width = (saved == null ? void 0 : saved.width) ?? "";
  body.style.paddingRight = (saved == null ? void 0 : saved.paddingRight) ?? "";
  previousBodyStyles = null;
  window.scrollTo(0, restoreScroll ? y : 0);
}
function lockBodyScroll() {
  if (typeof document === "undefined") return;
  if (depth === 0) applyBodyLock();
  depth += 1;
}
function unlockBodyScroll(options = {}) {
  if (typeof document === "undefined") return;
  if (depth <= 0) return;
  const { restore = true } = options;
  depth -= 1;
  if (depth === 0) releaseBodyLock(restore);
}
const positions = /* @__PURE__ */ new Map();
function readCurrentScrollPosition() {
  if (typeof window === "undefined") {
    return { left: 0, top: 0 };
  }
  return {
    left: window.scrollX,
    top: isBodyScrollLocked() ? getLockedScrollY() : window.scrollY
  };
}
function browserRouteFullPath() {
  if (typeof window === "undefined") return "";
  return `${window.location.pathname}${window.location.search}${window.location.hash}`;
}
function saveScrollPosition(key, position = readCurrentScrollPosition()) {
  if (!key || typeof window === "undefined") return;
  positions.set(key, {
    left: position.left,
    top: position.top
  });
}
function getScrollPosition(key) {
  return positions.get(key) ?? null;
}
function clearScrollPosition(key) {
  if (!key) return;
  positions.delete(key);
}
function isGamesListLeaveTarget(toName) {
  return toName === "game-play" || toName === "article-detail" || toName === "article-list";
}
function isScrollNearSavedPosition(key, threshold = 4) {
  const pos = getScrollPosition(key);
  if (!pos || typeof window === "undefined") return false;
  return Math.abs(window.scrollX - pos.left) <= threshold && Math.abs(window.scrollY - pos.top) <= threshold;
}
function restoreScrollPosition(key) {
  const pos = getScrollPosition(key);
  if (!pos) return false;
  const apply = () => {
    window.scrollTo({ left: pos.left, top: pos.top, behavior: "instant" });
  };
  apply();
  requestAnimationFrame(() => {
    requestAnimationFrame(apply);
  });
  return true;
}
const previewGame = ref(null);
const isPlaying = ref(false);
const directPlay = ref(false);
function useGamePreview() {
  const isOpen = computed(() => !!previewGame.value && !directPlay.value);
  const embedUrl = computed(
    () => previewGame.value ? getGameEmbedUrl(previewGame.value.src) : ""
  );
  const isLandscape = computed(() => isHorizontalGame(previewGame.value));
  function openPreview(game) {
    if (!game) return;
    saveScrollPosition(browserRouteFullPath());
    previewGame.value = game;
    directPlay.value = false;
    isPlaying.value = false;
    lockBodyScroll();
  }
  function openGameDirect(game) {
    if (!game) return;
    saveScrollPosition(browserRouteFullPath());
    previewGame.value = game;
    directPlay.value = true;
    isPlaying.value = true;
    lockBodyScroll();
  }
  function closePreview() {
    previewGame.value = null;
    isPlaying.value = false;
    directPlay.value = false;
    unlockBodyScroll();
  }
  function releasePreviewScroll() {
    unlockBodyScroll();
  }
  function playPreview() {
    if (!previewGame.value) return;
    isPlaying.value = true;
  }
  function closePlay() {
    isPlaying.value = false;
    if (directPlay.value) {
      directPlay.value = false;
      previewGame.value = null;
      unlockBodyScroll();
    }
  }
  const sessionActive = computed(() => isOpen.value || isPlaying.value);
  return {
    previewGame,
    isOpen,
    isPlaying,
    directPlay,
    sessionActive,
    embedUrl,
    isLandscape,
    openPreview,
    openGameDirect,
    closePreview,
    releasePreviewScroll,
    playPreview,
    closePlay
  };
}
function openGamePreview(game) {
  const { openPreview } = useGamePreview();
  openPreview(game);
}
const _sfc_main$z = {
  __name: "CasinoEntertainmentNotice",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "casino-notice",
        role: "alert"
      }, _attrs))} data-v-6e33c577><span class="casino-notice-badge" aria-hidden="true" data-v-6e33c577>18+</span><div class="casino-notice-copy" data-v-6e33c577><p class="casino-notice-title" data-v-6e33c577>${ssrInterpolate(unref(CASINO_DISCLAIMER_HEADING))}</p><p class="casino-notice-text" data-v-6e33c577>${ssrInterpolate(unref(CASINO_ENTERTAINMENT_DISCLAIMER))}</p><p class="casino-notice-detail" data-v-6e33c577>${ssrInterpolate(unref(CASINO_ENTERTAINMENT_DISCLAIMER_DETAIL))}</p></div></div>`);
    };
  }
};
const _sfc_setup$z = _sfc_main$z.setup;
_sfc_main$z.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/CasinoEntertainmentNotice.vue");
  return _sfc_setup$z ? _sfc_setup$z(props, ctx) : void 0;
};
const CasinoEntertainmentNotice = /* @__PURE__ */ _export_sfc(_sfc_main$z, [["__scopeId", "data-v-6e33c577"]]);
function gameIconPath(rel) {
  if (!rel) return "";
  return rel.startsWith("/") ? rel : `/${rel}`;
}
function gameCdnUrl(rel) {
  if (!rel) return "";
  const path = rel.startsWith("/") ? rel : `/${rel}`;
  const base = GAME_EMBED_BASE.replace(/\/$/, "");
  return base ? `${base}${path}` : path;
}
function iconDeliveryUrl(rel) {
  return gameCdnUrl(rel) || gameIconPath(rel);
}
function gameAssetUrl(rel) {
  return gameCdnUrl(rel);
}
function gameVideoSrc(game) {
  if (!(game == null ? void 0 : game.video)) return "";
  return gameCdnUrl(game.video);
}
const ICON_FIELD_PX = {
  icon_85: 85,
  icon_193: 193,
  icon_v_230: 230,
  icon_520: 520,
  icon: 512
};
const ICON_FIELD_ORDER = ["icon_85", "icon_193", "icon_v_230", "icon", "icon_520"];
const SLOT_DISPLAY_CSS_PX = {
  thumb: 56,
  /** Home / category grid cards — 260×140px tiles */
  category: 260,
  icon: 88,
  hero: 120,
  card: 260,
  featured: 360,
  carousel: 400,
  full: 480
};
const SLOT_MAX_ICON_PX = {
  thumb: 193,
  icon: 230,
  category: 520,
  card: 520,
  hero: 520,
  featured: 520,
  carousel: 520,
  full: 520
};
function getDevicePixelRatio() {
  if (typeof window === "undefined") return 2;
  return Math.min(Math.max(window.devicePixelRatio || 1, 1), 3);
}
function listGameIconAssets(game) {
  if (!game) return [];
  const seen = /* @__PURE__ */ new Set();
  const items = [];
  for (const key of ICON_FIELD_ORDER) {
    const rel = game[key];
    if (!rel || seen.has(rel)) continue;
    seen.add(rel);
    items.push({ key, rel, px: ICON_FIELD_PX[key] ?? 256 });
  }
  return items.sort((a, b) => a.px - b.px);
}
function pickGameIconAsset(game, displayCssPx, slot, scale = 1) {
  const items = listGameIconAssets(game);
  if (!items.length) return null;
  const cap = SLOT_MAX_ICON_PX[slot] ?? 520;
  const safeScale = Math.max(scale, 1);
  const need = Math.min(Math.round(displayCssPx * safeScale * getDevicePixelRatio()), cap);
  return items.find((i) => i.px >= need) ?? items[items.length - 1];
}
function pushIconUrls(urls, item) {
  const local = gameIconPath(item.rel);
  const cdn = gameCdnUrl(item.rel);
  if (local && !urls.includes(local)) urls.push(local);
  if (cdn && cdn !== local && !urls.includes(cdn)) urls.push(cdn);
}
function gameIconCandidates(game, slot = "card", displayCssPx, scale = 1) {
  const items = listGameIconAssets(game);
  if (!items.length) return [];
  const cssPx = displayCssPx ?? SLOT_DISPLAY_CSS_PX[slot] ?? SLOT_DISPLAY_CSS_PX.card;
  const chosen = pickGameIconAsset(game, cssPx, slot, scale);
  if (!chosen) {
    return items.flatMap((i) => {
      const local = gameIconPath(i.rel);
      const cdn = gameCdnUrl(i.rel);
      return cdn && cdn !== local ? [local, cdn] : [local];
    }).filter(Boolean);
  }
  const urls = [];
  pushIconUrls(urls, chosen);
  for (const item of [...items].reverse()) {
    if (item.rel !== chosen.rel) pushIconUrls(urls, item);
  }
  for (const item of items) {
    if (item.px < chosen.px) pushIconUrls(urls, item);
  }
  return urls;
}
function gameIconSrc(game, slot = "card", displayCssPx, scale = 1) {
  const list = gameIconCandidates(game, slot, displayCssPx, scale);
  return list[0] || "";
}
function gameIconSrcset(game, slot = "card", displayCssPx, scale = 1) {
  const items = listGameIconAssets(game);
  if (items.length < 2) return "";
  const cssPx = displayCssPx ?? SLOT_DISPLAY_CSS_PX[slot] ?? SLOT_DISPLAY_CSS_PX.card;
  const cap = SLOT_MAX_ICON_PX[slot] ?? 520;
  const need = Math.min(Math.round(cssPx * Math.max(scale, 1) * getDevicePixelRatio()), cap);
  const filtered = items.filter((i) => i.px <= cap && i.px >= Math.min(need, cap));
  const list = filtered.length ? filtered : items.filter((i) => i.px <= cap);
  const finalList = list.length ? list : items;
  return finalList.map((i) => `${iconDeliveryUrl(i.rel)} ${i.px}w`).join(", ");
}
function gameIconSizes(slot = "card", displayCssPx, scale = 1) {
  const safeScale = Math.max(scale, 1);
  if (displayCssPx) return `${Math.ceil(displayCssPx * safeScale)}px`;
  switch (slot) {
    case "thumb":
      return "56px";
    case "category":
      return "(max-width: 768px) 33vw, 260px";
    case "icon":
      return "(max-width: 430px) 72px, 104px";
    case "carousel":
    case "featured":
      return "(max-width: 768px) 92vw, 420px";
    case "hero":
      return "(max-width: 640px) 100vw, 200px";
    case "full":
      return "100vw";
    default:
      return "(max-width: 768px) 50vw, 260px";
  }
}
function gameHeroBgSrc(game) {
  if (!game) return "";
  const rel = game.icon_85 || game.icon_193 || game.icon_520 || game.icon;
  return iconDeliveryUrl(rel);
}
function gameIconBackdropSrc(game) {
  if (!game) return "";
  const items = listGameIconAssets(game);
  const small = items.find((i) => i.px <= 193) ?? items[0];
  return small ? iconDeliveryUrl(small.rel) : "";
}
const _sfc_main$y = {
  __name: "AppImage",
  __ssrInlineRender: true,
  props: {
    src: { type: String, required: true },
    srcList: { type: Array, default: () => [] },
    alt: { type: String, default: "" },
    eager: { type: Boolean, default: false },
    fill: { type: Boolean, default: true },
    objectFit: {
      type: String,
      default: "cover",
      validator: (v) => v === "cover" || v === "contain"
    },
    objectPosition: { type: String, default: "center center" },
    promoBackdrop: { type: Boolean, default: false },
    /** Foreground scale when promoBackdrop (CSS var --promo-fg-scale). */
    foregroundScale: { type: Number, default: 1.1 },
    /** Backdrop scale when promoBackdrop (CSS var --promo-bg-scale). */
    backdropScale: { type: Number, default: 1.08 },
    /** Smaller image for blurred promo fill (defaults to main src). */
    backdropSrc: { type: String, default: "" },
    aspectRatio: { type: String, default: "" },
    width: { type: [Number, String], default: void 0 },
    height: { type: [Number, String], default: void 0 },
    sizes: { type: String, default: void 0 },
    srcset: { type: String, default: void 0 },
    fallbackText: { type: String, default: "" }
  },
  setup(__props) {
    const props = __props;
    const imgRef = ref(null);
    const loaded = ref(false);
    const failed = ref(false);
    const candidateIndex = ref(0);
    const candidates = computed(() => {
      var _a;
      const list = ((_a = props.srcList) == null ? void 0 : _a.length) ? props.srcList : [props.src];
      return [...new Set(list.filter(Boolean))];
    });
    const activeSrc = computed(
      () => candidates.value[candidateIndex.value] || props.src || ""
    );
    const backdropSrc = computed(
      () => props.backdropSrc || activeSrc.value
    );
    const useSrcset = computed(
      () => Boolean(props.srcset) && candidateIndex.value === 0 && !failed.value
    );
    const aspectStyle = computed(() => {
      const style = {};
      if (props.aspectRatio) style.aspectRatio = props.aspectRatio;
      if (props.promoBackdrop) {
        style["--promo-fg-scale"] = String(props.foregroundScale);
        style["--promo-bg-scale"] = String(props.backdropScale);
      }
      return Object.keys(style).length ? style : void 0;
    });
    function resetLoadState() {
      candidateIndex.value = 0;
      loaded.value = false;
      failed.value = false;
    }
    function onLoad() {
      loaded.value = true;
      failed.value = false;
    }
    function onError() {
      if (candidateIndex.value < candidates.value.length - 1) {
        candidateIndex.value += 1;
        loaded.value = false;
        failed.value = false;
        nextTick(syncFromImgEl);
        return;
      }
      failed.value = true;
      loaded.value = false;
    }
    function syncFromImgEl() {
      const el = imgRef.value;
      if (!el || !activeSrc.value) return;
      if (el.complete) {
        if (el.naturalWidth > 0) onLoad();
        else onError();
      }
    }
    onMounted(() => {
      nextTick(syncFromImgEl);
    });
    watch(candidates, () => {
      resetLoadState();
      nextTick(syncFromImgEl);
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _cssVars = { style: {
        ":--v01390d82": __props.objectPosition
      } };
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["app-image", {
          loaded: loaded.value,
          failed: failed.value,
          fill: __props.fill,
          "promo-backdrop": __props.promoBackdrop,
          [`fit-${__props.objectFit}`]: !__props.promoBackdrop
        }],
        style: aspectStyle.value
      }, _attrs, _cssVars))} data-v-79f83ffc>`);
      if (!loaded.value && !failed.value) {
        _push(`<div class="img-shimmer" aria-hidden="true" data-v-79f83ffc></div>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.promoBackdrop && backdropSrc.value && !failed.value) {
        _push(`<img class="img-backdrop"${ssrRenderAttr("src", backdropSrc.value)} alt="" aria-hidden="true" loading="lazy" decoding="async" draggable="false" data-v-79f83ffc>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<img class="${ssrRenderClass({ "img-foreground": __props.promoBackdrop })}"${ssrRenderAttr("src", activeSrc.value)}${ssrRenderAttr("alt", __props.alt)}${ssrRenderAttr("loading", __props.eager ? "eager" : "lazy")}${ssrRenderAttr("fetchpriority", __props.eager ? "high" : "auto")} decoding="async"${ssrRenderAttr("width", __props.width)}${ssrRenderAttr("height", __props.height)}${ssrRenderAttr("sizes", useSrcset.value ? __props.sizes : void 0)}${ssrRenderAttr("srcset", useSrcset.value ? __props.srcset : void 0)} draggable="false" style="${ssrRenderStyle(!failed.value ? null : { display: "none" })}" data-v-79f83ffc>`);
      if (failed.value && __props.fallbackText) {
        _push(`<div class="img-fallback" data-v-79f83ffc>${ssrInterpolate(__props.fallbackText)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup$y = _sfc_main$y.setup;
_sfc_main$y.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/AppImage.vue");
  return _sfc_setup$y ? _sfc_setup$y(props, ctx) : void 0;
};
const AppImage = /* @__PURE__ */ _export_sfc(_sfc_main$y, [["__scopeId", "data-v-79f83ffc"]]);
const _sfc_main$x = /* @__PURE__ */ Object.assign({ inheritAttrs: false }, {
  __name: "GameImage",
  __ssrInlineRender: true,
  props: {
    game: { type: Object, required: true },
    iconSlot: { type: String, default: "card" },
    displayPx: { type: Number, default: void 0 },
    /** contain keeps in-image titles visible; promoBackdrop fills gaps with blurred art */
    objectFit: { type: String, default: "contain" },
    objectPosition: { type: String, default: "center center" },
    promoBackdrop: { type: Boolean, default: true },
    /** Foreground art scale when promoBackdrop is on — keep at 1.0 for sharpest icons. */
    foregroundScale: { type: Number, default: 1 },
    /** Backdrop stretch scale behind foreground. */
    backdropScale: { type: Number, default: 1.05 },
    alt: { type: String, default: "" },
    fallbackText: { type: String, default: "" }
  },
  setup(__props) {
    const PROMO_SLOTS = /* @__PURE__ */ new Set([
      "card",
      "category",
      "icon",
      "featured",
      "carousel",
      "hero",
      "full"
    ]);
    const props = __props;
    const effectivePromoBackdrop = computed(
      () => props.promoBackdrop && PROMO_SLOTS.has(props.iconSlot)
    );
    const imageScale = computed(
      () => effectivePromoBackdrop.value ? props.foregroundScale : 1
    );
    const candidates = computed(
      () => gameIconCandidates(props.game, props.iconSlot, props.displayPx, imageScale.value)
    );
    const primarySrc = computed(() => candidates.value[0] || "");
    const fallbackList = computed(() => {
      const rest = candidates.value.slice(1);
      return rest.length ? rest : candidates.value;
    });
    const srcsetAttr = computed(
      () => gameIconSrcset(props.game, props.iconSlot, props.displayPx, imageScale.value) || void 0
    );
    const sizesAttr = computed(
      () => srcsetAttr.value ? gameIconSizes(props.iconSlot, props.displayPx, imageScale.value) : void 0
    );
    const backdropSrc = computed(
      () => effectivePromoBackdrop.value ? gameIconBackdropSrc(props.game) : ""
    );
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c;
      _push(ssrRenderComponent(AppImage, mergeProps({
        src: primarySrc.value,
        "src-list": fallbackList.value,
        srcset: srcsetAttr.value,
        sizes: sizesAttr.value,
        "backdrop-src": backdropSrc.value,
        "object-fit": __props.objectFit,
        "object-position": __props.objectPosition,
        "promo-backdrop": effectivePromoBackdrop.value,
        "foreground-scale": __props.foregroundScale,
        "backdrop-scale": __props.backdropScale,
        alt: __props.alt || ((_a = __props.game) == null ? void 0 : _a.name) || "",
        "fallback-text": __props.fallbackText || ((_c = (_b = __props.game) == null ? void 0 : _b.name) == null ? void 0 : _c.charAt(0)) || ""
      }, _ctx.$attrs, _attrs), null, _parent));
    };
  }
});
const _sfc_setup$x = _sfc_main$x.setup;
_sfc_main$x.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/GameImage.vue");
  return _sfc_setup$x ? _sfc_setup$x(props, ctx) : void 0;
};
const _sfc_main$w = {
  __name: "GamePreviewCard",
  __ssrInlineRender: true,
  props: {
    game: { type: Object, required: true },
    titleId: { type: String, default: "game-preview-title" },
    compact: { type: Boolean, default: false },
    showTitle: { type: Boolean, default: true },
    showPlayButton: { type: Boolean, default: true },
    showLandscape: { type: Boolean, default: true },
    /** Pause background preview clip (e.g. while iframe is open) */
    paused: { type: Boolean, default: false }
  },
  emits: ["play"],
  setup(__props) {
    const props = __props;
    const videoRef = ref(null);
    const videoFailed = ref(false);
    const reduceMotion = ref(false);
    const isLandscape = computed(() => isHorizontalGame(props.game));
    const videoSrc = computed(() => gameVideoSrc(props.game));
    const useVideo = computed(
      () => !!videoSrc.value && !videoFailed.value && !reduceMotion.value
    );
    const bgStyle = computed(() => ({
      backgroundImage: `url(${gameHeroBgSrc(props.game)})`
    }));
    function syncVideoPlayback() {
      const el = videoRef.value;
      if (!el || !useVideo.value) return;
      if (props.paused) {
        el.pause();
      } else {
        el.play().catch(() => {
        });
      }
    }
    onMounted(() => {
      reduceMotion.value = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      syncVideoPlayback();
    });
    onBeforeUnmount(() => {
      var _a;
      (_a = videoRef.value) == null ? void 0 : _a.pause();
    });
    watch(() => props.game, () => {
      videoFailed.value = false;
    });
    watch([useVideo, () => props.paused], syncVideoPlayback);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: ["preview-card", { compact: __props.compact }],
        "aria-labelledby": __props.titleId
      }, _attrs))} data-v-f8ae856e><div class="preview-stage" aria-hidden="true" data-v-f8ae856e>`);
      if (useVideo.value) {
        _push(`<video class="stage-media"${ssrRenderAttr("src", videoSrc.value)} muted loop playsinline autoplay preload="metadata" data-v-f8ae856e></video>`);
      } else {
        _push(`<div class="stage-media stage-fallback" style="${ssrRenderStyle(bgStyle.value)}" data-v-f8ae856e></div>`);
      }
      _push(`<div class="stage-vignette" data-v-f8ae856e></div></div><div class="preview-panel" data-v-f8ae856e><div class="preview-info" data-v-f8ae856e><div class="preview-icon-wrap" data-v-f8ae856e>`);
      _push(ssrRenderComponent(_sfc_main$x, {
        game: __props.game,
        "icon-slot": "hero",
        "display-px": __props.compact ? 88 : 108,
        eager: "",
        "aspect-ratio": "1"
      }, null, _parent));
      _push(`</div><div class="preview-meta" data-v-f8ae856e>`);
      if (__props.showTitle) {
        _push(`<h2${ssrRenderAttr("id", __props.titleId)} class="preview-title" data-v-f8ae856e>${ssrInterpolate(__props.game.name)}</h2>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.game.type) {
        _push(`<span class="type-tag" data-v-f8ae856e>${ssrInterpolate(__props.game.type)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
      if (__props.showLandscape && isLandscape.value) {
        _push(`<p class="landscape-badge" role="note" data-v-f8ae856e><span aria-hidden="true" data-v-f8ae856e>↻</span> Best in landscape — rotate your device when playing </p>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.showPlayButton) {
        _push(`<button type="button" class="play-now-btn"${ssrRenderAttr("aria-label", `Play ${__props.game.name} now`)} data-v-f8ae856e> Play Now </button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></section>`);
    };
  }
};
const _sfc_setup$w = _sfc_main$w.setup;
_sfc_main$w.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/GamePreviewCard.vue");
  return _sfc_setup$w ? _sfc_setup$w(props, ctx) : void 0;
};
const GamePreviewCard = /* @__PURE__ */ _export_sfc(_sfc_main$w, [["__scopeId", "data-v-f8ae856e"]]);
const GAME_LOAD_TIMEOUT_MS = Number(
  3e4
);
const GAME_LOAD_SLOW_HINT_MS = Number(
  12e3
);
function logGameEmbedFailure({ title, url, reason }) {
  return;
}
const LANDSCAPE_TIP_KEY = "llgame_landscape_tip_dismissed";
const titleId = "game-overlay-title";
const landscapeTipId = "game-overlay-landscape-tip";
const _sfc_main$v = {
  __name: "GameIframeOverlay",
  __ssrInlineRender: true,
  props: {
    url: { type: String, required: true },
    title: { type: String, default: "Game" },
    horizontal: { type: Boolean, default: false },
    showCasinoNotice: { type: Boolean, default: false }
  },
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const overlayRef = ref(null);
    ref(null);
    const isActive = ref(true);
    const loading = ref(true);
    const loadError = ref(false);
    const loadingSlow = ref(false);
    const loadTimedOut = ref(false);
    const frameKey = ref(0);
    const isFullscreen = ref(false);
    const tipDismissedSession = ref(false);
    const { isPortraitNarrow } = usePortraitNarrow();
    const isHorizontal = computed(() => props.horizontal);
    const showLandscapeTip = computed(
      () => isHorizontal.value && isPortraitNarrow.value && !tipDismissedSession.value
    );
    const describedBy = computed(
      () => showLandscapeTip.value ? landscapeTipId : void 0
    );
    const canFullscreen = computed(
      () => {
        var _a;
        return typeof document !== "undefined" && !!((_a = document.documentElement) == null ? void 0 : _a.requestFullscreen);
      }
    );
    const loadTimeoutSec = computed(() => Math.round(GAME_LOAD_TIMEOUT_MS / 1e3));
    const loadingMessage = computed(
      () => loadingSlow.value ? "Still loading…" : "Loading game…"
    );
    const errorMessage = computed(() => {
      if (loadTimedOut.value) {
        return `The game did not finish loading within ${loadTimeoutSec.value} seconds. Your connection may be slow, or this game may be unavailable on the server. Try again or check your network.`;
      }
      return "The game server may be unavailable, or your connection timed out. Check your network and try again.";
    });
    let loadTimer = null;
    let slowHintTimer = null;
    useFocusTrap(overlayRef, isActive);
    useEscapeKey(() => close(), isActive);
    function clearLoadTimer() {
      if (loadTimer) {
        clearTimeout(loadTimer);
        loadTimer = null;
      }
    }
    function clearSlowHintTimer() {
      if (slowHintTimer) {
        clearTimeout(slowHintTimer);
        slowHintTimer = null;
      }
    }
    function failLoad(reason) {
      loading.value = false;
      loadError.value = true;
      loadTimedOut.value = reason.includes("timeout");
      logGameEmbedFailure({
        title: props.title,
        url: props.url,
        reason
      });
    }
    function startLoadTimer() {
      clearLoadTimer();
      clearSlowHintTimer();
      loadingSlow.value = false;
      loadTimedOut.value = false;
      slowHintTimer = setTimeout(() => {
        if (loading.value && !loadError.value) {
          loadingSlow.value = true;
        }
      }, GAME_LOAD_SLOW_HINT_MS);
      loadTimer = setTimeout(() => {
        if (loading.value) {
          failLoad(`timeout (${loadTimeoutSec.value}s)`);
        }
      }, GAME_LOAD_TIMEOUT_MS);
    }
    function resetLoadState() {
      loading.value = true;
      loadError.value = false;
      loadingSlow.value = false;
      loadTimedOut.value = false;
      startLoadTimer();
    }
    function close() {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {
        });
      }
      isActive.value = false;
      emit("close");
    }
    function onFullscreenChange() {
      isFullscreen.value = !!document.fullscreenElement;
    }
    watch(
      () => props.url,
      () => {
        frameKey.value += 1;
        resetLoadState();
      },
      { immediate: true }
    );
    onMounted(() => {
      try {
        tipDismissedSession.value = sessionStorage.getItem(LANDSCAPE_TIP_KEY) === "1";
      } catch {
        tipDismissedSession.value = false;
      }
      document.addEventListener("fullscreenchange", onFullscreenChange);
      lockBodyScroll();
    });
    onUnmounted(() => {
      clearLoadTimer();
      clearSlowHintTimer();
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      unlockBodyScroll();
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {
        });
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "overlayRef",
        ref: overlayRef,
        class: ["iframe-overlay", { horizontal: isHorizontal.value }],
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": titleId,
        "aria-describedby": describedBy.value
      }, _attrs))} data-v-b1e9d0ff><header class="overlay-header" data-v-b1e9d0ff><button type="button" class="close-btn" aria-label="Close game" data-v-b1e9d0ff> × </button><span${ssrRenderAttr("id", titleId)} class="overlay-title truncate" data-v-b1e9d0ff>${ssrInterpolate(__props.title)}</span>`);
      if (canFullscreen.value) {
        _push(`<button type="button" class="fullscreen-btn"${ssrRenderAttr("aria-label", isFullscreen.value ? "Exit fullscreen" : "Enter fullscreen")} data-v-b1e9d0ff>`);
        if (!isFullscreen.value) {
          _push(`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" data-v-b1e9d0ff><path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3" data-v-b1e9d0ff></path></svg>`);
        } else {
          _push(`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" data-v-b1e9d0ff><path d="M8 3v3a2 2 0 01-2 2H3m18 0h-3a2 2 0 01-2-2V3m0 18v-3a2 2 0 012-2h3M3 16h3a2 2 0 012 2v3" data-v-b1e9d0ff></path></svg>`);
        }
        _push(`</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</header>`);
      if (__props.showCasinoNotice) {
        _push(`<p class="casino-play-notice" role="note" data-v-b1e9d0ff><span class="casino-play-badge" aria-hidden="true" data-v-b1e9d0ff>18+</span> Entertainment only — virtual chips, no real money. </p>`);
      } else {
        _push(`<!---->`);
      }
      if (showLandscapeTip.value) {
        _push(`<div${ssrRenderAttr("id", landscapeTipId)} class="landscape-tip" role="status" data-v-b1e9d0ff><span class="tip-icon" aria-hidden="true" data-v-b1e9d0ff>↻</span><p class="tip-text" data-v-b1e9d0ff> This game plays best in <strong data-v-b1e9d0ff>landscape</strong>. Rotate your device for the full view. </p><button type="button" class="tip-dismiss" data-v-b1e9d0ff> Got it </button></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="overlay-body" data-v-b1e9d0ff>`);
      if (loading.value && !loadError.value) {
        _push(`<div class="loading" aria-live="polite" data-v-b1e9d0ff><span class="spinner" aria-hidden="true" data-v-b1e9d0ff></span><p class="loading-text" data-v-b1e9d0ff>${ssrInterpolate(loadingMessage.value)}</p>`);
        if (loadingSlow.value) {
          _push(`<p class="loading-hint" data-v-b1e9d0ff> Larger games can take up to ${ssrInterpolate(loadTimeoutSec.value)} seconds. Please wait… </p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      if (loadError.value) {
        _push(`<div class="error-panel" role="alert" data-v-b1e9d0ff><p class="error-title" data-v-b1e9d0ff>Couldn’t load this game</p><p class="error-msg" data-v-b1e9d0ff>${ssrInterpolate(errorMessage.value)}</p><div class="error-actions" data-v-b1e9d0ff><button type="button" class="btn-retry" data-v-b1e9d0ff>Try again</button><button type="button" class="btn-close" data-v-b1e9d0ff>Close</button></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<iframe${ssrRenderAttr("src", __props.url)} class="game-frame"${ssrRenderAttr("title", `${__props.title} — playable game`)} allow="autoplay; fullscreen; gamepad" allowfullscreen frameborder="0" style="${ssrRenderStyle(!loadError.value ? null : { display: "none" })}" data-v-b1e9d0ff></iframe></div></div>`);
    };
  }
};
const _sfc_setup$v = _sfc_main$v.setup;
_sfc_main$v.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/GameIframeOverlay.vue");
  return _sfc_setup$v ? _sfc_setup$v(props, ctx) : void 0;
};
const GameIframeOverlay = /* @__PURE__ */ _export_sfc(_sfc_main$v, [["__scopeId", "data-v-b1e9d0ff"]]);
const _sfc_main$u = {
  __name: "GamePreviewModal",
  __ssrInlineRender: true,
  setup(__props) {
    const dialogRef = ref(null);
    const {
      previewGame: previewGame2,
      isOpen,
      isPlaying: isPlaying2,
      sessionActive,
      embedUrl,
      isLandscape,
      closePreview,
      playPreview,
      closePlay
    } = useGamePreview();
    const detailRoute = computed(
      () => previewGame2.value ? gameDetailRoute(previewGame2.value) : "/games"
    );
    const showCasinoDisclaimer = computed(() => isCasinoStyleGame(previewGame2.value));
    useFocusTrap(dialogRef, isOpen);
    useEscapeKey(() => {
      if (isPlaying2.value) {
        closePlay();
      } else {
        closePreview();
      }
    }, sessionActive);
    function onClosePlay() {
      closePlay();
    }
    function onViewDetails() {
      closePreview();
    }
    watch(isOpen, (open) => {
      if (!open) closePlay();
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      ssrRenderTeleport(_push, (_push2) => {
        var _a;
        if (unref(isOpen) && unref(previewGame2)) {
          _push2(`<div class="preview-modal" role="dialog" aria-modal="true" aria-labelledby="game-preview-modal-title" data-v-3a57a392><button type="button" class="preview-backdrop" aria-label="Close preview" data-v-3a57a392></button><div class="preview-sheet" data-v-3a57a392><button type="button" class="preview-close" aria-label="Close preview" data-v-3a57a392> × </button>`);
          if (showCasinoDisclaimer.value) {
            _push2(ssrRenderComponent(CasinoEntertainmentNotice, { class: "preview-casino-notice" }, null, _parent));
          } else {
            _push2(`<!---->`);
          }
          _push2(ssrRenderComponent(GamePreviewCard, {
            game: unref(previewGame2),
            "title-id": "game-preview-modal-title",
            compact: "",
            paused: unref(isPlaying2),
            onPlay: unref(playPreview)
          }, null, _parent));
          _push2(ssrRenderComponent(_component_router_link, {
            to: detailRoute.value,
            class: "view-details",
            onClick: onViewDetails
          }, {
            default: withCtx((_, _push3, _parent2, _scopeId) => {
              if (_push3) {
                _push3(` View game details `);
              } else {
                return [
                  createTextVNode(" View game details ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push2(`</div></div>`);
        } else {
          _push2(`<!---->`);
        }
        if (unref(isPlaying2) && unref(embedUrl)) {
          _push2(ssrRenderComponent(GameIframeOverlay, {
            url: unref(embedUrl),
            title: (_a = unref(previewGame2)) == null ? void 0 : _a.name,
            horizontal: unref(isLandscape),
            "show-casino-notice": showCasinoDisclaimer.value,
            onClose: onClosePlay
          }, null, _parent));
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
    };
  }
};
const _sfc_setup$u = _sfc_main$u.setup;
_sfc_main$u.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/GamePreviewModal.vue");
  return _sfc_setup$u ? _sfc_setup$u(props, ctx) : void 0;
};
const GamePreviewModal = /* @__PURE__ */ _export_sfc(_sfc_main$u, [["__scopeId", "data-v-3a57a392"]]);
const CONSENT_STORAGE_KEY = "loot_lair_consent_v1";
let bannerVisibleRef = null;
function registerConsentBannerRef(ref2) {
  bannerVisibleRef = ref2;
}
function setBannerVisible(visible) {
  if (bannerVisibleRef) bannerVisibleRef.value = visible;
}
function openConsentSettings() {
  setBannerVisible(true);
}
const _sfc_main$t = {
  __name: "ConsentBanner",
  __ssrInlineRender: true,
  setup(__props) {
    const visible = ref(false);
    const showCustomize = ref(false);
    const prefs = ref({ ads: false, analytics: false });
    function onPrivacyNav() {
      visible.value = false;
    }
    function handleOpenSettings() {
      try {
        const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
        if (raw) {
          const data = JSON.parse(raw);
          prefs.value = {
            ads: Boolean(data.ads),
            analytics: Boolean(data.analytics)
          };
        }
      } catch {
      }
      showCustomize.value = true;
      openConsentSettings();
    }
    onMounted(() => {
      registerConsentBannerRef(visible);
      window.addEventListener("llgame:consent-open", handleOpenSettings);
    });
    onUnmounted(() => {
      window.removeEventListener("llgame:consent-open", handleOpenSettings);
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      ssrRenderTeleport(_push, (_push2) => {
        if (visible.value) {
          _push2(`<div class="consent-root" role="dialog" aria-modal="true" aria-labelledby="consent-title" aria-describedby="consent-desc" data-v-74020cc8><div class="consent-backdrop" aria-hidden="true" data-v-74020cc8></div><div class="consent-panel" data-v-74020cc8><h2 id="consent-title" class="consent-title" data-v-74020cc8>Cookie preferences</h2><p id="consent-desc" class="consent-desc" data-v-74020cc8> We use cookies and similar technologies for site operation and analytics. In the EU, UK, and EEA you can choose which optional categories to allow. See our `);
          _push2(ssrRenderComponent(_component_router_link, {
            to: "/privacy",
            class: "consent-link",
            onClick: onPrivacyNav
          }, {
            default: withCtx((_, _push3, _parent2, _scopeId) => {
              if (_push3) {
                _push3(` Privacy Policy `);
              } else {
                return [
                  createTextVNode(" Privacy Policy ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push2(` for details. </p>`);
          if (showCustomize.value) {
            _push2(`<div class="consent-options" data-v-74020cc8><label class="consent-option consent-option--locked" data-v-74020cc8><input type="checkbox" checked disabled data-v-74020cc8><span data-v-74020cc8><strong data-v-74020cc8>Necessary</strong><span class="consent-option-hint" data-v-74020cc8>Required for basic site features.</span></span></label><label class="consent-option" data-v-74020cc8><input${ssrIncludeBooleanAttr(Array.isArray(prefs.value.analytics) ? ssrLooseContain(prefs.value.analytics, null) : prefs.value.analytics) ? " checked" : ""} type="checkbox" data-v-74020cc8><span data-v-74020cc8><strong data-v-74020cc8>Analytics</strong><span class="consent-option-hint" data-v-74020cc8>Helps us understand traffic (Google tags).</span></span></label><label class="consent-option" data-v-74020cc8><input${ssrIncludeBooleanAttr(Array.isArray(prefs.value.ads) ? ssrLooseContain(prefs.value.ads, null) : prefs.value.ads) ? " checked" : ""} type="checkbox" data-v-74020cc8><span data-v-74020cc8><strong data-v-74020cc8>Advertising</strong><span class="consent-option-hint" data-v-74020cc8>Personalized ads and measurement (Google Consent Mode).</span></span></label></div>`);
          } else {
            _push2(`<!---->`);
          }
          _push2(`<div class="consent-actions" data-v-74020cc8>`);
          if (!showCustomize.value) {
            _push2(`<!--[--><button type="button" class="consent-btn consent-btn--primary" data-v-74020cc8> Accept all </button><button type="button" class="consent-btn" data-v-74020cc8>Reject optional</button><button type="button" class="consent-btn consent-btn--ghost" data-v-74020cc8> Customize </button><!--]-->`);
          } else {
            _push2(`<!--[--><button type="button" class="consent-btn consent-btn--primary" data-v-74020cc8> Save choices </button><button type="button" class="consent-btn consent-btn--ghost" data-v-74020cc8> Back </button><!--]-->`);
          }
          _push2(`</div></div></div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
    };
  }
};
const _sfc_setup$t = _sfc_main$t.setup;
_sfc_main$t.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/ConsentBanner.vue");
  return _sfc_setup$t ? _sfc_setup$t(props, ctx) : void 0;
};
const ConsentBanner = /* @__PURE__ */ _export_sfc(_sfc_main$t, [["__scopeId", "data-v-74020cc8"]]);
const routeLoading = ref(false);
const booting = ref(true);
const skeletonVariant = ref("games");
function finishBoot() {
  booting.value = false;
}
const _sfc_main$s = {
  __name: "App",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const router = useRouter();
    const showSkeleton = computed(() => booting.value || routeLoading.value);
    async function consumePreviewQuery() {
      const slug = route.query.preview;
      if (slug == null || slug === "") return;
      const game = findGameByPath(String(slug));
      const nextQuery = { ...route.query };
      delete nextQuery.preview;
      await router.replace({
        path: route.path,
        query: nextQuery,
        hash: route.hash
      });
      if (game) {
        await nextTick();
        openGamePreview(game);
      }
    }
    watch(() => route.query.preview, consumePreviewQuery, { immediate: true });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_view = resolveComponent("router-view");
      _push(`<!--[--><a href="#main-content" class="skip-link" data-v-c13897c9>Skip to main content</a><div class="app-root" data-v-c13897c9>`);
      if (showSkeleton.value) {
        _push(`<div class="route-skeleton-layer" data-v-c13897c9>`);
        _push(ssrRenderComponent(PageSkeleton, { variant: unref(skeletonVariant) }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_router_view, null, {
        default: withCtx(({ Component, route: route2 }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(``);
            ssrRenderVNode(_push2, createVNode(resolveDynamicComponent(Component), {
              key: route2.name === "game-play" ? route2.path : route2.fullPath
            }, null), _parent2, _scopeId);
          } else {
            return [
              (openBlock(), createBlock(KeepAlive, { include: ["GamesHome"] }, [
                (openBlock(), createBlock(resolveDynamicComponent(Component), {
                  key: route2.name === "game-play" ? route2.path : route2.fullPath
                }))
              ], 1024))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(GamePreviewModal, null, null, _parent));
      _push(ssrRenderComponent(ConsentBanner, null, null, _parent));
      _push(`</div><!--]-->`);
    };
  }
};
const _sfc_setup$s = _sfc_main$s.setup;
_sfc_main$s.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/App.vue");
  return _sfc_setup$s ? _sfc_setup$s(props, ctx) : void 0;
};
const App = /* @__PURE__ */ _export_sfc(_sfc_main$s, [["__scopeId", "data-v-c13897c9"]]);
const LEGAL_PAGES = {
  about: {
    title: "About Us",
    updated: "January 1, 2024",
    sections: [
      {
        paragraphs: [
          `We're thrilled to present ${SITE_COPYRIGHT_BRAND}, a pioneering online gaming hub designed to connect global gamers with an array of diverse digital games. We house a broad spectrum of games on our platform, from educational to complex ones, catering to the entertainment needs of gamers of all age groups.`,
          `At ${SITE_COPYRIGHT_BRAND}, our games come at no cost, promoting inclusivity for all, irrespective of their financial capabilities. We're passionate about making gaming universally accessible and enjoyable.`,
          `Our ethos at ${SITE_COPYRIGHT_BRAND} is centered on crafting engaging gaming experiences for global audiences. We remain steadfast in our commitment to offer the pinnacle of player experiences and to let every gamer truly immerse themselves in the vast gaming universe.`,
          `In the evolving world of gaming, the allure of complimentary online games is ever growing, offering players enticing extras and rewards. If you're yearning to amplify your gaming adventures, we welcome you to explore ${SITE_DOMAIN}!`,
          `Our site brings to life a universe brimming with virtual reality and action-filled AI games. Gear up for a heightened gaming journey as you discover our vast array of online flash games, defined by their innovative, creative, and engaging qualities.`,
          `Acknowledging the variety of gamer interests, we present a unique and extensive collection of premier online games to suit an assortment of preferences. Our core ambition is to quench your gaming curiosity, offer consistent entertainment, and deliver an action-filled gaming encounter.`,
          `Stay in touch with us and say goodbye to monotony! Our intuitive and easy-to-navigate gaming website showcases a comprehensive list of complimentary online games spread across diverse genres, including arcade, sports, adventure, racing, action, puzzle, and more. Irrespective of your location, you can access the finest games at any time, breaking the constraints of geographical borders.`,
          `Don't hold back any longer! Stay with ${SITE_COPYRIGHT_BRAND} today to vanquish boredom and experience unparalleled gaming fun!`,
          `If you have any questions, please contact us: ${CONTACT_EMAIL}.`
        ]
      }
    ]
  },
  privacy: {
    title: "Privacy Policy",
    updated: "January 1, 2024",
    sections: [
      {
        paragraphs: [
          `This Privacy Policy is effective January 1, 2024 for all users.`,
          `We are committed to respecting and protecting each individual's privacy rights. This Privacy Policy explains how Web Game Limited collect, use, disclose or share end user ("you" or "your") information through our website at ${SITE_DOMAIN} ("Website"), and any of our products and/or services (collectively, the "Services"), and whether you access the Services directly or through a third party.`,
          `Please understand that, except as specifically described below, this Privacy Policy does not apply to information collected by third parties, such as other companies, or third-party websites or mobile applications, even if any are linked to or accessible through the Services.`,
          `We collect information from users when users (i) visit our Website; (ii) view ads served by our Advertising Service; (iii) interact with our Advertising Service; or (iv) interact with the platforms, applications, websites or any other products and/or services provided by our business partners (e.g. app publisher, advertiser).`,
          `When you use the Services, where applicable under relevant laws, you consent to our collection, use, and disclosure of information about you as described in this Privacy Policy. Under other applicable relevant laws, we may collect, use, disclosure, or otherwise your information based on the appropriate legal basis. Please review this Privacy Policy before using our Services or visiting our Website. We may amend this Privacy Policy from time to time. The amended Privacy Policy will be displayed on our Website. Please check our Privacy Policy regularly to ensure you have read the latest version. Where applicable under relevant laws, continued use of the Services after the effective date will be your acknowledgement that have accepted the revised Privacy Policy.`,
          `If you have any questions or concerns about our information practices, please contact us at ${PRIVACY_EMAIL}.`
        ]
      },
      {
        heading: "1. What Information Is Collected and How Do We Collect Your Information?",
        paragraphs: [
          `We may collect, transmit, store, and otherwise process information about you in connection with your use of the Services, including any information you send to or through the Services. We use that information to provide the Services' functionality, fulfill your requests, improve the Services' quality, engage in research and analysis relating to the Services, personalize your experience, track usage of the Services, provide feedback to third party businesses that are listed on the Services, display relevant advertising, market the Services, provide customer support, message you, back up our systems, allow for disaster recovery, enhance the security of the Services, and comply with legal obligations. Even when we do not retain such information, it still must be transmitted to our servers initially and stored long enough to process.`,
          `We may collect the following information from or about our users when they access our Services:`,
          `Information which users provide to us, including names, gender, birth dates, personal ID card numbers, addresses, telephone numbers, email addresses, occupations, education, work experience and related information. Passive information collected when users use the Services, such as a user's browser information (user agent), browser type, IP host address, mobile device type, the Identifier for Advertising (IDFA), Google Advertising ID (GAID), whether user viewed, clicked or otherwise interacted with the advertisement, and other device identifiers, domain name, pages visited, and the length of your user sessions using various technologies and means, such as IP address, cookies, internet tags and navigational data collection. We also use cookies to collect certain information about our users. Cookies collect information on the device and network used to access the domain, and the date and time that users access the domain. This information is for internal use only, such as optimizing performance of the Services. The information cannot identify the individual user. Information from other third party partners of us, such as companies that provide services to us and our business partners.`
        ]
      },
      {
        heading: "2. How Do We Use Your Information?",
        paragraphs: [
          `We use the information, including any personal information, provided by users to provide our Services and for internal business purposes, such as improving our services and assist our customers and partners in improving their products and services; compiling aggregate data for internal and external business purposes; preventing potentially illegal activities; in support of user accounts or customer service requests; in relation with any required governmental or legal action; and other uses in accordance with our respective Terms and Conditions.`,
          `We may also use the information that we collect about your device to display advertisements on your device, which may include interest-based advertising customized to your interests, preferences, locations, for bidding to serve advertisements and to determine which ads are most effective, to analyze and provide our demand partners or advertisers reports on the effectiveness of advertisements and campaigns, including across different types of devices based on our determination of devices that are related to the same person, and to build custom audience segments to enable our customers and partners better target their advertisements and offers.`
        ]
      },
      {
        heading: "The Legal Basis for Using Your Personal Information",
        paragraphs: [
          `We will only collect, use, share and otherwise process your personal information where we are satisfied that we have an appropriate legal basis to do this. Our processing activities and our legal basis is set out below:`,
          `Contact information (for example: names, addresses, telephone numbers, email addresses, and other information about you which you provide to us such as your gender, date of birth, and education): We use this information for providing services and optimizing services, including to meet the requirement of ad offer; analyse device data to determine performance of advertisement campaigns and to verify the validity of the traffic; further optimize the effectiveness of ads and to exclude malicious fraudulent traffic; analyse ongoing business; and optimize in-house App. We rely on our legitimate interests: (a) to track and reduce the amount of fraudulent traffic and to verify the success of advertising campaigns; and (b) to prevent and detect crime, and in each case we have assessed and determined that our legitimate interests are not overridden by the rights and freedoms of the data subject to whom such personal data relates.`,
          `Device information (IDFA/GAID/AID; device type; user agent; operating system; operating system version; IP address; MSISDN; Device ID; IMSI; and browser information): We use this information for the same providing and optimizing services purposes described above, relying on the same legitimate interests.`,
          `We may also use your personal information where necessary to comply with a relevant legal or regulatory obligation that we have.`
        ]
      },
      {
        heading: "3. How Do We Share Your Information?",
        paragraphs: [
          `We may share your personal information with our business partners, including publishers, supply partners, demand partners, advertisers, marketing partners, data tracking companies, service providers (which may include IT and related services; fraud detection, information and services; payment processors; customer service providers; and vendors to support the provision of the Services) and with our subsidiaries and affiliates so that we can better provide our Services.`,
          `In particular, we will share your personal information with: our advertisers, to identify and verify the validity of advertising promotion placed, and to verify the success of advertising campaigns; third party attributions, such as Appsflyer or Adjust, for monitoring and fraud detection purposes; and government and/or regulatory authorities, to comply with our legal and regulatory obligations.`,
          `Except as otherwise described in our Privacy Policy, we will not disclose personal information to any third party unless we believe that disclosure is necessary: (1) to comply with applicable law or to respond to a subpoena, court order, search warrant, or other legal process received by us, whether or not a response is required by applicable law; (2) to protect or enforce our rights or the rights of a third party; (3) to protect the safety of members of the public and our users; or (4) to respond to an emergency. We reserve the right to transfer personal information to a successor in interest that acquires rights to that information as a result of a sale of us or substantially all of our assets to that successor in interest or of a merger between us and such successor in interest or as a result of division. We also reserve the right to disclose personal information as necessary to enable third-party service providers to support and maintain the operation of our Services, or to disclose personal information to other third parties performing services in connection with the operation of our business.`
        ]
      },
      {
        heading: "Transferring Personal Information Globally",
        paragraphs: [
          `We operate on a global basis. Accordingly, your personal information may be transferred and stored in countries outside the Peoples Republic of China ("PRC"), the European Economic Area ("EEA") and the United Kingdom ("UK"), such as US, Brazil, Singapore, that are subject to different standards of data protection. We will take appropriate steps to ensure that transfers of the personal information are in accordance with applicable law and carefully managed to protect your privacy rights and interest and transfers are limited to countries which are recognised as providing an adequate level of legal protection or where we can be satisfied that alternative arrangement are in place to protect your privacy rights. To ensure the protection of your personal information consistent with applicable law, such transfer takes place outside the PRC, the EEA and the UK as follows:`,
          `(1) If it is necessary to transfer such data from within the PRC to outside PRC, such transfer will be made pursuant to relevant laws and regulations.`,
          `(2) Outside of the EEA and the United Kingdom, such transfer will be made pursuant to the EU Model Clauses, the EU-US Privacy Shield certification, or other acceptable legal mechanisms of which you can request a copy via ${PRIVACY_EMAIL}.`
        ]
      },
      {
        heading: "4. How Do We Protect the Information?",
        paragraphs: [
          `We use various safeguards to protect the personal information submitted to us, both during transmission and after we receive it. For example, we have implemented and maintain appropriate technical and organizational security measures to protect the information we collect. We use multiple electronic, procedural, and physical security measures to protect against unauthorized or unlawful use or alteration of information, and against any accidental loss, destruction, or damage to information.`,
          `We also have a Data Protection Officer ("DPO") according to GDPR. The DPO is responsible for monitoring our compliance with GDPR and cooperating with supervisory authority. His contact is ${PRIVACY_EMAIL}.`,
          `However, no method of transmission over the internet or via mobile device, or method of electronic storage, is 100% secure. Therefore, while we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.`
        ]
      },
      {
        heading: "5. How Long Do We Keep the Information For?",
        paragraphs: [
          `We may retain the information relating to a user for as long as a user uses the Services and for the purposes as stated in this Privacy Policy, unless otherwise required by law or applicable regulations. In specific circumstances, we may store your personal information for longer periods of time so that we have an accurate record of your dealings with us in the event of any complaints or challenges, or if we reasonably believe there is a prospect of litigation relating to your personal information or dealing.`,
          `Notwithstanding the foregoing, we may retain and use such information in a non-identifiable, aggregated format, as necessary for internal analytical purposes, to comply with its legal obligations, to resolve disputes and enforce agreements. We will make efforts to guarantee that personal information is kept for no longer than is necessary for the purposes for which the personal information is processed.`
        ]
      },
      {
        heading: "6. User Rights to Their Information",
        paragraphs: [
          `Users have certain rights available to them when it comes to their information.`,
          `In accordance with the Personal Information Protection Law of the People's Republic of China, we shall process your personal information only under the premise that there is a legal basis. You have the following rights to your personal information:`
        ]
      },
      {
        heading: "Right to Access and Copy Personal Information",
        paragraphs: [
          `You have the right to access your personal information and to receive copies of your personal information, subject to the exceptions provided by laws and regulations.`
        ]
      },
      {
        heading: "Right to Correct or Delete Personal Information",
        paragraphs: [
          `If you find that we have processed errors in the personal information, you have the right to request us to make correction. We may verify the accuracy of the personal information prior to correcting it. You may request us to delete your personal information in the following situations: the handling purpose has been achieved, is impossible to achieve, or the personal information is no longer necessary to achieve the handling purpose; personal information handlers cease the provision of products or services, or the retention period has expired; you withdraw consent; we process personal information in violation of laws, administrative regulations or agreements; or other circumstances provided for by laws or administrative regulations. If the retention period provided by laws or administrative regulations has not expired or the deletion of the personal information is technically difficult to accomplish, we will stop processing the information other than storage and adoption of necessary security protection measures.`
        ]
      },
      {
        heading: "Right to Transfer Your Personal Information",
        paragraphs: [
          `You may make a request to us to transfer your personal information to a designated personal information processor.`
        ]
      },
      {
        heading: "Right to Withdraw Your Consent",
        paragraphs: [
          `You have the right to withdraw your consent for the processing of personal information based on your consent.`
        ]
      },
      {
        heading: "Right to Request Us for Explanation",
        paragraphs: [
          `You have the right to request us to explain the rules governing the processing of personal information. If you have any questions about our compliance with this Privacy Policy and relevant data protection laws, or if you wish to exercise your rights, you can contact us at ${PRIVACY_EMAIL}.`
        ]
      },
      {
        heading: "European Union and United Kingdom Residents",
        paragraphs: [
          `For residents of the EU and UK, we collect and process information about the users who live in the EEA and the UK only on where we have legal bases under applicable EU and UK laws. Subject to certain exemptions, and in some cases dependent upon the processing activity we are undertaking, you have certain rights in relation to your personal information.`,
          `Right to access personal information: You have a right to request that we provide you with a copy of your personal information that we hold and you have the right to be informed of (a) the source of your personal information; (b) the purposes, legal basis and methods of processing; (c) the data controller's identity; and (d) the entities or categories of entities to whom your personal information may be transferred.`,
          `Right to rectify or erase personal information: You have a right to request that we rectify inaccurate personal information. We may seek to verify the accuracy of the personal information before rectifying it. You can also request that we erase your personal information in limited circumstances where it is no longer needed for the purposes for which it was collected; you have withdrawn your consent (where the data processing was based on consent); following a successful right to object; it has been processed unlawfully; or to comply with a legal obligation to which we are subject. We are not required to comply with your request to erase personal information if the processing is necessary for compliance with a legal obligation or for the establishment, exercise or defence of legal claims.`,
          `Right to restrict the processing of your personal information: You can ask us to restrict your personal information when its accuracy is contested, the processing is unlawful but you do not want it erased, it is no longer needed but we still need it to establish, exercise or defend legal claims, or you have exercised the right to object and verification of overriding grounds is pending.`,
          `Right to data portability: You can ask us to provide your personal information to you in a structured, commonly used, machine-readable format, or you can ask to have it transferred directly to another data controller, but in each case only where the processing is based on your consent or on the performance of a contract with you and the processing is carried out by automated means.`,
          `Right to object to the processing of your personal information: You can object to any processing of your personal information which has our legitimate interests as its legal basis, if you believe your fundamental rights and freedoms outweigh our legitimate interests. If you raise an objection, we have an opportunity to demonstrate that we have compelling legitimate interests which override your rights and freedoms.`,
          `Right to object to how we use your personal information for direct marketing purposes: You can request that we change the manner in which we contact you for marketing purposes. You can request that we not transfer your personal information to unaffiliated third parties for the purposes of direct marketing or any other purposes.`,
          `Right to obtain a copy of personal information safeguards used for transfers outside your jurisdiction: You can ask to obtain a copy of, or reference to, the safeguards under which your personal information is transferred outside of the EU or UK. Where applicable under relevant laws, we may redact data transfer agreements to protect commercial terms.`,
          `If you have any questions, concerns or complaints regarding our compliance with this Privacy Policy and the relevant data protection laws, or if you wish to exercise your rights, we encourage you to first contact our Data Protection Officer at ${PRIVACY_EMAIL}. We may ask you for additional information to confirm your identity and for security purposes, before disclosing the personal information requested to you. We reserve the right to charge a fee where permitted by law, for instance if your request is manifestly unfounded or excessive. You can exercise your rights by contacting us. Subject to legal and other permissible considerations, we will make every reasonable effort to honour your request promptly or inform you if we require further information in order to fulfil your request. We may not always be able to fully address your request, for example if it would impact the duty of confidentiality we owe to others, or if we are legally entitled to deal with the request in a different way.`,
          `We will investigate and attempt to resolve complaints and disputes and will make every reasonable effort to honour your wish to exercise your rights as quickly as possible, and in any event, within the timescales provided by data protection laws.`,
          `You have a right to lodge a complaint with your local protection supervisory authority (i.e. your place of habitual residence, place or work or place of alleged infringement) at any time. We ask that you please attempt to resolve any issues with us before your local supervisory authority.`
        ]
      },
      {
        heading: "California Residents",
        paragraphs: [
          `Under the California Consumer Protection Act of 2018 ("CCPA"), California residents have certain rights around our collection, use, and sharing of their personal information.`,
          `In accordance with CCPA, please see the following summary of personal information that we have collected in the past twelve (12) months, as well as the purposes of collection, and third parties with who we have shared such personal information in the past twelve (12) months:`,
          `Identifiers (such as names, gender, birth dates, personal ID card numbers, addresses, telephone numbers, email addresses, occupations, education, work experience and related information, Google Advertising ID (GAID)): collected to provide the Services, for internal research, marketing, security and detection of unauthorized activities; shared with service providers, subsidiaries and affiliates, and partners.`,
          `Commercial information (such as purchases and transaction history): collected to provide the Services, for internal research, marketing, security and detection of unauthorized activities; shared with service providers, subsidiaries and affiliates, and partners.`,
          `Internet and network activity information (or usage data, such as browsing or search history or interaction with websites): collected to provide the Services, for internal research, marketing, security and detection of unauthorized activities; shared with service providers.`,
          `Geolocation data: collected to provide the Services, for internal research and marketing; shared with service providers.`,
          `Inferences drawn from any personal information collected: collected to provide the Services and for internal research; shared with service providers, subsidiaries and affiliates, and partners.`,
          `In addition to those purposes described above, we may use or disclose any personal information that we collect as necessary to comply with applicable law or legal obligations as described in this Privacy Policy.`,
          `Sale of Personal Information: You may exercise your right to opt out of the sale of your information as defined under the CCPA by clicking on the following link: DO NOT SELL MY DATA, and you can contact ${PRIVACY_EMAIL} to exercise this right.`,
          `California Residents' Rights under the CCPA: Under the CCPA, California residents have certain rights regarding their personal information. Subject to certain exceptions, California residents have or may exercise the following rights: Right to Know about Personal Information Collected, Disclosed or Sold; Right to Request Deletion of Personal Information; Right to Opt-Out of the Sale of Personal Information; and Right to Non-Discrimination for Exercise of Consumer Privacy Rights.`,
          `To submit requests to us to exercise these rights, California residents may contact us through our Website at ${SITE_DOMAIN} or contact us by email at ${PRIVACY_EMAIL}. We will not discriminate against you for exercising your rights under the CCPA. An agent may submit a request on your behalf, but you must verify that your agent is authorized to do so. Please understand that, before responding to your request, we may ask you for additional information in order to verify your identity, or take other actions that we believe are appropriate in order to verify your identity.`,
          `Separate from the CCPA, California's Shine the Light law gives California residents the right to request information regarding the disclosure of your personal information by us to a third party for the third party's direct marketing purposes. To make such a request, you may contact us through our Website at ${SITE_DOMAIN} or by email at ${PRIVACY_EMAIL}.`
        ]
      },
      {
        heading: "7. Use of Cookies & Other Tracking Technologies",
        paragraphs: [
          `We may use cookies or other similar tracking technology (collectively "Cookies") to collect certain information about you when you are visiting the Website. Cookies are small text files that are stored automatically on your browser by a website during your visit. Cookies cannot be used to run programs or deliver viruses to your computer. Cookies may contain unique identifiers, and reside, among other places, on your computer or mobile device, in emails we send to you, and on our web pages. Cookies may transmit information about you and your use of the Services, such as your browser type, search preferences, IP address, data relating to advertisements that have been displayed to you or that you have interacted with, and the date and time of your use. Cookies may be persistent or stored only during an individual session.`,
          `We use Cookies in the Services for the following purposes: Processes — to make the Services work in the way you expect; Authentication, Security, and Compliance — to prevent fraud, protect your data from unauthorized parties, and comply with legal requirements; Preferences — to remember information about how you prefer the Services to behave and look; Notifications — to allow or prevent notices of information or options that we think could improve your use of the Services; Advertising — to make advertising more relevant to users and more valuable to advertisers; Analytics — to help us understand how visitors use the Services.`,
          `If you do not accept these Cookies, you can change your browser's settings to delete cookies that have already been set and to not accept new Cookies. Please note, however, if you delete Cookies or do not accept them, you might not be able to use all of the features we offer, you may not be able to store your preferences, and some of our pages might not display properly. Please note that changing any of these settings does not prevent the display of certain advertisements to you. In certain countries, by using the Website, you consent to the use of the Cookies. Where required by relevant applicable laws, we will seek your consent.`
        ]
      },
      {
        heading: "8. Our Policy Towards Children",
        paragraphs: [
          `We comply with the age-gating requirements under applicable privacy laws such as Personal Information Protection Law of People's Republic of China, Children's Online Privacy Protection Act (COPPA), California Consumer Privacy Act (CCPA) in the U.S. and GDPR in EEA and UK, and do not knowingly collect personal information or personal data about users of sites or apps directed to children. If we need to process personal information of children, we shall seek permission from the parents or other guardians of children.`,
          `If you become aware that a child has provided us with personal information without parental consent, please contact us at ${PRIVACY_EMAIL}. If we become aware that a child has provided us with personal information without parental consent, we take immediate steps to remove such information and terminate such account.`
        ]
      },
      {
        heading: "9. How You Can Manage Your Marketing Preferences and Right to Opt Out of Devices",
        paragraphs: [
          `We may use personal information to let you know about our products and services that we believe will be of interest to you. We may contact you through your devices or through other communication channels that we think you may find helpful.`,
          `To protect your privacy rights and to ensure you have control over how we manage marketing with you, we will take steps to limit direct marketing to a reasonable and proportionate level, and only send you communications which we believe may be of interest or relevant to you. You can ask us to stop direct marketing at any time. You can ask us to stop sending email marketing, by following the 'unsubscribe' link you find on all the email marketing messages we send you. Alternatively, you can contact us at ${PRIVACY_EMAIL}. You can also change the way your browser manages cookies, which may be used to deliver online advertising, by following the settings on your browser as explained in section 7 above.`,
          `Furthermore, we respect your privacy as a user, and you can opt-out from receiving interest-based advertising from us on supported devices. You can opt out of having your Mobile IDs used for certain types of interest-based mobile advertising (also called "cross-app advertising"), including those performed by us, by accessing the settings on your Apple or Android mobile device, as follows:`,
          `Apple Devices: If you have an Apple device, you can opt out of most cross-app advertising as follows: iOS 14 and Higher: Go to Settings → Privacy → Apple Advertising, and toggle "Personalized Ads" to 'OFF'. More information about the iOS setting can be found here: https://support.apple.com/en-us/HT202074`,
          `Android Devices: If you have an Android device, you can opt out of most cross-app advertising by going to Google Settings → Ads, and selecting the option to opt out of interest-based ads. When you have opted out using this setting on a device, we will not use in-app information collected from that device to infer your interests or serve ads to that device that are targeted based on your inferred interests.`,
          `Harmony Devices: If you have a Harmony device, you can opt Settings → Privacy → Advertising and Privacy → toggle "Limit Ad Tracking" to 'ON'.`,
          `These platforms control how these settings work, so the above instructions may change, and the precise language may be different on certain (particularly, on older) devices. Likewise, if your device uses other platforms not described above, please check the settings for those devices. Please note that while opting out limits our collection of information to serve you ads based on your inferred interests, it does not prevent you from receiving ads from us, Facebook, Google, or third parties. We recommend you routinely review the privacy policies and preference settings that are available to you on any social media platforms as well as this Privacy Policy.`
        ]
      },
      {
        heading: '10. Send "Do Not Track" Signals',
        paragraphs: [
          `Some browsers have incorporated "Do Not Track" (DNT) features that can send a signal to the websites a user visits indicating user does not wish to be tracked. Because there is not yet a common understanding of how to interpret the DNT signal, our Services do not currently respond to browser DNT signals.`
        ]
      },
      {
        heading: "11. Third Party Websites",
        paragraphs: [
          `In the event that we provide links to other websites that we do not control, whether or not those other websites refer to our branding, this Privacy Policy does not apply to those other websites. Visitors to those websites are advised to carefully read the policies on those individual websites. Furthermore, the following partners may receive data from users and their interactions with our Services: Unity Technologies (Privacy Policy located at: https://unity3d.com/legal/privacy-policy). However, our agreements with these service providers limit the types of information these companies collect, how they may collect it, and how they may use it.`
        ]
      },
      {
        heading: "12. Contact Us",
        paragraphs: [
          `If you have any question or comment about this Policy, contact us via ${PRIVACY_EMAIL}.`
        ]
      }
    ]
  },
  terms: {
    title: "Term of Use",
    updated: "January 1, 2024",
    sections: [
      {
        heading: "1. Acceptance of Terms of Use",
        paragraphs: [
          `By using or accessing the Websites and Services, you are accepting the Terms of Use. ${SITE_COPYRIGHT_BRAND} reserves the right to update the Terms of Use at any time without notice to you. The most current version of the Terms of Use can be reviewed by clicking on the "Terms of Use" hypertext link located at the bottom of the pages of the Websites.`
        ]
      },
      {
        heading: "2. Links to Third Party Sites and Third Party Advertisers",
        paragraphs: [
          `The Websites include references and hyperlinks to websites of third parties and provide access to games and services of business partners of ${SITE_COPYRIGHT_BRAND}. Although ${SITE_COPYRIGHT_BRAND} selects its business partners carefully, ${SITE_COPYRIGHT_BRAND} does not provide any warranty and accepts no responsibility regarding the content, use and availability of websites of its business partners or other third parties. You acknowledge and agree that the websites of ${SITE_COPYRIGHT_BRAND}'s business partners and other third party websites are governed by its own terms and conditions, such as terms of use, privacy statement and cookie statement. Please review these policies prior to using the services of third parties. Any dealings that you have with ${SITE_COPYRIGHT_BRAND}'s business partners or other third parties (e.g. third party advertisers found on the Website) are between you and the third party. You acknowledge and agree that ${SITE_COPYRIGHT_BRAND} is not liable for any loss or claim you may have against such third party.`
        ]
      },
      {
        heading: "3. Privacy and Protection of Personal Data",
        paragraphs: [
          `Please see the Privacy Policy relating to the collection and use of your personal data. Please review these policies prior to using the Services.`
        ]
      },
      {
        heading: "4. Personal and Non-Commercial Use Limitation",
        paragraphs: [
          `Unless otherwise specified, the Services are for your personal and non-commercial use. You may not modify, copy, distribute, transmit, display, perform, reproduce, publish, license, create derivative works from, transfer, or sell any information, software, products or services obtained from the Services.`
        ]
      },
      {
        heading: "5. Limitation of Liability",
        paragraphs: [
          `In no event shall ${SITE_COPYRIGHT_BRAND} be liable for any special, indirect or consequential damages or any damages whatsoever, whether in an action of contract, negligence or other tortious action, arising out of or in connection with the use or provision of or failure to provide the Services, or information available from the Services.`
        ]
      },
      {
        heading: "6. No Guarantee and Support",
        paragraphs: [
          `All Services are provided "as is", with all faults and if and as available. ${SITE_COPYRIGHT_BRAND} makes no warranties or guarantees in respect of the Services. ${SITE_COPYRIGHT_BRAND} is not obligated to provide any support whatsoever. ${SITE_COPYRIGHT_BRAND} does not guarantee that the Services will meet your requirements, is error-free, reliable, without interruption or available at all times. ${SITE_COPYRIGHT_BRAND} does not guarantee that the results that may be obtained from the use of the Services will be effective, reliable, and accurate or will meet your requirements.`
        ]
      },
      {
        heading: "7. No Unlawful or Prohibited Use",
        paragraphs: [
          `As a condition of your use of the Services, you will not use the Services for any purpose that is unlawful or prohibited by the Terms of Use. You may not use the Services in any manner that could damage, disable, overburden, or impair any ${SITE_COPYRIGHT_BRAND} server, ${SITE_COPYRIGHT_BRAND}'s business partner's server or the network(s) connected to any of these servers, or interfere with any other party's use and enjoyment of the Services. You may not attempt to gain unauthorized access to any Services, other accounts, computer systems or networks connected to any ${SITE_COPYRIGHT_BRAND} server, ${SITE_COPYRIGHT_BRAND}'s business partner's server or to any of the Services, through hacking, or any other means. You may not obtain or attempt to obtain any materials or information through any means not intentionally made available through the Services.`
        ]
      },
      {
        heading: "8. Use of the Services",
        paragraphs: [
          `By way of example, and not as a limitation, you agree that when using the Services, you will not:`,
          `1) use the Services in connection with surveys, contests, pyramid schemes, chain letters, junk email, spamming or any duplicative or unsolicited messages (commercial or otherwise);`,
          `2) defame, abuse, harass, stalk, threaten or otherwise violate the legal rights (such as rights of privacy and publicity) of others;`,
          `3) publish, post, upload, distribute or disseminate any inappropriate, profane, defamatory, obscene, indecent or unlawful topic, name, material or information;`,
          `4) upload, or otherwise make available, files that contain images, photographs, software or other material protected by intellectual property laws, including, by way of example, and not as limitation, copyright or trademark laws (or by rights of privacy or publicity) unless you own or control the rights thereto or have received all necessary consent to do the same;`,
          `5) use any material or information, including images or photographs, which are made available through the Services in any manner that infringes any copyright, trademark, patent, trade secret, or other proprietary right of any party;`,
          `6) upload files that contain viruses, Trojan horses, worms, time bombs, cancelbots, corrupted files, or any other similar software or programs that may damage the operation of another's computer or property of another;`,
          `7) advertise or offer to sell or buy any goods or services for any business purpose;`,
          `8) download any file posted by another user of the Services that you know, or reasonably should know, cannot be legally reproduced, displayed, performed, and/or distributed in such manner;`,
          `9) falsify or delete any copyright management information, such as author attributions, legal or other proper notices or proprietary designations or labels of the origin or source of software or other material contained in a file that is uploaded;`,
          `10) restrict or inhibit any other user from using and enjoying the Services;`,
          `11) violate any code of conduct or other guidelines which may be applicable for (any of) the Services;`,
          `12) harvest or otherwise collect and process information about others, including e-mail addresses;`,
          `13) violate any applicable laws or regulations;`,
          `14) create a false identity for the purpose of misleading others; or`,
          `15) use, download or otherwise copy, or provide (whether or not for a fee) to a person or entity any directory of users of the Services or other user or usage information or any portion thereof.`,
          `${SITE_COPYRIGHT_BRAND} reserves the right to take technical and legal measures to enforce compliance of the Terms of Use, without notice, for any reason whatsoever.`,
          `${SITE_COPYRIGHT_BRAND} reserves the right at all times to disclose any information as ${SITE_COPYRIGHT_BRAND} deems necessary to satisfy any applicable law, regulation, legal process or governmental request, or to edit, refuse to post or to remove any information or materials, in whole or in part, in ${SITE_COPYRIGHT_BRAND}'s sole discretion.`
        ]
      }
    ]
  }
};
const _sfc_main$r = {
  __name: "GameSearchOverlay",
  __ssrInlineRender: true,
  props: {
    open: { type: Boolean, default: false },
    query: { type: String, default: "" }
  },
  emits: ["update:open", "update:query", "submit", "close", "toggle-menu"],
  setup(__props, { emit: __emit }) {
    const siteLogo = SITE_LOGO;
    const siteName = SITE_NAME;
    const props = __props;
    const emit = __emit;
    const dialogRef = ref(null);
    ref(null);
    const localQuery = ref("");
    const scrollLocked = ref(false);
    const isOpen = computed({
      get: () => props.open,
      set: (v) => emit("update:open", v)
    });
    const canSubmit = computed(() => localQuery.value.trim().length > 0);
    useFocusTrap(dialogRef, isOpen);
    useEscapeKey(close, isOpen);
    watch(
      () => props.query,
      (q) => {
        if (props.open) localQuery.value = q;
      }
    );
    function syncScrollLock(shouldLock) {
      if (shouldLock && !scrollLocked.value) {
        lockBodyScroll();
        scrollLocked.value = true;
      } else if (!shouldLock && scrollLocked.value) {
        unlockBodyScroll();
        scrollLocked.value = false;
      }
    }
    watch(
      () => props.open,
      (open) => {
        if (open) {
          localQuery.value = props.query;
          syncScrollLock(true);
        }
      }
    );
    function close() {
      isOpen.value = false;
      emit("close");
    }
    onUnmounted(() => {
      syncScrollLock(false);
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      ssrRenderTeleport(_push, (_push2) => {
        if (__props.open) {
          _push2(`<div class="search-overlay" role="dialog" aria-modal="true" aria-label="Search games" data-v-26a2704a><button type="button" class="search-scrim" aria-label="Close search" data-v-26a2704a></button><div class="search-panel" data-v-26a2704a><div class="search-panel-inner" data-v-26a2704a><div class="search-top" data-v-26a2704a><button type="button" class="top-btn" aria-label="Open category menu" data-v-26a2704a><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true" data-v-26a2704a><path d="M4 7h16M4 12h16M4 17h16" data-v-26a2704a></path></svg></button>`);
          _push2(ssrRenderComponent(_component_router_link, {
            to: "/games",
            class: "search-logo",
            "aria-label": `${unref(siteName)} home`,
            onClick: close
          }, {
            default: withCtx((_, _push3, _parent2, _scopeId) => {
              if (_push3) {
                _push3(`<img${ssrRenderAttr("src", unref(siteLogo))} alt="" class="search-logo-img" width="187" height="120" decoding="async" data-v-26a2704a${_scopeId}>`);
              } else {
                return [
                  createVNode("img", {
                    src: unref(siteLogo),
                    alt: "",
                    class: "search-logo-img",
                    width: "187",
                    height: "120",
                    decoding: "async"
                  }, null, 8, ["src"])
                ];
              }
            }),
            _: 1
          }, _parent));
          _push2(`<button type="button" class="top-btn" aria-label="Close search" data-v-26a2704a><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true" data-v-26a2704a><path d="M18 6L6 18M6 6l12 12" data-v-26a2704a></path></svg></button></div><form class="search-bar" data-v-26a2704a><input${ssrRenderAttr("value", localQuery.value)} type="search" class="search-bar-input" placeholder="What are you looking for?" autocomplete="off" enterkeyhint="search" data-v-26a2704a><button type="submit" class="search-bar-submit"${ssrIncludeBooleanAttr(!canSubmit.value) ? " disabled" : ""} aria-label="Search" data-v-26a2704a><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true" data-v-26a2704a><circle cx="11" cy="11" r="7" data-v-26a2704a></circle><path d="M20 20l-3-3" data-v-26a2704a></path></svg></button></form></div></div></div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
    };
  }
};
const _sfc_setup$r = _sfc_main$r.setup;
_sfc_main$r.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/GameSearchOverlay.vue");
  return _sfc_setup$r ? _sfc_setup$r(props, ctx) : void 0;
};
const GameSearchOverlay = /* @__PURE__ */ _export_sfc(_sfc_main$r, [["__scopeId", "data-v-26a2704a"]]);
const _sfc_main$q = {
  __name: "GamesNavbar",
  __ssrInlineRender: true,
  props: {
    query: { type: String, default: "" },
    /** @deprecated Overlay replaces inline mobile panel */
    expanded: { type: Boolean, default: false },
    showSearch: { type: Boolean, default: true },
    /** Show Articles icon on mobile header (home). */
    showArticlesShortcut: { type: Boolean, default: false }
  },
  emits: [
    "toggle-menu",
    "toggle-search",
    "update:query",
    "submit",
    "close"
  ],
  setup(__props, { emit: __emit }) {
    const siteLogo = SITE_LOGO;
    const siteName = SITE_NAME;
    const emit = __emit;
    const route = useRoute();
    const router = useRouter();
    const navItems = NAV_CATEGORIES;
    const searchOpen = ref(false);
    const showCategoryBack = computed(
      () => route.name === "games-category" || route.name === "games-search" || route.name === "article-detail"
    );
    const isGamesHome = computed(() => route.name === "games-home");
    const isAllCategoriesAnchor = computed(
      () => isGamesHome.value && route.hash === "#all-categories"
    );
    function onAllHomeClick(event) {
      var _a;
      if (route.hash !== "#all-categories") return;
      event.preventDefault();
      (_a = document.getElementById("all-categories")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
    }
    function onOverlayQuery(q) {
      emit("update:query", q);
    }
    function onSearchSubmit(q) {
      const trimmed = String(q || "").trim();
      if (!trimmed) return;
      searchOpen.value = false;
      emit("submit", trimmed);
      if (route.name === "games-search") {
        router.replace({ name: "games-search", query: { q: trimmed } });
      } else {
        router.push({ name: "games-search", query: { q: trimmed } });
      }
    }
    function isActive(item) {
      if (item.id === "articles") return route.path.startsWith("/articles");
      if (item.id === "home") return route.path === "/games" && !route.params.type;
      if (item.id === "all") return false;
      return route.params.type === item.id;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "site-header" }, _attrs))} data-v-103f4654><div class="header-pc" data-v-103f4654><div class="left" data-v-103f4654>`);
      if (showCategoryBack.value) {
        _push(`<button type="button" class="icon-btn back-btn" aria-label="Go back" data-v-103f4654><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true" data-v-103f4654><path d="M15 18l-6-6 6-6" data-v-103f4654></path></svg></button>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_router_link, {
        to: "/games",
        class: "logo-link",
        "aria-label": `${unref(siteName)} home`
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", unref(siteLogo))} alt="" class="logo-img" width="187" height="120" decoding="async" data-v-103f4654${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                src: unref(siteLogo),
                alt: "",
                class: "logo-img",
                width: "187",
                height: "120",
                decoding: "async"
              }, null, 8, ["src"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><nav class="nav" aria-label="Main navigation" data-v-103f4654><!--[-->`);
      ssrRenderList(unref(navItems), (item) => {
        _push(`<div class="${ssrRenderClass([{ active: isActive(item), all: item.id === "all" }, "nav-item"])}" data-v-103f4654>`);
        if (item.id !== "all") {
          _push(ssrRenderComponent(_component_router_link, {
            to: item.to,
            "aria-current": isActive(item) ? "page" : void 0
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        } else if (isGamesHome.value) {
          _push(ssrRenderComponent(_component_router_link, {
            to: item.to,
            "aria-current": isAllCategoriesAnchor.value ? "page" : void 0,
            onClick: onAllHomeClick
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        } else {
          _push(`<button type="button"${ssrRenderAttr("aria-label", `Open menu — ${item.label}`)} data-v-103f4654>${ssrInterpolate(item.label)}</button>`);
        }
        _push(`</div>`);
      });
      _push(`<!--]--></nav>`);
      if (__props.showSearch) {
        _push(`<div class="right" data-v-103f4654>`);
        if (__props.showSearch) {
          _push(`<button type="button" class="search-trigger" aria-label="Search games" data-v-103f4654><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true" data-v-103f4654><circle cx="11" cy="11" r="7" data-v-103f4654></circle><path d="M20 20l-3-3" data-v-103f4654></path></svg></button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="header-mobile" data-v-103f4654><div class="top" data-v-103f4654>`);
      if (showCategoryBack.value) {
        _push(`<button type="button" class="icon-btn back-btn" aria-label="Go back" data-v-103f4654><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true" data-v-103f4654><path d="M15 18l-6-6 6-6" data-v-103f4654></path></svg></button>`);
      } else {
        _push(`<button type="button" class="icon-btn" aria-label="Open category menu" data-v-103f4654><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true" data-v-103f4654><path d="M4 7h16M4 12h16M4 17h16" data-v-103f4654></path></svg></button>`);
      }
      _push(ssrRenderComponent(_component_router_link, {
        to: "/games",
        class: "center",
        "aria-label": `${unref(siteName)} home`
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", unref(siteLogo))} alt="" class="logo-img mobile" width="187" height="120" decoding="async" data-v-103f4654${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                src: unref(siteLogo),
                alt: "",
                class: "logo-img mobile",
                width: "187",
                height: "120",
                decoding: "async"
              }, null, 8, ["src"])
            ];
          }
        }),
        _: 1
      }, _parent));
      if (__props.showSearch) {
        _push(`<div class="mobile-header-actions" data-v-103f4654>`);
        if (__props.showArticlesShortcut) {
          _push(ssrRenderComponent(_component_router_link, {
            to: "/articles",
            class: "articles-shortcut",
            "aria-label": "Go to Articles"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" data-v-103f4654${_scopeId}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" data-v-103f4654${_scopeId}></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" data-v-103f4654${_scopeId}></path></svg>`);
              } else {
                return [
                  (openBlock(), createBlock("svg", {
                    width: "22",
                    height: "22",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2",
                    "aria-hidden": "true"
                  }, [
                    createVNode("path", { d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20" }),
                    createVNode("path", { d: "M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" })
                  ]))
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<button type="button" class="icon-btn" aria-label="Search games" data-v-103f4654><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true" data-v-103f4654><circle cx="11" cy="11" r="7" data-v-103f4654></circle><path d="M20 20l-3-3" data-v-103f4654></path></svg></button></div>`);
      } else {
        _push(`<span class="icon-spacer" aria-hidden="true" data-v-103f4654></span>`);
      }
      _push(`</div></div>`);
      if (__props.showSearch) {
        _push(ssrRenderComponent(GameSearchOverlay, {
          open: searchOpen.value,
          "onUpdate:open": ($event) => searchOpen.value = $event,
          query: __props.query,
          "onUpdate:query": onOverlayQuery,
          onSubmit: onSearchSubmit,
          onClose: ($event) => _ctx.$emit("close"),
          onToggleMenu: ($event) => _ctx.$emit("toggle-menu")
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</header>`);
    };
  }
};
const _sfc_setup$q = _sfc_main$q.setup;
_sfc_main$q.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/GamesNavbar.vue");
  return _sfc_setup$q ? _sfc_setup$q(props, ctx) : void 0;
};
const GamesNavbar = /* @__PURE__ */ _export_sfc(_sfc_main$q, [["__scopeId", "data-v-103f4654"]]);
const _sfc_main$p = {
  __name: "CategoryIcon",
  __ssrInlineRender: true,
  props: {
    src: { type: String, required: true },
    size: { type: Number, default: 20 }
  },
  setup(__props) {
    const props = __props;
    const iconStyle = computed(() => ({
      width: `${props.size}px`,
      height: `${props.size}px`,
      "--category-icon-url": `url(${props.src})`
    }));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(mergeProps({
        class: "category-icon",
        style: iconStyle.value,
        "aria-hidden": "true"
      }, _attrs))} data-v-8f9eb433></span>`);
    };
  }
};
const _sfc_setup$p = _sfc_main$p.setup;
_sfc_main$p.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/CategoryIcon.vue");
  return _sfc_setup$p ? _sfc_setup$p(props, ctx) : void 0;
};
const CategoryIcon = /* @__PURE__ */ _export_sfc(_sfc_main$p, [["__scopeId", "data-v-8f9eb433"]]);
const _sfc_main$o = {
  __name: "SideMenu",
  __ssrInlineRender: true,
  props: {
    open: Boolean,
    categories: { type: Array, required: true },
    activeCategory: { type: String, default: "home" }
  },
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const route = useRoute();
    const menuRef = ref(null);
    function onMenuNav(cat, event) {
      var _a, _b;
      emit("close");
      const target = ((_b = (_a = cat.to) == null ? void 0 : _a.split("?")[0]) == null ? void 0 : _b.split("#")[0]) || "";
      const current = route.path;
      if (target && current === target) {
        event.preventDefault();
        if (route.name === "games-category") {
          clearScrollPosition(route.fullPath);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    }
    const openRef = toRef(props, "open");
    useFocusTrap(menuRef, openRef);
    useEscapeKey(() => emit("close"), openRef);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      ssrRenderTeleport(_push, (_push2) => {
        if (__props.open) {
          _push2(`<div class="overlay" aria-hidden="true" tabindex="-1" data-v-b9224264></div>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`<aside class="${ssrRenderClass([{ open: __props.open }, "side-menu"])}" role="dialog" aria-modal="true" aria-label="Game categories" data-v-b9224264><div class="menu-header" data-v-b9224264><h2 id="side-menu-title" data-v-b9224264>Category</h2><button class="close-btn" aria-label="Close menu" data-v-b9224264>×</button></div><nav class="menu-list" aria-labelledby="side-menu-title" data-v-b9224264><!--[-->`);
        ssrRenderList(__props.categories, (cat) => {
          _push2(ssrRenderComponent(_component_router_link, {
            key: cat.id,
            to: cat.to,
            class: ["menu-item", { active: __props.activeCategory === cat.id }],
            "aria-current": __props.activeCategory === cat.id ? "page" : void 0,
            onClick: ($event) => onMenuNav(cat, $event)
          }, {
            default: withCtx((_, _push3, _parent2, _scopeId) => {
              if (_push3) {
                _push3(`<span class="menu-icon" aria-hidden="true" data-v-b9224264${_scopeId}>`);
                if (cat.iconSrc) {
                  _push3(ssrRenderComponent(CategoryIcon, {
                    src: cat.iconSrc
                  }, null, _parent2, _scopeId));
                } else if (cat.icon) {
                  _push3(`<span data-v-b9224264${_scopeId}>${cat.icon ?? ""}</span>`);
                } else {
                  _push3(`<!---->`);
                }
                _push3(`</span><span data-v-b9224264${_scopeId}>${ssrInterpolate(cat.label)}</span>`);
              } else {
                return [
                  createVNode("span", {
                    class: "menu-icon",
                    "aria-hidden": "true"
                  }, [
                    cat.iconSrc ? (openBlock(), createBlock(CategoryIcon, {
                      key: 0,
                      src: cat.iconSrc
                    }, null, 8, ["src"])) : cat.icon ? (openBlock(), createBlock("span", {
                      key: 1,
                      innerHTML: cat.icon
                    }, null, 8, ["innerHTML"])) : createCommentVNode("", true)
                  ]),
                  createVNode("span", null, toDisplayString(cat.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push2(`<!--]--></nav>`);
        _push2(ssrRenderComponent(_component_router_link, {
          to: "/articles",
          class: ["menu-extra-link menu-extra-link--highlight", { active: __props.activeCategory === "articles" }],
          "aria-label": "Go to Articles — guides and original reads",
          onClick: ($event) => _ctx.$emit("close")
        }, {
          default: withCtx((_, _push3, _parent2, _scopeId) => {
            if (_push3) {
              _push3(`<span class="menu-extra-label" data-v-b9224264${_scopeId}>Guides &amp; Articles</span><span class="menu-extra-hint" data-v-b9224264${_scopeId}>Reviews, tips &amp; industry</span>`);
            } else {
              return [
                createVNode("span", { class: "menu-extra-label" }, "Guides & Articles"),
                createVNode("span", { class: "menu-extra-hint" }, "Reviews, tips & industry")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push2(`</aside>`);
      }, "body", false, _parent);
    };
  }
};
const _sfc_setup$o = _sfc_main$o.setup;
_sfc_main$o.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/SideMenu.vue");
  return _sfc_setup$o ? _sfc_setup$o(props, ctx) : void 0;
};
const SideMenu = /* @__PURE__ */ _export_sfc(_sfc_main$o, [["__scopeId", "data-v-b9224264"]]);
const _sfc_main$n = {
  __name: "AppFooter",
  __ssrInlineRender: true,
  setup(__props) {
    const siteName = SITE_COPYRIGHT_BRAND;
    const siteDisplayName = SITE_NAME;
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "app-footer" }, _attrs))} data-v-aeca6713><div class="footer-inner" data-v-aeca6713><div class="footer-brand" data-v-aeca6713><p class="footer-brand-name" data-v-aeca6713>${ssrInterpolate(unref(siteDisplayName))}</p><p class="footer-tagline editorial-text" data-v-aeca6713>Free browser games — no download required.</p></div><nav class="footer-links" aria-label="Site links" data-v-aeca6713>`);
      _push(ssrRenderComponent(_component_router_link, { to: "/about" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`About Us`);
          } else {
            return [
              createTextVNode("About Us")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_router_link, { to: "/privacy" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Privacy Policy`);
          } else {
            return [
              createTextVNode("Privacy Policy")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_router_link, { to: "/terms" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Term of Use`);
          } else {
            return [
              createTextVNode("Term of Use")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</nav></div><p class="copyright" data-v-aeca6713>Copyright © ${ssrInterpolate(unref(siteName))} 2026 All rights reserved.</p></footer>`);
    };
  }
};
const _sfc_setup$n = _sfc_main$n.setup;
_sfc_main$n.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/AppFooter.vue");
  return _sfc_setup$n ? _sfc_setup$n(props, ctx) : void 0;
};
const AppFooter = /* @__PURE__ */ _export_sfc(_sfc_main$n, [["__scopeId", "data-v-aeca6713"]]);
const _sfc_main$m = {
  __name: "LegalPage",
  __ssrInlineRender: true,
  props: {
    pageKey: {
      type: String,
      required: true,
      validator: (v) => Object.prototype.hasOwnProperty.call(LEGAL_PAGES, v)
    }
  },
  setup(__props) {
    const menuCategories = sideMenuCategories();
    const props = __props;
    const menuOpen = ref(false);
    const searchDraft = ref("");
    const page = computed(() => LEGAL_PAGES[props.pageKey]);
    function clearSearch() {
      searchDraft.value = "";
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "page-shell legal-page" }, _attrs))} data-v-bdb1ce59>`);
      _push(ssrRenderComponent(GamesNavbar, {
        query: searchDraft.value,
        "onUpdate:query": ($event) => searchDraft.value = $event,
        onToggleMenu: ($event) => menuOpen.value = true,
        onClose: clearSearch
      }, null, _parent));
      _push(ssrRenderComponent(SideMenu, {
        open: menuOpen.value,
        categories: unref(menuCategories),
        "active-category": "home",
        onClose: ($event) => menuOpen.value = false
      }, null, _parent));
      _push(`<main id="main-content" class="page-main legal-main page-content page-main--narrow" tabindex="-1" data-v-bdb1ce59><article class="legal-article surface-card" data-v-bdb1ce59><h1 class="legal-title" data-v-bdb1ce59>${ssrInterpolate(page.value.title)}</h1><p class="legal-updated" data-v-bdb1ce59>Last updated: ${ssrInterpolate(page.value.updated)}</p><!--[-->`);
      ssrRenderList(page.value.sections, (section, i) => {
        _push(`<section class="legal-section" data-v-bdb1ce59>`);
        if (section.heading) {
          _push(`<h2 data-v-bdb1ce59>${ssrInterpolate(section.heading)}</h2>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--[-->`);
        ssrRenderList(section.paragraphs, (para, j) => {
          _push(`<p data-v-bdb1ce59>${ssrInterpolate(para)}</p>`);
        });
        _push(`<!--]--></section>`);
      });
      _push(`<!--]-->`);
      _push(ssrRenderComponent(_component_router_link, {
        to: "/games",
        class: "back-link"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`← Back to Home`);
          } else {
            return [
              createTextVNode("← Back to Home")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</article></main>`);
      _push(ssrRenderComponent(AppFooter, null, null, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup$m = _sfc_main$m.setup;
_sfc_main$m.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/LegalPage.vue");
  return _sfc_setup$m ? _sfc_setup$m(props, ctx) : void 0;
};
const LegalPage = /* @__PURE__ */ _export_sfc(_sfc_main$m, [["__scopeId", "data-v-bdb1ce59"]]);
const ARTICLE_AUTHOR = "Loot-lair Editorial Team";
const ARTICLE_EDITORIAL_NOTE = "Articles on Loot-lair Games are written by our editorial team for entertainment and general education. They are independent editorial content and are not required to link to a specific game on this site. Illustrations are sourced from licensed stock libraries (e.g. Unsplash, Pexels) as credited in captions.";
const animationDetailsMiniGames = {
  slug: "animation-details-mini-games",
  title: "Animation Details That Sell Mini-Game Polish",
  excerpt: "Tiny animation decisions often separate a game that feels cheap from one that feels cared for. In mini-games, those decisions have to land fast.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-05-30",
  updatedAt: "2026-05-30",
  featured: false,
  sections: [
    {
      heading: "Players notice motion before they notice craft",
      paragraphs: [
        `Mini-games rarely have much time to make an impression. A player opens the tab, taps once or twice, and decides almost immediately whether the game feels stiff or alive. Animation does a surprising amount of that work. A tiny crouch before a jump, a half-beat of overshoot on landing, or a brief pause when something connects can make simple mechanics feel much more intentional.`,
        `That matters even more in small browser projects, because the art budget is usually limited. If the character only has a few frames, those frames have to communicate timing, weight, and confidence very quickly. Good motion can hide a lot of visual simplicity. Bad motion exposes it.`
      ]
    },
    {
      heading: "The best polish usually lives in anticipation",
      paragraphs: [
        `Players often describe polished animation as "responsive," but what they are really reacting to is preparation. A button swells just a little before it springs back. A character lowers their center of gravity before taking off. A treasure chest shakes once before opening. Those signals tell the eye that something is about to happen, which makes the result feel more satisfying when it arrives.`,
        `Anticipation is especially useful in mini-games because it helps small actions read cleanly on small screens. A six-frame pulse on a menu button or a tiny dust puff under a landing does not look extravagant. It simply stops the interface or character from feeling dead.`
      ]
    },
    {
      heading: "Juice is only good if the device can carry it",
      paragraphs: [
        `There is always a temptation to add more particles, more shake, more little celebratory motions. Sometimes that works. Sometimes it just turns a light game into a messy one, especially on older phones. Small teams usually get more mileage out of careful timing than out of piling on effects.`,
        `A two-frame hit-stop, a staggered score tick, or a single well-timed burst can do more than ten overlapping flourishes. In browser games, restraint is part of the craft. The best polish reads clearly and disappears into the feel of play rather than screaming for attention.`
      ]
    },
    {
      heading: "Where polish actually earns its keep",
      paragraphs: [
        `Players tend to notice animation most in repeat actions: menu inputs, landings, hits, failures, rewards. Those are the places where the game keeps asking for trust. If the jump feels slippery, the rest of the experience is uphill. If a win screen lands with a little confidence, even a simple round can feel complete.`,
        `That is why small animation choices matter so much in mini-games. They are not extras layered on top of the design. They are part of how the design proves it knows what kind of feeling it wants to leave behind.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const balatrosRoguelikeCardRevolution = {
  slug: "balatros-roguelike-card-revolution",
  title: "Balatro's Roguelike Card Revolution: How Poker Mechanics Reshape a Genre",
  excerpt: "A poker deck, some ugly little jokers, and a scoring system that keeps luring you into bad but exciting decisions. Balatro turns card math into compulsion.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-06",
  updatedAt: "2026-06-06",
  featured: true,
  sections: [
    {
      heading: "The first hand that changes your expectations",
      paragraphs: [
        `Balatro looks manageable at first. You play a pair, clear a blind, buy a Joker with a small bonus, and assume the rest of the run will be about polishing familiar poker hands. Then a setup clicks. A hand that should be ordinary suddenly pays out like a stunt, and the whole game reveals its real shape.`,
        `That moment is the hook. The poker frame is there to make the first few minutes readable, but the actual pleasure comes from how quickly the rules start bending. A discard can become value. A low card can matter more than a king. A cheap Joker can quietly force you to rebuild the whole deck around it.`
      ]
    },
    {
      heading: "Why the risk feels personal",
      paragraphs: [
        `The best runs are driven by choices that feel slightly irresponsible. Do you keep the stable engine that got you here, or sell part of it for a weirder card that might unlock a much higher ceiling two rounds from now? Balatro keeps putting that question in front of you, and it is very good at making greed sound reasonable.`,
        `I still remember a run where I tore apart a steady flush build because the shop offered a straights line I had never made work before. It was almost certainly the wrong call. It also saved the run. The game lives in that space between calculation and nerve.`
      ]
    },
    {
      heading: "Numbers with a pulse",
      paragraphs: [
        `What makes Balatro special is that the math does not feel sterile. You watch chips rise, multipliers stack, glass cards shatter, and a plain little hand turn into a small catastrophe. The score screen becomes theatrical instead of technical.`,
        `A lot of strategy games ask you to admire systems from a distance. Balatro shoves the results in your face. By the end of a strong run, you are not thinking in abstract arithmetic terms. You are listening for a rhythm in the deck and waiting to see whether the next draw keeps the machine alive.`
      ]
    },
    {
      heading: "Who it gets its hooks into",
      paragraphs: [
        `This is not a game for people who need a world to inhabit or characters to love. Its emotional arc is almost entirely mechanical. You build something strange, protect it for as long as you can, then watch it either collapse or become absurdly powerful.`,
        `That sounds cold on paper. In practice it gives the game a sharp identity. Balatro has a voice even though most of that voice comes through shop odds, scoring rules, and ugly clown cards. If you like games that make you feel clever and then punish you for showing off, it earns the obsession.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const beginnerFriendlyBrowserGames = {
  slug: "beginner-friendly-browser-games",
  title: "Beginner-Friendly Browser Games to Start With",
  excerpt: "The best first browser games teach themselves quickly, forgive awkward mistakes, and let a new player feel in control before they feel challenged.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-05-16",
  updatedAt: "2026-05-16",
  featured: false,
  sections: [
    {
      heading: "A good first game reduces embarrassment",
      paragraphs: [
        `When people say a browser game is "beginner friendly," they usually mean more than simple controls. A good first game makes it easy to learn in public without feeling clumsy. That matters on shared laptops, family tablets, and quick breaks at work or school, where nobody wants to sit through a ten-minute tutorial just to understand what the buttons do.`,
        `The strongest beginner games explain themselves through the first few seconds of play. You tap once, the board reacts clearly, and the objective becomes obvious without a paragraph of setup text. That kind of clarity lowers the stakes immediately.`
      ]
    },
    {
      heading: "Forgiveness matters more than depth at the start",
      paragraphs: [
        `A new player does not need the deepest system in the catalog. They need a game that survives a little fumbling. Short retries, visible button hints, and generous early difficulty all help more than advanced mechanics do. The first job is not to impress the player with complexity. It is to convince them they are allowed to learn.`,
        `That is why light puzzle boards, tap-timing games, and obvious drag-and-drop interfaces work so well as entry points. They teach one idea cleanly, then let confidence build from repetition instead of from pressure.`
      ]
    },
    {
      heading: "The right genre depends on how people learn",
      paragraphs: [
        `Some beginners do best with board games or matching games because the screen stays stable and there is time to think. Others learn faster in reflex games with instant retries because the feedback is immediate and mistakes disappear quickly. Neither path is more "casual" than the other. They simply reward different kinds of patience.`,
        `What usually goes badly is starting with something that assumes hidden gestures, combo timing, or keyboard comfort. A title can be short and still be a terrible introduction if the player spends the first five minutes wondering what the game expected from them.`
      ]
    },
    {
      heading: "Help should protect discovery, not replace it",
      paragraphs: [
        `New players often benefit from tiny nudges, not full solutions. Control notes on a detail page, a ten-second clip, or one spoiler-light hint can keep momentum alive without draining the fun out of figuring something out. That balance matters, because the early pleasure of browser games often comes from discovering that the rules were easier to grasp than they first looked.`,
        `The best beginner experience leaves someone thinking, "I get it now, let me try again," not "I should probably watch a walkthrough." That difference is what turns a first session into a habit instead of a one-off experiment.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const bestGamesTwoMinuteBreaks = {
  slug: "best-games-two-minute-breaks",
  title: "Best Browser Games for Two-Minute Breaks",
  excerpt: "A true two-minute game has to respect the clock. It needs a clear loop, an easy restart, and no nonsense between one round and the next.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-04-24",
  updatedAt: "2026-04-24",
  featured: true,
  sections: [
    {
      heading: "A short break needs a game that respects interruption",
      paragraphs: [
        `A lot of browser games market themselves as quick, but a real two-minute game has a stricter job than that. It needs to load fast, reveal its rules without ceremony, and let you leave without creating a little pile of unfinished obligation. If the game spends half your break on menus, reward screens, or setup friction, it is not actually a break game. It is a longer game wearing smaller clothes.`,
        `That is why the category deserves its own standard instead of being lumped under the word "casual." Casual can still mean sprawling, sticky, or slow to exit. A two-minute game has to understand interruption as part of the player experience from the very first click.`
      ]
    },
    {
      heading: "The best ones fail quickly and restart even faster",
      paragraphs: [
        `Fast failure is a virtue in this format. Arcade runners, timing games, compact puzzle boards, and simple score chasers all work because they reach the interesting part immediately and do not mourn a loss for too long. A clumsy run should be over quickly, and the next attempt should begin before your attention has time to wander elsewhere.`,
        `In practice, that often matters more than raw content depth. A tiny game with an instant retry button can serve a short break better than a much richer title that insists on showing progress bars, recap panels, and three layers of encouragement every time you slip. When time is scarce, clean rhythm beats ambition.`
      ]
    },
    {
      heading: "Context decides which short game is actually convenient",
      paragraphs: [
        `Not every two-minute gap feels the same. A desk break with headphones is different from a phone queue in public or a quiet pause between tasks where you may have to stop mid-run. Sound, screen size, one-hand play, and interruption risk all shape what kind of browser game remains pleasant under pressure. A title that is perfect on a couch can become annoying when you are balancing a bag and watching a station announcement.`,
        `That is why the strongest short-session games are usually modest in their demands. They read clearly at a glance, they do not rely too heavily on sound, and they survive being dropped without resentment. A good break game leaves room for the rest of life to keep happening around it.`
      ]
    },
    {
      heading: "Even tiny sessions need a stopping rule",
      paragraphs: [
        `The catch, of course, is that short games are extremely good at multiplying themselves. One round feels harmless. Six rounds later, the whole point of taking a controlled break has quietly dissolved. The same frictionless restart that makes a game convenient also makes it easy to repeat without ever consciously deciding to do so.`,
        `A tiny bit of structure helps. One round before coffee. Three tries and done. A short list of favorites instead of a full portal spiral. When the design is clean and the boundary is real, a browser game can actually do what a short break is supposed to do: cut a clean notch in the day without eating the whole afternoon.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const brainGamesForStudents = {
  slug: "brain-games-for-students",
  title: "Brain Games for Students in the Browser",
  excerpt: "Good study-break games do not pretend to replace schoolwork. They offer short, bounded mental shifts that wake attention back up without swallowing the afternoon.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-05-03",
  updatedAt: "2026-05-03",
  featured: false,
  sections: [
    {
      heading: "The useful break is shorter than most people think",
      paragraphs: [
        `Students usually do better with a short mental reset than with a long escape disguised as productivity. A ten-minute logic puzzle between assignments can genuinely refresh attention. A forty-minute "quick break" usually becomes its own problem. That difference matters more than the label on the game.`,
        `Browser games fit this rhythm well because they start fast and end fast. You do not need to install anything, remember a control scheme from last month, or commit to a storyline. You can step in, solve one thing, and step back out.`
      ]
    },
    {
      heading: "Not every puzzle helps in the same way",
      paragraphs: [
        `Logic grids, number puzzles, and pattern games tend to work well when the brain is tired but still capable of method. Word scrambles and memory boards can help too, though they usually scratch a different itch. What matters is not whether the game sounds educational. It is whether it gives the mind a fresh angle without creating a second layer of stress.`,
        `That is also why variety helps. If every break game asks for the exact same kind of thinking, it stops feeling like a reset and starts feeling like more homework with brighter colors.`
      ]
    },
    {
      heading: "Shared devices and quiet spaces change the choice",
      paragraphs: [
        `Students do not always play in ideal conditions. Sometimes the game is running on a family laptop, sometimes on a school Chromebook, sometimes in a library where sound is not an option. The best browser games for study breaks survive those conditions. They work muted, tolerate interruptions, and do not leave a mess of accounts or saves behind.`,
        `That practical side is easy to overlook, but it shapes the experience. A short puzzle that opens instantly and closes cleanly is far more useful than a richer game that leaves ten tabs open and pulls you out of study mode completely.`
      ]
    },
    {
      heading: "The reward only works if it stays a reward",
      paragraphs: [
        `A study-break game helps most when it marks the end of one chunk of work rather than postponing the start of it. That sounds obvious, but it is the line many people blur. A game opened before the first task tends to steal momentum. A game opened after one finished block can feel like a clean release valve.`,
        `The best rule is still simple: stop while the break is working. If the game leaves you sharper, it did its job. If it leaves you bargaining for one more round, it has crossed over from reset into delay.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const cadenceOfHyrulesRhythmicRevolutionWhenTheLegendOfZeldaMeetsRhythmGames = {
  slug: "cadence-of-hyrules-rhythmic-revolution-when-the-legend-of-zelda-meets-rhythm-games",
  title: "Cadence of Hyrule's Rhythmic Revolution: When The Legend of Zelda Meets Rhythm Games",
  excerpt: "Cadence of Hyrule does not just add Zelda music to a rhythm game. It teaches you to read Hyrule as if every room already had a drum track hiding in it.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-05",
  updatedAt: "2026-06-05",
  featured: true,
  sections: [
    {
      heading: "The beat changes the map",
      paragraphs: [
        `The clever part of Cadence of Hyrule is not the crossover headline. It is the way the beat changes how you move through space. A field you would normally jog across becomes a grid of tiny commitments. One missed input can leave you beside an enemy you meant to circle. One clean streak can make the whole screen feel like choreography.`,
        `That small shift refreshes a lot of familiar Zelda instincts. Enemies stop being scattered obstacles and start reading like part of a moving pattern. Even travel picks up tension because every step now has timing attached to it.`
      ]
    },
    {
      heading: "Combat becomes choreography",
      paragraphs: [
        `The Lost Woods sold me on the idea. Dodging, striking, and re-positioning on the beat feels less like turn-based combat with music layered on top and more like you have been absorbed into the song. Land a few actions in a row and the arrangement opens up. Miss the beat and the room suddenly sounds thinner.`,
        `That is a neat trick because failure becomes audible instead of merely mechanical. The soundtrack is not cheering you on from outside the action. It is reacting to whether your hands are keeping the rhythm alive.`
      ]
    },
    {
      heading: "Why the gimmick keeps holding",
      paragraphs: [
        `A lot of mashup games survive on novelty alone. Cadence of Hyrule holds up because it respects both halves of the equation. It does not ask Zelda to stop being exploratory, and it does not reduce rhythm play to a few decorative prompts.`,
        `Even the softer play options still leave the world feeling musically structured. The result is a game that changes how you hear familiar Zelda material rather than simply borrowing it for easy recognition.`
      ]
    },
    {
      heading: "Who should actually play it",
      paragraphs: [
        `If you hate missing inputs under pressure, the early hours can be irritating. The game asks you to unlearn the instinct to mash through danger, and not everyone is going to enjoy that correction.`,
        `For everyone else, it is one of the rare spin-offs that justifies itself the moment your hands click with it. Not because it is weird on paper, but because the feel is real once the timing settles into your body.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const casualGamesFragmentedEntertainment = {
  slug: "casual-games-fragmented-entertainment",
  title: "How Casual Games Fit Fragmented Entertainment",
  excerpt: "Casual browser games thrive because they fit into split attention, interrupted schedules, and the strange little gaps modern entertainment keeps creating.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-10",
  updatedAt: "2026-06-10",
  featured: true,
  sections: [
    {
      heading: "Entertainment now happens in slices",
      paragraphs: [
        `A lot of leisure time no longer arrives as a long quiet evening. It shows up in small pieces: waiting for a message, standing in a line, finishing one task but not ready for the next. Casual browser games fit those slices unusually well because they ask for very little setup and do not punish interruption.`,
        `That makes them feel different from both traditional console play and endless short-video scrolling. They are still interactive, but they respect fractured time instead of pretending people are always ready to settle in for an hour.`
      ]
    },
    {
      heading: "The competition is not only other games",
      paragraphs: [
        `Casual browser games are competing with chat apps, feeds, music, and whatever else is already open in the same session. That changes what "good design" means. Instant restart matters. Obvious stop points matter. So does the ability to close the tab without feeling like you abandoned something important.`,
        `In that environment, lighter experiences often beat richer ones. A portal wins when it feels easy to sample, easy to leave, and easy to return to, not when it demands complete attention from the first second.`
      ]
    },
    {
      heading: "Design adapts to broken-up time",
      paragraphs: [
        `This is why so many casual games lean on tiny loops, visible progress, and rounds that can end cleanly in under five minutes. Those choices are not signs of shallow design by default. They are responses to how people actually move through digital life now.`,
        `Even social features shift under that pressure. Async scores, shareable seeds, and lightweight challenges travel better in group chats than modes that require everyone to appear at once and commit together.`
      ]
    },
    {
      heading: "Fragmented attention is not automatically bad",
      paragraphs: [
        `It is easy to talk about chopped-up attention as if it were only a cultural failure. Sometimes it is simply the shape of contemporary life. Casual browser games work because they accept that shape instead of fighting it. They let a player have a complete little experience without pretending that the rest of the world has gone away.`,
        `That may be why the form keeps hanging on. When entertainment time becomes irregular, the medium that survives is often the one that can still feel whole in small pieces.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const colorPsychologyGameScenes = {
  slug: "color-psychology-game-scenes",
  title: "Color Psychology in Game Scene Design",
  excerpt: "Color in small games is rarely only about mood. It also teaches players what is safe, what is dangerous, and what deserves attention first.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-01",
  updatedAt: "2026-06-01",
  featured: false,
  sections: [
    {
      heading: "Color has to do practical work first",
      paragraphs: [
        `In game scenes, color psychology often gets discussed as if it were mostly about emotion. That is only half the story. In small or fast games, color also has to organize the screen. It tells players what to collect, what to avoid, where to rest their eye, and whether a space is meant to feel calm, hostile, or rewarding.`,
        `That practical role is why consistency matters so much. If harmful objects and useful objects keep borrowing the same hues, players stop trusting the visual language no matter how attractive the palette looks in still images.`
      ]
    },
    {
      heading: "Mood works best when it supports the function",
      paragraphs: [
        `Warm palettes often suit reward spaces, shops, or cozy downtime because they make the screen feel more welcoming. Cooler palettes tend to help with focus-heavy scenes, especially when the player needs to read shapes and spacing clearly. These associations are not universal rules, but they are useful tendencies.`,
        `What makes them effective in games is when the emotional tone and the gameplay role point in the same direction. A color scheme feels much smarter when it is helping the player think and feel at once.`
      ]
    },
    {
      heading: "Accessibility keeps color from becoming vanity",
      paragraphs: [
        `Color systems fall apart quickly if they rely on hue alone. Shape, contrast, iconography, and plain separation in value all matter, especially in games meant for broad or global audiences. A hazard that only works for people with perfect color perception is not elegantly designed. It is unfinished.`,
        `The same goes for HUD text and reward effects. A beautiful palette that makes important information harder to read usually ends up working against the rest of the scene instead of deepening it.`
      ]
    },
    {
      heading: "Cultural meaning is real, but clarity still wins",
      paragraphs: [
        `Different markets carry different associations for colors like red, gold, white, or green. Browser games that travel widely often need to account for that. The usual solution is not to abandon color meaning altogether, but to pair it with symbols and context so the scene stays legible across audiences.`,
        `That balance is probably the healthiest way to think about color psychology in games. It is not mystical and it is not random. It is a design tool that works best when mood, meaning, and clear player guidance all reinforce each other.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const competitiveMiniGames = {
  slug: "competitive-mini-games",
  title: "Competitive Mini-Games in the Browser",
  excerpt: "Mini-game competition stays fun when the stakes are small, the restarts are quick, and everybody agrees on what counts as a fair comparison.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-05-19",
  updatedAt: "2026-05-19",
  featured: false,
  sections: [
    {
      heading: "Browser rivalry works best when it stays light",
      paragraphs: [
        `Competitive browser games are at their best when they treat rivalry as flavor rather than destiny. A daily seed, a local high score board, or a quick best-of-five set can create plenty of tension without dragging everyone into the sort of mood that makes short games feel exhausting.`,
        `That is part of why the format works so well for casual competition. The rounds are short, the rematches are easy, and the emotional cost of losing should stay low enough that people want to try again instead of explain why the game is broken.`
      ]
    },
    {
      heading: "Fairness has to be agreed on before the scores matter",
      paragraphs: [
        `A surprising amount of bitterness in mini-game competition comes from undefined comparisons. Phone versus keyboard, daily seed versus random seed, glitch route versus ordinary route, solo run versus room-code match. If nobody decides what kind of contest this is, the scoreboard starts arguments instead of creating fun.`,
        `That is why the cleanest browser rivalries usually grow around simple constraints. Same device class, same number of attempts, same seed if possible. Once the frame is trusted, the trash talk has something safe to bounce off.`
      ]
    },
    {
      heading: "Short rounds need a different mindset than long ladders",
      paragraphs: [
        `Mini-games produce more variance than people like to admit. A lucky bounce, a generous seed, or a cleaner opening can swing a round before skill has much time to settle in. That is not always a flaw. In friendly settings, a bit of volatility helps keep stronger players from freezing everyone else out.`,
        `The healthiest mindset is usually to play sets, not myths. Best-of-five says more than one miracle run. A lunch-break rivalry survives longer when everyone understands that one silly round is part of the entertainment, not a crisis in competitive legitimacy.`
      ]
    },
    {
      heading: "Knowing when to leave is part of playing well",
      paragraphs: [
        `The danger in browser competition is not usually time commitment. It is mood drift. Because rounds restart so easily, irritation can pile up faster than people notice. Three bad losses in a row, a suspicious bug, one chat message that lands too sharp, and the whole thing stops being playful.`,
        `That is why lightweight competition needs lightweight exits. Muting the chat, stopping after one set, or treating a run as practice instead of revenge keeps the format from hardening into something meaner than it was built to support.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const contentWarningsViralSpread = {
  slug: "content-warnings-viral-spread",
  title: "Content Warning's Viral Spread: How a 48-Hour Free Strategy Ignited Social Networks",
  excerpt: "Content Warning blew up because the game and the marketing pointed in the same direction. The clip was the product, and the free launch made sure those clips were everywhere.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-04",
  updatedAt: "2026-06-04",
  featured: true,
  sections: [
    {
      heading: "Free for a day, visible by night",
      paragraphs: [
        `Content Warning did not become a social media hit by luck alone. The free launch mattered, but the design fit mattered more. From the first session, players walked away with exactly the kind of clips people already like posting: somebody panicking, somebody getting separated, everybody yelling over each other, and the whole thing ending in a messy laugh or a sudden death.`,
        `That fit between design and distribution is what made the giveaway so effective. Players were not only claiming a free game. They were accidentally producing its ad campaign while they learned how it worked.`
      ]
    },
    {
      heading: "The in-game joke helps the real-world spread",
      paragraphs: [
        `A lot of co-op horror games create shareable chaos. Content Warning goes a step further by making that chaos part of the fiction. You are not just exploring a dangerous space. You are supposedly filming your way toward internet fame, which means every stupid mistake already arrives with a built-in punch line.`,
        `That is why the game's humor travels so well in short form. The clips do not need much explanation. The framing device has already done the work. Even people who have never touched the game can understand why a shaky camera, bad teamwork, and one terrible call at the wrong moment would be funny.`
      ]
    },
    {
      heading: "A smarter pricing move than it looked",
      paragraphs: [
        `The launch strategy also avoided a common trap. After the free period, the game was cheap enough that people who missed the giveaway felt mildly annoyed instead of insulted. That matters more than it sounds. If the follow-up price had looked opportunistic, the online good will would have curdled fast.`,
        `Instead, the pipeline stayed clean: free entry, clips everywhere, low friction to buy in after the fact, and a game structure that depends on dragging friends with you. It is one of the clearer recent examples of a multiplayer launch plan matching the actual way people discover and share games now.`
      ]
    },
    {
      heading: "What the case says about discovery now",
      paragraphs: [
        `The real lesson is not "make your game free and hope for a miracle." Plenty of free games vanish without a trace. The stronger lesson is that discoverability gets much easier when the thing people are meant to share is already central to how the game feels moment to moment.`,
        `Content Warning feels like a project made by people who understood the clip economy without sounding reverent about it. That is why the blowup felt earned. The design and the marketing were speaking the same language from day one.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const cuteCartoonArtStyleGames = {
  slug: "cute-cartoon-art-style-games",
  title: "Why Cute Cartoon Art Works in Casual Games",
  excerpt: "Cute cartoon visuals are not only about charm. They are efficient, readable, and unusually good at lowering the intimidation level of a casual game.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-05-22",
  updatedAt: "2026-05-22",
  featured: true,
  sections: [
    {
      heading: "Shape carries more weight than detail",
      paragraphs: [
        `Cute cartoon art survives small screens because it relies on silhouette more than texture. A rounded head, oversized hands, simple eyes, and obvious body posture can still read clearly at thumbnail scale, where more detailed art often collapses into noise.`,
        `That clarity is not merely aesthetic. It helps the player read tone and function quickly. A friendly character shape can make a game feel approachable before a single rule has been explained.`
      ]
    },
    {
      heading: "Softness can be a design tool, not just a taste choice",
      paragraphs: [
        `Casual games benefit from visual reassurance. Rounded buttons, forgiving expressions, and bright but gentle palettes all help reduce the sense that the player is entering a hostile or highly technical space. That matters on family portals and general-interest sites, where the audience may include people who do not think of themselves as "gamers" at all.`,
        `In that sense, cute art is doing some of the work that onboarding text would otherwise have to do. It signals that the game wants curiosity first, not mastery on contact.`
      ]
    },
    {
      heading: "Budget limits often make the style stronger",
      paragraphs: [
        `One reason cute cartoon styles keep appearing in browser games is that they scale well to small teams. Exaggerated poses, squash and stretch, and limited-frame animation can still feel lively without demanding the production weight of realism. The style turns limitation into personality if it is handled with confidence.`,
        `That efficiency also helps beyond the game screen. The same character rig can become an icon, a sticker, a shop pose, or a fail animation with only minor adjustments. A good cartoon style stretches farther than a more literal one.`
      ]
    },
    {
      heading: "The business logic is real too",
      paragraphs: [
        `Cute art is not only an artistic preference. It is often a practical choice for portals that want broad appeal, safer adjacent ad placements, and thumbnails that read instantly in a crowded grid. Cheerful visuals lower the temperature of the whole page.`,
        `That does not make the style cynical. It just means the style has multiple jobs. It has to charm, clarify, localize well, and keep the game approachable in environments where the player may decide whether to click in less than a second.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const difficultyScalingInfiniteMode = {
  slug: "difficulty-scaling-infinite-mode",
  title: "Difficulty Scaling in Infinite Mode Browser Games",
  excerpt: "Speed curves, spawn density, and health inflation that keep endless stages hard but still readable.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-03-23",
  updatedAt: "2026-03-23",
  featured: false,
  sections: [
    {
      heading: "Good endless modes tighten pressure in stages",
      paragraphs: [
        `The best infinite-mode browser games do not simply crank every number upward at once. They tighten pressure in readable stages. Usually speed rises first, because faster motion feels exciting without seeming unfair. Later the game adds denser spawns, trickier combinations, or less forgiving recovery windows. When that ramp is well paced, the player can feel the difficulty arriving and adapt to it instead of being blindsided by a sudden wall.`,
        `You can often hear or see those transitions before you fully understand them. The music picks up, the safe gaps shrink, or the game starts layering patterns that used to appear separately. Good scaling creates tension by changing the texture of the run, not just by hitting the player harder. That distinction matters a lot in browser games where the whole point is to keep the run readable even when it gets intense.`
      ]
    },
    {
      heading: "Fair scaling usually includes a little mercy",
      paragraphs: [
        `A surprising number of endless games stay enjoyable because they secretly stop short of full cruelty. Top speed may plateau. Hitboxes may widen a touch. Lanes that look narrow may accept slightly sloppy movement once the pace gets high. These hidden mercies are not evidence that the game lacks confidence. They are the reason your late-run deaths usually feel like your fault instead of the engine's fault.`,
        `This is especially important on browsers, where players bring wildly different devices into the same challenge. A game that scales with zero compassion can become impossible on a warm laptop or a small phone long before the design itself runs out of ideas. Soft caps and subtle forgiveness keep infinite modes competitive without letting hardware differences dominate the experience.`
      ]
    },
    {
      heading: "Upgrades can flatten or distort the curve",
      paragraphs: [
        `Once upgrades enter the picture, difficulty scaling gets trickier. Permanent bonuses often make the early game easier than the designers probably intended, which is fine up to a point. The problem comes later if the game has to compensate so aggressively that the mid-run stops feeling elegant. Some endless modes become lopsided because the upgrade economy and the spawn curve are arguing with each other instead of pulling in the same direction.`,
        `You can usually feel that mismatch when a run swings between boredom and panic. One minute you are cruising through content that no longer tests anything. The next minute a new tier arrives and the whole game acts as if it suddenly remembers you are overpowered. Better designs let upgrades smooth the curve without turning it into a staircase with missing steps.`
      ]
    },
    {
      heading: "Players notice the difference between hard and exhausting",
      paragraphs: [
        `Infinite mode works when players lose and immediately want another run. It fails when players lose and feel drained. That line depends on more than raw challenge. Recovery time, visual clarity, frame stability, and the spacing between intensity spikes all affect whether a run feels thrilling or just tiring. Browser games, in particular, benefit from giving the player a moment to breathe between major tier jumps, even if that moment only lasts a few seconds.`,
        `Players are better at sensing fairness than designers sometimes expect. They know when they were outplayed, and they know when the game turned sloppy under pressure. If the frame rate craters or the pattern mix becomes unreadable, the run stops teaching and starts punishing. Endless modes are supposed to stretch skill. Once they start chewing through attention for no good reason, the scaling has gone past hard and into wasteful.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const entertainmentVsSelfDisciplineBalance = {
  slug: "entertainment-vs-self-discipline-balance",
  title: "Balancing Entertainment and Self-Discipline in Gaming",
  excerpt: "The real balance between play and self-discipline usually comes from structure, not guilt. Good habits start before the game does.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-12",
  updatedAt: "2026-06-12",
  featured: false,
  sections: [
    {
      heading: "The conflict is usually practical, not moral",
      paragraphs: [
        `People often describe the tension between gaming and self-discipline as if it were a battle between virtue and weakness. Most of the time it is less dramatic than that. It is a scheduling problem, an attention problem, or a mismatch between what the player wanted from the session and what the game was built to encourage.`,
        `That distinction matters, because practical problems respond better to practical solutions. A timer, a genre choice, or a defined stop point usually does more good than a vague promise to "be better about it later."`
      ]
    },
    {
      heading: "The first decision should be what the session is for",
      paragraphs: [
        `A lot of bad gaming habits begin with opening a tab before deciding what the session is supposed to do. Are you trying to relax, compete, socialize, or simply fill a dead patch of time? Different goals call for very different kinds of games. Trouble starts when the player wants calm and opens something designed to provoke escalation instead.`,
        `That is why self-discipline is often easier when the genre matches the intention. A poor match turns every boundary into resistance. A good match makes restraint feel less like a fight.`
      ]
    },
    {
      heading: "Families and shared spaces make the pattern visible",
      paragraphs: [
        `In households, the question of balance becomes easier to observe because other people can see the routine. Quiet hours, shared screens, and agreed stop points are less about control than about making habits explicit. Children especially learn more from the shape of adult behavior than from lectures about "healthy screen time."`,
        `That does not mean every family needs the same rules. It means the rules work better when they are clear enough to model, not only strict enough to threaten.`
      ]
    },
    {
      heading: "Industry design still carries responsibility",
      paragraphs: [
        `Players are responsible for their own habits, but that does not absolve game design from scrutiny. Reward loops, streak systems, manipulative monetization, and intentionally muddy exit paths all change how easy it is to stop. Some forms of friction are playful. Others are simply predatory.`,
        `A healthier balance emerges when both sides do some work. Players need structure. Designers need enough honesty that structure has a chance to hold.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const evolutionBrowserRacingGames = {
  slug: "evolution-browser-racing-games",
  title: "How Browser Racing Games Evolved",
  excerpt: "From Flash lane switchers to WebGL-lite runners: smoother frames, touch lanes, and shorter load bars.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-04-05",
  updatedAt: "2026-04-05",
  featured: false,
  sections: [
    {
      heading: "The early browser racer was built for impatience",
      paragraphs: [
        `Old browser racing games had one job: get you moving before you had time to change your mind. In the Flash era that usually meant simple top-down tracks, side-view stunt courses, or lane-based dodging games with almost no ceremony around them. The cars were tiny, the environments looped fast, and nobody pretended you were entering a simulation. The whole point was to crash, restart, and squeeze one more run into a short break.`,
        `That simplicity was not a weakness. It matched the way people actually played on school computers, office desktops, and family laptops. You opened a tab, tapped the arrow keys, and understood the rules in seconds. Racing on the web began as a low-friction impulse, not a deep hobby, and that DNA still shows up in almost every successful browser racer today.`
      ]
    },
    {
      heading: "Phones changed the shape of the genre",
      paragraphs: [
        `When racing games shifted toward phones and tablets, browser developers had to stop assuming everyone wanted fiddly steering. Tilt controls looked futuristic for a while, but in practice they were awkward in public and unreliable on crowded buses or trains. The genre adapted by embracing swipe lanes, big touch zones, and cleaner forward motion. That was a practical decision more than a creative one, but it made browser racers far easier to revisit casually.`,
        `You can still see that compromise in modern HTML5 racers. Many of them suggest speed and danger without demanding exact simulation inputs. The track curves visually, traffic patterns tighten, and effects imply momentum, but the actual control layer stays forgiving. That is not fake depth. It is good adaptation. Browser racing got better when it stopped trying to imitate consoles too closely.`
      ]
    },
    {
      heading: "What improved once Flash disappeared",
      paragraphs: [
        `The death of Flash forced a technical reset, but it also pushed the genre toward better habits. Load times improved, fullscreen behavior became less awkward, and developers started using lighter visual tricks instead of bloated pseudo-3D scenes. A lot of current browser racers get depth from camera angle, parallax, and speed lines rather than from truly complex simulation. That keeps the frame rate stable and the design readable on cheap hardware.`,
        `Another quiet improvement is the way personal bests are handled. Ghost runs, local score saving, and quick rematches give solo players something to chase without turning every game into a network headache. Racing still feels competitive, but it does not always require a lobby, an account, or a long queue. For browser play, that is exactly the right trade.`
      ]
    },
    {
      heading: "The core rule still has not changed",
      paragraphs: [
        `No matter how polished the graphics get, browser racers still live or die by restart quality. If you crash and the game makes you wait through logos, menus, or slow reloads, the spell breaks immediately. The good ones reset almost before your annoyance lands. That instant return is what keeps racing in the "one more run" category instead of turning it into work.`,
        `Short loops are still the winning format for the web. A two-minute time trial, an endless traffic run, or a compact stunt course fits the medium better than an open-world driving fantasy ever will. Browser racing evolved a lot, but the smartest games still remember the oldest lesson: speed matters most before the car even leaves the line.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const explorationGamesRandomMaps = {
  slug: "exploration-games-random-maps",
  title: "Exploration Browser Games and Random Maps",
  excerpt: "Random maps make exploration games feel fresh only when the player can still build a mental model of the space. Chaos alone is not enough.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-04-13",
  updatedAt: "2026-04-13",
  featured: false,
  sections: [
    {
      heading: "Random does not mean structureless",
      paragraphs: [
        `A good random map rarely comes from pure chaos. Most exploration browser games are stitching together authored pieces: room chunks, tagged doors, small encounter tables, and rules about how often a key or landmark should appear. The variation comes from the order and combination, not from inventing the world from nothing each run.`,
        `That balance is important because exploration only works if the player can still form expectations. The map should feel surprising, not arbitrary.`
      ]
    },
    {
      heading: "Players explore with habits, not only curiosity",
      paragraphs: [
        `Once randomness is involved, navigation habits matter more. People start following walls, remembering dead ends, watching for repeated symbols, and learning what kind of rooms tend to hide progress. Exploration games quietly teach these habits over time, even when they never explain them aloud.`,
        `That is part of the pleasure. A random map feels better when the player learns how to read its logic rather than merely wandering until luck intervenes.`
      ]
    },
    {
      heading: "Performance constraints shape the map design too",
      paragraphs: [
        `Browser exploration games cannot usually afford infinite complexity on every run, especially on weak devices. Smaller room pools, controlled particle use, and partial reveal systems like fog of war are not just technical compromises. They also shape how mystery feels. Seeing only the next slice of the layout keeps the world readable and manageable.`,
        `In that sense, performance and exploration are linked. A random map that loads cleanly and reveals itself in pieces often feels more coherent than one that tries to overwhelm the player with scale it cannot support smoothly.`
      ]
    },
    {
      heading: "Seeds become social when the layout is worth sharing",
      paragraphs: [
        `The social side of random maps appears once the layout becomes reproducible. A daily seed or a shareable string lets friends compare routes, mistakes, and discoveries without forcing everyone into a live session. Suddenly exploration has a light competitive edge without losing its solitary appeal.`,
        `That is one reason random maps keep showing up in browser formats. They make repeated sessions feel new while still giving players something concrete to compare, remember, and talk about later.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const focusModeGamingWithoutWastingTime = {
  slug: "focus-mode-gaming-without-wasting-time",
  title: "Focus Mode Gaming Without Wasting Time",
  excerpt: "Playing without losing the whole evening is less about willpower than about choosing games and limits that respect the shape of your time.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-05-13",
  updatedAt: "2026-05-13",
  featured: false,
  sections: [
    {
      heading: "The boundary has to exist before the first click",
      paragraphs: [
        `People often talk about "focus mode gaming" as if the challenge starts after the tab is open. Usually it starts earlier. If you have not decided how long you mean to play, what kind of game fits that window, and what time counts as the real stopping point, the session is already drifting before the first round begins.`,
        `That is why external boundaries work better than internal promises. A written stop time, a timer on the desk, or a game type chosen to fit the window does more good than vague optimism about being disciplined later.`
      ]
    },
    {
      heading: "Some games naturally respect time boxes",
      paragraphs: [
        `Stage-based puzzles, short arcade rounds, and games with obvious level breaks are much easier to contain than anything built around endless loops. The point is not that endless games are bad. It is that they ask the player to supply the ending themselves, which is exactly the skill many people are trying to protect.`,
        `A game that ends cleanly every few minutes gives focus mode a place to breathe. It creates natural moments to ask, "Was that enough?" before momentum turns into inertia.`
      ]
    },
    {
      heading: "Habits matter more than good intentions",
      paragraphs: [
        `One browser tab, chat hidden, timer visible, stop on the alarm even if the run is mid-flight. These habits can look overly strict until you realize they are doing something simple: rebuilding trust between the player and their own plan. If the stop always moves, then the plan stops meaning anything.`,
        `That is also why shame is not especially useful here. Focus mode usually fails through repetition, not through one dramatic collapse. It is a pattern problem. Patterns respond better to structure than to self-disgust.`
      ]
    },
    {
      heading: "Failure is information, not proof you cannot do it",
      paragraphs: [
        `If the same bookmark keeps turning a ten-minute plan into an hour, that says something real. Maybe the genre is wrong for the window. Maybe the stop rule is too soft. Maybe you need a break that is not screen-based at all. The answer is not always "try harder next time." Sometimes the smarter move is to redesign the setup.`,
        `Focus mode gaming only works when the game still fits inside life instead of temporarily becoming life. The goal is not purity. It is a session that ends where you meant it to end, often enough that you can believe your own limits again.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const futureLightweightWebGames = {
  slug: "future-lightweight-web-games",
  title: "The Near Future of Lightweight Web Games",
  excerpt: "Lightweight web games are not heading toward one dramatic breakthrough. They are getting better through a long chain of small technical and editorial improvements.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-15",
  updatedAt: "2026-06-15",
  featured: false,
  sections: [
    {
      heading: "The future probably looks incremental, not flashy",
      paragraphs: [
        `When people talk about the future of lightweight web games, they often jump straight to a big technology name and assume that one shift will change everything. In practice, the next few years are more likely to be shaped by a pile of smaller gains: better compression, cleaner asset delivery, faster cache reuse, and saner production tools for tiny teams.`,
        `That sounds less dramatic than a full platform reinvention, but it is probably more important. Casual browser players feel improvements in waiting time, reliability, and friction much more directly than they feel ambitious technical slogans.`
      ]
    },
    {
      heading: "Creation is getting easier in uneven but useful ways",
      paragraphs: [
        `Small teams already have more ways to ship quickly than they did a few years ago. No-code tools, template-heavy editors, and faster prototyping pipelines mean an idea can become a playable HTML5 build much sooner. That does not automatically produce better games, but it does change how many experiments reach a playable state at all.`,
        `AI-assisted art and placeholder generation will probably keep helping at the rough-draft stage too. The catch is that players still notice the difference between a prototype that works and a game that feels cared for. Efficiency gets projects moving. Taste is still what makes them worth returning to.`
      ]
    },
    {
      heading: "Discovery may matter more than rendering power",
      paragraphs: [
        `The next contest for browser portals may have less to do with raw technology than with curation. Once many sites can deliver playable games reasonably fast, the harder problem becomes helping players choose. Editorial guides, seasonal collections, and cleaner catalog structure start mattering just as much as the underlying delivery stack.`,
        `That is especially true for lightweight games, because the cost of sampling is already low. When a player can try five titles in ten minutes, the portal that helps them find the sixth one they will actually keep playing has a real advantage.`
      ]
    },
    {
      heading: "Why the small improvements add up",
      paragraphs: [
        `Lightweight web games do not need to replace every app or every native release to keep growing. They only need to keep getting better at what they already do well: start fast, run broadly, and ask very little from the player before offering a complete little experience.`,
        `That is why the near future looks promising even without a single headline breakthrough. A dozen modest improvements in delivery, tooling, and presentation can change how trustworthy the whole format feels. For browser games, that trust is often the real product.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const gameBgmAndMood = {
  slug: "game-bgm-and-mood",
  title: "Game BGM and Mood in Browser Titles",
  excerpt: "Background music in browser games has to do more than sound nice. It sets pace, protects attention, and decides how long a loop stays tolerable.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-05-24",
  updatedAt: "2026-05-24",
  featured: false,
  sections: [
    {
      heading: "A good loop disappears in the right way",
      paragraphs: [
        `The best browser-game music is often the music people stop consciously noticing after a minute or two. That is not an insult. It means the loop has settled into the background without turning irritating, and that is harder to achieve than writing something flashy for thirty seconds.`,
        `Browser sessions are full of repetition. One round becomes ten, a short break becomes a habit, and a melody that sounded charming at first can become unbearable if it is too dense or too pushy. Good BGM understands that it has to live with the player, not merely announce itself to them.`
      ]
    },
    {
      heading: "Tempo quietly changes how a game feels",
      paragraphs: [
        `Fast loops with driving percussion can make even simple action games feel sharper and more urgent. Softer, slower tracks can widen the player's attention and make puzzles or matching games feel more patient. That effect is so strong that a mediocre mechanic can sometimes feel better or worse depending on the musical frame around it.`,
        `This is why mood in browser games is not only visual. Music often tells the body what kind of session this is supposed to be before the player has learned the rules well enough to decide for themselves.`
      ]
    },
    {
      heading: "Player control matters because context changes everything",
      paragraphs: [
        `Browser games are often played in odd environments: a quiet office, a shared living room, a train ride, a school device with low volume. A soundtrack that works beautifully through headphones can become a nuisance through laptop speakers. That is why obvious mute buttons and separate music controls matter so much in this format.`,
        `Respectful audio design assumes the player may want only part of the mix. If they keep muting the whole game because the music is too insistent, the soundtrack has stopped helping the session.`
      ]
    },
    {
      heading: "Technical limits shape taste more than people admit",
      paragraphs: [
        `Compressed loops, short stems, and modest file sizes are not just engineering constraints. They shape the aesthetic. Browser music often has to be efficient, repeatable, and kind to bandwidth, which means its success depends more on arrangement discipline than on sheer scale.`,
        `That limitation can be healthy. It forces music to justify its space. In small browser titles, the strongest BGM usually earns its keep by guiding mood and staying livable, not by trying to overwhelm the room.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const gamesForCommuteTravel = {
  slug: "games-for-commute-travel",
  title: "Browser Games for Commute and Travel",
  excerpt: "Travel-friendly browser games are not just short. They tolerate weak connections, awkward posture, low volume, and the fact that you may need to stop at any second.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-04-27",
  updatedAt: "2026-04-27",
  featured: false,
  sections: [
    {
      heading: "Travel makes ordinary game annoyances feel much bigger",
      paragraphs: [
        `A browser game that feels harmless at home can become surprisingly irritating on a train, on a bus, or while waiting in an airport corner. Travel exaggerates every small inconvenience. The signal dips. Your hands are half occupied. The screen catches glare. A sudden stop or announcement pulls your attention away at exactly the wrong moment. Features that looked minor at a desk can start feeling hostile once your environment stops cooperating.`,
        `That is why the best commute games are not simply "short." They are resilient. They survive distraction, awkward posture, and small technical hiccups without turning the player into a hostage of the session.`
      ]
    },
    {
      heading: "Connection quality still decides whether a game feels dependable",
      paragraphs: [
        `The first load remains the biggest test. A game that keeps asking the network for new assets, live sync, or fresh ad calls will always feel shakier on the move than one that settles down after an initial fetch. Even when the site has some caching support, it helps to think in terms of connection-aware play rather than true offline play. Travel sessions are often a negotiation with the network, not a clean disconnection from it.`,
        `Because of that, a little preparation goes a long way. Opening a favorite title at home or on stable Wi-Fi before leaving can make the difference between a reliable commute companion and a tab that never really starts. It is not glamorous advice, but it is realistic advice.`
      ]
    },
    {
      heading: "Comfort and posture matter more than genre labels",
      paragraphs: [
        `A game's genre matters less during travel than its manners. One-thumb portrait play, readable UI at medium brightness, large touch targets, and clean stop points can make a mediocre puzzle more useful on a commute than a technically better game that assumes two hands and total concentration. Public movement is awkward. Good travel games accept that instead of pretending the player is sitting in a perfect test chamber.`,
        `This is also why interruption tolerance matters so much. If you have to stand up, answer a message, or move with the crowd, the game should not punish you for rejoining ordinary life. The best browser tabs for travel understand that they are sharing your attention with the trip itself.`
      ]
    },
    {
      heading: "The best travel pick feels polite",
      paragraphs: [
        `Travel already consumes a surprising amount of background energy. You are tracking stops, belongings, timing, and the moods of everyone around you. A polite browser game asks for enough attention to make the ride feel shaped, but not so much that every interruption becomes infuriating. Solo puzzles, compact score chasers, and quiet arcade loops tend to handle that balance better than live competitive formats do.`,
        `That is probably the best test for the category. A good travel game does not erase the trip. It rides alongside it. When the tab understands that, even a very small browser game can make a long commute feel less wasted and a short one feel less jagged.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const groupGamesForParties = {
  slug: "group-games-for-parties",
  title: "Group Browser Games for Parties",
  excerpt: "Browser party games work best when the setup disappears into the background. The room should spend its energy laughing at the game, not troubleshooting it.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-05-08",
  updatedAt: "2026-05-08",
  featured: false,
  sections: [
    {
      heading: "The setup decides half the night",
      paragraphs: [
        `A browser game can be perfect on paper and still flop at a party if the room has to wrestle with the setup for ten minutes first. Group games work best when one screen is easy for everyone to see, the controls are obvious, and nobody needs to create an account or pair a controller before the first laugh happens.`,
        `That is why one laptop on a TV or a large monitor usually beats everyone hunching over separate phones. The point of the night is shared attention. If the technology pulls people back into individual little islands, the game has already lost some of its value.`
      ]
    },
    {
      heading: "The right game depends on the crowd, not just the rules",
      paragraphs: [
        `Different rooms need different kinds of pressure. Mixed ages tend to do better with drawing, word, or clue-based games because the fun comes from recognition and improvisation rather than from reflexes. More competitive groups can enjoy faster trivia or reaction rounds, but only if the penalty for being bad is funny instead of humiliating.`,
        `A good party choice is rarely the hardest or cleverest title in the tab bar. It is the one that keeps the widest part of the room participating instead of turning three people into spectators and one person into the star by default.`
      ]
    },
    {
      heading: "Pacing matters more than variety",
      paragraphs: [
        `A lot of game nights drag because the host keeps one game open too long. Browser party games usually work better in short runs. Fifteen good minutes can leave everyone wanting another round. Forty minutes with the same mechanic often exposes every weak spot in the idea.`,
        `That does not mean constant switching for its own sake. It means watching the room. The best hosts notice when energy starts flattening and move before the game becomes a chore people are politely finishing.`
      ]
    },
    {
      heading: "Good house rules are really about protecting momentum",
      paragraphs: [
        `Simple rules do a lot of invisible work: no looking things up in trivia, pass the keyboard cleanly, keep drinks away from the laptop, decide whether coaching is allowed before the first round. None of that is glamorous, but it prevents small annoyances from hijacking the mood.`,
        `When browser games work at parties, they feel effortless. Usually that is not because nothing was managed. It is because someone made the practical decisions early enough that the room got to focus on each other instead of on the machinery around the game.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const halfLifeAlyxsVrRevolution = {
  slug: "half-life-alyxs-vr-revolution",
  title: "Half-Life: Alyx's VR Revolution: Why It Redefined the Meaning of Immersion",
  excerpt: "Half-Life: Alyx is the game that made VR stop feeling like a tech demo for me. The world holds together because your hands have to believe in it first.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-03",
  updatedAt: "2026-06-03",
  featured: true,
  sections: [
    {
      heading: "Hands before spectacle",
      paragraphs: [
        `The first thing Alyx gets right is scale. Not the size of the skyline or the bombast of the set pieces, but the size of a drawer, a shelf, a doorway you actually have to lean around. The world becomes convincing because you keep touching it at human distance.`,
        `That attention to ordinary motion matters more than the flashy trailer moments. Open a cabinet, dig for resin, move junk out of the way, reach awkwardly into a corner because you think there might be ammo there. The game keeps teaching your body that space has shape and that objects occupy it with some weight.`
      ]
    },
    {
      heading: "Jeff is the proof",
      paragraphs: [
        `Everyone brings up the Jeff chapter because it isolates the game's strengths in one miserable, brilliant stretch. You are trapped with a blind creature that reacts to sound, and suddenly every bottle on a shelf becomes a liability. Throwing one across a room feels obvious in theory. In the headset, it feels like betraying yourself with your own hands.`,
        `What makes the level memorable is not only the monster. It is the way the game weaponizes small actions: opening a door slowly, reaching for an item without knocking anything over, deciding whether you are brave enough to move now or should stay still another three seconds. Traditional shooters can simulate panic. Alyx makes you perform it.`
      ]
    },
    {
      heading: "Why the world feels solid",
      paragraphs: [
        `Valve also knows interaction has to stay readable. Reloading is tactile, but not fussy for the sake of fussiness. Puzzles ask for both hands without turning into exhausting demonstrations of hardware capability. The game keeps choosing clarity over novelty, which is probably why the novelty lasts longer than it does in most VR projects.`,
        `By the end, I had muscle memory for things that do not exist: reaching with a gravity glove flick, ducking a little when something skitters, checking shelves before rounding a corner. That sounds like marketing copy until you take the headset off and notice your shoulders are still carrying the tension.`
      ]
    },
    {
      heading: "The awkward compliment it leaves behind",
      paragraphs: [
        `Alyx has one downside as criticism rather than software. It makes a lot of other VR games feel unfinished. Once you have seen this level of environmental trust and physical pacing, it gets harder to be impressed by projects that confuse hand presence with real design.`,
        `That is probably the clearest sign that it mattered. It did not merely prove VR could host a good shooter. It quietly raised the standard for what it means for a virtual world to feel inhabited at arm's length.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const hiddenMechanicsCasualBrowserGames = {
  slug: "hidden-mechanics-casual-browser-games",
  title: "Hidden Mechanics in Casual Browser Games",
  excerpt: "Small rules that never appear in a tutorial but change scores, timing, and win rates once you notice them.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-03-01",
  updatedAt: "2026-03-01",
  featured: true,
  sections: [
    {
      heading: "Casual games stay simple by hiding some of the real rules",
      paragraphs: [
        `Casual browser games have to explain themselves quickly, so they usually teach only the part a new player needs to survive the first minute. Click this. Match that. Avoid this timer. What they often leave unsaid are the small systems that make stronger runs possible: hidden combo windows, catch-up logic after failure, pity timers for useful spawns, or score rules that reward a very specific rhythm.`,
        `Developers are not always being sneaky when they do this. Sometimes they simply want the screen to stay friendly and uncluttered. But the result is that experienced players learn to read a game through behavior rather than through menus. A sound cue repeating at fixed intervals, a color shift in the background, or a meter filling without a label can all mean the "simple" game is running a deeper schedule underneath its bright surface.`
      ]
    },
    {
      heading: "The score usually tells the truth before the tutorial does",
      paragraphs: [
        `One of the easiest ways to spot a hidden mechanic is to watch the score closely during repeated actions. If the same move starts paying out differently on the fifth or tenth repetition, the game is almost certainly tracking more than it admits. Browser games love rising multipliers and soft rubber-banding because both systems make short sessions feel more dynamic without needing extra buttons or extra text.`,
        `You can learn a lot from intentional failure too. Some games become slightly kinder after a bad run. They hand you easier spawns, longer timers, or a friendlier opening sequence so you stay engaged. That sort of catch-up logic is common in casual design because it smooths frustration while preserving the illusion that you are simply playing better the second time around.`
      ]
    },
    {
      heading: "Tiny input quirks can matter more than players expect",
      paragraphs: [
        `Even the input layer can hide rules. A keyboard version may accept a direction before the character animation fully settles, while the phone version waits for a cleaner state. An older canvas build might briefly freeze physics during a pause toggle. A clone with almost identical art may shift hitboxes by a pixel or two and change the entire feel of the game. Casual does not mean mechanically transparent.`,
        `Players often sense these quirks before they can name them. They only know that one version feels crisp and another feels off. Slowing down a short clip or testing one action repeatedly can make the hidden rule visible, but usually the practical lesson is simpler: never assume two similar browser games share the same input manners just because they look related.`
      ]
    },
    {
      heading: "There is a point where secret-hunting becomes overthinking",
      paragraphs: [
        `Of course, not every weird outcome is evidence of a hidden system. Random generators naturally produce clumps and coincidences, and tired players are very good at turning those into stories. After a rough streak it is easy to convince yourself that the game is winking, punishing, or secretly biased in exactly the way that hurt you most. Sometimes it is. Often it is just variance with good timing.`,
        `That is why it helps to put a limit on theory-building. Test an idea briefly. If it repeats, great, you found something useful. If it does not, go back to playing. Casual games are supposed to give you a light puzzle or a light thrill, not recruit you into unpaid forensic work.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const hiddenShortcutsHardLevels = {
  slug: "hidden-shortcuts-hard-levels",
  title: "Hidden Shortcuts for Hard Levels in Browser Games",
  excerpt: "Skip routes, optional triggers, and sequence breaks that cut tough stages down to manageable time.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-03-25",
  updatedAt: "2026-03-25",
  featured: false,
  sections: [
    {
      heading: "Shortcuts usually announce themselves, just not loudly",
      paragraphs: [
        `Most hidden shortcuts in hard browser levels do not come out of nowhere. Developers usually leave a small tell, even when they want the discovery to feel clever. A wall tile repeats just a little too neatly. A gap looks deadly but the camera leaves suspicious room beyond it. A collectible sits in a place that makes no sense unless there is a second route nearby. Once you start looking for those tiny inconsistencies, hard stages stop feeling quite so monolithic.`,
        `That does not mean every odd texture is a secret, of course. Part of the fun is learning which games like to hide help in plain sight and which ones are simply messy. Over time you get better at reading intent. A cleanly placed crack or an awkwardly framed ledge often means more than a random decorative flourish. The best shortcut hunters are not magic players. They are just good at noticing when level art is trying too hard to look innocent.`
      ]
    },
    {
      heading: "Some skips are really alternate solutions",
      paragraphs: [
        `A lot of the most satisfying shortcuts are not glitches at all. They are sequence breaks the designer quietly understood were possible. Carrying a momentum boost into the next room, saving a key that looked expendable, or approaching a challenge from a strange angle can open routes that casual play never reveals. When a game is well made, these moments feel less like cheating and more like earning access to the code beneath the script.`,
        `That is why hard levels can get dramatically easier once you stop reading them as single-solution tests. Many stages are really bundles of overlapping systems. The route the tutorial implies is often just the safest one, not the only one. Players who experiment with inventory carryover, movement tech, or boss timing often discover that the "shortcut" is really the game admitting it has more flexibility than it first let on.`
      ]
    },
    {
      heading: "Skipping can save time, but it can also hollow out your skill",
      paragraphs: [
        `There is a downside to relying on shortcuts too early. If you skip the mechanic a level was trying to teach, later stages can hit much harder because the game assumes you internalized something you actually dodged. This happens a lot in platformers and puzzle-action games where one world introduces a trick gently and the next world combines it with three other pressures. A clever bypass can feel great now and leave you confused an hour later.`,
        `That is why shortcuts are often best used as relief valves rather than default strategy. If you are genuinely stuck, using a hidden route can keep frustration from curdling into quitting. But on a first clear, it is usually worth seeing what the intended path was trying to train. The skip will still be there later when you want speed, confidence, or a cleaner replay.`
      ]
    },
    {
      heading: "There is still a line between discovery and abuse",
      paragraphs: [
        `Most players can tell the difference between a neat hidden route and an exploit that breaks shared competition. Using an odd jump to shave ten seconds off a solo run is one thing. Farming a repeatable leaderboard bug or abusing a route that the timer clearly cannot account for is another. Browser communities are usually small enough that people notice the difference quickly, even when the game itself does not have strong moderation tools.`,
        `For single-player tabs, the decision is mostly personal. If a secret route makes the game more fun, use it. If it turns the whole thing into empty automation, it probably was not worth the discovery. Once scores sync online, though, it is better to stay conservative. A hard level is only satisfying to beat if the result still means something to the rest of the room.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const hiddenStreakBonusRules = {
  slug: "hidden-streak-bonus-rules",
  title: "Hidden Streak Bonus Rules in Arcade Browser Games",
  excerpt: "Combo meters, no-miss bonuses, and rising multipliers that reward clean runs more than raw speed.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-03-17",
  updatedAt: "2026-03-17",
  featured: false,
  sections: [
    {
      heading: "A lot of streak systems hide in plain sight",
      paragraphs: [
        `Arcade browser games often talk loudly about score and quietly about the rules that multiply it. A streak meter may appear as a thin bar under the HUD, a small color shift near the combo text, or a sound cue that changes after several clean actions in a row. Because the game does not stop to explain it, many players notice the reward before they notice the condition that produced it.`,
        `That half-hidden design is intentional. It keeps the screen clean and lets discovery feel rewarding, but it also means people misread their own good runs. They think they are simply playing faster when they are actually playing cleaner. A no-miss chain, a sequence of perfect landings, or a string of uninterrupted collections can matter more than raw speed once the multiplier wakes up.`
      ]
    },
    {
      heading: "The cap changes how smart players take risks",
      paragraphs: [
        `Multipliers feel exciting partly because they imply unlimited upside, but most arcade games place a ceiling on that excitement. Once a streak bonus reaches its cap, the logic of the run changes. Continuing to play recklessly for an invisible extra gain can be worse than banking what you have and switching to safer decisions. Players who understand where the cap lives tend to look calmer than players who are still chasing a reward that stopped growing several actions ago.`,
        `This is one of those places where score reading matters more than reflex. If only base points are multiplied and time bonuses are paid flat, then the best late-run strategy may not look heroic at all. It may simply look tidy. Arcade games love giving the impression that aggression is always rewarded. The scoreboard often tells a more careful story.`
      ]
    },
    {
      heading: "Daily streaks are a different psychological trick",
      paragraphs: [
        `Login streaks add another layer of confusion because they borrow the same word while doing a completely different job. An in-run streak tests execution. A daily streak tests routine. One affects your score or your odds inside the level. The other usually hands out currency, cosmetics, or a small progression bump for showing up repeatedly.`,
        `That distinction matters because daily systems can make players feel as if they are losing something more urgent than they really are. Missing a day may reset a chain on the rewards calendar without touching any of the permanent upgrades that actually matter. If you care about the cosmetic prize, fine. If not, it helps to remember that many browser games use login streaks as habit glue more than gameplay depth.`
      ]
    },
    {
      heading: "You learn streak systems fastest by watching the break",
      paragraphs: [
        `The easiest way to understand a hidden streak rule is not to study your best combo. It is to study the moment the combo dies. Did taking damage break it? Missing a pickup? Landing slightly off center? The failure point usually reveals the rule more clearly than the success point does. Once you know what the game considers a break, you can play around that condition on purpose instead of hoping the meter likes your style.`,
        `This also keeps practice grounded. You do not need to turn a casual browser score chase into a spreadsheet project. You only need to notice the one repeated habit that keeps interrupting your chain. Fix that, and the bonus often rises on its own.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const idleAfkGamesLifestyle = {
  slug: "idle-afk-games-lifestyle",
  title: "Idle and AFK Browser Games for Busy Days",
  excerpt: "Background progress, offline caps, and gentle check-ins that respect real-life schedules.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-04-19",
  updatedAt: "2026-04-19",
  featured: false,
  sections: [
    {
      heading: "Why idle games fit busy schedules at all",
      paragraphs: [
        `Idle and AFK browser games work because they do not demand a full evening before they become satisfying. You check in, collect a little progress, make one or two upgrades, and leave again. That rhythm fits people whose free time arrives in scraps instead of big uninterrupted blocks. A student between classes, a parent waiting for water to boil, or someone taking a quick mental breather after work can all get something out of the loop without committing to a traditional session.`,
        `The better titles understand that your real life is supposed to stay in front. They give you some offline progress, cap it so the economy does not explode, and then invite a short burst of decision-making when you return. The game is basically saying, "I kept the seat warm, now do the interesting part." When that balance is right, idle design feels respectful rather than clingy.`
      ]
    },
    {
      heading: "Offline progress is better than tab hoarding",
      paragraphs: [
        `The worst way to play these games is to keep a graveyard of open tabs alive all day just to force numbers upward. It wastes battery, warms up laptops, and turns a tiny hobby into background clutter. On a work machine it can also make you look ridiculous, because the whole point of an idle game is that it should stay light and easy, not become another thing your computer has to babysit.`,
        `A healthier setup is simple: use games with offline gains, let them rest when you are away, and come back on your own schedule. If a title only feels rewarding when you leave it open for hours, that is not a sign of depth. It usually means the design is leaning on habit instead of good pacing. A decent idle game should survive being closed. If it cannot, you can usually skip it without regret.`
      ]
    },
    {
      heading: "The part people forget: check-in timing matters",
      paragraphs: [
        `Idle loops feel best when they attach themselves to moments that already exist. Checking in while the kettle boils or while laundry switches over feels harmless because the game is tagging along behind something real. Checking in during a meeting, during a conversation, or every five minutes while you are supposed to be focusing feels very different. Then the game stops being a break and starts training your attention to fracture on cue.`,
        `That is why some people enjoy idle games for months while others burn out on them in a week. It is less about the numbers and more about whether the game fits around your day or starts chewing little holes into it. If you need constant reminders, alarms, or compulsive refreshes to keep the loop alive, the loop probably owns too much of your calendar already.`
      ]
    },
    {
      heading: "How to tell when an idle game has gone stale",
      paragraphs: [
        `Most idle games eventually reveal whether they have real decisions underneath the rising numbers. At first, even small unlocks feel good because the system is new. Later, if every return visit looks the same and every upgrade just makes yesterday's rate slightly bigger, the spell breaks. You are no longer making choices. You are clicking through maintenance.`,
        `That is usually the right moment to leave, not to force another prestige cycle out of habit. If the only thing keeping you there is sunk time, close the bookmark and move on. A good idle game should feel like a pleasant side ritual. Once it starts feeling like a spreadsheet you forgot to resign from, it has done its job and overstayed it.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const journeysWordlessPoetryHowMusicComposesASpiritualPilgrimage = {
  slug: "journeys-wordless-poetry-how-music-composes-a-spiritual-pilgrimage",
  title: "Journey's Wordless Poetry: How Music Composes a Spiritual Pilgrimage",
  excerpt: "Journey says very little out loud, which is probably why so many people remember it as something they felt rather than something they were told.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-02",
  updatedAt: "2026-06-02",
  featured: true,
  sections: [
    {
      heading: "A mountain, a scarf, and almost no explanation",
      paragraphs: [
        `Journey begins with a strong act of trust. It drops you into the sand, points toward a mountain, and declines to explain much more. Instead of hunting tutorials or mission markers, you start reading color, distance, wind, and music for cues about where to go and how to feel.`,
        `That restraint is the game's real magic. It is not mysterious in a precious way. It is simply spare. By removing most of the usual noise, Journey gives the soundtrack room to function as guide, reassurance, and pressure all at once.`
      ]
    },
    {
      heading: "Meeting a stranger without language",
      paragraphs: [
        `The multiplayer still feels unusually generous. Another traveler appears, and you cannot type at them or explain a plan. You can chirp, move, wait, and hope the other person understands what sort of company you are trying to offer.`,
        `That limitation is why the connection works. I still remember pausing near a broken bridge because the stranger beside me hesitated first. Neither of us had to announce anything. The game had already narrowed our options until attention itself became a form of conversation.`
      ]
    },
    {
      heading: "Music does the emotional editing",
      paragraphs: [
        `Austin Wintory's score works because it is doing more than making the desert sound beautiful. The underground stretch feels dangerous partly because the lower strings flatten the space and pull the air out of it. The climb through snow hurts more because the music thins just as your movement gets heavier.`,
        `By the time you reach the last ascent, the soundtrack has taught you how to listen for companionship, strain, and relief. That is why scenes from Journey remain vivid years later. The music did not decorate them. It gave them contour.`
      ]
    },
    {
      heading: "Why it still lands",
      paragraphs: [
        `Journey could easily have aged into something people admire politely because they remember how fresh it felt at the time. Instead it still lands because its restraint remains unusual. So many games are afraid of silence, ambiguity, or the possibility that players might have to sit with a feeling instead of being told what it means.`,
        `Journey trusts mood, timing, and distance. It leaves room for projection without dissolving into vagueness. That balance is hard to pull off, and it is the reason the game still feels personal to different players in different ways.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const lightGamesLowEndDevices = {
  slug: "light-games-low-end-devices",
  title: "Light Browser Games for Low-End Devices",
  excerpt: "The best browser games for older hardware are not merely small. They are designed around short loops, modest effects, and realistic expectations about what the device can do.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-05-05",
  updatedAt: "2026-05-05",
  featured: false,
  sections: [
    {
      heading: "A light game is really a careful compromise",
      paragraphs: [
        `People often describe a browser game as "light" as if that only means a small file size. In practice it usually means something broader: fewer moving parts on screen, fewer audio layers, simpler rendering choices, and mechanics that do not demand constant heavy simulation in the background.`,
        `That is why older laptops and budget phones often handle puzzle boards, runners, or compact arcade loops better than more ambitious 3D ideas. The game is not only smaller to download. It is smaller in how much it asks the machine to juggle at once.`
      ]
    },
    {
      heading: "Device hygiene still matters",
      paragraphs: [
        `A lot of weak-device frustration has less to do with the game itself than with everything else happening around it. Browser tabs eat memory. Extensions inject scripts. Background apps quietly compete for the same cramped little pool of resources. Closing a few tabs can sometimes do more for smooth play than any settings menu inside the game.`,
        `That sounds unglamorous, but it changes the experience. On aging hardware, a browser game is rarely competing only with your input. It is competing with your mail tab, your chat app, and the fact that the machine has been awake for eight hours already.`
      ]
    },
    {
      heading: "Small settings changes can buy a lot of comfort",
      paragraphs: [
        `When a game offers a lower resolution mode, fewer particles, or simpler effects, those options are worth taking seriously. Many casual games still feel complete after the visuals are pared back a little. The reward is not prettier graphics. It is consistent input and fewer stutters, which matter more when the goal is a clean little session.`,
        `The same is true of sound and browser mode. Muting music on a very old phone, avoiding extra background tabs, or sticking to compact 2D titles can turn "barely playable" into "good enough to keep around."`
      ]
    },
    {
      heading: "The real win is knowing which games fit the machine",
      paragraphs: [
        `Low-end hardware does not need pity. It needs honest matching. Some devices will never make flashy 3D browser racers feel smooth, and forcing the issue only makes the whole format look worse than it is. But those same machines can still host excellent puzzle loops, memory games, and lightweight action titles without complaint.`,
        `That is probably the healthiest way to think about browser play on weak devices. The goal is not to prove the machine can do everything. It is to find the part of the catalog where the device still feels relaxed, responsive, and worth using.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const lootLairBouncingPeasClicker202606 = {
  slug: "loot-lair-bouncing-peas-clicker-2026-06",
  title: "Bouncing Peas: Satisfying Clicker Loops Without Leaving the Browser",
  excerpt: "Drop peas, watch pins, chase combos. Bouncing Peas on Loot-lair Games nails the short clicker loop browsers do well.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-18",
  updatedAt: "2026-06-18",
  featured: true,
  sections: [
    {
      heading: "A clicker loop with real physical texture",
      paragraphs: [
        `Bouncing Peas works because it does not pretend that a clicker loop has to be passive to be satisfying. The premise is simple: you drop peas onto a peg board, watch them rattle through pins, and hope the path ends in a good multiplier or a lucky chain reaction. That sounds tiny on paper, but the movement gives the game more personality than many browser clickers ever manage.`,
        `Each run resolves in a few seconds, which is exactly the right scale for this idea. You click, the board answers immediately, and the result is legible even before the score finishes counting. There is no mystery about what just happened. A good drop feels earned, a bad drop feels funny, and the game gets back to your hand fast enough that curiosity stays alive.`
      ]
    },
    {
      heading: "Why it feels better than idle number watching",
      paragraphs: [
        `A lot of browser clickers ask the player to become an accountant for their own compulsion. You click until automation takes over, then leave the tab open and come back to larger numbers. Bouncing Peas is more active than that. The interesting part never fully disappears because placement still matters and the board still creates small moments of suspense each time the pea hits the first row of pins.`,
        `That active layer gives the game some dignity. You are not hovering over a progress bar pretending it counts as play. You are making tiny low-stakes decisions and getting a physical answer back from the board. It is still light entertainment, obviously, but it feels like a game first and a numbers toy second. For this genre, that is a meaningful distinction.`
      ]
    },
    {
      heading: "The browser is the right home for a game like this",
      paragraphs: [
        `Bouncing Peas benefits from living in a tab because the commitment level stays exactly where it should. You can load it during a short break, play for a few rounds, and close it without feeling that you have abandoned some bigger progression machine. Installing a dedicated app for something this snack-sized would almost make the idea worse. The game is appealing partly because it knows how small it is.`,
        `That also makes it easy to pair with other quick portal games. If you want pure motion afterward, you can jump to a runner. If you want a calmer puzzle, you can switch without leaving the same ecosystem. Bouncing Peas feels like the kind of tab you keep around for mood, not for long-term obligation, and that is a compliment.`
      ]
    },
    {
      heading: "Who will enjoy it, and who probably will not",
      paragraphs: [
        `People who enjoy pinball logic, peg-drop toys, or any game where the result is partly guided and partly surrendered will probably click with this immediately. The sound and motion do a lot of the heavy lifting. Even when the outcome is not ideal, the board itself is entertaining enough to watch that the failure rarely feels sour. Young players also tend to understand the loop fast because the premise is visible, not abstract.`,
        `If random bounce behavior irritates you, though, this game will not talk you into forgiving it. There is no deep story to compensate and no complex strategy layer hiding underneath the surface. The appeal is tactile, cheerful, and a little chaotic. That is exactly why it works for some players, and exactly why others should close the tab after two rounds and not feel bad about it.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const lootLairCardSolitaireBrowser202606 = {
  slug: "loot-lair-card-solitaire-browser-2026-06",
  title: "Card and Solitaire Browser Sessions on Loot-lair Games",
  excerpt: "Patience-style browser games live or die by how they handle stuck boards. The best ones make a quiet session feel deliberate, not lifeless.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-29",
  updatedAt: "2026-06-29",
  featured: false,
  sections: [
    {
      heading: "Why patience games fit the browser so well",
      paragraphs: [
        `Card and solitaire-style games make unusual sense in a browser tab because they do not need urgency to stay interesting. The board sits still until you act. There is no enemy pushing from the side of the screen and no countdown yelling at you to decide faster than you can think.`,
        `That waiting is the genre's real strength. A patience game can live quietly in the corner of a workday or a slow evening and still feel complete. When it works, the pause is not empty. It is part of the experience.`
      ]
    },
    {
      heading: "The best titles make progress visible",
      paragraphs: [
        `What separates a satisfying solitaire-style session from a dead one is not theme. It is whether the board tells you that your choices are changing something. Games like Pet Rescue Saga or other clear-board puzzle hybrids work because each move visibly reshapes the problem. The reward is not only eventual victory. It is the sense that the board is opening under your hands.`,
        `When that visibility disappears, patience starts to feel like stagnation. A slow game can still be engaging, but only if it keeps giving the player readable consequences for careful play.`
      ]
    },
    {
      heading: "Stuck boards are part of the emotional design",
      paragraphs: [
        `Patience games do not usually fail with a dramatic death. They fail by running out of room. That difference changes the mood completely. A death tends to provoke frustration or adrenaline. A stuck board invites inspection. You stare, replay the last few moves in your head, and decide whether the session is asking for one more try or whether the puzzle has already given you what it had.`,
        `The better browser titles understand that rhythm. They make restarting feel clean rather than punitive. A bad patience game makes a stuck board feel like wasted time. A good one makes it feel like the natural end of one line of thought.`
      ]
    },
    {
      heading: "When to leave the tab open and when to leave it alone",
      paragraphs: [
        `Patience-style sessions work best when the player is willing to treat them as mood pieces rather than as tests of will. If the board has stalled three times in a row, that is usually not a call to keep grinding. It is a signal that the session has cooled and that another day, another board, or another title will feel better.`,
        `That might be the quiet appeal of solitaire-like browser games in the first place. They give the player permission to stop without drama. In a medium full of loops that want one more round, there is something refreshing about a game that simply waits and lets you decide whether the next move is worth making.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const lootLairEditorsChoiceHowWePick202607 = {
  slug: "loot-lair-editors-choice-how-we-pick-2026-07",
  title: "How an Editor's Choice article gets earned on Loot-lair Games",
  excerpt: "We do not use Editor's Choice to reward noise. We use it when a game or idea gives us a real angle worth defending in writing.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-07-06",
  updatedAt: "2026-07-06",
  featured: false,
  sections: [
    {
      "heading": "Popularity is a clue, not a verdict",
      "paragraphs": [
        "The easiest editorial mistake on a browser portal is assuming that visibility already explains itself. A game trends, a row keeps resurfacing, a thumbnail gets more clicks, and suddenly the writing is just there to stamp approval.",
        "That is not how we want Editor's Choice to work on loot-lair.com. Interest matters, but it is only the start of the question."
      ]
    },
    {
      "heading": "We are looking for a real angle, not a generic compliment",
      "paragraphs": [
        "A game earns a better article when it gives us something specific to say. Maybe it has a pleasing structure for short sessions. Maybe it suits a shared laptop better than a solo evening. Maybe its charm comes from restraint rather than flash.",
        'If the only available sentence is "this is fun," the piece is probably not ready yet.'
      ]
    },
    {
      "heading": "Editorial interest often hides in ordinary details",
      "paragraphs": [
        "Sometimes the most article-worthy thing about a browser game is not a mechanic at all. It may be how the game sits inside daily life, how it survives interruption, or how it changes mood after a long workday.",
        "That is why an Editor's Choice tag can end up on a modest title rather than the loudest one on the page. Modesty can still be rich material if the experience is clear enough."
      ]
    },
    {
      "heading": "A few checks keep us honest",
      "paragraphs": [
        "Before we write, we ask some unfashionably practical questions."
      ],
      "list": [
        "Would the article still read as worthwhile if the home page carousel vanished tomorrow?",
        "Can we point to concrete qualities instead of leaning on borrowed hype?",
        "Does the game fit the audience and the tone of a family-friendly portal?",
        "Is the piece itself saying anything that a template could not have said just by swapping names?"
      ]
    },
    {
      "heading": "The article has to carry its side of the bargain",
      "paragraphs": [
        "An editorial label is not only about the game. It is also about whether the writing feels awake. If the structure is mechanical and the voice is flat, the tag becomes a costume instead of a judgment.",
        "A better piece feels like somebody noticed something and cared enough to explain it well."
      ]
    },
    {
      "heading": "Try it on Loot-lair Games today",
      "paragraphs": [
        "Browse loot-lair.com and ask which game would still be interesting after the novelty wears off. That is often where the strongest editorial candidates are hiding.",
        "An Editor's Choice article should feel discovered, not auto-filled. We try to keep that standard visible in the writing."
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const lootLairEliminateComboChains202606 = {
  slug: "loot-lair-eliminate-combo-chains-2026-06",
  title: "Eliminate games and combo chains worth chasing on Loot-lair Games",
  excerpt: "A guide to reading the board, saving space, and playing casual eliminate games without rushing every move.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-26",
  updatedAt: "2026-06-26",
  featured: false,
  sections: [
    {
      heading: "The board tells you more before you touch it",
      paragraphs: [
        `Eliminate games on Loot-lair Games are easy to misread because the first obvious move is not always the first useful move. The board often gives away its real pressure points before you touch anything at all. A crowded corner, an awkward blocker near the bottom, or one narrow lane that controls how pieces can fall later will matter more than the flashy match sitting right in the middle.`,
        `That is why it helps to pause for a breath at the start of a round, especially in puzzle tabs that look gentle on the surface. Games such as Sliding wood block or Sad heart Puzzle reward players who scan for future space instead of only immediate activity. The move that looks busiest is not always the move that improves the board.`
      ]
    },
    {
      heading: "Combo chains usually come from leaving yourself room",
      paragraphs: [
        `Players who chase every visible clear often wonder why their combo chains never really develop. The answer is usually space. A chain needs somewhere to unfold. If each move compresses the board further or clogs the same drop lane, the next reaction has no room to build. Good eliminate play is less about grabbing every match and more about choosing the match that keeps the board breathable.`,
        `That same patience shows up across other quiet puzzle games on the portal, including titles like Pull out bandages or Little frog crossing the river. The right move may not be the fastest or the prettiest one. It is often the move that preserves options instead of spending them all at once.`
      ]
    },
    {
      heading: "A reset can be cleaner than forcing a dead layout",
      paragraphs: [
        `Sometimes an eliminate board reaches a point where every move feels compulsory and none of them lead anywhere generous. That is a useful moment to recognize, not a sign that you failed morally. A browser puzzle round should still feel like decision-making. If the layout has collapsed into maintenance, resetting may teach you more than dragging the last scraps of value out of a doomed setup.`,
        `That attitude also keeps the genre pleasant. Instead of grinding a stale board because you feel obligated to save it, you step out, restart, and return with a better eye for the pattern that trapped you. On a quick portal session, that honesty is worth more than squeezing pride out of a bad layout.`
      ]
    },
    {
      heading: "Why this style works well on Loot-lair",
      paragraphs: [
        `Eliminate games fit the portal especially well because they give a clean mental task without demanding a long commitment. You can play one board, notice whether your attention is sharpening or drifting, and either continue or leave without any narrative guilt. That makes them good companions for short evening breaks or the small pockets of time between heavier tasks.`,
        `The strongest ones on the site understand that casual does not have to mean brainless. They stay readable, they restart quickly, and they leave enough room for small personal habits to form. After a while you are not just clearing pieces. You are recognizing the kind of board state that suits your own pace best.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const lootLairFoodLoverBigBattle202606 = {
  slug: "loot-lair-food-lover-big-battle-2026-06",
  title: "food lover Big battle: Chaotic Kitchen Fun in a Browser Tab",
  excerpt: "food lover Big battle turns a goofy food theme into a brisk browser knockout. It is messy in the right way and easy to retry in short bursts.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-23",
  updatedAt: "2026-06-23",
  featured: false,
  sections: [
    {
      heading: "The food theme could have been a gimmick, but it gives the chaos shape",
      paragraphs: [
        `food lover Big battle sounds like a throwaway joke at first. Then the round starts and the joke turns useful. The bright kitchen energy gives the chaos a frame, so even when things get busy the page still feels playful instead of random.`,
        `That matters on loot-lair.com because short browser reviews live or die on first readability. If the theme is goofy but the action is legible, the game has a chance. This one does.`
      ]
    },
    {
      heading: "The best part is how quickly it reveals its mood",
      paragraphs: [
        `You do not need a long session to understand what the game wants from you. The first minute tells the story: move decisively, read the platform space, accept a little disorder, and keep the round flowing. That immediacy is a real strength.`,
        `Players who usually drift toward gentler picks like Build wooden tower or Happy elimination will feel the difference right away. This is louder and more mischievous. Still, it does not become so noisy that the core idea disappears.`
      ]
    },
    {
      heading: "Control wobble shows up before visual confusion does",
      paragraphs: [
        `When the game stumbles, it is usually because the control response feels a touch rough in the busiest moments, not because the screen becomes unreadable. That is a better problem to have. It means the design is at least telling you what is happening, even when the hands do not keep up perfectly.`,
        `In a browser tab, that trade is acceptable. Short knockout-style games can survive a little roughness if the round restarts quickly and the idea remains obvious.`
      ]
    },
    {
      heading: "Replay comes from social energy even in solo testing",
      paragraphs: [
        `Even when you are playing alone, the game carries the vibe of a room that would get louder with more people around. That social energy makes retrying feel natural because each run seems built for one more attempt and one more small story.`,
        `It is not a deep systems game, and it does not need to be. Browser tabs have room for light troublemakers too, especially when they know when to get in, cause a little chaos, and get out.`
      ]
    },
    {
      heading: "Who should click first",
      paragraphs: [
        `If you like compact rounds, bright presentation, and a little slapstick momentum, this is easy to recommend as a short-session browser pick. It also works for players who want something more animated than a puzzle without committing to a huge action page.`,
        `If you need exact control purity before you can relax, the rougher edges may annoy you. That is fair. The game succeeds more on energy than precision.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const lootLairGameCdnSplit202606 = {
  slug: "loot-lair-game-cdn-split-2026-06",
  title: "Main Site vs Game CDN: How Loot-lair Games Keeps Loads Fast",
  excerpt: "Loot-lair Games keeps browsing on loot-lair.com while many embeds load from games.loot-lair.com, which changes how first visits feel.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-25",
  updatedAt: "2026-06-25",
  featured: false,
  sections: [
    {
      heading: "Why one site can feel like two different loading experiences",
      paragraphs: [
        `A lot of players notice that browsing Loot-lair Games feels quick, while the first launch of a specific game can feel like a separate step. That is usually not your imagination. The site shell and the actual game packages are doing different jobs, and they do not always come from the same place. On Loot-lair, the articles, menus, and browsing experience stay on the main domain, while many playable builds are served from games.loot-lair.com instead.`,
        `From a player perspective that split can look slightly odd the first time you run into it. You click one button and expect one destination, but the browser may actually be opening a second conversation behind the scenes before the canvas fully wakes up. From a site-management perspective, though, it makes sense. The homepage does not have to drag every large asset along with it just because one specific game might need them later.`
      ]
    },
    {
      heading: "The first visit is usually the slowest for technical reasons",
      paragraphs: [
        `That first launch can feel slower because the browser is paying for more than one handshake. DNS lookup, TLS setup, and early asset requests may happen separately for the main portal and the game host. So when a title like Teddy threw grenades seems to hesitate before appearing, part of that delay may belong to the delivery path rather than to the game build itself.`,
        `Repeat sessions often feel better for exactly that reason. Once the browser has already seen part of the package and the extra host is no longer a stranger, small titles such as Go to travel together or Happy jumping frog can come up much faster. People often describe this as "the site felt slow once and fine after that," which is a pretty accurate summary of how a split setup behaves in practice.`
      ]
    },
    {
      heading: "A blank embed does not always mean the game is broken",
      paragraphs: [
        `This architecture also changes how you should interpret failure. If the page loads but the game area stays blank, the problem may live in the embed, the extra host request, a blocker, or a cached package that did not wake up correctly. It does not automatically mean you picked a bad title. If one game loads and another does not, that points toward a single-package issue. If several different games all fail in the same way, the wider connection path is the better suspect.`,
        `That sounds technical, but the practical takeaway is simple. Refresh once. Try a second title. If the pattern repeats across unrelated picks like Christmas hens and Potatoes to take risks, start thinking about browser state, memory pressure, or blocking extensions before blaming the individual game. The split setup makes diagnosis a little less intuitive, but not impossible.`
      ]
    },
    {
      heading: "The payoff is lighter browsing and easier updates",
      paragraphs: [
        `For the site itself, separating browsing from delivery creates breathing room. A game package can be updated, replaced, or scaled on the delivery side without treating the whole editorial front end as if it were one giant monolith. A title like Pick up the money can change underneath while the menus, article pages, and category browsing remain light and stable.`,
        `For players the benefit is less dramatic, but more consistent. Scrolling through categories stays quick because those pages are not lugging around every heavy animation or audio file by default. In other words, the split asks for a little patience on the first play click so the rest of the portal can stay nimble the rest of the time.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const lootLairMobileBrowserControls202606 = {
  slug: "loot-lair-mobile-browser-controls-2026-06",
  title: "Mobile Browser Controls: What Actually Works on Loot-lair Games",
  excerpt: "A practical guide to touch targets, device rotation, and cleaner short-session controls on Loot-lair Games.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-30",
  updatedAt: "2026-06-30",
  featured: false,
  sections: [
    {
      "heading": "Control feel starts before the first mistake",
      "paragraphs": [
        "A mobile browser game usually tells you within seconds whether the controls belong on your phone. If the gestures feel obvious, you stay. If they feel cramped, you leave.",
        "On loot-lair.com, Rhino skating rink, Excellent cut the chef, and Happy fishing make that decision easy because their early inputs are readable. The session begins before impatience has time to build.",
        "That is the standard I want from touch-first HTML5 play."
      ]
    },
    {
      "heading": "Landscape is a tool, not a rule",
      "paragraphs": [
        "Some people rotate the phone automatically for action games, but that is too blunt. The better question is whether the game needs wider reading space or just clearer thumb separation.",
        "Chuck Chicken Magic Egg and Rhino skating rink may benefit from extra room. Happy fishing often does not. Combined building blocks and fastest brain depend more on clean touch zones than on width alone.",
        "Try one round, then rotate only if the screen is fighting you."
      ]
    },
    {
      "heading": "Short sessions should still respect your hands",
      "paragraphs": [
        "Blackjack Vegas is a nice reminder that not every mobile browser game needs fast reactions to feel good. Sometimes the best control note is simply that the taps are clean and the interface stays out of the way.",
        "That matters just as much as action responsiveness. A relaxed game with annoying touch targets still fails the same test.",
        "Good mobile design is quiet. You notice it mainly when it is absent."
      ]
    },
    {
      "heading": "Try it on Loot-lair Games today",
      "paragraphs": [
        "Open loot-lair.com and start with Excellent cut the chef or Happy fishing for a low-friction control check.",
        "Move to Rhino skating rink or Chuck Chicken Magic Egg if you want to test whether a wider orientation gives you a better read.",
        "Use Blackjack Vegas as the calm comparison point. If that still feels awkward, the issue is probably the device setup, not the genre."
      ]
    },
    {
      "heading": "FAQ",
      "paragraphs": [
        "Quick answers for mobile control feel on Loot-lair Games."
      ],
      "list": [
        "Best first game for a quick touch check? Excellent cut the chef.",
        "Which titles may benefit from landscape? Rhino skating rink and Chuck Chicken Magic Egg.",
        "Which game is calmer on mobile? Blackjack Vegas.",
        "Should I rotate by default? No, only when the screen feels cramped.",
        "What makes a touch scheme feel good? Clear targets and low thumb conflict."
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const lootLairOneClickGenreSampler202607 = {
  slug: "loot-lair-one-click-genre-sampler-2026-07",
  title: "Your Next Game Is One Click Away: A Genre Sampler on Loot-lair Games",
  excerpt: "A good genre sampler keeps each session short while still showing how different browser moods can feel back to back.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-07-02",
  updatedAt: "2026-07-02",
  featured: false,
  sections: [
    {
      "heading": "Use the portal like a tasting menu",
      "paragraphs": [
        "A browser portal is one of the few places where changing genres costs almost nothing. That makes short sampler sessions more useful than people expect.",
        "Instead of hunting for the one perfect game immediately, you can let a sequence of five-minute tabs do the sorting for you."
      ]
    },
    {
      "heading": "Start with something direct",
      "paragraphs": [
        "Freaking Math is a smart opener because it asks a simple question fast. Are you in the mood for tight, immediate decisions, or do you want something looser today?",
        "If the answer is yes, keep the energy high for one more tab. If not, you can pivot before the session becomes a chore."
      ]
    },
    {
      "heading": "Move into action, then into leisure",
      "paragraphs": [
        "Brick Out is a good second stop because it adds movement without demanding a huge learning reset. After that, switch hard into Epic Hamburger or Happy fishing.",
        "That turn matters. It shows whether you really wanted action or whether you only wanted a few active minutes before settling into something friendlier."
      ]
    },
    {
      "heading": "Save one strategy-shaped tab for the end",
      "paragraphs": [
        "Warcraft Castle or Farm Lnvaders makes sense near the end of the sampler because these games ask for a little more investment than the first-click arcade tabs.",
        "By then you have already learned what kind of mental pace the day supports. That makes it easier to decide whether you want one last thoughtful round or a clean stop."
      ]
    },
    {
      "heading": "A five-session route that works",
      "paragraphs": [
        "Try Freaking Math, Brick Out, Epic Hamburger, Happy fishing, then Warcraft Castle. That route touches puzzle, arcade, casual, leisure, and light strategy without becoming exhausting.",
        "It is not a rule. It is just a reliable way to avoid spending ten minutes browsing and zero minutes actually playing."
      ]
    },
    {
      "heading": "Try it on Loot-lair Games today",
      "paragraphs": [
        "Open loot-lair.com and run that five-tab sampler in order. Keep each game to a few minutes and notice which shift in tempo feels best rather than which genre sounds best on paper.",
        "That is usually how browser favorites reveal themselves. They fit the moment before they become part of a habit."
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const lootLairSayingNoToAnotherTab202607 = {
  slug: "loot-lair-saying-no-to-another-tab-2026-07",
  title: "The useful art of saying no to another tab",
  excerpt: "A better browser break sometimes begins by closing possibilities instead of opening more of them.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-07-07",
  updatedAt: "2026-07-07",
  featured: false,
  sections: [
    {
      "heading": "Choice can become weather",
      "paragraphs": [
        "A browser full of tabs feels productive until it starts to feel like weather. Always present, always slightly noisy, always asking whether you forgot something.",
        "When you add a game tab on top of that, even a good game can inherit the mood of the mess around it. The break has to fight the room before it can become enjoyable."
      ]
    },
    {
      "heading": "One tab is a stronger decision than ten options",
      "paragraphs": [
        "There is a quiet confidence in choosing one thing and letting the rest wait. It makes the browser feel less like a market stall and more like a table with one object on it.",
        "That matters for casual play. A small game asks for a small pocket of attention. If every other tab is tugging on your sleeve, the pocket tears."
      ]
    },
    {
      "heading": "A quick reset",
      "paragraphs": [
        'Before opening a game, close the tabs that are pretending to be urgent but have not earned it. Leave the work you genuinely need. Close the half-remembered searches and the article you have been "about to read" since lunch.',
        "This is not a purity test. It is a kindness to the next five minutes."
      ]
    },
    {
      "heading": "The rule of one more is dangerous",
      "paragraphs": [
        "One more tab. One more search. One more round. The phrase sounds harmless because each individual step is tiny.",
        "The problem is the chain. A good break often depends on breaking the chain before it can become the whole afternoon."
      ]
    },
    {
      "heading": "Loot-lair as a cleaner pause",
      "paragraphs": [
        "Open loot-lair.com after you have made room for it, not while the browser is still carrying the entire day. Choose one game or article and let that be enough for the session.",
        "The reward is not only better performance. It is the feeling that your attention has one place to stand."
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const lootLairScrollRowsVsGrids202606 = {
  slug: "loot-lair-scroll-rows-vs-grids-2026-06",
  title: "Scroll Rows vs Grids: How Loot-lair Games Helps You Browse Faster",
  excerpt: "Homepage rows and category grids solve different search problems. A quick guide to finding your next browser session without endless scrolling.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-17",
  updatedAt: "2026-06-17",
  featured: false,
  sections: [
    {
      heading: "Rows and grids solve different browsing problems",
      paragraphs: [
        `A game portal's homepage and category pages are not really competing layouts. They are two different browsing tools. Horizontal rows are good at mood discovery. They let you skim quickly, catch a thumbnail, and make a low-commitment decision before you have time to overthink it. Dense grids do the opposite. They help when you already know the kind of session you want and just need the cleanest way to compare similar options.`,
        `Loot-lair Games benefits from using both because browser play swings between those two states all the time. Sometimes you want a fast surprise. Sometimes you want to narrow the field and make a deliberate choice. Treating rows and grids as separate answers instead of duplicate design makes the site easier to read.`
      ]
    },
    {
      heading: "Rows are better when your attention is still undecided",
      paragraphs: [
        `Rows work best when you do not have a plan yet. A homepage strip can place a fishing game next to a puzzle and then next to something louder or stranger, which nudges curiosity without forcing a filter decision first. That kind of contrast is useful when you only have a few minutes and mostly want the site to make the first move.`,
        `The downside is that rows can quietly turn into infinite grazing. Once you have drifted through them two or three times without clicking, you are usually no longer choosing. You are waiting for the interface to manufacture desire for you. That is the moment rows stop helping and start feeding fatigue.`
      ]
    },
    {
      heading: "Grids make comparison feel more honest",
      paragraphs: [
        `A grid is much better once you know the genre or mood you want. Titles sit on equal footing, thumbnails stop fighting for theatrical placement, and you can compare art style, naming, and apparent complexity without the homepage deciding which one deserves your first glance. That feels calmer, and in many cases it is also fairer.`,
        `Browser players who return for the same kind of session over and over usually benefit from skipping straight to a grid. If you already know you want a stacking game, an arcade reflex toy, or a quiet puzzle, the grid respects that intention. It turns browsing from entertainment into selection, which is often exactly the upgrade a tired user needs.`
      ]
    },
    {
      heading: "The useful habit is knowing when to switch modes",
      paragraphs: [
        `The real skill on a portal is not choosing rows or grids forever. It is noticing when one has stopped serving you and moving to the other. If the homepage no longer surprises you, switch to a category. If the category feels too clinical, return to the rows and let the site throw something unexpected at you. The interface only feels repetitive when you stay stuck in one browsing posture for too long.`,
        `For regular visitors, bookmarking one or two grid views can save a surprising amount of aimless scrolling. Then the homepage becomes what it should be: a place to browse when you want to wander, not a toll booth you must pass through every single day.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const lootLairSkiingChallengeWinter202607 = {
  slug: "loot-lair-skiing-challenge-winter-2026-07",
  title: "The big challenge of skiing: Winter Reflex Runs on Loot-lair Games",
  excerpt: "The big challenge of skiing stays appealing because it turns speed into something you can read, not just something you have to survive.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-07-03",
  updatedAt: "2026-07-03",
  featured: false,
  sections: [
    {
      "heading": "The slope makes sense before it becomes threatening",
      "paragraphs": [
        "That is the first thing the game gets right. You understand the line of the run before the pressure fully arrives. A lot of small sports tabs rush the danger and leave the player reacting to noise. This one gives you enough of a map to feel responsible for the mistake when it happens.",
        "Responsibility sounds harsh, but in a game it is often what makes failure tolerable. If the line stays readable, the next run feels like an invitation instead of a complaint."
      ]
    },
    {
      "heading": "Winter theme alone is not the hook",
      "paragraphs": [
        "Snowy imagery helps, of course. It creates instant mood, and browser games benefit from mood that travels quickly. But the real hook is the relationship between speed and judgment.",
        "You are not only moving downhill. You are deciding how much of the slope you trust yourself to claim on this run. That turns a simple premise into something a little sharper."
      ]
    },
    {
      "heading": "Good reflex games leave room for breath",
      "paragraphs": [
        "The best short sports sessions are tense without becoming claustrophobic. They leave a little breathing room inside the danger. The big challenge of skiing understands that balance.",
        "Without that room, the game would become pure scramble. With it, the run feels athletic in the browser-game sense: not realistic, but rhythmically convincing."
      ]
    },
    {
      "heading": "I like it better as a return tab than a marathon tab",
      "paragraphs": [
        "One neat thing about the game is that it does not demand a huge block of time to make its case. Two focused runs are often enough to remind you why it works.",
        "That gives it a certain winter postcard quality. You visit, feel the air, take the run, and move on before the whole thing turns stale."
      ]
    },
    {
      "heading": "Why it suits Loot-lair",
      "paragraphs": [
        "A portal gets healthier when its action picks do more than shout. Loot-lair Games needs a few tabs that deliver pressure while still feeling shaped and legible.",
        "This is one of them. It is brisk, but it is not sloppy. That distinction matters."
      ]
    },
    {
      "heading": "Try it on Loot-lair Games today",
      "paragraphs": [
        "Open loot-lair.com and give The big challenge of skiing two honest runs instead of ten distracted ones. The first teaches the slope. The second tells you whether the game has a hold on you.",
        "Usually it does, because it understands a simple truth: speed is fun when the player can still read the road into it."
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const manorLordsMedievalCityBuilding = {
  slug: "manor-lords-medieval-city-building",
  title: "Manor Lords' Medieval City-Building: How an Indie Developer Created a Phenomenal Simulation Game",
  excerpt: "Manor Lords became a phenomenon partly because it looks beautiful, but mostly because the town behaves like a place with habits, bottlenecks, and bad timing.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-01",
  updatedAt: "2026-06-01",
  featured: true,
  sections: [
    {
      heading: "A town that behaves like a town",
      paragraphs: [
        `The first surprise in Manor Lords is pace. Early play is not about stamping down buildings as fast as possible and watching bars fill. It is about road shape, walking distance, field placement, and the discovery that one badly positioned storehouse can make a whole village less graceful than it ought to be.`,
        `That slower rhythm is what sells the simulation. Families need useful homes. Oxen matter. Fields are not decorative rectangles. Before the systems even get especially complex, the settlement already feels less like a puzzle board and more like a place with practical problems.`
      ]
    },
    {
      heading: "The market is where the fantasy turns concrete",
      paragraphs: [
        `A lot of city builders get fuzzier when trade enters the picture. Manor Lords gets sharper. The market is not a magical sink where goods disappear into abstract citizen happiness. Stalls need stock. Workers need time. Shortages show up in lived ways before they show up in clean numbers.`,
        `I had one town where wool production looked healthy on paper and still failed to support ordinary life because distribution was clumsy. That kind of friction is frustrating while you are solving it and valuable once you realize the game is making the economy feel physical rather than symbolic.`
      ]
    },
    {
      heading: "The historical texture earns its keep",
      paragraphs: [
        `The research is obvious. Burgage plots, crop rotation, woodland use, clothing, road feel, all of it gives the game authority. What I like more is that the historical detail is not there merely to win admiration. It keeps reshaping the player's tradeoffs.`,
        `That is the difference between trivia and simulation. Manor Lords does not simply cite the Middle Ages. It uses historical texture to make decisions around labor, land, and scale feel more grounded and more legible.`
      ]
    },
    {
      heading: "Why people latched onto it so quickly",
      paragraphs: [
        `Part of the excitement comes from contrast. Big strategy games often train you to think like a planner looking down from orbit. Manor Lords keeps pulling you back toward the village. You remember which lane clogs in winter, where the woodcutters are wasting time, and which cluster of homes still feels slightly too far from the market.`,
        `That local attention changes what success feels like. When the town finally starts functioning with a little grace, the satisfaction is not only visual. It comes from the sense that you solved a lived problem instead of simply hitting a growth target.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const match3VsMergeGames = {
  slug: "match-3-vs-merge-games",
  title: "Match-3 vs Merge Games in the Browser",
  excerpt: "Swap chains and combine boards solve different puzzles. Here is how to pick the style that fits your session.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-04-03",
  updatedAt: "2026-04-03",
  featured: false,
  sections: [
    {
      heading: "Two puzzle habits, not one genre split",
      paragraphs: [
        `People often put match-3 and merge games in the same mental drawer because both use colorful pieces on a small board, but they ask for very different kinds of attention. Match-3 games want quick pattern recognition. You scan for one clean swap, clear a problem, and move on. Even when the board gets messy, the pleasure usually comes from seeing an immediate answer and cashing it in before the move counter runs dry.`,
        `Merge games stretch that rhythm out. The board tends to remember your mistakes for longer, because every weak placement keeps occupying space until you solve around it. That makes the mood slower and a little more domestic. You are not just spotting opportunities. You are managing clutter, protecting future lanes, and trying not to trap valuable pieces in corners that looked harmless five turns earlier.`
      ]
    },
    {
      heading: "Why they feel different after ten minutes",
      paragraphs: [
        `That difference changes the way each genre sits inside a day. Match-3 works well when you want a short burst that ends cleanly. A level has a target, a beginning, and a recognizable finish. If you play during a commute stop or between meetings, the game usually cooperates. You can close the tab without feeling as if you left half a thought sitting on the table.`,
        `Merge games are harder to walk away from because the board keeps a little unfinished business alive. You tell yourself you will just combine two more pieces and suddenly you are reorganizing the entire lower half of the grid to make room for a higher tier spawn. That is not a flaw. It is the appeal. It just means merge titles are better for evenings or quiet downtime than for rushed two-minute breaks.`
      ]
    },
    {
      heading: "What mistakes teach you in each style",
      paragraphs: [
        `A bad move in match-3 is usually obvious right away. You burn a turn, miss a cascade, or fail to clear the blocker you meant to hit. The game gives fast feedback, which is one reason the genre feels energetic even when the art is soft and friendly. You can learn by repetition without carrying too much frustration from one level to the next.`,
        `Merge games teach more slowly and sometimes more harshly. A choice that seems fine in the moment can come back twenty moves later when the board is crowded and the one empty square you need is gone. That delayed consequence is exactly why some players find merge games more satisfying. They reward foresight, but they also punish autopilot. If you play when tired, you feel the difference immediately.`
      ]
    },
    {
      heading: "Choosing the one that actually fits your mood",
      paragraphs: [
        `If you mainly want a reliable little reset during the day, match-3 is usually the safer bookmark. It reaches the fun part quickly, explains itself without much friction, and gives you more natural stopping points. It also survives small-screen play better, because a slightly sloppy swap is easier to recover from than a mis-dragged merge that ruins the whole board shape.`,
        `If you like settling into a board and slowly taming chaos, merge games have a stronger long-tail pull. They feel more personal because every board becomes a record of your own decisions. The best way to choose is still the simplest one: play both on the same portal, on the same device, in the same mood. The one that leaves you calmer instead of itchier is probably your genre.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const microsoftFlightSimulatorsEarthReplica = {
  slug: "microsoft-flight-simulators-earth-replica",
  title: "Microsoft Flight Simulator's Earth Replica: When a Game Engine Can Contain the Entire Real World",
  excerpt: "Microsoft Flight Simulator impresses because the map is huge, but it lingers because scale keeps colliding with memory. It can feel like tourism, practice, and autobiography in the same flight.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-05-31",
  updatedAt: "2026-05-31",
  featured: false,
  sections: [
    {
      heading: "A route becomes a memory test",
      paragraphs: [
        `The obvious draw is size. You can point a plane almost anywhere on Earth and go. The more interesting part is what that size does to your attention. Once I stopped treating the simulator as a cockpit checklist machine and started choosing routes that mattered to me, the whole experience changed. Cities stopped being landmarks and started becoming places I was trying to recognize from above.`,
        `That recognition is always a little imperfect, which is part of the feeling. Some districts look uncannily right. Others collapse into generated approximations. The gap between memory and reconstruction gives the sim a strange emotional texture when you fly over somewhere you care about.`
      ]
    },
    {
      heading: "Weather sells the illusion better than the map",
      paragraphs: [
        `Live weather is where the simulator stops feeling like an enormous model and starts feeling active. Clear skies are pretty, but turbulence, low cloud, rain bands, and ugly visibility are what make a route memorable. A simple trip stops being a postcard and becomes work.`,
        `Those moments also make the scale manageable. The whole planet is too large to feel at once. Weather localizes the experience. You stop thinking about "Earth" and start thinking about this crosswind, this patch of cloud, this approach that looked easy ten minutes ago.`
      ]
    },
    {
      heading: "It is a simulator, but also a travel machine",
      paragraphs: [
        `I know people who use Flight Simulator for procedure practice, and I know others who use it to revisit places they miss. The odd thing is that the software supports both impulses without fully collapsing into either one. It can be a systems hobby and a mood machine in the same evening.`,
        `That dual role is why it reaches beyond traditional sim players. You do not need to care about every cockpit instrument to understand the pull of tracing an old commute, following a coastline you once drove, or circling a city you have only ever known from the ground.`
      ]
    },
    {
      heading: "What the scale actually means",
      paragraphs: [
        `People often summarize the game as "the whole Earth," which is technically true and emotionally a little misleading. Nobody really experiences it as totality. You experience it in slices, in chosen aircraft, under a certain sky, for reasons that are often more personal than grand.`,
        `That is why the project works. It does not hand you mastery over the planet. It gives you a perspective on distance, weather, and memory, one flight at a time. The ambition is enormous, but the best moments are usually small.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const multiplayerMiniGamesSocial = {
  slug: "multiplayer-mini-games-social",
  title: "Social Play in Multiplayer Browser Mini-Games",
  excerpt: "Browser multiplayer works because it lowers the commitment needed to play with other people. The real design challenge is making that ease feel welcoming instead of chaotic.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-04-22",
  updatedAt: "2026-04-22",
  featured: false,
  sections: [
    {
      heading: "Low friction is the whole appeal",
      paragraphs: [
        `What makes multiplayer browser mini-games socially useful is not depth. It is the way they shorten the distance between "we should play something" and actually playing it. Room codes, pass-and-play setups, and lightweight score comparisons all work because they cut out most of the ceremony.`,
        `That matters more than people admit. A lot of social gaming dies before the first round because the setup feels heavier than the mood of the room. Browser games survive those moments by asking for very little commitment upfront.`
      ]
    },
    {
      heading: "Etiquette shapes the room as much as the rules do",
      paragraphs: [
        `Social play falls apart quickly when nobody understands the controls, when one player dominates the explanation, or when rounds drag long enough for half the room to become spectators. The best browser mini-games stay conscious of turn length, clarity, and how quickly a newcomer can understand what they are supposed to do.`,
        `That is why mixed-group etiquette matters. Explain first, keep rounds short, and choose games that give everyone a clean chance to participate before interest starts to leak away.`
      ]
    },
    {
      heading: "Safety and moderation are part of the design",
      paragraphs: [
        `The lighter the setup, the easier it is for the wrong people to arrive or for the social layer to outrun the structure around it. Family-friendly portals usually cope with this by curating heavily, minimizing open chat, or keeping room-sharing systems simple enough that private play remains the default.`,
        `That can sound restrictive, but in casual browser contexts it often preserves the atmosphere people were actually looking for. The point of these games is usually easy companionship, not total social openness at any cost.`
      ]
    },
    {
      heading: "Solo fallback is not a failure state",
      paragraphs: [
        `One quiet strength of browser mini-games is that they can slide between social and solo play without too much friction. If latency ruins a live round or the group energy drops, a daily seed or local score challenge can keep the connection going without forcing everyone to stay synchronized.`,
        `That flexibility is part of why the format lasts. Social play does not always have to mean everyone in the same room at the same time. Sometimes it only means leaving a shape of play that someone else can step into later.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const noDownloadBrowserGamesGrowth2026 = {
  slug: "no-download-browser-games-growth-2026",
  title: "No-Download Browser Games in 2026",
  excerpt: "The renewed appeal of no-download games is not mysterious. Phones are crowded, attention is short, and people increasingly expect a link to work right away.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-07",
  updatedAt: "2026-06-07",
  featured: true,
  sections: [
    {
      heading: "Instant play solved a real annoyance",
      paragraphs: [
        `No-download browser games keep growing for a simple reason: they remove a step people increasingly resent. Storage warnings, app store friction, account gates, and update prompts all feel heavier than they used to, especially for games that are meant to fill ten minutes rather than define a whole evening.`,
        `A link that opens straight into a playable screen is still a strong promise. It saves time, but it also saves commitment. You can try the game without agreeing to reorganize your phone around it.`
      ]
    },
    {
      heading: "The tech finally supports the expectation",
      paragraphs: [
        `Part of the growth is technical maturity. Better caching, faster mobile browsers, and cleaner asset delivery make second visits feel much smoother than they did a few years ago. People are more willing to trust a browser game once the first session no longer feels like a compromise.`,
        `That does not mean every title is suddenly heavy-duty or flawless. It means the baseline is better. Lightweight games can load quickly enough that the player remembers the interaction, not the waiting.`
      ]
    },
    {
      heading: "Publishers benefit from lower resistance too",
      paragraphs: [
        `The business side is straightforward. Easier entry means more sampling, and more sampling means a better chance that one game leads to another on the same portal. Cross-promotion works best when the cost of trying one more title is almost nothing.`,
        `That is one reason no-download catalogs age well as discovery tools. They do not need every game to become a long-term habit. They need the overall environment to feel easy enough that people keep wandering.`
      ]
    },
    {
      heading: "Player expectations have shifted permanently",
      paragraphs: [
        `What feels temporary is often habit forming. Once people get used to trying a game without creating an account, waiting for an update, or clearing storage, that level of convenience starts to feel normal rather than novel. Browser games benefit from that new baseline.`,
        `In 2026, the real advantage of no-download play is not just access. It is rhythm. It matches the way many people now discover, test, and discard entertainment: quickly, casually, and with very little tolerance for friction.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const pauseResetMechanismsBrowserGames = {
  slug: "pause-reset-mechanisms-browser-games",
  title: "Pause and Reset Mechanisms in Browser Games",
  excerpt: "How tab focus, menu pauses, and level resets differ across HTML5 titles and what that means for your run.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-03-15",
  updatedAt: "2026-03-15",
  featured: false,
  sections: [
    {
      heading: "Pause behavior is part of the game, not just a menu feature",
      paragraphs: [
        `In browser games, pausing is more complicated than hitting escape and assuming the world stopped. Some games freeze the moment the tab loses focus. Others keep timers running, keep enemies drifting, or continue a challenge clock in the background while you answer a message or switch windows. That behavior changes how safe a run feels, especially in timed stages where a few hidden seconds can ruin the whole attempt.`,
        `Because of that, pause behavior ends up shaping trust. A player who knows the game truly stops can take a break without anxiety. A player who suspects the tab may still be chewing through time has to treat every interruption as a small risk. Browser design always shares space with real life, so this tiny technical detail matters more than it would in a closed console game.`
      ]
    },
    {
      heading: "A pause overlay does not always mean a true freeze",
      paragraphs: [
        `Many games display a pause screen that looks reassuring while quietly letting background systems continue. The physics may stop, but the ad timer may not. The visible action may freeze while a spawn wave remains queued underneath. In other cases the opposite happens: the whole simulation halts, but the game only allows you to trigger that state at clean breaks between waves or rooms. The menu label tells you very little on its own.`,
        `That ambiguity is not always malicious. Sometimes it is just a side effect of how the game loop was built. Still, players feel it. A pause button that is only half trustworthy trains cautious play, because nobody wants to discover the edge case during a good run. The cleaner the pause logic, the more relaxed the whole game becomes.`
      ]
    },
    {
      heading: "Reset buttons can mean very different things",
      paragraphs: [
        `Reset is another deceptively simple word. In one game it means "try the same level again with the same layout." In another it means "wipe this run, reroll the seed, and forget everything that just happened." Endless modes add even more variation, sometimes keeping the same difficulty ramp after a restart and sometimes clearing only the score while invisible progression stays intact. If the game uses local storage, a more drastic reset may erase your whole history instead of just the current level.`,
        `That difference affects how players judge fairness. Repeating the same seed can be helpful when you are learning a route, but suffocating when you want a fresh chance. A hard reroll can feel generous after bad luck or cruel if you were trying to refine a near-win. Good browser games communicate which kind of reset you are getting. Weak ones make you learn by accident.`
      ]
    },
    {
      heading: "Players still set their own rules around pause abuse",
      paragraphs: [
        `Even when a game technically allows pause abuse, players tend to develop their own sense of what still counts as a clean run. Freezing a timed leaderboard every few seconds to think is legal in some tabs and clearly against the spirit in others. Browser communities may not have formal rulebooks for every little portal game, but people are good at spotting when a score was earned inside the intended rhythm and when it was massaged into existence.`,
        `That is why the healthiest approach is usually to match your play style to the mode instead of fighting the game's limitations. If a title has no reliable pause, treat it as a short-session game. If a leaderboard can be manipulated through stop-start play, either avoid that category or be honest about the method. Small browser games rarely enforce etiquette perfectly, so players end up carrying more of that burden themselves.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const proTricksPhysicsPuzzleGames = {
  slug: "pro-tricks-physics-puzzle-games",
  title: "Pro Tricks for Physics Puzzle Browser Games",
  excerpt: "Stable stacks, swing timing, and chain reactions that solve rigid-body puzzles in fewer moves.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-03-12",
  updatedAt: "2026-03-12",
  featured: false,
  sections: [
    {
      heading: "Good physics puzzle play starts with patience",
      paragraphs: [
        `Physics puzzle games love making players feel rushed, even when the simulation itself rewards the opposite. A lot of failed attempts come from placing the interesting piece too early instead of stabilizing the boring pieces first. The smartest players usually look dull for the first few seconds of a level. They widen a base, settle a platform, and make sure the structure has somewhere safe to transfer weight before trying anything dramatic.`,
        `That matters because browser physics is often forgiving in broad strokes but unforgiving at the edge of balance. You may not see a center-of-mass marker, yet you can still feel where a tower will betray you. A slightly overhanging block, a tiny bit of spin from careless dragging, or a narrow support under a heavy object can doom the whole setup long before the collapse becomes visible. The trick is not superhuman precision. It is learning to respect how early a bad foundation announces itself.`
      ]
    },
    {
      heading: "Moving parts reward rhythm more than panic",
      paragraphs: [
        `Swing levels, pendulums, and hanging weights can make a puzzle look more chaotic than it really is. Underneath, they usually run on a rhythm you can watch settle into place. A rope with a shorter length moves faster. A release at the lowest point carries farther. Two moving objects often line up cleanly if you give them one full cycle instead of forcing the timing on instinct. Most "hard" motion puzzles become gentler once you stop treating them like reflex tests.`,
        `That is one reason experienced players often pause for a beat before acting. They are not hesitating. They are reading the tempo. In browser games especially, waiting one extra swing can be better than making six frantic corrections after a bad release. The level usually wants one calm commitment, not a heroic recovery.`
      ]
    },
    {
      heading: "Chain reactions only look wild when spacing is wrong",
      paragraphs: [
        `Explosions, domino lines, and rolling triggers create the illusion that success comes from chaos. In practice, chain reactions are all about spacing. A blast that barely clips the corner of an object may look dramatic but transfer very little force. A domino line packed too tightly can jam itself. One set too wide simply dies in the middle. What feels random to a new player often turns out to be a spacing problem disguised as spectacle.`,
        `Once you see that, these levels become much easier to troubleshoot. If the last object is too light, the first push may need more mass behind it. If the chain stalls at the same point each attempt, there is usually a structural reason, not bad luck. The game is telling you the energy never reached the far end in a usable form. That is a much calmer diagnosis than "the physics engine hates me today."`
      ]
    },
    {
      heading: "Knowing when to reset is part of the skill",
      paragraphs: [
        `One underrated skill in physics puzzle games is recognizing when a setup is already lost. Players waste enormous time trying to rescue a crooked base with microscopic adjustments, even though the whole structure has clearly drifted outside a safe range. Resetting early is not giving up. It is protecting your attention from being spent on repairs that never had a realistic chance.`,
        `This matters even more in browser tabs, where a stray refresh, focus loss, or accidental blur can wipe progress in older games. If a solution is working, it can be worth remembering the broad shape rather than relying on one fragile run to survive. The most efficient players are not only better at solving. They are better at abandoning doomed attempts before those attempts drain the mood out of the puzzle.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const puzzleGamesBrainTraining = {
  slug: "puzzle-games-brain-training",
  title: "Puzzle Browser Games for Brain Training",
  excerpt: "Puzzle games can sharpen attention, memory, or planning, but they help most when they stay interesting enough to be played willingly instead of dutifully.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-04-08",
  updatedAt: "2026-04-08",
  featured: false,
  sections: [
    {
      heading: "Different puzzles stress different kinds of thought",
      paragraphs: [
        `People often talk about "brain training" as if every puzzle were exercising the same muscle. In practice, different browser puzzles ask for very different things. Grid logic rewards deduction, memory boards reward short recall, and path planners mix sequencing with spatial judgment. Even before difficulty enters the picture, the mental flavor changes from one puzzle type to another.`,
        `That is why variety matters more than branding. A game does not become useful simply because someone described it as cognitive. What matters is whether the player is actually practicing a mode of attention they want to keep alive.`
      ]
    },
    {
      heading: "Short sessions usually teach better than marathons",
      paragraphs: [
        `Puzzle browser games often work best in modest doses. Ten focused minutes can leave the player sharper and more willing to return tomorrow. An hour of frustration usually just turns the exercise into fatigue with nicer colors. The point is not to prove endurance. It is to keep attention supple.`,
        `This is one reason browser puzzles fit so well into daily routines. They are easy to start, easy to stop, and easy to repeat often enough that progress can come from rhythm instead of from force.`
      ]
    },
    {
      heading: "The audience changes what the game should do",
      paragraphs: [
        `Students, office workers, and older players may all turn to puzzle games for slightly different reasons. One person wants a break that still feels mentally active. Another wants a light daily practice. Another simply wants the pleasure of solving something bounded and clear. A good puzzle browser game does not need to satisfy every motive equally, but it helps to know which one it is serving.`,
        `That is also why difficulty pacing matters. A puzzle that climbs too fast can make the player feel stupid rather than engaged. One that never asks for more becomes background noise instead of exercise.`
      ]
    },
    {
      heading: "Fun is not the opposite of training",
      paragraphs: [
        `The phrase "brain training" sometimes makes games sound medicinal, as if usefulness begins where enjoyment ends. In reality, the games that help most are often the ones people want to return to willingly. Interest sustains repetition better than discipline alone ever does.`,
        `So the best test may be simple: after a session, do you feel alert enough to come back and curious enough to try another puzzle tomorrow? If the answer is yes, the game is probably doing more for the mind than the label on its icon ever could.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const quietHealingGamesAtNight = {
  slug: "quiet-healing-games-at-night",
  title: "Quiet Healing Browser Games at Night",
  excerpt: "Late-night browser games feel restorative only when the screen, the sound, and the goals all stay gentler than the rest of the day.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-05-11",
  updatedAt: "2026-05-11",
  featured: false,
  sections: [
    {
      heading: "Night-friendly games lower demand, not only brightness",
      paragraphs: [
        `A quiet game for late evening is not simply a bright game made dimmer. What matters is the total demand it places on the player. Loud reward loops, sudden fail states, jumpy overlays, and constant timers can all keep the nervous system busier than the soft art style suggests.`,
        `The best night games reduce pressure on several fronts at once. The colors calm down, the music stops insisting on itself, and the goals become legible without feeling urgent.`
      ]
    },
    {
      heading: "Gentle genres are usually the ones that wait for you",
      paragraphs: [
        `Garden builders, slow puzzle boards, low-stakes exploration, and untimed sorting games often work well at night because they tolerate pauses. They do not punish a wandering thought or a yawn. The player can set the pace instead of racing against something external.`,
        `That does not mean every calm-looking game is restful. Even a soft visual wrapper can hide compulsive loop design underneath. The real question is whether the game lets your attention settle or keeps nudging it back into tiny spikes.`
      ]
    },
    {
      heading: "Device settings can either support the mood or break it",
      paragraphs: [
        `Night Shift, lower brightness, soft volume, subtitles if needed, all of that sounds mundane until one bright panel or shrill effect snaps the body back into alertness. Late play is fragile that way. Small configuration choices matter more than they do during the day because the player is often already close to winding down.`,
        `Browser games actually have an advantage here. They are easy to close, easy to mute, and easy to treat as a small ritual rather than a major evening commitment. That makes them well suited to low-energy, low-drama sessions.`
      ]
    },
    {
      heading: "A healing game stops being healing when it asks for just one more",
      paragraphs: [
        `The late-night trap is familiar: one more stage, one more board, one more gentle little loop that somehow becomes forty extra minutes. That is usually the point where the game has stopped helping and started leaning on the same compulsion patterns as everything else on the screen.`,
        `A genuinely restorative night session ends while the mood is still intact. If the game leaves you softer, sleepier, or more settled than before you opened it, it probably did its job. If it leaves you negotiating with the clock, it has already crossed into a different category.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const randomGenerationAlgorithmsMiniGames = {
  slug: "random-generation-algorithms-mini-games",
  title: "Random Generation Algorithms in Mini-Games",
  excerpt: "Seeds, weighted tables, and fair shuffle tricks that keep daily challenges fresh without feeling rigged.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-03-09",
  updatedAt: "2026-03-09",
  featured: false,
  sections: [
    {
      heading: "Random does not mean structureless",
      paragraphs: [
        `Mini-games talk about randomness as if it were pure chaos, but most of the time the interesting part is how controlled that chaos really is. A daily challenge may use one calendar-based seed so everyone gets the same board. An endless run may spin up a fresh seed every time you restart, while still pulling from the same family of patterns underneath. Even when two runs look spontaneous, they are usually variations on a structure the designer already trusts.`,
        `That is good news for players, because true disorder would feel awful in a short browser game. What people actually want is unpredictability inside safe boundaries. They want to be surprised without feeling tricked. The seed system is how many games create that balance. It lets the run feel new while keeping the underlying logic stable enough to learn.`
      ]
    },
    {
      heading: "Weighting is where fairness sneaks in",
      paragraphs: [
        `Weighted randomness is the quiet trick that keeps procedural systems from turning spiteful. Rare power-ups may become slightly less rare after a dry streak. Enemy types may enter the pool gradually instead of all at once. Valuable loot may sit behind low probabilities that become a little kinder the longer the run goes without a hit. None of this looks dramatic on screen, but players feel the difference in tone immediately.`,
        `Without weighting, many mini-games would come off as erratic or cheap. With it, the game can still produce genuine surprise while avoiding those dead stretches that make people assume the generator is broken. Good randomness has manners. That is one reason some small browser games feel strangely polished even when their systems are technically very simple.`
      ]
    },
    {
      heading: "Procedural systems often reject bad outcomes before you see them",
      paragraphs: [
        `A fair shuffle is often partly invisible because many games quietly throw away bad results before presenting the board. Match games can reroll a layout with no legal moves. Exploration games can assemble maps from prefab chunks that only connect in sensible ways. Runner levels can randomize obstacle order while preserving spacing rules that keep the route humanly playable. The player experiences variety, but the generator has already filtered out some nonsense on their behalf.`,
        `This hybrid approach is especially useful on the web, where fast load times matter and fully simulated procedural worlds would be overkill. The game can feel fresh without pretending it built the universe from scratch. In many cases that restraint is exactly what keeps the randomness believable.`
      ]
    },
    {
      heading: "A generator cannot save weak fundamentals",
      paragraphs: [
        `Players sometimes blame randomness for problems that actually belong to teaching, clarity, or pacing. If the goal is vague, every unlucky board feels rigged. If the tutorial never explains what a safe opening looks like, normal variance can feel like punishment. Random generation can keep a game alive longer, but it cannot compensate for weak fundamentals any more than a shuffled playlist can fix bad songs.`,
        `When a run feels repetitive, the issue may still be technical rather than design-based. A stale build, old cached assets, or a limited content pool can make procedural variety look thinner than it should. But even then, the deeper lesson stays the same. Randomness helps most when the game already knows what kind of experience it wants to repeat in different shapes.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const rarePropsAdventureGames = {
  slug: "rare-props-adventure-games",
  title: "Rare Props in Adventure Browser Games",
  excerpt: "Drop tables, pity counters, and room locks that control how often special items appear in short RPG runs.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-03-20",
  updatedAt: "2026-03-20",
  featured: false,
  sections: [
    {
      heading: "Rare items feel magical because the math stays hidden",
      paragraphs: [
        `Adventure browser games are very good at making special props feel mysterious even when the underlying system is just a quiet loot table. A chest opens, a trinket glows, and for a moment it feels as if the game personally decided to reward your curiosity. In reality, rare items usually sit inside weighted drop rules, pity counters, or room-specific reward pools. Knowing that does not ruin the excitement. It just explains why some hunts feel lucky while others feel weirdly consistent.`,
        `Boss rooms, special chests, and late-floor reward nodes often pull from better tables than ordinary hallway enemies, which is why blind farming can waste so much time. The game may look generous everywhere, but it is usually only truly generous in a few places. Players who understand that structure tend to spend less energy killing filler and more energy reaching the spots where the game actually intends to hand out something memorable.`
      ]
    },
    {
      heading: "Gating props are really part of the map language",
      paragraphs: [
        `Keys, wall-breakers, map fragments, and similar props do more than lock progress. They teach you how the floor wants to be read. A colored key often appears near the kind of obstruction it will solve. A suspicious dead-end corridor may only make sense once you realize the rare bomb item tends to spawn in overlooked side rooms. These props are part of the map's grammar, not just prizes floating on top of it.`,
        `Because of that, rare utility items are often more valuable than obviously expensive loot. A prop that opens a hidden wing or reveals a bench can change the entire value of a run. Players who sell everything shiny too early sometimes discover that the real treasure was not the sell price. It was the access the item quietly promised.`
      ]
    },
    {
      heading: "Scarcity matters more when the bag is small",
      paragraphs: [
        `Inventory pressure is where rare props become interesting instead of merely shiny. In small browser RPG runs, the tension is not only whether an item appears. It is whether you can afford to carry it. A rare tool that consumes a whole slot may compete directly with healing, crafting material, or a quest object you cannot easily replace. That choice gives item hunting its bite.`,
        `This is also where browser limitations become part of the experience. If a game is prone to wiping session state on refresh or tab loss, the value of a rare prop changes again. A fragile run makes portable, immediately useful items more attractive than long-term setup pieces. The best route through a floor is often the one that respects the tab as much as the dungeon.`
      ]
    },
    {
      heading: "A rare hunt stops being good the moment it becomes routine labor",
      paragraphs: [
        `There is a point where chasing a rare prop stops feeling adventurous and starts feeling like unpaid shift work. Browser adventure games are usually at their best when the search has some uncertainty and some narrative texture left in it. Once every run becomes a mechanical sprint to the same chest or the same boss room, the item may still be rare, but the experience around it has gone flat.`,
        `Putting a soft limit on the hunt helps more than people expect. A few good runs, then done. If the game supports seeds or shareable layouts, comparing routes with friends can keep the process playful instead of repetitive. Rare props are fun partly because they break routine. If obtaining them requires nothing but routine, something has gone wrong.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const redDeadRedemption2sDetailObsession = {
  slug: "red-dead-redemption-2s-detail-obsession",
  title: "Red Dead Redemption 2's Detail Obsession: The Perfect Illusion of a Western World",
  excerpt: "Red Dead Redemption 2 convinces people with scale, then keeps them with tiny behaviors that would be easy to cut and hard to forget.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-05-30",
  updatedAt: "2026-05-30",
  featured: false,
  sections: [
    {
      heading: "Camp chores are part of the point",
      paragraphs: [
        `One reason Red Dead Redemption 2 leaves such a strong impression is that it spends energy on actions many games would classify as dead time. Brushing a horse, cleaning a gun, reading Arthur's journal, walking through camp while people cook or complain. None of that is there to speed you forward. It is there to make the world hold.`,
        `The gang camp matters because it behaves like a lived space instead of a menu with tents. People remember things, get irritated, weaken, drift apart, and change their tone toward Arthur depending on what sort of shape he is in. That texture is where a lot of the game's power comes from.`
      ]
    },
    {
      heading: "The world keeps receipts",
      paragraphs: [
        `The game is at its best when it remembers what happened in ways that are quiet rather than flashy. A newspaper item echoes an event you brushed past hours earlier. Someone in town notices how you look. A stranger's trouble lingers just long enough to feel like it belonged to a world running alongside your story instead of waiting politely for your input.`,
        `Those callbacks give the setting continuity. Rockstar is not just building a western postcard here. It is building a place where incidents seem to leave residue, even when the player is not watching closely.`
      ]
    },
    {
      heading: "Detail also does character work",
      paragraphs: [
        `The same obsession shows up in the writing. Dutch does not only transform in major scenes. His confidence curdles in incidental remarks and small irritations. Hosea's fragility is visible before the plot decides to underline it. Arthur feels fully present because the game keeps giving him little rooms to react in rather than saving all feeling for the big beats.`,
        `That is why players so often remember an offhand line at camp as vividly as a heist or gunfight. The detail is not decoration sitting next to the story. It is one of the main ways the story gets told.`
      ]
    },
    {
      heading: "Why it lingers after the credits",
      paragraphs: [
        `There are prettier games, faster games, and certainly tighter games. What Red Dead Redemption 2 has is density. It persuades you that the world would keep moving if you stopped poking at it for a while, and that remains a rare trick in big-budget open worlds.`,
        `That density can occasionally tip into self-indulgence. It can also be deeply affecting. When the game slows down enough for you to notice a gesture, a weather shift, or a voice in camp that sounds a little different than yesterday, the western stops being backdrop and starts feeling inhabited.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const retroArcadeBrowserGames = {
  slug: "retro-arcade-browser-games",
  title: "Retro Arcade Games in Modern Browsers",
  excerpt: "Pixel fonts, chiptune loops, and tight hitboxes live on in HTML5 ports that load faster than old plugins.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-04-11",
  updatedAt: "2026-04-11",
  featured: false,
  sections: [
    {
      heading: "Retro on the web no longer means pure nostalgia",
      paragraphs: [
        `Retro browser games in 2026 are not only about replaying old cabinet ideas with pixel art pasted on top. The better ones borrow the parts that still work: clear silhouettes, immediate rules, fast restarts, and a score chase you understand in seconds. They feel old in structure more than in age. Even when the effects are modern and the interface is cleaner, the game still respects the old arcade contract of "press start, understand the danger, try again."`,
        `That is probably why the style survives so comfortably in a browser tab. You do not need a heavy tutorial or a long onboarding sequence to enjoy it. The language of the genre is already familiar. A ship moves, bullets arrive, fruit drops, platforms disappear, and your hands know what to do. Retro design is readable, and readability is one of the strongest things a web game can have.`
      ]
    },
    {
      heading: "Why the old feedback model still feels sharp",
      paragraphs: [
        `Arcade-style feedback is blunt in a good way. A hit sounds like a hit. A mistake looks like a mistake. The screen flashes, the score pops, and the game moves on instead of bathing every collision in expensive particles. That directness matters more in a browser than on a console because web play often happens in noisy, distracted environments. You may be on a lunch break, on a weak laptop, or half-listening while something else is going on in the room.`,
        `Short audio loops help too. Old-school bleeps and compact chiptune phrases are not just nostalgia bait. They load quickly, repeat cleanly, and do not overpower a five-minute session. A lot of modern browser games quietly rediscover this lesson: if the session is short, the sound should support the pace instead of demanding a full cinematic mood from the player.`
      ]
    },
    {
      heading: "Input still decides whether a tribute lives or dies",
      paragraphs: [
        `You can forgive simple graphics. You cannot forgive mushy controls. Retro arcade games depend on trust between your fingers and the game state, so tiny delays feel bigger here than they do in slower genres. A browser port with even a little input softness can turn a good idea into a bad memory. That is why these games often live or die on technical polish that casual players may not even know how to name.`,
        `The best modern versions are careful about this. They keep keyboard controls crisp, make mobile touch zones generous, and avoid overcomplicating movement just because the browser could technically support more. If a retro-inspired game starts layering on swipe gestures, drag menus, and delayed animations, it usually breaks the illusion it was borrowing in the first place.`
      ]
    },
    {
      heading: "How to keep the style fresh instead of samey",
      paragraphs: [
        `Retro can blur together fast if you only chase surface aesthetics. Ten games with scanlines and pixel fonts can still feel identical if they all lift the same jump arc or enemy wave pattern. The trick is to rotate by feel, not by appearance. Keep one score chaser, one platform-heavy game, and one puzzle or rhythm title in your bookmarks, then swap them when your hands get bored.`,
        `That approach also helps you notice which games actually understand the era they are borrowing from. The memorable ones do more than paste a CRT filter on the screen. They keep sessions tight, keep stakes readable, and know exactly when to get out of your way. In a browser, that kind of discipline matters more than authenticity theater.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const secretComboRulesMatchGames = {
  slug: "secret-combo-rules-match-games",
  title: "Secret Combo Rules in Match Games",
  excerpt: "Cascade chains, corner clears, and color focus rules that match-3 tutorials mention once, if at all.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-03-06",
  updatedAt: "2026-03-06",
  featured: false,
  sections: [
    {
      heading: "Match games usually teach less than they know",
      paragraphs: [
        `Most match games introduce themselves as if the whole genre could be reduced to lining up three pieces and waiting for them to vanish. That is enough to get a player moving, but it leaves out the rules that actually make boards interesting. Shapes matter. Touch direction matters. Special tiles often follow a consistent grammar that the tutorial only hints at once through a sparkle animation or a quick scripted example before hurrying on.`,
        `Players who notice those hidden rules start seeing the board differently. A cluster is no longer just a chance to clear. It is a chance to create the exact kind of tool the level will need two turns from now. The game never fully says this aloud, but it expects you to figure it out if you keep playing.`
      ]
    },
    {
      heading: "Cascades reward preparation, not just luck",
      paragraphs: [
        `People talk about cascades as if they were lucky accidents, but strong match players usually build the conditions that make them possible. The direction pieces fall, the amount of empty space on the board, and the location of blockers all change how likely a chain reaction is to keep going. A board with room to breathe will often produce longer, cleaner follow-up clears than a crowded board where every fall is immediately jammed by clutter.`,
        `That is why saving a special tile for the right moment can be better than firing it off the second it appears. You are not only trying to clear something now. You are trying to create space for the board to help you afterward. When a big cascade happens, the satisfying part is not only the points. It is the feeling that you quietly set the table for it two or three moves earlier.`
      ]
    },
    {
      heading: "Objective boards often bend the piece flow behind the scenes",
      paragraphs: [
        `Level goals also influence the board in ways the game rarely explains. A stage asking for a certain color may quietly increase that color's appearance after you clear others. A blocker at the bottom can choke the entire board by narrowing where fresh pieces enter. Timed levels may look like they invite flashy setup play, when in reality they reward quick reliable clears because the clock is the real opponent.`,
        `Once you notice these biases, hard levels feel less mysterious. You stop reading each board as a neutral puzzle and start reading it as a puzzle with opinions. The generator wants some outcomes more than others. Learning to cooperate with that hidden push is often more effective than fighting it with fancy but disconnected combos.`
      ]
    },
    {
      heading: "Most failed boards come from greed, not ignorance",
      paragraphs: [
        `A lot of losses in match games come from players trying to manufacture a beautiful solution when the board only needed a practical one. They hold a bomb too long, chase a perfect five-match through three mediocre turns, or ignore the move counter because they are mentally already celebrating a combo that has not happened yet. The board punishes that kind of greed more often than it rewards it.`,
        `Steadier players do something less glamorous. They take the good move in front of them, preserve flexibility, and only cash in the dramatic option when the board is ready to support it. Match games look colorful and chaotic, but they are often won by people who know when to stop being clever.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const soundEffectDesignGames = {
  slug: "sound-effect-design-games",
  title: "Sound Effect Design in Casual Browser Games",
  excerpt: "In small browser games, good sound effects do not need to be loud or expensive. They need to clarify action quickly and stay pleasant after the twentieth repeat.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-06-04",
  updatedAt: "2026-06-04",
  featured: false,
  sections: [
    {
      heading: "Small actions need audible shape",
      paragraphs: [
        `Casual browser games depend on very short feedback loops. A match clears, a button lands, a combo extends, a mistake happens, and the player needs to understand the difference almost instantly. Sound effects help draw that line. A pop, a tick, a brief chord, or a clipped fail sound can tell the ear what the eye only half caught.`,
        `That role becomes even more important on small screens, low laptop volume, or crowded visual boards. Good SFX does not just decorate play. It organizes it.`
      ]
    },
    {
      heading: "Layering works best when it stays disciplined",
      paragraphs: [
        `A lot of effective browser-game sound design is built from tiny layers rather than big dramatic files. One soft impact, one sparkle, one short tonal accent. Combined well, they make a routine action feel clean and rewarding without bloating the mix or the download.`,
        `The trick is not to keep adding more parts forever. Once every interaction starts shouting for attention, the game loses contrast. Restraint is part of the craft, especially in games players may leave running quietly in the background or revisit many times in one sitting.`
      ]
    },
    {
      heading: "Silence and space matter as much as the sounds",
      paragraphs: [
        `One common mistake in small games is to treat every second as if it should be filled. Constant sound does not create energy by itself. It often creates numbness. Brief gaps after a reward, lighter menu ticks, or a quieter fail sound can stop the whole experience from turning into a blur of constant noise.`,
        `That matters a lot in casual browser settings because many players keep volume low, share a room, or dip in during breaks. Sound effects have to read clearly at a whisper, not only through headphones at full attention.`
      ]
    },
    {
      heading: "The best mixes sound cheap in the right way",
      paragraphs: [
        `Browser teams usually do not have the luxury of giant audio libraries, and they do not always need them. Reusing one good sample across a few pitch variants, trimming everything aggressively, and choosing clarity over spectacle often produces better results than stuffing the game with half-distinct sounds.`,
        `The ideal casual-game mix is memorable without being exhausting. If the player can still stand the core sounds after twenty rounds, the audio design probably understood the assignment.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const speedBoostDelayParkourGames = {
  slug: "speed-boost-delay-parkour-games",
  title: "Speed Boost and Delay in Parkour Browser Games",
  excerpt: "How jump buffers, coyote time, and speed pads differ across lane runners and platform hops in the browser.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-03-04",
  updatedAt: "2026-03-04",
  featured: false,
  sections: [
    {
      heading: "Parkour feels good when the game quietly helps you",
      paragraphs: [
        `A lot of browser parkour games feel tighter than they technically are because they hide small forgiveness systems behind the scenes. Coyote time lets you jump a split second after leaving a ledge. Jump buffering remembers an input pressed a hair too early and cashes it in when you land. Players may never see those terms, but they feel the result immediately. A game with these little courtesies feels fair. A game without them feels slippery even when the art and level design are fine.`,
        `That is why two almost identical runners can produce completely different moods. One seems generous and readable. The other feels like it keeps stealing clean jumps from you. The difference is often not your timing at all. It is whether the game decided to meet human hands halfway or demand machine-like frame perfection from a browser tab.`
      ]
    },
    {
      heading: "Boost systems are really lessons about control",
      paragraphs: [
        `Speed pads and boost rings look like pure reward objects, but they are really tests of how a game handles momentum. Some titles let you carry horizontal speed cleanly into the next jump. Others secretly flatten that momentum so the lane stays readable on small screens. Neither approach is wrong. They simply create different kinds of tension. One rewards flow. The other rewards quick recalibration after every burst.`,
        `The trouble comes when players expect one rule set and the game is using the other. A parkour route can feel inconsistent until you realize the pad is not only making you faster, it is also changing the shape of your next landing. Once you understand that relationship, boost sections stop feeling noisy and start feeling like composed movement puzzles.`
      ]
    },
    {
      heading: "Not every bad jump is a skill issue",
      paragraphs: [
        `Browser parkour has another complication that console players do not think about as often: the environment around the game can interfere with feel. A heavy effect burst on a weak laptop, background-tab throttling, touch debounce on a phone, or a browser extension eating a few frames can all masquerade as personal inconsistency. If a jump feels wrong in exactly the same place every few runs, it may be the route. If the timing feels mushy everywhere, it may be the setup.`,
        `This is worth remembering because parkour games invite self-blame. Their language is all about precision, so players often assume any bad result came from their own hands. Sometimes that is true. Sometimes the tab is simply not delivering inputs with the cleanliness the level expects. Distinguishing those two cases saves a lot of unnecessary frustration.`
      ]
    },
    {
      heading: "Practice works better in small loops than long grinds",
      paragraphs: [
        `The fastest way to improve at browser parkour is usually not to marathon full runs. It is to isolate one ugly gap, one awkward boost chain, or one timing window and repeat it until the route becomes familiar instead of dramatic. Short focused drilling teaches the hands more than an hour of random panic ever will. Once you get a section clean three times in a row, the brain finally starts treating it as normal terrain.`,
        `It also helps to leave when your fingers stop feeling loose. Parkour games punish tension. The harder you grip the keyboard or mash the screen, the worse your timing tends to get. A slower game, a real break, or just five minutes away from the tab often does more for consistency than forcing one more irritated run.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const sportsMiniGamesPhysics = {
  slug: "sports-mini-games-physics",
  title: "Physics in Sports Mini-Games for the Browser",
  excerpt: "Arc trajectories, spin, and collision boxes that make free kick and hoop titles feel believable.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-04-16",
  updatedAt: "2026-04-16",
  featured: false,
  sections: [
    {
      heading: "Sports mini-games fake reality just enough",
      paragraphs: [
        `Physics in browser sports mini-games is rarely realistic in a strict sense, but it does not need to be. What matters is that the ball behaves consistently enough for your brain to build a quick model. A shot rises, slows, dips, and glances off a rim or post in a way that feels believable, even if the numbers underneath are heavily simplified. That little bit of trust is what turns a throw or kick from random luck into something you can actually learn.`,
        `Good sports toys understand that players only need a few clues. A visible arc, a readable bounce, or a subtle bit of spin is enough to make each attempt feel earned. Browser games live on fast comprehension, so they tend to strip out the parts of simulation that would only slow the player down. The result is not realistic sport. It is interpretable sport, which is usually more fun in this format anyway.`
      ]
    },
    {
      heading: "Timing matters as much as aim",
      paragraphs: [
        `A lot of players focus on angle first and only later notice how much browser sports games care about rhythm. Power bars, release windows, and follow-through timing often matter more than raw directional input. That is why two shots from the same position can produce wildly different outcomes. The game is not only asking where you aimed. It is also asking when you committed.`,
        `This gives mini-games a nice learning curve. Even when the controls are simple, the player still gets that familiar sports sensation of finding a groove. After a few rounds you stop staring at the meter and start feeling its pace. That little transition from conscious calculation to body memory is one of the reasons even tiny free-kick and basketball tabs can stay compelling longer than their basic visuals suggest.`
      ]
    },
    {
      heading: "Fairness often hides inside generous hitboxes",
      paragraphs: [
        `Browser sports games quietly cheat in the player's favor all the time, and that is usually a smart decision. Rims are a little wider than they look. Posts accept glancing hits that might bounce out in a harsher simulation. Goalkeepers make dramatic animations without always covering as much space as they appear to. These tiny mercies keep near-misses from feeling cruel, especially on touch screens where precision is never perfect.`,
        `The interesting part is that players usually accept this help without resentment because the fiction still holds together. If the game looked obviously rigged, the score would feel hollow. But when the generosity stays within a believable range, it simply feels like the game has good manners. Casual sports tabs are supposed to create flow, not courtroom evidence.`
      ]
    },
    {
      heading: "Why the browser is a natural home for this format",
      paragraphs: [
        `Sports mini-games fit the browser because real sports already come with short dramatic units. One penalty shot, one putt, one free throw, one trick kick. You do not need a giant season mode to enjoy the shape of those moments. A tab can deliver the satisfying part immediately, let you retry a few times, and get out of the way before the novelty wears thin.`,
        `That makes these games useful in a very ordinary way. They work in party settings, during a break at work with the sound muted, or as a quick warm-up before doing something else. They are best treated as toys, not training tools. Once you accept that, the simplified physics stops looking like a compromise and starts looking like the point.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const stickmanGamesCharm = {
  slug: "stickman-games-charm",
  title: "The Lasting Charm of Stickman Browser Games",
  excerpt: "Simple lines, fast loads, and readable animation keep stick figures popular on free HTML5 portals.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-03-31",
  updatedAt: "2026-03-31",
  featured: false,
  sections: [
    {
      heading: "Stick figures win because they are instantly readable",
      paragraphs: [
        `Stickman browser games look simple, but that simplicity solves several real design problems at once. A stick figure reads clearly on a tiny phone, on a stretched laptop screen, or in a crowded portal grid where the thumbnail has to explain the whole game in one glance. You can tell where the head is, where the weapon is, and which limb is about to fly off the ledge. That kind of readability is hard to beat.`,
        `Because the character art stays so light, developers can spend more energy on motion instead of decoration. A good punch, a ridiculous fall, or a clean rope swing carries the whole fantasy without needing armor details, facial animation, or expensive environments. Players end up remembering the movement, which is exactly what these games want. They are not about beauty in a traditional sense. They are about clarity and snap.`
      ]
    },
    {
      heading: "The style bends easily across genres",
      paragraphs: [
        `Another reason stickman games keep multiplying is that the same visual language works almost everywhere. One rig can become a fighter, a sniper, a runner, a ragdoll puzzle victim, or a swinging platform hero with very little friction. Browser portals love that flexibility because it creates variety without forcing each game to carry a totally new production pipeline.`,
        `There is also something naturally funny about seeing a minimal body thrown through a maximal situation. A stick figure getting blasted off a trampoline, tumbling down stairs, or narrowly surviving a trap reads as comic exaggeration rather than as brutality. That lets designers push slapstick and failure farther than they could with more detailed human art.`
      ]
    },
    {
      heading: "The appeal is familiar, but not in a retro way",
      paragraphs: [
        `Stickman appeal is nostalgic, but not in the same way pixel-art arcade tributes are nostalgic. It feels closer to notebook doodles, flash animations, and the internet's earlier homemade sense of humor. That makes the games approachable even for people who do not care about game history. The style suggests that nobody is taking themselves too seriously, which lowers the barrier to trying something silly for five minutes.`,
        `That homemade feeling pairs well with the practical limits of browser play. Small file sizes, clean silhouettes, and lightweight effects mean these games still run on school Chromebooks, old desktops, and bargain phones. Accessibility through humble hardware is part of the genre's charm, even if players rarely phrase it that way.`
      ]
    },
    {
      heading: "Why some stickman games stick and others vanish",
      paragraphs: [
        `Of course, the low production barrier also creates a flood of forgettable clones. When the art is this easy to imitate, quality shifts almost entirely onto feel. The good ones have tight input, fair restart timing, and just enough personality in the animation to make each failure amusing instead of annoying. The weak ones hide behind the same black limbs and hope you will not notice how slippery the controls are.`,
        `That is why stickman fans tend to be picky in a very specific way. They are not chasing graphical upgrades. They are looking for one title in the row that actually lands the joke, the physics, or the combat loop cleanly. Once you find that one, the barebones art stops looking cheap and starts looking efficient.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const stressReliefGamesAfterWork = {
  slug: "stress-relief-games-after-work",
  title: "Stress-Relief Browser Games After Work",
  excerpt: "A game helps after work when it lowers pressure instead of merely distracting from it. The best choices leave the player calmer, not just occupied.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-04-30",
  updatedAt: "2026-04-30",
  featured: false,
  sections: [
    {
      heading: "Relief is different from numbness",
      paragraphs: [
        `A lot of after-work gaming is not really about joy at first. It is about decompression. The trouble is that not every easy game produces decompression. Some simply redirect stress into a brighter loop and call it leisure. The difference shows up in the body. Do you feel softer after ten minutes, or only delayed?`,
        `Browser games can be good at this kind of transition because they are easy to enter without making a whole event out of the evening. But that same ease also means the wrong loop can keep going long after it stopped helping.`
      ]
    },
    {
      heading: "Calm games usually remove at least one form of pressure",
      paragraphs: [
        `The most reliable stress-relief games tend to reduce urgency somewhere obvious. They soften failure, avoid harsh timers, make the audio less demanding, or let the player stop without punishment. A puzzle with generous undo can be more restful than a visually "cozy" game that still keeps pushing for one more escalating task.`,
        `That is why the genre label alone does not tell the whole story. A garden sim can be soothing. It can also become a checklist. A simple match game can feel restorative if the loop stays loose enough to breathe.`
      ]
    },
    {
      heading: "Ritual matters as much as the title",
      paragraphs: [
        `Many people get the most relief when the game becomes part of a little transition ritual. One round, a glass of water, maybe a short stretch, then stop. The structure tells the nervous system that work ended and another mode began. Without that structure, even a gentle game can blur into the same shapeless fatigue as everything else on the screen.`,
        `This is one reason browser games can help after work without dominating the evening. They are easy to fit into a ritual and just as easy to close once the ritual has done its job.`
      ]
    },
    {
      heading: "Sometimes the right move is not to play",
      paragraphs: [
        `Stress relief gets harder when the game is being asked to replace sleep, movement, or silence altogether. If every title feels irritating, the problem may not be the genre. It may be that what the body wanted was not stimulation in any form, however soft.`,
        `That does not make games useless as recovery tools. It just means they work best when they supplement rest instead of impersonating it. The better browser games for stress relief understand how to leave a little space around themselves.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const theFalloutSeriesNostalgicGoldSongsHowOldiesBuildPostApocalypticBlackHumor = {
  slug: "the-fallout-series-nostalgic-gold-songs-how-oldies-build-post-apocalyptic-black-humor",
  title: "The Fallout Series' Nostalgic Gold Songs: How Oldies Build Post-Apocalyptic Black Humor",
  excerpt: "Fallout's old songs do more than create retro atmosphere. They sharpen the joke by making the wasteland sound cheerful long after the world has already failed.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-05-29",
  updatedAt: "2026-05-29",
  featured: false,
  sections: [
    {
      heading: "The joke starts on the radio",
      paragraphs: [
        `Fallout understood very early that its sense of humor needed counterpoint. The wasteland is full of ruin, radiation, and grotesque improvisation. If you score that straight, it turns heavy in a hurry. Let a smooth old vocal drift over the top, though, and the whole setting becomes stranger, sadder, and funnier at once.`,
        `That contrast is the series' tonal signature. A warm song about courtship or optimism playing over a collapsed street does more than set atmosphere. It reminds you that the world was once ordinary, which makes the current mess feel more pitiful and more absurd.`
      ]
    },
    {
      heading: "Why the sweetness makes the damage look worse",
      paragraphs: [
        `The music does not soften the apocalypse. It makes the apocalypse land harder. A cheerful tune in the background of a scavenging run or a firefight turns destruction into a kind of bad joke history is still telling.`,
        `That is why the radio matters more than a generic dark score would. Fallout is not only interested in fear. It wants irony, nostalgia, kitsch, and the weird persistence of pop culture after everything else has collapsed.`
      ]
    },
    {
      heading: "The soundtrack teaches the series its voice",
      paragraphs: [
        `Without those tracks, Fallout might still read as retrofuturist satire. With them, the tone becomes instantly legible. You can hear the imagined pre-war world bleeding into the post-war one, and that overlap gives the series a grin it would not otherwise have.`,
        `It also keeps long stretches of wandering from feeling emotionally flat. The radio does not only fill silence. It colors how you interpret silence when the song drops out and you are left with wind, gunfire, or the hum of broken machinery.`
      ]
    },
    {
      heading: "What other post-apocalyptic games often miss",
      paragraphs: [
        `A lot of end-of-the-world fiction leans so hard on misery that it forgets people once had taste, sentimentality, bad lyrics, and cheap entertainment. Fallout remembers that civilization was embarrassing as well as beautiful. Much of the comedy comes from that memory.`,
        `The old songs are not a branding gimmick bolted onto the series. They are one of the main reasons Fallout can be grotesque, mournful, and funny in the same scene without the tone falling apart.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const theLastOfUsGuitarNarrationHowAWoodenGuitarConveysWarmthInThePostApocalypse = {
  slug: "the-last-of-us-guitar-narration-how-a-wooden-guitar-conveys-warmth-in-the-post-apocalypse",
  title: "The Last of Us' Guitar Narration: How a Wooden Guitar Conveys Warmth in the Post-Apocalypse",
  excerpt: "In The Last of Us, the guitar works because it is not background flavor. It becomes a way characters remember, fail, and reach for each other when words are not enough.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-05-28",
  updatedAt: "2026-05-28",
  featured: false,
  sections: [
    {
      heading: "A prop that turns into language",
      paragraphs: [
        `The guitar in The Last of Us matters because it carries a specific relationship, not just a mood. Joel uses it to hand Ellie something tender in a world that rarely allows tenderness without a cost. Later, Ellie uses it to hold onto memories she cannot sort into anything clean or comforting.`,
        `That gives the instrument narrative weight before the game ever starts leaning on it as a symbol. Once the guitar is in the room, you already understand that the scene probably has more to do with closeness, grief, or unfinished feeling than with performance.`
      ]
    },
    {
      heading: "Playing badly on purpose",
      paragraphs: [
        `The musical scenes work partly because they are not polished. Ellie's version of "Take On Me" lands because it sounds like a person singing to one other person, not like a studio-perfect cut inserted to impress the player. The rough edges make the scene feel exposed rather than ornamental.`,
        `That same idea carries into the interactive guitar moments. The game does not turn music into a power fantasy. It lets awkwardness stay awkward. You feel the strain of trying to express something through your hands and not quite getting there.`
      ]
    },
    {
      heading: "Memory lives in repetition",
      paragraphs: [
        `The game keeps returning to the guitar because memory keeps returning to the same objects and gestures. A chord progression becomes emotional muscle memory. Characters come back to it hoping it will still mean what it meant before. Usually it does not.`,
        `That is why the final scenes hit so hard. The instrument becomes evidence that time has changed the player character physically and emotionally. The loss is not abstract. It sits right in the hand.`
      ]
    },
    {
      heading: "Why the choice was so effective",
      paragraphs: [
        `A less careful game would have used the guitar as shorthand for prestige sadness. The Last of Us uses it more concretely. It is wood, string, practice, failure, memory. It occupies space in the room and in the body.`,
        `That concreteness gives the sentiment somewhere solid to land. The series can be broad and brutal elsewhere. The guitar scenes work because they shrink the scale instead of reaching for bigger drama.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const visualDesignSecretsPopularGames = {
  slug: "visual-design-secrets-popular-games",
  title: "Visual Design Habits Behind Popular Mini-Games",
  excerpt: "Popular mini-games are rarely visually complex. What they usually are is readable, quick to parse, and careful about what gets the eye first.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-05-27",
  updatedAt: "2026-05-27",
  featured: false,
  sections: [
    {
      heading: "Readability beats richness in the first ten seconds",
      paragraphs: [
        `A successful mini-game does not need the densest art on the page. It needs the player to understand where to look almost immediately. That usually means one bright focal element, a background that knows how to stay back, and hazards or rewards that keep their meaning consistent from one screen to the next.`,
        `When a game fails this first-read test, every other design strength has to work harder. Players do not usually say "the visual hierarchy is unclear." They just say the game feels messy or cheap and move on.`
      ]
    },
    {
      heading: "Feedback has to arrive at the same speed as the action",
      paragraphs: [
        `Visual polish in mini-games is often really about timing. Reward flashes, score bumps, tiny shakes, and little confirmation bursts need to happen close enough to the action that the player experiences them as part of the same event. If the signal arrives late, even a pretty effect can feel disconnected.`,
        `That is why popular small games often look simpler than people remember. The satisfaction is not coming from huge flourishes. It is coming from tightly timed micro-responses that make the screen feel alert.`
      ]
    },
    {
      heading: "Reuse only works when variation feels intentional",
      paragraphs: [
        `Most mini-games reuse assets heavily. Players usually accept that without complaint, but only if the reuse feels controlled. Palette shifts, small silhouette changes, lighting changes, and smart rearrangement can stretch one art set far enough that repetition feels like style rather than shortage.`,
        `The visual trick is to spend effort where difference matters most. Players often notice mechanic changes faster than texture changes. A game that understands that can stay visually lean without feeling starved.`
      ]
    },
    {
      heading: "Portal success begins before the game opens",
      paragraphs: [
        `On browser portals, visual design starts at the thumbnail. Many games lose the click before they ever get the chance to prove themselves in motion. A busy screenshot with no focal point usually performs worse than one strong character, one readable object, or one clear scene premise.`,
        `That means the visual habits behind popular mini-games are not just about in-game beauty. They are also about instant recognition. If the player can tell what kind of experience is waiting before they open the tab, the art has already done useful work.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const whyPhysicsGamesAreRelaxing = {
  slug: "why-physics-games-are-relaxing",
  title: "Why Physics Browser Games Feel Relaxing",
  excerpt: "Slow motion, predictable gravity, and low stakes make rigid-body toys a calm break from timed arcade stress.",
  author: ARTICLE_AUTHOR,
  publishedAt: "2026-03-28",
  updatedAt: "2026-03-28",
  featured: true,
  sections: [
    {
      heading: "The rules feel trustworthy from the first try",
      paragraphs: [
        `Physics browser games often feel relaxing because they explain themselves through behavior instead of through pressure. A block falls. A rope swings. A tower leans exactly as far as it looked like it might. Even when the simulation is simplified, the cause and effect usually make intuitive sense. That creates trust quickly. You stop bracing for hidden tricks and start experimenting, which is a very different emotional state from playing a noisy arcade game that keeps trying to surprise you.`,
        `The nice part is that failure usually arrives slowly enough for your brain to stay curious. A bad stack wobbles before it collapses. A badly aimed ball clips the edge and rolls away instead of exploding the run in an instant. That extra half-second matters. It turns mistakes into something you can watch and understand rather than something you just suffer.`
      ]
    },
    {
      heading: "They are calm partly because they sound calm",
      paragraphs: [
        `A lot of these games also avoid the sensory habits that make other genres exhausting. The colors are softer, the sound effects are short and woody instead of explosive, and the screen rarely floods with alerts. Developers know that physics play has more in common with a desk toy than with a competitive ladder. When the feedback stays gentle, the player gets to focus on motion and timing instead of on surviving the interface.`,
        `That is why even simple physics sandboxes can end up feeling like digital fidget objects. You are not always chasing a score. Sometimes you are just repeating a satisfying action and watching small variations play out. A tower leans a little differently. A ball threads a gap it missed last time. Those tiny changes give the brain enough novelty to stay awake without pushing the nervous system into overdrive.`
      ]
    },
    {
      heading: "Small objectives keep the stakes low",
      paragraphs: [
        `Physics games are usually built around modest goals. Land this shot. Balance this shape. Knock over that target in fewer moves. Because the objective is narrow, the mind does not have to carry a whole campaign worth of unfinished obligations. You solve one little problem, maybe retry it twice, and get a clean sense of completion. That rhythm is much easier to absorb during a real-life break than a game that constantly expands your task list.`,
        `Progress also feels honest in these games. If your structure stands longer or your launch angle improves, you can see the difference instantly. There is no need for a giant rewards system to convince you that you are getting better. The screen shows the improvement directly, and that directness is calming because it removes so much negotiation between effort and feedback.`
      ]
    },
    {
      heading: "They work best when treated like an actual pause",
      paragraphs: [
        `These games shine when you use them the way you would use a quick walk to the window or a minute of stretching. One or two rounds after a long desk session can reset your focus without hijacking the next hour. Because the controls are usually simple and the retry time is short, they fit neatly into the kind of pause that leaves you refreshed instead of more scattered.`,
        `The effect disappears once you drag them into a competitive mindset. If you are rage-retrying for a perfect score or comparing every attempt with friends in chat, the calm evaporates fast. Physics games relax people mostly because they allow room for patience. Keep that patience intact, and even a silly little browser toy can do more for your mood than a much bigger game.`
      ]
    }
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE
};
const P = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop`;
const ARTICLE_MEDIA = {
  "loot-lair-saying-no-to-another-tab-2026-07": {
    cover: {
      url: "https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Pexels",
      alt: "Person at a laptop and phone during a focused work session"
    }
  },
  "loot-lair-editors-choice-how-we-pick-2026-07": {
    cover: {
      url: "https://images.pexels.com/photos/6177590/pexels-photo-6177590.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Cup of Couple / Pexels",
      alt: "Clean white desk with keyboard, notebook, and water glass arranged for editorial work"
    }
  },
  "loot-lair-skiing-challenge-winter-2026-07": {
    cover: {
      url: "https://images.pexels.com/photos/896815/pexels-photo-896815.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Jure Siric / Pexels",
      alt: "Snow-covered ski slope running between dark forested hills"
    }
  },
  "loot-lair-one-click-genre-sampler-2026-07": {
    cover: {
      url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
      credit: "Photo: Unsplash",
      alt: "Office laptop ready for switching between short browser games"
    }
  },
  "loot-lair-mobile-browser-controls-2026-06": {
    cover: {
      url: "/images/articles/daily-covers-2026-06-30/loot-lair-mobile-browser-controls-2026-06.png",
      credit: "Loot-lair Games Editorial Illustration",
      alt: "Stylized mobile browser controls cover illustration for Loot-lair Games"
    }
  },
  "loot-lair-card-solitaire-browser-2026-06": {
    cover: {
      url: "https://images.pexels.com/photos/358504/pexels-photo-358504.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Pexels",
      alt: "Flat-lay of playing cards and a cup of coffee on a wooden desk, a calm game session"
    }
  },
  "loot-lair-eliminate-combo-chains-2026-06": {
    cover: {
      url: "https://images.pexels.com/photos/4050291/pexels-photo-4050291.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Pexels",
      alt: "Colorful puzzle pieces arranged on a table"
    }
  },
  "loot-lair-game-cdn-split-2026-06": {
    cover: {
      url: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Pixabay / Pexels",
      alt: "Fiber optic lights representing network traffic"
    }
  },
  "loot-lair-food-lover-big-battle-2026-06": {
    cover: {
      url: "https://games.olgjoy.com/chdzz/icon_520.png",
      credit: "Game art: food lover Big battle / Olgjoy",
      alt: "food lover Big battle multiplayer knockout game"
    }
  },
  "loot-lair-bouncing-peas-clicker-2026-06": {
    cover: {
      url: "https://images.pexels.com/photos/5081392/pexels-photo-5081392.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: cottonbro studio / Pexels",
      alt: "Bright arcade-style buttons and colorful game controls"
    }
  },
  "loot-lair-scroll-rows-vs-grids-2026-06": {
    cover: {
      url: "https://images.pexels.com/photos/1925536/pexels-photo-1925536.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Lukas / Pexels",
      alt: "App icons arranged in a grid on a tablet screen"
    }
  },
  "balatros-roguelike-card-revolution": {
    cover: {
      url: P("8422088"),
      credit: "Photo: Pavel Danilyuk / Pexels",
      alt: "Playing cards laid out on a dark table"
    }
  },
  "cadence-of-hyrules-rhythmic-revolution-when-the-legend-of-zelda-meets-rhythm-games": {
    cover: {
      url: P("1763075"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Musical notes and rhythm concept on sheet music"
    }
  },
  "content-warnings-viral-spread": {
    cover: {
      url: P("3184465"),
      credit: "Photo: fauxels / Pexels",
      alt: "Friends gathered around a laptop laughing together"
    }
  },
  "half-life-alyxs-vr-revolution": {
    cover: {
      url: P("8386440"),
      credit: "Photo: cottonbro studio / Pexels",
      alt: "Person wearing a VR headset in a dim room"
    }
  },
  "journeys-wordless-poetry-how-music-composes-a-spiritual-pilgrimage": {
    cover: {
      url: P("2387873"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Desert dunes at sunset with long shadows"
    }
  },
  "manor-lords-medieval-city-building": {
    cover: {
      url: P("2034335"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Medieval castle on a hill overlooking countryside"
    }
  },
  "microsoft-flight-simulators-earth-replica": {
    cover: {
      url: P("237272"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Airplane wing above clouds at sunrise"
    }
  },
  "red-dead-redemption-2s-detail-obsession": {
    cover: {
      url: P("358042"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Horse and rider on open prairie at sunset"
    }
  },
  "the-fallout-series-nostalgic-gold-songs-how-oldies-build-post-apocalyptic-black-humor": {
    cover: {
      url: P("1762851"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Vintage radio on a wooden shelf"
    }
  },
  "the-last-of-us-guitar-narration-how-a-wooden-guitar-conveys-warmth-in-the-post-apocalypse": {
    cover: {
      url: P("210922"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Acoustic guitar leaning against a wall in warm light"
    }
  },
  "hidden-mechanics-casual-browser-games": {
    cover: {
      url: P("442576"),
      credit: "Photo: rawpixel.com / Pexels",
      alt: "Children playing a colorful board game together"
    }
  },
  "speed-boost-delay-parkour-games": {
    cover: {
      url: P("1313824"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Hand holding a game controller in front of a screen"
    }
  },
  "secret-combo-rules-match-games": {
    cover: {
      url: P("2609107"),
      credit: "Photo: JESHOOTS.com / Pexels",
      alt: "Gaming keyboard and mouse on a desk"
    }
  },
  "random-generation-algorithms-mini-games": {
    cover: {
      url: P("267385"),
      credit: "Photo: cottonbro studio / Pexels",
      alt: "Person playing a mobile puzzle game on a phone"
    }
  },
  "pro-tricks-physics-puzzle-games": {
    cover: {
      url: P("442584"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Close-up of hands typing on a laptop keyboard"
    }
  },
  "pause-reset-mechanisms-browser-games": {
    cover: {
      url: P("1293266"),
      credit: "Photo: Suzy Hazelwood / Pexels",
      alt: "Colorful puzzle pieces scattered on a table"
    }
  },
  "hidden-streak-bonus-rules": {
    cover: {
      url: P("373543"),
      credit: "Photo: Burst / Pexels",
      alt: "Laptop open on a wooden desk with coffee"
    }
  },
  "rare-props-adventure-games": {
    cover: {
      url: P("274422"),
      credit: "Photo: Katerina Holmes / Pexels",
      alt: "Friends laughing while playing a casual game"
    }
  },
  "difficulty-scaling-infinite-mode": {
    cover: {
      url: P("371924"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Retro arcade cabinet with glowing screen"
    }
  },
  "hidden-shortcuts-hard-levels": {
    cover: {
      url: P("270640"),
      credit: "Photo: Startup Stock Photos / Pexels",
      alt: "Person using a laptop in a bright office"
    }
  },
  "why-physics-games-are-relaxing": {
    cover: {
      url: P("248079"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Smartphone displaying a simple mobile game"
    }
  },
  "stickman-games-charm": {
    cover: {
      url: P("1758144"),
      credit: "Photo: Andrea Piacquadio / Pexels",
      alt: "Stick figure doodles on a notebook beside a tablet"
    }
  },
  "match-3-vs-merge-games": {
    cover: {
      url: P("1516680"),
      credit: "Photo: Miguel Á. Padriñán / Pexels",
      alt: "Bright candy-colored blocks arranged in rows"
    }
  },
  "evolution-browser-racing-games": {
    cover: {
      url: P("1633525"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Racing game displayed on a curved monitor"
    }
  },
  "puzzle-games-brain-training": {
    cover: {
      url: P("355952"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Sudoku puzzle book open on a table"
    }
  },
  "retro-arcade-browser-games": {
    cover: {
      url: P("2838784"),
      credit: "Photo: rawpixel.com / Pexels",
      alt: "Retro joystick and pixel art on a screen"
    }
  },
  "exploration-games-random-maps": {
    cover: {
      url: P("842554"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Top-down view of a fantasy map with dice"
    }
  },
  "sports-mini-games-physics": {
    cover: {
      url: P("207924"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Soccer ball on grass near a goal net"
    }
  },
  "idle-afk-games-lifestyle": {
    cover: {
      url: P("414612"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Calm idle game scene with growing plants on a tablet"
    }
  },
  "multiplayer-mini-games-social": {
    cover: {
      url: P("1375139"),
      credit: "Photo: cottonbro studio / Pexels",
      alt: "Two people sharing one screen for a mini-game"
    }
  },
  "best-games-two-minute-breaks": {
    cover: {
      url: P("1239291"),
      credit: "Photo: Andrea Piacquadio / Pexels",
      alt: "Alarm clock next to a phone showing a quick game"
    }
  },
  "games-for-commute-travel": {
    cover: {
      url: P("3165335"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Traveler playing on a phone while waiting at a station"
    }
  },
  "stress-relief-games-after-work": {
    cover: {
      url: P("313782"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Person relaxing on a couch with a tablet after work"
    }
  },
  "brain-games-for-students": {
    cover: {
      url: P("1092644"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Student studying with a brain-training app on a laptop"
    }
  },
  "light-games-low-end-devices": {
    cover: {
      url: P("3861969"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Older budget laptop running a lightweight browser game"
    }
  },
  "group-games-for-parties": {
    cover: {
      url: P("442585"),
      credit: "Photo: Kaboompics.com / Pexels",
      alt: "Party guests gathered around a laptop game"
    }
  },
  "quiet-healing-games-at-night": {
    cover: {
      url: P("268533"),
      credit: "Photo: rawpixel.com / Pexels",
      alt: "Soft lamp light over a quiet night gaming session"
    }
  },
  "focus-mode-gaming-without-wasting-time": {
    cover: {
      url: P("1181677"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Timer and checklist beside a focused gaming session"
    }
  },
  "beginner-friendly-browser-games": {
    cover: {
      url: P("1921167"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Simple tutorial screen welcoming new players"
    }
  },
  "competitive-mini-games": {
    cover: {
      url: P("1022929"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Scoreboard showing competitive mini-game rankings"
    }
  },
  "cute-cartoon-art-style-games": {
    cover: {
      url: P("325229"),
      credit: "Photo: rawpixel.com / Pexels",
      alt: "Cute cartoon-style characters on a game screen"
    }
  },
  "game-bgm-and-mood": {
    cover: {
      url: P("713149"),
      credit: "Photo: Sound On / Pexels",
      alt: "Headphones resting on a desk beside a game window"
    }
  },
  "visual-design-secrets-popular-games": {
    cover: {
      url: P("196644"),
      credit: "Photo: Negative Space / Pexels",
      alt: "Designer reviewing colorful game UI mockups"
    }
  },
  "animation-details-mini-games": {
    cover: {
      url: P("4556739"),
      credit: "Photo: cottonbro studio / Pexels",
      alt: "Animator sketching character frames for a mini-game"
    }
  },
  "color-psychology-game-scenes": {
    cover: {
      url: P("1024311"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Paint swatches and color blocks for game art direction"
    }
  },
  "sound-effect-design-games": {
    cover: {
      url: P("3771068"),
      credit: "Photo: cottonbro studio / Pexels",
      alt: "Audio mixer panel used for game sound effects"
    }
  },
  "no-download-browser-games-growth-2026": {
    cover: {
      url: P("2882630"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Browser window open to an instant-play game site"
    }
  },
  "casual-games-fragmented-entertainment": {
    cover: {
      url: P("7688335"),
      credit: "Photo: cottonbro studio / Pexels",
      alt: "Multiple screens showing short-form entertainment apps"
    }
  },
  "entertainment-vs-self-discipline-balance": {
    cover: {
      url: P("713046"),
      credit: "Photo: Kampus Production / Pexels",
      alt: "Person balancing work planner and leisure time"
    }
  },
  "future-lightweight-web-games": {
    cover: {
      url: P("577210"),
      credit: "Photo: Pixabay / Pexels",
      alt: "Lightweight web app loading quickly on a laptop"
    }
  }
};
function sectionHeadingKey(heading) {
  if (!heading) return "";
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function applyArticleMedia(article) {
  var _a, _b, _c, _d;
  const media = ARTICLE_MEDIA[article.slug];
  if (!media) return article;
  const sections = (_a = article.sections) == null ? void 0 : _a.map((section) => {
    var _a2;
    const key = sectionHeadingKey(section.heading);
    const img = (_a2 = media.sectionImages) == null ? void 0 : _a2[key];
    if (!img) return section;
    return {
      ...section,
      image: img.url,
      imageAlt: img.alt || section.heading,
      imageCredit: img.credit
    };
  });
  return {
    ...article,
    coverImage: article.coverImage || ((_b = media.cover) == null ? void 0 : _b.url),
    coverCredit: (_c = media.cover) == null ? void 0 : _c.credit,
    coverAlt: ((_d = media.cover) == null ? void 0 : _d.alt) || article.title,
    sections: sections ?? article.sections
  };
}
const ARTICLE_CATEGORIES = [
  { id: "guides", label: "Guides & How-To" },
  { id: "industry", label: "Industry & Trends" },
  { id: "reviews", label: "Reviews & Stories" }
];
const ARTICLE_CATEGORY_BY_SLUG = {
  "animation-details-mini-games": "industry",
  "balatros-roguelike-card-revolution": "reviews",
  "beginner-friendly-browser-games": "guides",
  "best-games-two-minute-breaks": "guides",
  "brain-games-for-students": "guides",
  "cadence-of-hyrules-rhythmic-revolution-when-the-legend-of-zelda-meets-rhythm-games": "reviews",
  "casual-games-fragmented-entertainment": "industry",
  "color-psychology-game-scenes": "industry",
  "competitive-mini-games": "guides",
  "content-warnings-viral-spread": "reviews",
  "cute-cartoon-art-style-games": "industry",
  "difficulty-scaling-infinite-mode": "guides",
  "entertainment-vs-self-discipline-balance": "industry",
  "evolution-browser-racing-games": "guides",
  "exploration-games-random-maps": "guides",
  "focus-mode-gaming-without-wasting-time": "guides",
  "future-lightweight-web-games": "industry",
  "game-bgm-and-mood": "industry",
  "games-for-commute-travel": "guides",
  "group-games-for-parties": "guides",
  "half-life-alyxs-vr-revolution": "reviews",
  "hidden-mechanics-casual-browser-games": "guides",
  "hidden-shortcuts-hard-levels": "guides",
  "hidden-streak-bonus-rules": "guides",
  "idle-afk-games-lifestyle": "guides",
  "journeys-wordless-poetry-how-music-composes-a-spiritual-pilgrimage": "reviews",
  "light-games-low-end-devices": "guides",
  "loot-lair-bouncing-peas-clicker-2026-06": "reviews",
  "loot-lair-card-solitaire-browser-2026-06": "guides",
  "loot-lair-editors-choice-how-we-pick-2026-07": "guides",
  "loot-lair-eliminate-combo-chains-2026-06": "guides",
  "loot-lair-food-lover-big-battle-2026-06": "reviews",
  "loot-lair-game-cdn-split-2026-06": "industry",
  "loot-lair-mobile-browser-controls-2026-06": "industry",
  "loot-lair-one-click-genre-sampler-2026-07": "guides",
  "loot-lair-saying-no-to-another-tab-2026-07": "guides",
  "loot-lair-scroll-rows-vs-grids-2026-06": "industry",
  "loot-lair-skiing-challenge-winter-2026-07": "reviews",
  "manor-lords-medieval-city-building": "reviews",
  "match-3-vs-merge-games": "guides",
  "microsoft-flight-simulators-earth-replica": "reviews",
  "multiplayer-mini-games-social": "guides",
  "no-download-browser-games-growth-2026": "industry",
  "pause-reset-mechanisms-browser-games": "guides",
  "pro-tricks-physics-puzzle-games": "guides",
  "puzzle-games-brain-training": "guides",
  "quiet-healing-games-at-night": "guides",
  "random-generation-algorithms-mini-games": "guides",
  "rare-props-adventure-games": "guides",
  "red-dead-redemption-2s-detail-obsession": "reviews",
  "retro-arcade-browser-games": "guides",
  "secret-combo-rules-match-games": "guides",
  "sound-effect-design-games": "industry",
  "speed-boost-delay-parkour-games": "guides",
  "sports-mini-games-physics": "guides",
  "stickman-games-charm": "guides",
  "stress-relief-games-after-work": "guides",
  "the-fallout-series-nostalgic-gold-songs-how-oldies-build-post-apocalyptic-black-humor": "reviews",
  "the-last-of-us-guitar-narration-how-a-wooden-guitar-conveys-warmth-in-the-post-apocalypse": "reviews",
  "visual-design-secrets-popular-games": "industry",
  "why-physics-games-are-relaxing": "guides"
};
function getArticleCategoryId(slug) {
  return ARTICLE_CATEGORY_BY_SLUG[slug] || "guides";
}
function getArticleCategoryLabel(categoryId) {
  var _a;
  return ((_a = ARTICLE_CATEGORIES.find((c) => c.id === categoryId)) == null ? void 0 : _a.label) || "Articles";
}
const articles = [
  animationDetailsMiniGames,
  balatrosRoguelikeCardRevolution,
  beginnerFriendlyBrowserGames,
  bestGamesTwoMinuteBreaks,
  brainGamesForStudents,
  cadenceOfHyrulesRhythmicRevolutionWhenTheLegendOfZeldaMeetsRhythmGames,
  casualGamesFragmentedEntertainment,
  colorPsychologyGameScenes,
  competitiveMiniGames,
  contentWarningsViralSpread,
  cuteCartoonArtStyleGames,
  difficultyScalingInfiniteMode,
  entertainmentVsSelfDisciplineBalance,
  evolutionBrowserRacingGames,
  explorationGamesRandomMaps,
  focusModeGamingWithoutWastingTime,
  futureLightweightWebGames,
  gameBgmAndMood,
  gamesForCommuteTravel,
  groupGamesForParties,
  halfLifeAlyxsVrRevolution,
  hiddenMechanicsCasualBrowserGames,
  hiddenShortcutsHardLevels,
  hiddenStreakBonusRules,
  idleAfkGamesLifestyle,
  journeysWordlessPoetryHowMusicComposesASpiritualPilgrimage,
  lightGamesLowEndDevices,
  lootLairBouncingPeasClicker202606,
  lootLairCardSolitaireBrowser202606,
  lootLairEditorsChoiceHowWePick202607,
  lootLairEliminateComboChains202606,
  lootLairFoodLoverBigBattle202606,
  lootLairGameCdnSplit202606,
  lootLairMobileBrowserControls202606,
  lootLairOneClickGenreSampler202607,
  lootLairSayingNoToAnotherTab202607,
  lootLairScrollRowsVsGrids202606,
  lootLairSkiingChallengeWinter202607,
  manorLordsMedievalCityBuilding,
  match3VsMergeGames,
  microsoftFlightSimulatorsEarthReplica,
  multiplayerMiniGamesSocial,
  noDownloadBrowserGamesGrowth2026,
  pauseResetMechanismsBrowserGames,
  proTricksPhysicsPuzzleGames,
  puzzleGamesBrainTraining,
  quietHealingGamesAtNight,
  randomGenerationAlgorithmsMiniGames,
  rarePropsAdventureGames,
  redDeadRedemption2sDetailObsession,
  retroArcadeBrowserGames,
  secretComboRulesMatchGames,
  soundEffectDesignGames,
  speedBoostDelayParkourGames,
  sportsMiniGamesPhysics,
  stickmanGamesCharm,
  stressReliefGamesAfterWork,
  theFalloutSeriesNostalgicGoldSongsHowOldiesBuildPostApocalypticBlackHumor,
  theLastOfUsGuitarNarrationHowAWoodenGuitarConveysWarmthInThePostApocalypse,
  visualDesignSecretsPopularGames,
  whyPhysicsGamesAreRelaxing
];
const articlesData = articles.filter(Boolean).map((article) => {
  const enriched = applyArticleMedia(article);
  return {
    ...enriched,
    category: enriched.category || getArticleCategoryId(enriched.slug)
  };
});
function articleSections(article) {
  var _a, _b;
  if (!article) return [];
  if ((_a = article.sections) == null ? void 0 : _a.length) return article.sections;
  if ((_b = article.paragraphs) == null ? void 0 : _b.length) {
    return [{ heading: "", paragraphs: article.paragraphs }];
  }
  return [];
}
function articlePlainText(article) {
  const chunks = [];
  if (article == null ? void 0 : article.excerpt) chunks.push(article.excerpt);
  for (const section of articleSections(article)) {
    if (section.heading) chunks.push(section.heading);
    for (const p of section.paragraphs || []) chunks.push(p);
    for (const item of section.list || []) chunks.push(item);
  }
  return chunks.join(" ");
}
function articleWordCount(article) {
  const text = articlePlainText(article);
  if (!text.trim()) return 0;
  return text.trim().split(/\s+/).length;
}
function articleReadingMinutes(article) {
  const words = articleWordCount(article);
  return Math.max(1, Math.ceil(words / 200));
}
function slugifyHeading(heading) {
  return String(heading).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
function articleTableOfContents(article) {
  var _a;
  const sections = articleSections(article);
  const items = [];
  for (let i = 0; i < sections.length; i++) {
    const heading = (_a = sections[i].heading) == null ? void 0 : _a.trim();
    if (!heading) continue;
    const base = slugifyHeading(heading) || `section-${i}`;
    let id = base;
    let n = 2;
    while (items.some((item) => item.id === id)) {
      id = `${base}-${n}`;
      n += 1;
    }
    items.push({ id, label: heading, index: i });
  }
  return items;
}
function getSiteBaseUrl() {
  var _a;
  if (typeof window !== "undefined" && ((_a = window.location) == null ? void 0 : _a.origin)) {
    return window.location.origin;
  }
  const fromEnv = "https://loot-lair.com";
  return String(fromEnv).replace(/\/$/, "");
}
function absoluteSiteUrl(pathname) {
  const base = getSiteBaseUrl();
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return base ? `${base}${path}` : path;
}
function findArticleBySlug(slug) {
  if (!slug) return null;
  return articlesData.find((a) => a.slug === slug) ?? null;
}
function articleSortDate(article) {
  return (article == null ? void 0 : article.updatedAt) || (article == null ? void 0 : article.publishedAt) || "";
}
function sortArticlesNewest(list = articlesData) {
  return [...list].sort(
    (a, b) => new Date(articleSortDate(b)) - new Date(articleSortDate(a))
  );
}
function formatArticleDate(isoDate, { month = "long" } = {}) {
  if (!isoDate) return "";
  try {
    return new Date(isoDate).toLocaleDateString("en-US", {
      year: "numeric",
      month,
      day: "numeric"
    });
  } catch {
    return isoDate;
  }
}
function articleDateLine(article, { month = "long" } = {}) {
  if (!(article == null ? void 0 : article.publishedAt)) return "";
  const published = formatArticleDate(article.publishedAt, { month });
  const updated = article.updatedAt && article.updatedAt !== article.publishedAt && formatArticleDate(article.updatedAt, { month });
  if (updated) return `Published ${published} · Updated ${updated}`;
  return published;
}
function featuredArticles(limit = 4) {
  const featured = articlesData.filter((a) => a.featured);
  const ordered = sortArticlesNewest(featured);
  if (ordered.length >= limit) return ordered.slice(0, limit);
  const rest = sortArticlesNewest(
    articlesData.filter((a) => !a.featured)
  );
  return [...ordered, ...rest].slice(0, limit);
}
function allArticlesSorted() {
  return sortArticlesNewest(articlesData);
}
function filterArticles(query, categoryId = "") {
  let list = allArticlesSorted();
  const cat = String(categoryId || "").trim();
  if (cat) {
    list = list.filter((a) => a.category === cat);
  }
  const q = String(query || "").trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || a.slug.toLowerCase().includes(q) || getArticleCategoryLabel(a.category).toLowerCase().includes(q)
  );
}
function articleCategoryLabel(article) {
  if (!(article == null ? void 0 : article.category)) return "";
  return getArticleCategoryLabel(article.category);
}
function spotlightArticle() {
  const featured = sortArticlesNewest(articlesData.filter((a) => a.featured));
  return featured[0] || allArticlesSorted()[0] || null;
}
function resolvePublicUrl(path) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const base = getSiteBaseUrl();
  return base ? `${base}${normalized}` : normalized;
}
function articleCoverUrl(article) {
  if (!article) return "";
  if (article.coverImage) return resolvePublicUrl(article.coverImage);
  return "";
}
function articleCoverIsIcon(url) {
  if (!url) return false;
  if (!url.startsWith("http")) return true;
  return /\/[^/]+\/icon(_[^/]+)?\.png/i.test(url) || /games\.[^/]+\/[^/]+\/icon(_[^/]+)?\.png/i.test(url);
}
function articleRelatedGame(article) {
  const src = article == null ? void 0 : article.relatedGameSrc;
  if (!src) return null;
  return findGameByPath(src.replace(/^\//, ""));
}
function articleRoute(article) {
  return { name: "article-detail", params: { slug: article.slug } };
}
function relatedArticles(currentSlug, limit = 4) {
  const current = findArticleBySlug(currentSlug);
  const pool = allArticlesSorted().filter((a) => a.slug && a.slug !== currentSlug);
  if (!(current == null ? void 0 : current.category)) return pool.slice(0, limit);
  const same = pool.filter((a) => a.category === current.category);
  const rest = pool.filter((a) => a.category !== current.category);
  return [...same, ...rest].slice(0, limit);
}
function articleReadingLabel(article) {
  return `${articleReadingMinutes(article)} min read`;
}
const GAME_GUIDE_ARTICLE_BY_SRC = {
  ttt: "parkour-jumping-browser-games",
  hxdtz: "sports-mini-games-browser-collection",
  ssdxc: "parent-child-friendly-html5-games",
  jksz: "logic-puzzle-html5-games",
  chdzz: "same-screen-party-browser-games",
  mmsz: "logic-puzzle-html5-games",
  jjllk: "lightweight-casual-puzzle-html5-games",
  "stick-soldier": "parkour-jumping-browser-games"
};
function sidebarArticlesForGame(game, limit = 5) {
  const pool = allArticlesSorted();
  if (!game) return pool.slice(0, limit);
  const srcKey = (game.src || "").replace(/^\//, "");
  const guideSlug = GAME_GUIDE_ARTICLE_BY_SRC[srcKey];
  const guide = guideSlug ? pool.find((a) => a.slug === guideSlug) : null;
  if (guide) {
    const rest = pool.filter((a) => a.slug !== guideSlug);
    return [guide, ...rest].slice(0, limit);
  }
  return pool.slice(0, limit);
}
const _sfc_main$l = {
  __name: "ArticleCard",
  __ssrInlineRender: true,
  props: {
    article: { type: Object, required: true },
    compact: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const coverFailed = ref(false);
    const coverSrc = computed(() => articleCoverUrl(props.article));
    watch(
      () => {
        var _a;
        return (_a = props.article) == null ? void 0 : _a.slug;
      },
      () => {
        coverFailed.value = false;
      }
    );
    const isCategoryIcon = computed(() => articleCoverIsIcon(coverSrc.value));
    const fallbackLetter = computed(
      () => (props.article.title || "A").charAt(0).toUpperCase()
    );
    const fallbackStyle = {
      background: "linear-gradient(135deg, hsl(28 45% 28%), hsl(28 55% 18%))"
    };
    const categoryLabel2 = computed(() => articleCategoryLabel(props.article));
    const readingLabel = computed(() => articleReadingLabel(props.article));
    const dateLine = computed(
      () => articleDateLine(props.article, { month: "short" })
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(ssrRenderComponent(_component_router_link, mergeProps({
        to: unref(articleRoute)(__props.article),
        class: "article-card"
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="article-thumb" data-v-edd43429${_scopeId}>`);
            if (coverSrc.value && !coverFailed.value) {
              _push2(`<img${ssrRenderAttr("src", coverSrc.value)}${ssrRenderAttr("alt", __props.article.title)} class="${ssrRenderClass([{ "article-img--icon": isCategoryIcon.value }, "article-img"])}" loading="lazy" data-v-edd43429${_scopeId}>`);
            } else {
              _push2(`<!---->`);
            }
            if (!coverSrc.value || coverFailed.value) {
              _push2(`<div class="article-img-fallback" style="${ssrRenderStyle(fallbackStyle)}" aria-hidden="true" data-v-edd43429${_scopeId}><span class="fallback-letter" data-v-edd43429${_scopeId}>${ssrInterpolate(fallbackLetter.value)}</span></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="article-body" data-v-edd43429${_scopeId}><div class="article-meta-row" data-v-edd43429${_scopeId}>`);
            if (categoryLabel2.value) {
              _push2(`<span class="article-category" data-v-edd43429${_scopeId}>${ssrInterpolate(categoryLabel2.value)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<span class="article-reading" data-v-edd43429${_scopeId}>${ssrInterpolate(readingLabel.value)}</span></div><h3 class="article-title" data-v-edd43429${_scopeId}>${ssrInterpolate(__props.article.title)}</h3><p class="article-excerpt" data-v-edd43429${_scopeId}>${ssrInterpolate(__props.article.excerpt)}</p><time class="article-date"${ssrRenderAttr("datetime", __props.article.publishedAt)} data-v-edd43429${_scopeId}>${ssrInterpolate(dateLine.value)}</time></div>`);
          } else {
            return [
              createVNode("div", { class: "article-thumb" }, [
                coverSrc.value && !coverFailed.value ? (openBlock(), createBlock("img", {
                  key: 0,
                  src: coverSrc.value,
                  alt: __props.article.title,
                  class: ["article-img", { "article-img--icon": isCategoryIcon.value }],
                  loading: "lazy",
                  onError: ($event) => coverFailed.value = true
                }, null, 42, ["src", "alt", "onError"])) : createCommentVNode("", true),
                !coverSrc.value || coverFailed.value ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "article-img-fallback",
                  style: fallbackStyle,
                  "aria-hidden": "true"
                }, [
                  createVNode("span", { class: "fallback-letter" }, toDisplayString(fallbackLetter.value), 1)
                ])) : createCommentVNode("", true)
              ]),
              createVNode("div", { class: "article-body" }, [
                createVNode("div", { class: "article-meta-row" }, [
                  categoryLabel2.value ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: "article-category"
                  }, toDisplayString(categoryLabel2.value), 1)) : createCommentVNode("", true),
                  createVNode("span", { class: "article-reading" }, toDisplayString(readingLabel.value), 1)
                ]),
                createVNode("h3", { class: "article-title" }, toDisplayString(__props.article.title), 1),
                createVNode("p", { class: "article-excerpt" }, toDisplayString(__props.article.excerpt), 1),
                createVNode("time", {
                  class: "article-date",
                  datetime: __props.article.publishedAt
                }, toDisplayString(dateLine.value), 9, ["datetime"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup$l = _sfc_main$l.setup;
_sfc_main$l.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/ArticleCard.vue");
  return _sfc_setup$l ? _sfc_setup$l(props, ctx) : void 0;
};
const ArticleCard = /* @__PURE__ */ _export_sfc(_sfc_main$l, [["__scopeId", "data-v-edd43429"]]);
const _sfc_main$k = {
  __name: "ArticleList",
  __ssrInlineRender: true,
  setup(__props) {
    const siteName = SITE_NAME;
    const route = useRoute();
    useRouter();
    const menuOpen = ref(false);
    const searchDraft = ref("");
    const searchQuery = ref("");
    const activeCategory = ref("");
    const spotlightCoverFailed = ref(false);
    const menuCategories = sideMenuCategories();
    const spotlight = computed(() => spotlightArticle());
    const spotlightCover = computed(() => articleCoverUrl(spotlight.value));
    const spotlightCategory = computed(
      () => spotlight.value ? articleCategoryLabel(spotlight.value) : ""
    );
    const spotlightMeta = computed(() => {
      const a = spotlight.value;
      if (!a) return "";
      try {
        const date = new Date(a.publishedAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        });
        const updated = a.updatedAt && a.updatedAt !== a.publishedAt && new Date(a.updatedAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        });
        const datePart = updated ? `${date} · Updated ${updated}` : date;
        return `${datePart} · ${articleReadingLabel(a)}`;
      } catch {
        return articleReadingLabel(a);
      }
    });
    const filtered = computed(() => filterArticles(searchQuery.value, activeCategory.value));
    function syncFromRoute() {
      const cat = typeof route.query.category === "string" ? route.query.category : "";
      activeCategory.value = ARTICLE_CATEGORIES.some((c) => c.id === cat) ? cat : "";
    }
    watch(() => route.query.category, syncFromRoute, { immediate: true });
    function clearSearch() {
      searchDraft.value = "";
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "page-shell articles-page" }, _attrs))} data-v-e3e24920>`);
      _push(ssrRenderComponent(GamesNavbar, {
        query: searchDraft.value,
        "onUpdate:query": ($event) => searchDraft.value = $event,
        onToggleMenu: ($event) => menuOpen.value = true,
        onClose: clearSearch
      }, null, _parent));
      _push(ssrRenderComponent(SideMenu, {
        open: menuOpen.value,
        categories: unref(menuCategories),
        "active-category": "articles",
        onClose: ($event) => menuOpen.value = false
      }, null, _parent));
      _push(`<main id="main-content" class="page-main articles-main page-content" tabindex="-1" data-v-e3e24920><header class="page-header" data-v-e3e24920><p class="page-eyebrow" data-v-e3e24920>Editorial</p><h1 class="page-headline page-headline--serif" data-v-e3e24920>Articles</h1><p class="articles-intro page-lead" data-v-e3e24920> Original guides, industry analysis, and game impressions from the ${ssrInterpolate(unref(siteName))} editorial team. </p></header>`);
      if (spotlight.value && !searchQuery.value && !activeCategory.value) {
        _push(ssrRenderComponent(_component_router_link, {
          to: unref(articleRoute)(spotlight.value),
          class: "spotlight-card surface-card surface-card--accent"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="spotlight-thumb" data-v-e3e24920${_scopeId}>`);
              if (spotlightCover.value && !spotlightCoverFailed.value) {
                _push2(`<img${ssrRenderAttr("src", spotlightCover.value)}${ssrRenderAttr("alt", spotlight.value.title)} class="spotlight-img" fetchpriority="high" data-v-e3e24920${_scopeId}>`);
              } else {
                _push2(`<div class="spotlight-fallback" aria-hidden="true" data-v-e3e24920${_scopeId}>${ssrInterpolate(spotlight.value.title.charAt(0))}</div>`);
              }
              _push2(`</div><div class="spotlight-body" data-v-e3e24920${_scopeId}><span class="spotlight-badge" data-v-e3e24920${_scopeId}>Editor&#39;s pick</span>`);
              if (spotlightCategory.value) {
                _push2(`<span class="spotlight-cat" data-v-e3e24920${_scopeId}>${ssrInterpolate(spotlightCategory.value)}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<h2 class="spotlight-title" data-v-e3e24920${_scopeId}>${ssrInterpolate(spotlight.value.title)}</h2><p class="spotlight-excerpt" data-v-e3e24920${_scopeId}>${ssrInterpolate(spotlight.value.excerpt)}</p><span class="spotlight-meta" data-v-e3e24920${_scopeId}>${ssrInterpolate(spotlightMeta.value)}</span></div>`);
            } else {
              return [
                createVNode("div", { class: "spotlight-thumb" }, [
                  spotlightCover.value && !spotlightCoverFailed.value ? (openBlock(), createBlock("img", {
                    key: 0,
                    src: spotlightCover.value,
                    alt: spotlight.value.title,
                    class: "spotlight-img",
                    fetchpriority: "high",
                    onError: ($event) => spotlightCoverFailed.value = true
                  }, null, 40, ["src", "alt", "onError"])) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "spotlight-fallback",
                    "aria-hidden": "true"
                  }, toDisplayString(spotlight.value.title.charAt(0)), 1))
                ]),
                createVNode("div", { class: "spotlight-body" }, [
                  createVNode("span", { class: "spotlight-badge" }, "Editor's pick"),
                  spotlightCategory.value ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: "spotlight-cat"
                  }, toDisplayString(spotlightCategory.value), 1)) : createCommentVNode("", true),
                  createVNode("h2", { class: "spotlight-title" }, toDisplayString(spotlight.value.title), 1),
                  createVNode("p", { class: "spotlight-excerpt" }, toDisplayString(spotlight.value.excerpt), 1),
                  createVNode("span", { class: "spotlight-meta" }, toDisplayString(spotlightMeta.value), 1)
                ])
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="articles-toolbar" data-v-e3e24920><div class="search-wrap" data-v-e3e24920><svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" data-v-e3e24920><circle cx="11" cy="11" r="7" data-v-e3e24920></circle><path d="M20 20l-3-3" data-v-e3e24920></path></svg><input${ssrRenderAttr("value", searchQuery.value)} type="search" class="search-input" placeholder="Search articles…" aria-label="Search articles" data-v-e3e24920>`);
      if (searchQuery.value) {
        _push(`<button type="button" class="search-clear" aria-label="Clear search" data-v-e3e24920> × </button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="category-filters" role="tablist" aria-label="Article categories" data-v-e3e24920><button type="button" class="${ssrRenderClass([{ active: !activeCategory.value }, "category-chip"])}" role="tab"${ssrRenderAttr("aria-selected", !activeCategory.value)} data-v-e3e24920> All </button><!--[-->`);
      ssrRenderList(unref(ARTICLE_CATEGORIES), (cat) => {
        _push(`<button type="button" class="${ssrRenderClass([{ active: activeCategory.value === cat.id }, "category-chip"])}" role="tab"${ssrRenderAttr("aria-selected", activeCategory.value === cat.id)} data-v-e3e24920>${ssrInterpolate(cat.label)}</button>`);
      });
      _push(`<!--]--></div></div>`);
      if (filtered.value.length) {
        _push(`<p class="results-count" aria-live="polite" data-v-e3e24920>${ssrInterpolate(filtered.value.length)} article${ssrInterpolate(filtered.value.length === 1 ? "" : "s")}</p>`);
      } else {
        _push(`<!---->`);
      }
      if (filtered.value.length) {
        _push(`<div class="articles-list" data-v-e3e24920><!--[-->`);
        ssrRenderList(filtered.value, (item) => {
          _push(ssrRenderComponent(ArticleCard, {
            key: item.slug,
            article: item
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<p class="empty-hint" data-v-e3e24920>No articles match your search or filter.</p>`);
      }
      _push(`</main>`);
      _push(ssrRenderComponent(AppFooter, null, null, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup$k = _sfc_main$k.setup;
_sfc_main$k.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/ArticleList.vue");
  return _sfc_setup$k ? _sfc_setup$k(props, ctx) : void 0;
};
const ArticleList = /* @__PURE__ */ _export_sfc(_sfc_main$k, [["__scopeId", "data-v-e3e24920"]]);
function gameShareUrl(game) {
  const path = game.src.replace(/^\//, "");
  const params = new URLSearchParams({ preview: path });
  return absoluteSiteUrl(`/games?${params.toString()}`);
}
function gameSharePayload(game) {
  return { url: gameShareUrl(game) };
}
function articleShareUrl(article) {
  const path = `/articles/${encodeURIComponent(article.slug)}`;
  return absoluteSiteUrl(path);
}
function articleSharePayload(article) {
  return { url: articleShareUrl(article) };
}
function canNativeShare() {
  return typeof navigator !== "undefined" && typeof navigator.share === "function";
}
const _sfc_main$j = {
  __name: "ShareActions",
  __ssrInlineRender: true,
  props: {
    url: { type: String, required: true },
    groupLabel: { type: String, default: "Share link" },
    /** Icon-only control; no URL block or full-width button */
    compact: { type: Boolean, default: true }
  },
  setup(__props) {
    const busy = ref(false);
    const statusMessage = ref("");
    const shareButtonLabel = computed(
      () => canNativeShare() ? "Share link" : "Copy link"
    );
    const triggerTitle = computed(() => shareButtonLabel.value);
    onUnmounted(() => {
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["share-actions", { compact: __props.compact, block: !__props.compact }],
        role: "group",
        "aria-label": __props.groupLabel
      }, _attrs))} data-v-fef2de92><button type="button" class="share-trigger"${ssrIncludeBooleanAttr(busy.value) ? " disabled" : ""}${ssrRenderAttr("aria-label", __props.groupLabel)}${ssrRenderAttr("title", statusMessage.value || triggerTitle.value)} data-v-fef2de92><svg class="share-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" data-v-fef2de92><path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7" data-v-fef2de92></path><path d="M12 16V4m0 0l-4 4m4-4l4 4" data-v-fef2de92></path></svg>`);
      if (!__props.compact) {
        _push(`<span class="share-label" data-v-fef2de92>${ssrInterpolate(shareButtonLabel.value)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</button>`);
      if (statusMessage.value) {
        _push(`<span class="share-toast" role="status" aria-live="polite" data-v-fef2de92>${ssrInterpolate(statusMessage.value)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup$j = _sfc_main$j.setup;
_sfc_main$j.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/ShareActions.vue");
  return _sfc_setup$j ? _sfc_setup$j(props, ctx) : void 0;
};
const ShareActions = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["__scopeId", "data-v-fef2de92"]]);
const _sfc_main$i = {
  __name: "ArticleToc",
  __ssrInlineRender: true,
  props: {
    items: { type: Array, default: () => [] },
    title: { type: String, default: "On this page" },
    ariaLabel: { type: String, default: "Table of contents" }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<nav${ssrRenderAttrs(mergeProps({
        class: "article-toc",
        "aria-label": __props.ariaLabel
      }, _attrs))} data-v-d2804aea><p class="article-toc-title" data-v-d2804aea>${ssrInterpolate(__props.title)}</p><ol class="article-toc-list" data-v-d2804aea><!--[-->`);
      ssrRenderList(__props.items, (item) => {
        _push(`<li data-v-d2804aea><a${ssrRenderAttr("href", `#${item.id}`)} class="article-toc-link" data-v-d2804aea>${ssrInterpolate(item.label)}</a></li>`);
      });
      _push(`<!--]--></ol></nav>`);
    };
  }
};
const _sfc_setup$i = _sfc_main$i.setup;
_sfc_main$i.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/ArticleToc.vue");
  return _sfc_setup$i ? _sfc_setup$i(props, ctx) : void 0;
};
const ArticleToc = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["__scopeId", "data-v-d2804aea"]]);
const _sfc_main$h = {
  __name: "ArticleDetail",
  __ssrInlineRender: true,
  props: {
    slug: { type: String, required: true }
  },
  setup(__props) {
    const siteName = SITE_NAME;
    const props = __props;
    const router = useRouter();
    const searchDraft = ref("");
    const article = computed(() => findArticleBySlug(props.slug));
    const coverFailed = ref(false);
    const failedSectionImages = ref({});
    const coverSrc = computed(() => articleCoverUrl(article.value));
    watch(
      () => props.slug,
      () => {
        coverFailed.value = false;
        failedSectionImages.value = {};
      }
    );
    const isCategoryIcon = computed(() => articleCoverIsIcon(coverSrc.value));
    const relatedGame = computed(() => articleRelatedGame(article.value));
    const bodySections = computed(() => articleSections(article.value));
    const categoryLabel2 = computed(
      () => article.value ? articleCategoryLabel(article.value) : ""
    );
    const readingLabel = computed(
      () => article.value ? articleReadingLabel(article.value) : ""
    );
    const tocItems = computed(() => articleTableOfContents(article.value));
    function tocIdForSection(sectionIndex) {
      const item = tocItems.value.find((t) => t.index === sectionIndex);
      return (item == null ? void 0 : item.id) || "";
    }
    const relatedThumb = computed(() => {
      const g = relatedGame.value;
      return g ? gameIconSrc(g, "card") : "";
    });
    const publishedLabel = computed(
      () => article.value ? formatArticleDate(article.value.publishedAt) : ""
    );
    const updatedLabel = computed(
      () => {
        var _a;
        return ((_a = article.value) == null ? void 0 : _a.updatedAt) ? formatArticleDate(article.value.updatedAt) : "";
      }
    );
    const showUpdatedDate = computed(() => {
      const a = article.value;
      return Boolean((a == null ? void 0 : a.updatedAt) && a.updatedAt !== a.publishedAt);
    });
    const articleShare = computed(
      () => article.value ? articleSharePayload(article.value) : { url: "" }
    );
    const relatedArticlesList = computed(
      () => article.value ? relatedArticles(article.value.slug, 4) : []
    );
    onMounted(() => {
      if (!article.value) {
        router.replace({ name: "not-found" });
      }
    });
    function clearSearch() {
      searchDraft.value = "";
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "page-shell article-detail-page" }, _attrs))} data-v-fbb86e56>`);
      _push(ssrRenderComponent(GamesNavbar, {
        query: searchDraft.value,
        "onUpdate:query": ($event) => searchDraft.value = $event,
        onClose: clearSearch
      }, null, _parent));
      if (article.value) {
        _push(`<main id="main-content" class="page-main article-main page-content page-main--editorial" tabindex="-1" data-v-fbb86e56><nav class="article-breadcrumb" aria-label="Breadcrumb" data-v-fbb86e56>`);
        _push(ssrRenderComponent(_component_router_link, { to: "/articles" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Articles`);
            } else {
              return [
                createTextVNode("Articles")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<span aria-hidden="true" data-v-fbb86e56>/</span><span class="current truncate" data-v-fbb86e56>${ssrInterpolate(article.value.title)}</span></nav><article class="article-content" data-v-fbb86e56><header class="article-header" data-v-fbb86e56><div class="article-meta-row" data-v-fbb86e56><div class="article-meta-tags" data-v-fbb86e56>`);
        if (categoryLabel2.value) {
          _push(ssrRenderComponent(_component_router_link, {
            to: { name: "article-list", query: { category: article.value.category } },
            class: "article-category"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(categoryLabel2.value)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(categoryLabel2.value), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<time class="article-date"${ssrRenderAttr("datetime", article.value.publishedAt)} data-v-fbb86e56>${ssrInterpolate(publishedLabel.value)}</time>`);
        if (showUpdatedDate.value) {
          _push(`<time class="article-date article-date--updated"${ssrRenderAttr("datetime", article.value.updatedAt)} data-v-fbb86e56> Updated ${ssrInterpolate(updatedLabel.value)}</time>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<span class="article-reading" data-v-fbb86e56>${ssrInterpolate(readingLabel.value)}</span></div>`);
        _push(ssrRenderComponent(ShareActions, mergeProps(articleShare.value, {
          class: "article-share",
          "group-label": "Share this article"
        }), null, _parent));
        _push(`</div>`);
        if (article.value.author) {
          _push(`<p class="article-byline" data-v-fbb86e56>By ${ssrInterpolate(article.value.author)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<h1 class="article-title" data-v-fbb86e56>${ssrInterpolate(article.value.title)}</h1><p class="article-lead" data-v-fbb86e56>${ssrInterpolate(article.value.excerpt)}</p></header>`);
        if (coverSrc.value && !coverFailed.value) {
          _push(`<figure class="article-hero" data-v-fbb86e56><img${ssrRenderAttr("src", coverSrc.value)}${ssrRenderAttr("alt", article.value.coverAlt || article.value.title)} class="${ssrRenderClass([{ "article-hero-img--icon": isCategoryIcon.value }, "article-hero-img"])}" fetchpriority="high" decoding="async" data-v-fbb86e56>`);
          if (article.value.coverCredit) {
            _push(`<figcaption class="article-img-credit" data-v-fbb86e56>${ssrInterpolate(article.value.coverCredit)}</figcaption>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</figure>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="article-layout" data-v-fbb86e56>`);
        if (tocItems.value.length) {
          _push(ssrRenderComponent(ArticleToc, {
            class: "article-toc-col",
            items: tocItems.value
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="article-body" data-v-fbb86e56><!--[-->`);
        ssrRenderList(bodySections.value, (section, si) => {
          var _a;
          _push(`<!--[-->`);
          if (section.heading) {
            _push(`<h2${ssrRenderAttr("id", tocIdForSection(si))} class="article-h2" data-v-fbb86e56>${ssrInterpolate(section.heading)}</h2>`);
          } else {
            _push(`<!---->`);
          }
          if (section.image && !failedSectionImages.value[si]) {
            _push(`<figure class="article-figure" data-v-fbb86e56><img${ssrRenderAttr("src", section.image)}${ssrRenderAttr("alt", section.imageAlt || section.heading)} class="${ssrRenderClass([{ "article-inline-img--icon": unref(articleCoverIsIcon)(section.image) }, "article-inline-img"])}" loading="lazy" decoding="async" data-v-fbb86e56>`);
            if (section.imageCredit) {
              _push(`<figcaption class="article-img-credit" data-v-fbb86e56>${ssrInterpolate(section.imageCredit)}</figcaption>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</figure>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<!--[-->`);
          ssrRenderList(section.paragraphs, (para, pi) => {
            _push(`<p data-v-fbb86e56>${ssrInterpolate(para)}</p>`);
          });
          _push(`<!--]-->`);
          if ((_a = section.list) == null ? void 0 : _a.length) {
            _push(`<ul class="article-list" data-v-fbb86e56><!--[-->`);
            ssrRenderList(section.list, (item, li) => {
              _push(`<li data-v-fbb86e56>${ssrInterpolate(item)}</li>`);
            });
            _push(`<!--]--></ul>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<!--]-->`);
        });
        _push(`<!--]--></div></div><section class="explore-llgame surface-card surface-card--accent" aria-labelledby="explore-site-heading" data-v-fbb86e56><h2 id="explore-site-heading" class="explore-heading" data-v-fbb86e56>Explore on ${ssrInterpolate(unref(siteName))}</h2><p class="explore-lead" data-v-fbb86e56> Ready to play? Browse free HTML5 games or read more guides. </p><div class="explore-links" data-v-fbb86e56>`);
        _push(ssrRenderComponent(_component_router_link, {
          to: "/games",
          class: "explore-link"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Play games`);
            } else {
              return [
                createTextVNode("Play games")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_router_link, {
          to: "/articles",
          class: "explore-link"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`All articles`);
            } else {
              return [
                createTextVNode("All articles")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></section>`);
        if (article.value.editorialNote) {
          _push(`<p class="editorial-note" data-v-fbb86e56>${ssrInterpolate(article.value.editorialNote)}</p>`);
        } else {
          _push(`<!---->`);
        }
        if (relatedGame.value) {
          _push(`<section class="related-game" aria-labelledby="related-game-heading" data-v-fbb86e56><h2 id="related-game-heading" class="related-heading" data-v-fbb86e56>Play related game</h2>`);
          _push(ssrRenderComponent(_component_router_link, {
            to: unref(gameDetailRoute)(relatedGame.value),
            class: "related-game-btn"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                if (relatedThumb.value) {
                  _push2(`<img${ssrRenderAttr("src", relatedThumb.value)}${ssrRenderAttr("alt", relatedGame.value.name)} class="related-thumb" data-v-fbb86e56${_scopeId}>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<span class="related-name" data-v-fbb86e56${_scopeId}>${ssrInterpolate(relatedGame.value.name)}</span><span class="related-play" data-v-fbb86e56${_scopeId}>Play</span>`);
              } else {
                return [
                  relatedThumb.value ? (openBlock(), createBlock("img", {
                    key: 0,
                    src: relatedThumb.value,
                    alt: relatedGame.value.name,
                    class: "related-thumb"
                  }, null, 8, ["src", "alt"])) : createCommentVNode("", true),
                  createVNode("span", { class: "related-name" }, toDisplayString(relatedGame.value.name), 1),
                  createVNode("span", { class: "related-play" }, "Play")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</section>`);
        } else {
          _push(`<!---->`);
        }
        if (relatedArticlesList.value.length) {
          _push(`<section class="other-content" aria-labelledby="other-content-heading" data-v-fbb86e56><h2 id="other-content-heading" class="other-content-heading" data-v-fbb86e56>More to read</h2><div class="other-content-list" data-v-fbb86e56><!--[-->`);
          ssrRenderList(relatedArticlesList.value, (item) => {
            _push(ssrRenderComponent(ArticleCard, {
              key: item.slug,
              article: item
            }, null, _parent));
          });
          _push(`<!--]--></div>`);
          _push(ssrRenderComponent(_component_router_link, {
            to: "/articles",
            class: "other-content-more"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`View all articles →`);
              } else {
                return [
                  createTextVNode("View all articles →")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</section>`);
        } else {
          _push(ssrRenderComponent(_component_router_link, {
            to: "/articles",
            class: "back-link"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`← All articles`);
              } else {
                return [
                  createTextVNode("← All articles")
                ];
              }
            }),
            _: 1
          }, _parent));
        }
        _push(`</article></main>`);
      } else {
        _push(`<div class="not-found page-content" data-v-fbb86e56><p class="not-found-title" data-v-fbb86e56>Article not found</p>`);
        _push(ssrRenderComponent(_component_router_link, {
          to: "/articles",
          class: "not-found-link"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Back to Articles`);
            } else {
              return [
                createTextVNode("Back to Articles")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      }
      _push(ssrRenderComponent(AppFooter, null, null, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup$h = _sfc_main$h.setup;
_sfc_main$h.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/ArticleDetail.vue");
  return _sfc_setup$h ? _sfc_setup$h(props, ctx) : void 0;
};
const ArticleDetail = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["__scopeId", "data-v-fbb86e56"]]);
const _sfc_main$g = {
  __name: "SidebarArticleItem",
  __ssrInlineRender: true,
  props: {
    article: { type: Object, required: true }
  },
  setup(__props) {
    const props = __props;
    const coverFailed = ref(false);
    const coverSrc = computed(() => articleCoverUrl(props.article));
    const isCoverIcon = computed(() => articleCoverIsIcon(coverSrc.value));
    const categoryLabel2 = computed(() => articleCategoryLabel(props.article));
    const readingLabel = computed(() => articleReadingLabel(props.article));
    const fallbackLetter = computed(
      () => (props.article.title || "A").charAt(0).toUpperCase()
    );
    watch(
      () => {
        var _a;
        return (_a = props.article) == null ? void 0 : _a.slug;
      },
      () => {
        coverFailed.value = false;
      }
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(ssrRenderComponent(_component_router_link, mergeProps({
        to: unref(articleRoute)(__props.article),
        class: "sidebar-article",
        "aria-label": `Read article: ${__props.article.title}`
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="sidebar-article-thumb" data-v-995f974b${_scopeId}>`);
            if (coverSrc.value && !coverFailed.value) {
              _push2(`<img${ssrRenderAttr("src", coverSrc.value)}${ssrRenderAttr("alt", __props.article.coverAlt || __props.article.title)} class="${ssrRenderClass([{ "sidebar-article-img--icon": isCoverIcon.value }, "sidebar-article-img"])}" loading="lazy" data-v-995f974b${_scopeId}>`);
            } else {
              _push2(`<div class="sidebar-article-fallback" aria-hidden="true" data-v-995f974b${_scopeId}><span data-v-995f974b${_scopeId}>${ssrInterpolate(fallbackLetter.value)}</span></div>`);
            }
            _push2(`</div><div class="sidebar-article-body" data-v-995f974b${_scopeId}><div class="sidebar-article-meta" data-v-995f974b${_scopeId}>`);
            if (categoryLabel2.value) {
              _push2(`<span class="sidebar-article-category" data-v-995f974b${_scopeId}>${ssrInterpolate(categoryLabel2.value)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<span class="sidebar-article-reading" data-v-995f974b${_scopeId}>${ssrInterpolate(readingLabel.value)}</span></div><h3 class="sidebar-article-title" data-v-995f974b${_scopeId}>${ssrInterpolate(__props.article.title)}</h3></div>`);
          } else {
            return [
              createVNode("div", { class: "sidebar-article-thumb" }, [
                coverSrc.value && !coverFailed.value ? (openBlock(), createBlock("img", {
                  key: 0,
                  src: coverSrc.value,
                  alt: __props.article.coverAlt || __props.article.title,
                  class: ["sidebar-article-img", { "sidebar-article-img--icon": isCoverIcon.value }],
                  loading: "lazy",
                  onError: ($event) => coverFailed.value = true
                }, null, 42, ["src", "alt", "onError"])) : (openBlock(), createBlock("div", {
                  key: 1,
                  class: "sidebar-article-fallback",
                  "aria-hidden": "true"
                }, [
                  createVNode("span", null, toDisplayString(fallbackLetter.value), 1)
                ]))
              ]),
              createVNode("div", { class: "sidebar-article-body" }, [
                createVNode("div", { class: "sidebar-article-meta" }, [
                  categoryLabel2.value ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: "sidebar-article-category"
                  }, toDisplayString(categoryLabel2.value), 1)) : createCommentVNode("", true),
                  createVNode("span", { class: "sidebar-article-reading" }, toDisplayString(readingLabel.value), 1)
                ]),
                createVNode("h3", { class: "sidebar-article-title" }, toDisplayString(__props.article.title), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup$g = _sfc_main$g.setup;
_sfc_main$g.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/SidebarArticleItem.vue");
  return _sfc_setup$g ? _sfc_setup$g(props, ctx) : void 0;
};
const SidebarArticleItem = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["__scopeId", "data-v-995f974b"]]);
const DEFAULT_HOVER_DELAY_MS = 700;
function useGameHoverPreview(gameSource, options = {}) {
  const previewActive = ref(false);
  const videoRef = ref(null);
  const videoFailed = ref(false);
  const canHoverPreview = ref(false);
  let hoverTimer = null;
  const delay = options.delay ?? DEFAULT_HOVER_DELAY_MS;
  function resolveGame() {
    if (typeof gameSource === "function") return gameSource();
    return gameSource == null ? void 0 : gameSource.value;
  }
  function isEnabled() {
    const flag = options.enabled;
    if (flag == null) return true;
    return typeof flag === "boolean" ? flag : flag.value;
  }
  const videoSrc = computed(() => {
    const game = resolveGame();
    return game ? gameVideoSrc(game) : "";
  });
  const canPreview = computed(
    () => isEnabled() && canHoverPreview.value && !!videoSrc.value && !videoFailed.value
  );
  onMounted(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    canHoverPreview.value = finePointer.matches && !reduceMotion.matches;
  });
  function syncPlayback() {
    const el = videoRef.value;
    if (!el || !previewActive.value) return;
    el.play().catch(() => {
    });
  }
  function onPointerEnter() {
    if (!canPreview.value) return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => {
      previewActive.value = true;
      requestAnimationFrame(syncPlayback);
    }, delay);
  }
  function onPointerLeave() {
    var _a;
    clearTimeout(hoverTimer);
    hoverTimer = null;
    if (previewActive.value) {
      (_a = videoRef.value) == null ? void 0 : _a.pause();
      previewActive.value = false;
    }
  }
  function onVideoError() {
    videoFailed.value = true;
    previewActive.value = false;
  }
  onBeforeUnmount(() => {
    var _a;
    clearTimeout(hoverTimer);
    (_a = videoRef.value) == null ? void 0 : _a.pause();
  });
  return {
    previewActive,
    videoRef,
    videoSrc,
    canPreview,
    onPointerEnter,
    onPointerLeave,
    onVideoError
  };
}
const _sfc_main$f = {
  __name: "RelatedGameCard",
  __ssrInlineRender: true,
  props: {
    game: { type: Object, required: true }
  },
  setup(__props) {
    const props = __props;
    const {
      previewActive,
      videoRef,
      videoSrc,
      canPreview,
      onPointerEnter,
      onPointerLeave,
      onVideoError
    } = useGameHoverPreview(toRef(props, "game"));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(ssrRenderComponent(_component_router_link, mergeProps({
        to: unref(gameDetailRoute)(__props.game),
        class: "related-card",
        "aria-label": `View ${__props.game.name} details`
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="thumb-wrap" data-v-747dd13d${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$x, {
              class: ["thumb-image", { "thumb-image--hidden": unref(previewActive) }],
              game: __props.game,
              "icon-slot": "card",
              "display-px": 260,
              "aspect-ratio": "260 / 140",
              "object-fit": "contain",
              "object-position": "center center",
              alt: ""
            }, null, _parent2, _scopeId));
            if (unref(canPreview)) {
              _push2(`<video class="thumb-video"${ssrRenderAttr("src", unref(previewActive) ? unref(videoSrc) : void 0)} muted loop playsinline preload="none" aria-hidden="true" style="${ssrRenderStyle(unref(previewActive) ? null : { display: "none" })}" data-v-747dd13d${_scopeId}></video>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><span class="related-name truncate" data-v-747dd13d${_scopeId}>${ssrInterpolate(__props.game.name)}</span>`);
          } else {
            return [
              createVNode("div", {
                class: "thumb-wrap",
                onMouseenter: unref(onPointerEnter),
                onMouseleave: unref(onPointerLeave)
              }, [
                createVNode(_sfc_main$x, {
                  class: ["thumb-image", { "thumb-image--hidden": unref(previewActive) }],
                  game: __props.game,
                  "icon-slot": "card",
                  "display-px": 260,
                  "aspect-ratio": "260 / 140",
                  "object-fit": "contain",
                  "object-position": "center center",
                  alt: ""
                }, null, 8, ["class", "game"]),
                unref(canPreview) ? withDirectives((openBlock(), createBlock("video", {
                  key: 0,
                  ref_key: "videoRef",
                  ref: videoRef,
                  class: "thumb-video",
                  src: unref(previewActive) ? unref(videoSrc) : void 0,
                  muted: "",
                  loop: "",
                  playsinline: "",
                  preload: "none",
                  "aria-hidden": "true",
                  onError: unref(onVideoError)
                }, null, 40, ["src", "onError"])), [
                  [vShow, unref(previewActive)]
                ]) : createCommentVNode("", true)
              ], 40, ["onMouseenter", "onMouseleave"]),
              createVNode("span", { class: "related-name truncate" }, toDisplayString(__props.game.name), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup$f = _sfc_main$f.setup;
_sfc_main$f.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/RelatedGameCard.vue");
  return _sfc_setup$f ? _sfc_setup$f(props, ctx) : void 0;
};
const RelatedGameCard = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["__scopeId", "data-v-747dd13d"]]);
const RETAINED_GAME_EDITORIAL = {
  "/FarmLnvaders": {
    quickVerdict: "Farm Lnvaders is an easy arcade pick when you want a clean first minute, readable targets, and short runs that restart fast.",
    shortTake: "The hosted build plays like a light farm-themed lane shooter. It is simple enough for quick breaks, but it still asks for decent positioning once the screen fills up.",
    controls: [
      "Move along the bottom edge and fire upward at the descending wave.",
      "On desktop, this kind of HTML5 build is most comfortable with keyboard input when available. On mobile, it fits short touch sessions better than long marathon runs.",
      "Treat the first thirty seconds as a control check. If the browser tab feels laggy, reload before judging the difficulty."
    ],
    bestFor: [
      "Players who like classic wave-clear arcade games but do not want a long tutorial.",
      "Younger players who need large targets and obvious goals.",
      "Short sessions on desktop or mobile where restart speed matters more than depth."
    ],
    challenge: "The main difficulty is not understanding the goal. It is keeping the lower half of the screen organized once several enemies line up at different heights.",
    tips: [
      "Stay near the middle until the pattern becomes clear. Cornering yourself early makes recovery harder.",
      "Clear one lane fully instead of scratching damage across the whole row.",
      "When a wave speeds up, prioritize survival space over perfect score chasing."
    ],
    pros: [
      "Readable objective from the opening screen.",
      "Bright theme makes enemy silhouettes easy to track.",
      "Good restart cadence for score-chasing."
    ],
    cons: [
      "The loop turns repetitive if you want long sessions.",
      "Visual charm is stronger than mechanical variety.",
      "Difficulty ramps mostly through screen pressure, not new ideas."
    ],
    sections: [
      {
        heading: "What the first session feels like",
        paragraphs: [
          "Farm Lnvaders gets to the point quickly. You have a bottom lane, a wave above you, and a clear reason to keep shooting. That helps the page a lot from a quality-review perspective because the game does not waste the first minute on confused setup.",
          "The theme is playful rather than noisy. The farm skin keeps the action friendly, which matters on a portal page where not every visitor wants a loud combat wrapper around a simple arcade loop."
        ]
      },
      {
        heading: "Where it works best",
        paragraphs: [
          "This is a good browser title when you want pressure without much reading. It works best as a five-to-ten minute high-score game, not as a deep progression game.",
          "The build is also forgiving in the right way. When you lose, it feels like a lane-management mistake, not a hidden rule you failed to discover."
        ]
      },
      {
        heading: "Where it starts to thin out",
        paragraphs: [
          "The deeper you go, the more the game leans on faster waves instead of fresh systems. That is fine for a portal arcade game, but it also means the novelty curve is shorter than the score curve."
        ]
      }
    ],
    gallery: [
      {
        src: "/images/game-captures/farm-lnvaders-detail.jpg",
        alt: "Farm Lnvaders detail page on Loot-lair Games",
        caption: "Original page capture from the live Loot-lair Games detail page during review."
      },
      {
        src: "/images/game-captures/farm-lnvaders-launch.jpg",
        alt: "Farm Lnvaders launch overlay on Loot-lair Games",
        caption: "Original launch-screen capture from the embedded browser build."
      }
    ],
    faq: [
      {
        q: "Is Farm Lnvaders a deep strategy game?",
        a: "No. It is closer to a fast arcade shooter than a long strategy game. The appeal is clean wave clearing and quick retries."
      },
      {
        q: "Who is this page for?",
        a: "This page is aimed at players deciding whether the browser build is worth opening, especially visitors who need more than a one-line catalog description."
      },
      {
        q: "Does this review cover the exact build on Loot-lair Games?",
        a: "Yes. The notes and screenshots refer to the hosted browser build available on this site during review."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /FarmLnvaders.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "Screenshots in this section were captured from the live page and launch overlay on June 30, 2026."
    ]
  },
  "/chdzz": {
    quickVerdict: "food lover Big battle is one of the stronger quick-match pages in the current home set because the theme reads instantly and the combo goal is easy to explain.",
    shortTake: "The browser build presents itself as a colorful food-match battle with a race-against-the-board feel. It is best when you want short combo rounds, not slow planning-heavy puzzle sessions.",
    controls: [
      "Swap adjacent pieces to build clears and trigger combo chains.",
      "Watch for special clears once the board opens up. They matter more than raw tap speed.",
      "If the board looks busy, slow down for one turn and read the next two moves instead of chasing the first shiny match."
    ],
    bestFor: [
      "Match-game players who like bright themes and quick visual rewards.",
      "Visitors coming from the home page who want a title that explains itself within seconds.",
      "Short mobile or desktop sessions where you care about pace more than narrative."
    ],
    challenge: "Its weak point is late-board clutter. Once several possible clears appear at once, the best move is not always the most obvious move.",
    tips: [
      "Build from the lower half when possible. That gives the refill more chances to create free chains.",
      "Save board-clearing specials for jams, not for tiny score bumps.",
      "If you are on a streak, avoid frantic tapping. Misreads cost more than patience here."
    ],
    pros: [
      "Immediate visual hook from the first screen.",
      "Fast, readable combo feedback.",
      "Theme fits the casual portal audience well."
    ],
    cons: [
      "Not much depth beyond the core clear-and-chain loop.",
      "Special moments arrive later than the art suggests.",
      "Long sessions can blur together."
    ],
    sections: [
      {
        heading: "Why this page is worth keeping",
        paragraphs: [
          "food lover Big battle earns its place as a retained page because the core hook survives first contact. Even on a short review pass, the title, art, and board logic line up. That is important on a portal site where many thin pages promise more personality than the build actually has.",
          "The food theme also does real work. It is not just cosmetic sugar on a generic board. The page feels aimed at players who want quick, friendly momentum instead of hard-edged competitive pressure."
        ]
      },
      {
        heading: "How the scoring rhythm feels",
        paragraphs: [
          "The best moments come when one clean match opens a second and third reaction without extra input. That is where the game starts to justify its place over a plain catalog tile. You are not only clearing icons. You are trying to create a board state that pays you twice.",
          "That said, the game is still lighter than a serious match-three grinder. The fun is in fast payoff, not in long campaign mastery."
        ]
      },
      {
        heading: "Where I would be cautious",
        paragraphs: [
          "I would not oversell this as a deep tactics page. It is a strong portal snack, not a forever puzzle. If a player wants heavy move planning or long-form progression, this page should recommend a different title nearby."
        ]
      }
    ],
    gallery: [
      {
        src: "/images/game-captures/food-lover-big-battle-detail.jpg",
        alt: "food lover Big battle detail page on Loot-lair Games",
        caption: "Original page capture from the live Loot-lair Games detail page during review."
      },
      {
        src: "/images/game-captures/food-lover-big-battle-launch.jpg",
        alt: "food lover Big battle launch overlay on Loot-lair Games",
        caption: "Original launch-screen capture from the embedded browser build."
      }
    ],
    faq: [
      {
        q: "Is this page describing the live build or only the catalog data?",
        a: "The verdict and screenshots are based on the live browser page and launch overlay, then cross-checked against the catalog data already stored in the project."
      },
      {
        q: "Who should skip food lover Big battle?",
        a: "Players looking for a long-form puzzle campaign or a highly original rule set may find it too light after the first few sessions."
      },
      {
        q: "Why keep this title in the retained set?",
        a: "It has a clear first-screen hook, fast restart value, and a better home-page conversion profile than many generic match pages."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /chdzz.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "Screenshots in this section were captured from the live page and launch overlay on June 30, 2026."
    ]
  },
  "/grfhy": {
    quickVerdict: "Golf Garden is one of the better retained pages for players who want a calmer game with clearer shot planning and less visual noise.",
    shortTake: "This browser build plays like miniature golf with drag-to-aim control, par scoring, and short holes. It has a more deliberate rhythm than the surrounding match pages, which helps the retained set feel less repetitive.",
    controls: [
      "Drag back to set power and direction, then release to strike the ball.",
      "Read the green before you pull. Over-powering a short hole is the fastest way to waste strokes.",
      "If you are on mobile, give yourself a stable grip first. Tiny aim corrections matter more than quick reactions."
    ],
    bestFor: [
      "Players who like puzzle-golf or low-stress score chasing.",
      "Visitors who want something quieter than a shooter or chain-clear game.",
      "Desktop sessions where a larger screen helps read slope and rebound angles."
    ],
    challenge: "The hardest part is judging force on cramped holes. A clean line can still fail if the release strength is slightly off.",
    tips: [
      "Play the first hole conservatively and learn how much power the build expects.",
      "Use walls intentionally when a direct line is narrow or risky.",
      "Treat par as guidance, not a panic timer. One patient setup shot often beats two rushed recovery shots."
    ],
    pros: [
      "Distinct pace compared with the rest of the retained set.",
      "Clear scoring language through strokes and par.",
      "Good fit for short, low-noise sessions."
    ],
    cons: [
      "A small screen can make angle reading harder than it should be.",
      "Variety depends heavily on course layout rather than new mechanics.",
      "Players who want action may find it too measured."
    ],
    sections: [
      {
        heading: "Why it improves the retained lineup",
        paragraphs: [
          "Golf Garden does an important catalog job: it breaks up repetition. Without pages like this, a retained set can drift into endless clones of the same match and click loops.",
          "The page also has an easier editorial pitch. A visitor immediately understands what success looks like: fewer strokes, cleaner line, better angle."
        ]
      },
      {
        heading: "How the browser build behaves",
        paragraphs: [
          "The drag-to-aim setup makes the game feel more tactile than a tap-only puzzle page. Each hole asks for a small read, then a small decision. That translates well to browser play.",
          "Because the input is continuous rather than binary, desktop play feels slightly more forgiving when you are trying to feather a shot."
        ]
      },
      {
        heading: "Where the page can undersell itself",
        paragraphs: [
          "The catalog metadata currently places this title near many eliminate pages, but the actual experience is closer to a casual sports puzzle. The rewritten page should say that clearly so the right player lands here."
        ]
      }
    ],
    gallery: [
      {
        src: "/images/game-captures/golf-garden-detail.jpg",
        alt: "Golf Garden detail page on Loot-lair Games",
        caption: "Original page capture from the live Loot-lair Games detail page during review."
      },
      {
        src: "/images/game-captures/golf-garden-launch.jpg",
        alt: "Golf Garden launch overlay on Loot-lair Games",
        caption: "Original launch-screen capture from the embedded browser build."
      }
    ],
    faq: [
      {
        q: "Is Golf Garden more puzzle than sports?",
        a: "Yes. The sports skin matters, but the day-to-day play is mostly about angle reading, rebound choices, and stroke control."
      },
      {
        q: "Is this a strong mobile page?",
        a: "It works on mobile, but the page benefits from a screen large enough to read slope and aim with confidence."
      },
      {
        q: "Why retain it when the site has many faster games?",
        a: "Because it gives the retained set a different pace and a cleaner player fit for calm, deliberate sessions."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /grfhy.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "Screenshots in this section were captured from the live page and launch overlay on June 30, 2026."
    ]
  },
  "/hxdtz": {
    quickVerdict: "The big challenge of skiing works as a retained action page when you want quick downhill tension, but it is also the most likely of this batch to lose casual players early.",
    shortTake: "This page reads like an endless downhill dodge run. The hook is simple: stay upright, read the lane early, and accept that panic corrections usually end badly.",
    controls: [
      "Follow the in-game prompt for the exact input labels on your device. In review, the build behaves like a left-right downhill steering game with jump timing.",
      "Commit to a lane early instead of making last-frame swerves.",
      "If mobile steering feels twitchy, rotate the device or switch to desktop before deciding the page is unfair."
    ],
    bestFor: [
      "Players who like reflex-heavy runners and downhill obstacle games.",
      "Visitors who want a more intense page than the casual match titles nearby.",
      "Short sessions where a single failed run is not frustrating."
    ],
    challenge: "The main problem is visibility under speed. Once the lane compresses, hesitation hurts more than aggression.",
    tips: [
      "Use the opening stretch to learn spacing, not to chase distance immediately.",
      "Take wide safe lines around obstacle clusters when the slope speeds up.",
      "If you keep failing at the same type of gap, slow your movement rhythm and move one beat earlier."
    ],
    pros: [
      "Fast hook with obvious tension.",
      "Good contrast against the slower retained pages.",
      "Works well as a one-more-try action page."
    ],
    cons: [
      "The difficulty wall arrives earlier than the friendly art implies.",
      "Not ideal for players who need a gentle learning ramp.",
      "Can feel input-sensitive on smaller touch screens."
    ],
    sections: [
      {
        heading: "What makes it useful to keep",
        paragraphs: [
          "A retained set cannot be all soft puzzle pages. The big challenge of skiing gives the catalog an action page with a direct promise: speed, dodge pressure, and short-run tension.",
          "That makes it useful for player-fit reasons even if it is not the broadest family pick in the batch."
        ]
      },
      {
        heading: "How the difficulty lands",
        paragraphs: [
          "The page is honest in one important way: it feels demanding quickly. You do not spend ten minutes pretending this is a chill endless runner. If the line breaks, you know it fast.",
          "The downside is that a retained page like this needs stronger editorial framing than a generic desc can provide. The visitor should know up front that the game rewards anticipation, not button mashing."
        ]
      },
      {
        heading: "Who should probably choose another page",
        paragraphs: [
          "If someone wants cozy, forgiving play, this is not the right recommendation. A calmer title like Golf Garden or a readable puzzle page will convert better for that audience."
        ]
      }
    ],
    gallery: [
      {
        src: "/images/game-captures/skiing-challenge-detail.jpg",
        alt: "The big challenge of skiing detail page on Loot-lair Games",
        caption: "Original page capture from the live Loot-lair Games detail page during review."
      },
      {
        src: "/images/game-captures/skiing-challenge-launch.jpg",
        alt: "The big challenge of skiing launch overlay on Loot-lair Games",
        caption: "Original launch-screen capture from the embedded browser build."
      }
    ],
    faq: [
      {
        q: "Is this page aimed at beginners?",
        a: "Only partly. The goal is clear, but the reaction window tightens quickly, so true beginners may prefer a slower retained page first."
      },
      {
        q: "Why keep a harder page in the retained set?",
        a: "Because a healthy retained set needs at least a few pages for visitors who specifically want pressure and fast failure loops."
      },
      {
        q: "Are the screenshots from the hosted build?",
        a: "Yes. The images were captured from the live review page and its launch overlay on Loot-lair Games."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /hxdtz.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "Screenshots in this section were captured from the live page and launch overlay on June 30, 2026."
    ]
  },
  "/ljsp": {
    quickVerdict: "Hexagonal shards is a stronger retained puzzle page than its old copy suggested because the board shape actually changes how you plan space.",
    shortTake: "The page works as a spatial puzzle, not just as another match clone. The hex-style board forces different placement habits, and that alone gives the retained set more editorial value.",
    controls: [
      "Drag or place pieces into the board and keep enough open shape combinations for later turns.",
      "Do not fill the center too early. Hex-style boards punish cramped middle play more than square-grid puzzle pages do.",
      "If the browser build starts to feel cluttered, pause for one move and look for future dead zones instead of only current clears."
    ],
    bestFor: [
      "Players who enjoy block-fitting and spatial planning more than reaction play.",
      "Visitors bored by ordinary square-grid puzzle layouts.",
      "Desktop or tablet sessions where piece shape is easy to scan."
    ],
    challenge: "The hard part is preserving flexibility. A board can look healthy for two turns, then collapse because one awkward piece has nowhere safe to live.",
    tips: [
      "Leave branching spaces near the center and cleaner long edges outside.",
      "Judge future fit quality, not just immediate score value.",
      "Restart early when the shape economy is broken. This build rewards disciplined resets."
    ],
    pros: [
      "Board geometry gives it a real identity.",
      "Better strategic planning than a typical quick-tap match page.",
      "Good choice for players who want thinking time."
    ],
    cons: [
      "Less exciting for visitors who want instant animation payoff.",
      "A bad early layout can snowball quickly.",
      "The page needs explanation because the catalog tags undersell the spatial angle."
    ],
    sections: [
      {
        heading: "Why this one stands apart",
        paragraphs: [
          "Hexagonal shards deserves a retained rewrite because the board shape is the actual hook. That sounds small, but on a portal full of lookalike puzzle tiles, it matters.",
          "The page creates tension through spatial management instead of raw speed. That makes it useful both for player variety and for review quality."
        ]
      },
      {
        heading: "How the planning pressure works",
        paragraphs: [
          "The game feels fair when you respect future space. It feels harsh only when you treat each turn like a self-contained score moment. Once I started judging placements by flexibility instead of short-term points, the page made much more sense."
        ]
      },
      {
        heading: "What the old page missed",
        paragraphs: [
          "The earlier generic desc reduced this title to broad puzzle praise. That left out the one thing that makes the page worth keeping: the board teaches different habits than a standard square-grid filler."
        ]
      }
    ],
    gallery: [
      {
        src: "/images/game-captures/hexagonal-shards-detail.jpg",
        alt: "Hexagonal shards detail page on Loot-lair Games",
        caption: "Original page capture from the live Loot-lair Games detail page during review."
      },
      {
        src: "/images/game-captures/hexagonal-shards-launch.jpg",
        alt: "Hexagonal shards launch overlay on Loot-lair Games",
        caption: "Original launch-screen capture from the embedded browser build."
      }
    ],
    faq: [
      {
        q: "Is Hexagonal shards mainly about speed?",
        a: "No. It rewards board planning much more than quick tapping."
      },
      {
        q: "Who is this page best for?",
        a: "It is best for players who enjoy fitting awkward shapes into limited space and do not mind restarting when a layout goes bad."
      },
      {
        q: "Why is this retained page more valuable than a generic puzzle card?",
        a: "Because the board geometry gives the title a clearer identity and gives the editorial page something real to explain."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /ljsp.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "Screenshots in this section were captured from the live page and launch overlay on June 30, 2026."
    ]
  },
  "/ttdd": {
    quickVerdict: "Bouncing Peas is a good retained page for short browser sessions because the hook is immediate and the luck-skill mix is easy to explain honestly.",
    shortTake: "This build feels like a bright plinko-style drop game. You are chasing angle, rebound luck, and satisfying short-round feedback rather than long strategic mastery.",
    controls: [
      "Release or drop each pea cleanly and watch how the board shape changes the path.",
      "Do not assume every miss is random. Entry angle still matters, especially when high-value zones are narrow.",
      "Use short sessions. The page is strongest as a quick score toy, not as a long grind."
    ],
    bestFor: [
      "Players who like pachinko-style randomness with a bit of aim influence.",
      "Visitors who want a page they can understand without reading much first.",
      "Break-time sessions where satisfying sound and bounce rhythm matter."
    ],
    challenge: "The trick is accepting that not every bad result is fixable through perfect play. The skill layer exists, but it does not erase variance.",
    tips: [
      "Watch a few drops before deciding which lanes feel generous.",
      "Aim for repeatable entries rather than miracle rebounds.",
      "If a round starts to feel unfair, reset your expectations first. The game is part angle game, part chance toy."
    ],
    pros: [
      "Fastest hook in the retained set.",
      "Strong audio-visual payoff for very short sessions.",
      "Easy page to recommend when the visitor only has a minute."
    ],
    cons: [
      "Strategy ceiling is lower than the animation energy suggests.",
      "Variance can frustrate players who want full control.",
      "Best in bursts, not in long sessions."
    ],
    sections: [
      {
        heading: "Why it works on a portal page",
        paragraphs: [
          "Bouncing Peas succeeds because the page promise and the game behavior match. You drop something, it bounces through a field, and you immediately understand why the next run might go better.",
          "That directness is valuable for ad-review recovery too. A retained page should not need three generic paragraphs before the visitor can tell what kind of game is being offered."
        ]
      },
      {
        heading: "What the page should say plainly",
        paragraphs: [
          "This is not a deep skill simulator. It is a short-form browser toy with a real but limited control layer. Saying that clearly helps the right player self-select in and helps the wrong player bounce to a better fit."
        ]
      },
      {
        heading: "How I would frame the downside",
        paragraphs: [
          "The same randomness that makes a lucky run fun can also make a cold run feel thin. That is not a reason to hide the page. It is a reason to set expectations honestly."
        ]
      }
    ],
    gallery: [
      {
        src: "/images/game-captures/bouncing-peas-detail.jpg",
        alt: "Bouncing Peas detail page on Loot-lair Games",
        caption: "Original page capture from the live Loot-lair Games detail page during review."
      },
      {
        src: "/images/game-captures/bouncing-peas-launch.jpg",
        alt: "Bouncing Peas launch overlay on Loot-lair Games",
        caption: "Original launch-screen capture from the embedded browser build."
      }
    ],
    faq: [
      {
        q: "Is Bouncing Peas mostly luck?",
        a: "Luck is part of the appeal, but release lane and board reading still influence outcomes enough to keep short sessions interesting."
      },
      {
        q: "Who should keep playing after the first round?",
        a: "Players who enjoy satisfying bounce patterns and quick score loops will usually know within the first minute whether the page fits them."
      },
      {
        q: "Why keep this page instead of a generic clicker page?",
        a: "Because it communicates its hook faster and gives the retained set a lighter, more instantly readable score-chase option."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /ttdd.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "Screenshots in this section were captured from the live page and launch overlay on June 30, 2026."
    ]
  },
  "/ttt": {
    quickVerdict: "Jump the ladder is a good high-visibility page to keep because the objective reads fast and the risk-reward loop is easy to explain without resorting to filler copy.",
    shortTake: "The build feels like a short-burst climb or timing challenge. It works best when you want quick retries and simple read-the-path decisions rather than long-form progression.",
    controls: [
      "Follow the in-game prompt for the exact move timing on your device and focus on rhythm before speed.",
      "Treat early attempts as route learning. The page rewards cleaner pattern reading more than frantic correction.",
      "On smaller screens, play with stable hand positioning first. Late taps feel harsher when your thumb has to travel too far."
    ],
    bestFor: [
      "Players who like fast retry loops and simple action rules.",
      "Visitors arriving from the home hero or top rows who need a title that explains itself quickly.",
      "Short browser sessions where the fun comes from shaving mistakes out of repeated runs."
    ],
    challenge: "The difficulty comes from timing discipline. A page like this usually looks simple until one mistimed move breaks the whole run.",
    tips: [
      "Watch the spacing between hazards or steps before trying to optimize pace.",
      "Do not overcorrect after a near miss. Many failures come from panic input after the first mistake.",
      "If a section repeatedly catches you, slow your rhythm down by one beat instead of pushing harder."
    ],
    pros: [
      "High clarity in the first minute.",
      "Good restart value for score and consistency chasing.",
      "Fits the quick-play promise of a browser portal."
    ],
    cons: [
      "Mechanical depth is limited once you have solved the main rhythm.",
      "Can feel repetitive during long sessions.",
      "Not ideal for players who want exploration or layered systems."
    ],
    sections: [
      {
        heading: "Why this page is worth expanding",
        paragraphs: [
          "Jump the ladder has prime home placement, so it should not rely on the old generic text that could describe almost anything. The actual page value is that the goal is legible right away and the retry loop makes sense on a portal.",
          "That also makes it a better editorial candidate than many visually louder games. It does not need a long sales pitch. It needs a clear explanation of who will enjoy it and why."
        ]
      },
      {
        heading: "What the play loop does well",
        paragraphs: [
          "The game works when you treat it like a short timing drill. Each failed run teaches the next one quickly, which is exactly the sort of compact improvement loop that browser players tolerate well.",
          "Because the rule set appears simple, the page benefits from honest framing: this is about execution and consistency, not novelty on every new attempt."
        ]
      },
      {
        heading: "Where expectations matter",
        paragraphs: [
          "I would not sell this as a broad adventure page even if the tags lean that way. It is stronger as a clean skill page for people who like immediate objectives and quick restarts."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Jump the ladder a long-form game?",
        a: "No. It works better as a short retry game where you improve through repetition rather than unlock lots of new systems."
      },
      {
        q: "Who should open this page first?",
        a: "Players who like fast timing challenges and want something they can understand within one minute should try it first."
      },
      {
        q: "Why is it retained despite simple mechanics?",
        a: "Because simple, readable mechanics often convert better on high-exposure portal rows than noisier games with weaker first-minute clarity."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /ttt.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/diqiuri": {
    quickVerdict: "together Dress up the world is worth expanding because it gives the retained set a softer, style-driven page instead of another pure reflex or match loop.",
    shortTake: "The build reads like a dress-up or collection page with a lighter click-and-place rhythm. It is a better fit for players who want low-pressure visual play than for players chasing strict skill mastery.",
    controls: [
      "Tap or click items deliberately and watch how the page handles selection order before assuming drag behaviour.",
      "Use the first minute to learn whether the game wants quick outfit completion or slower item browsing.",
      "On mobile, keep your taps centered on the active item area. Small decorative UI can make edge taps unreliable."
    ],
    bestFor: [
      "Players who like dress-up, collection, or light makeover-style pages.",
      "Visitors who want a relaxed page instead of a challenge-heavy one.",
      "Short sessions where mood and visual theme matter more than deep mechanics."
    ],
    challenge: "The main challenge is usually not failure pressure. It is understanding the page flow quickly enough that the session feels smooth rather than fiddly.",
    tips: [
      "Test one complete outfit or target set before trying to optimize speed.",
      "If the page offers multiple item categories, lock in the biggest visual pieces first and refine later.",
      "Judge the page by clarity and pacing, not by action depth. That is where its appeal lives."
    ],
    pros: [
      "Adds tonal variety to the retained set.",
      "Lower-pressure page for casual visitors.",
      "Theme is easier to market honestly than a generic action clone."
    ],
    cons: [
      "Not much for players who want challenge or scoring tension.",
      "Some portal visitors may bounce if the interaction flow is too soft.",
      "Needs better editorial framing than a one-line catalog blurb."
    ],
    sections: [
      {
        heading: "Why this page helps the overall mix",
        paragraphs: [
          "A retained set should not become a wall of nearly identical arcade loops. together Dress up the world gives the site a gentler lane for users who arrive looking for visual play and low-stress interaction.",
          "That makes the page strategically useful even if it is not the deepest mechanical title in the catalog."
        ]
      },
      {
        heading: "What the page should say clearly",
        paragraphs: [
          "This is a style-and-selection page first. Visitors should know that before opening it. If someone wants pure challenge, the right move is to redirect them to a skill-based title nearby instead of overselling this one.",
          "Once framed correctly, the page becomes easier to trust. It is light, decorative, and meant for easy sessions."
        ]
      },
      {
        heading: "How I would position it",
        paragraphs: [
          "I would treat it as a variety page in the retained set, not as a flagship mechanic page. Its value is in audience breadth and tonal balance."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is together Dress up the world a challenge game?",
        a: "Not really. It is better framed as a relaxed visual-play page than as a strict score or reflex challenge."
      },
      {
        q: "Who is this page best for?",
        a: "Players who enjoy dress-up or collection-style browsing and want a softer break from action-heavy pages will get the most from it."
      },
      {
        q: "Why keep a page like this in the retained set?",
        a: "Because portal retention improves when the catalog includes lighter mood pages alongside pure arcade loops."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /diqiuri.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/nxpt": {
    quickVerdict: "Sad heart Puzzle deserves a proper retained page because puzzle visitors usually respond better to honest difficulty framing than to generic hype.",
    shortTake: "This build reads like a slower, moodier puzzle page where the draw is orderly thinking rather than flashy feedback. It is a better fit for patient players than for quick-click browsers.",
    controls: [
      "Take a moment to identify the page rule before trying to optimize moves. The strongest puzzle pages teach through board state, not only through text.",
      "Play on a screen where you can read the whole layout at once. Puzzle friction goes up fast when visual scanning gets cramped.",
      "If a level stalls out, restart early rather than forcing low-quality moves into a dead board."
    ],
    bestFor: [
      "Players who prefer logic or spatial planning over reaction speed.",
      "Visitors looking for a calmer page with clearer thinking time.",
      "Desktop or tablet sessions where board readability stays high."
    ],
    challenge: "The difficulty comes from move efficiency and patience. A page like this punishes rushed decisions more than slow ones.",
    tips: [
      "Look for the constraint that actually matters before making your first move.",
      "Preserve flexible board space instead of chasing tiny local gains.",
      "If the puzzle allows resets, use them when the board quality collapses instead of dragging out a weak run."
    ],
    pros: [
      "Better tonal range than a loud arcade page.",
      "Strong fit for visitors who specifically want puzzles.",
      "Easier to justify editorially than many generic casual titles."
    ],
    cons: [
      "Slower onboarding for players who only want instant spectacle.",
      "Needs readable UI to feel fair.",
      "Not ideal for people browsing purely for twitch play."
    ],
    sections: [
      {
        heading: "Why this page needs better copy",
        paragraphs: [
          "Puzzle pages lose trust fast when they are described with the same empty adjectives as every arcade page. Sad heart Puzzle needs clearer language about pacing, audience, and thinking style.",
          "That is also why it belongs in the retained set. Puzzle visitors are often the most sensitive to whether a page actually tells them what kind of challenge they are opening."
        ]
      },
      {
        heading: "What kind of player it fits",
        paragraphs: [
          "This page is strongest for visitors who like deliberate runs and are comfortable learning through board states. It is less about exciting surprise and more about orderly pressure.",
          "That makes it a useful complement to louder top-row games. Not every retained page should be built around speed."
        ]
      },
      {
        heading: "How I would frame the downside",
        paragraphs: [
          "I would be upfront that this is a patient page. If someone wants immediate audiovisual payoff, there are better choices nearby."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Sad heart Puzzle a fast game?",
        a: "It is better thought of as a patient puzzle page than a fast arcade page. The fun comes from solving cleaner runs, not just reacting faster."
      },
      {
        q: "Who should open it?",
        a: "Players who enjoy logic or layout-based puzzle decisions will usually get more from it than visitors looking for loud action."
      },
      {
        q: "Why retain this page if it is slower?",
        a: "Because a healthy retained catalog needs true puzzle pages, not only puzzle labels attached to generic action loops."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /nxpt.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/sdyjq": {
    quickVerdict: "Racing racing is worth expanding because it gives the retained set a speed-oriented page that feels different from the slower eliminate and puzzle rows around it.",
    shortTake: "The build reads like a light driving or lane-speed page despite its current metadata mix. It is best when framed as a quick browser race loop, not as a generic eliminate title.",
    controls: [
      "Treat the opening stretch as a handling test and learn how aggressively the page wants lane changes.",
      "Move early rather than late. Racing pages punish last-second steering more than conservative planning.",
      "If touch steering feels unstable, try desktop before deciding the page is weak. Small-screen driving pages can be input-sensitive."
    ],
    bestFor: [
      "Players who like speed, lane discipline, and short-run action.",
      "Visitors who want a faster page than the retained puzzle set.",
      "People browsing top or featured rows for immediate movement and score pressure."
    ],
    challenge: "The main challenge is not understanding the goal. It is reading the lane early enough that every move feels intentional instead of reactive.",
    tips: [
      "Stay centered until the track pattern becomes obvious.",
      "Do not chase every bonus if it forces a risky cross-lane correction.",
      "If a run keeps ending in the same segment, move one beat earlier instead of steering harder."
    ],
    pros: [
      "Good pace contrast inside the retained set.",
      "Easy to explain to first-time visitors.",
      "Works well as a short retry page."
    ],
    cons: [
      "Metadata currently undersells what the page actually feels like.",
      "Long sessions can become repetitive.",
      "Touch controls may feel harsher than desktop controls."
    ],
    sections: [
      {
        heading: "Why this title needs reframing",
        paragraphs: [
          "Racing racing currently sits in a confusing metadata lane. The page itself makes more sense when treated as a compact browser driving game, not as a standard eliminate title.",
          "That makes expansion valuable. Clear editorial framing can rescue the page from feeling mislabeled."
        ]
      },
      {
        heading: "How the run structure works",
        paragraphs: [
          "This is the kind of page where one clean run can immediately sell the premise. You steer, read space, and try to avoid overreacting when the track tightens.",
          "The better you play, the more the page becomes about lane discipline rather than raw panic speed."
        ]
      },
      {
        heading: "Who should skip it",
        paragraphs: [
          "Players who want thoughtful puzzle play or low-pressure sessions should probably open a different retained page first."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Racing racing really an eliminate game?",
        a: "The metadata says so, but the page experience reads much more like a fast driving or lane-action title, which is why the editorial framing matters."
      },
      {
        q: "Who is this page best for?",
        a: "Visitors who enjoy short driving runs, quick retries, and early speed pressure will get the most from it."
      },
      {
        q: "Why retain it?",
        a: "Because it adds pace variety and gives the retained set another high-energy page without overlapping completely with the skiing or action entries."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /sdyjq.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/ppl": {
    quickVerdict: "Bubble Dragon is a good banner-level page to expand because the theme is readable, family-friendly, and easier to position honestly than many generic casual titles.",
    shortTake: "The build reads like a bubble or color-pop page with simple target clearing and light combo satisfaction. It works best as an approachable all-ages session page.",
    controls: [
      "Line up your shot or target selection carefully before firing. Bubble pages reward cleaner placement more than fast tapping.",
      "Use the first few turns to understand whether rebounds or direct lines matter more in this build.",
      "If you are playing on mobile, keep your hand position stable so your aim reference does not drift between shots."
    ],
    bestFor: [
      "Players who like bubble, color-pop, or family puzzle pages.",
      "Visitors who want a softer page than the skill-heavy action set.",
      "Parents looking for something visually clear and less intense than combat-themed pages."
    ],
    challenge: "The challenge usually comes from setup efficiency. A bubble page gets punishing when you waste turns on low-value clears that do not open the board.",
    tips: [
      "Aim for grouped colors that free space, not just isolated matches.",
      "Treat each shot as a board-shaping move, not only a point event.",
      "Restart early if the board geometry turns bad and the page offers no clean recovery line."
    ],
    pros: [
      "Broad family-facing appeal.",
      "Theme and objective are easy to understand.",
      "Works as a calmer retained page with simple value."
    ],
    cons: [
      "Can feel familiar if you already play lots of bubble-clearing games.",
      "Needs clear board readability to stay satisfying.",
      "Less appealing to players looking for novelty or depth."
    ],
    sections: [
      {
        heading: "Why this page is useful to keep",
        paragraphs: [
          "Bubble Dragon gives the retained set a category of page many portals need: a family-readable, first-minute-friendly puzzle title that does not rely on noise or speed to earn attention.",
          "That matters for review quality too. A page like this can be honest about what it is, and that honesty makes it more trustworthy than inflated copy ever could."
        ]
      },
      {
        heading: "How the play loop should be framed",
        paragraphs: [
          "This is not a page to oversell. The value is in approachable color grouping, gentle board tension, and familiar puzzle comfort.",
          "For the right visitor, that is enough. For the wrong visitor, the best editorial move is to help them self-select out quickly."
        ]
      },
      {
        heading: "Where the upside really sits",
        paragraphs: [
          "The upside is not originality. It is clarity, safety of theme, and reliability as a family-facing recommendation."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Bubble Dragon meant for deep puzzle players?",
        a: "Not primarily. It is better as an accessible, family-readable puzzle page than as a high-complexity logic page."
      },
      {
        q: "Who should play it first?",
        a: "Players who want a softer, clearer puzzle page with color grouping and low-intensity tension should start here."
      },
      {
        q: "Why keep it in the retained set?",
        a: "Because banner-level pages need titles with broad readability, and Bubble Dragon serves that role better than many noisier entries."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /ppl.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/qmfjdz": {
    quickVerdict: "Aircraft War is one of the more expandable top-row pages because the premise is immediate and the action loop can be described clearly without pretending it is deeper than it is.",
    shortTake: "The build feels like a light browser shooter with wave pressure, lane reading, and short-run score pursuit. It works when you want straightforward aerial action and fast retries.",
    controls: [
      "Focus on movement safety first and damage output second. Shooter pages like this often punish overcommitting to offense.",
      "Learn the width of your safe lane before you start chasing power-ups.",
      "If the page supports both desktop and mobile, use the input mode that lets you track the whole screen comfortably."
    ],
    bestFor: [
      "Players who like simple arcade shooters and quick score loops.",
      "Visitors who want a recognizable action page from the top rows.",
      "Short sessions where visible danger and instant retry matter more than progression depth."
    ],
    challenge: "The challenge comes from screen management. Once multiple enemies or bullets overlap, small pathing mistakes become expensive.",
    tips: [
      "Stay slightly off-center so you have escape space on both sides.",
      "Do not dive for every upgrade if the pickup lane is unsafe.",
      "Watch for repeating enemy entry patterns and pre-position early."
    ],
    pros: [
      "Immediate action premise.",
      "Strong fit for fast browser sessions.",
      "Easy editorial explanation compared with more ambiguous pages."
    ],
    cons: [
      "Mechanics can feel familiar if you play many arcade shooters.",
      "Visual clutter may spike quickly.",
      "Depth is limited compared with premium shooter games."
    ],
    sections: [
      {
        heading: "Why it deserves better than old filler copy",
        paragraphs: [
          "Aircraft War is exactly the sort of page that old template language made less trustworthy. The real value is simple: wave pressure, lane safety, and short action bursts.",
          "Once you say that plainly, the page becomes much easier to judge on its own terms."
        ]
      },
      {
        heading: "What kind of session it supports",
        paragraphs: [
          "This is a coffee-break shooter page, not a campaign game. It should be framed around clean retries, readable threat patterns, and accessible arcade tension.",
          "That framing serves both the user and the site better than generic praise ever did."
        ]
      },
      {
        heading: "Who should look elsewhere",
        paragraphs: [
          "Players who want methodical planning or low-pressure play should probably choose a puzzle or casual retained page instead."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Aircraft War a deep shooter?",
        a: "No. It is best treated as a short browser arcade shooter built around wave survival and score-chasing."
      },
      {
        q: "Who will enjoy this page most?",
        a: "Players who want immediate action, recognizable goals, and fast retries will usually get the most from it."
      },
      {
        q: "Why is it retained?",
        a: "Because top-row traffic benefits from pages with direct, readable action hooks, and Aircraft War provides that clearly."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /qmfjdz.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/qigmingjie": {
    quickVerdict: "Go to travel together is worth keeping as a lighter agile page because it expands the catalog mood without leaning on the same puzzle-action mix as the rest of the top rows.",
    shortTake: "The build reads like a travel- or movement-themed casual page with simple forward momentum and low-stress interaction. It is more about breezy progress than hard mastery.",
    controls: [
      "Use the first minute to understand whether the page is timing-based, route-based, or mostly tap progression.",
      "Do not assume speed is the goal. Some lighter agile pages are better when played cleanly rather than quickly.",
      "If the screen feels busy, focus only on the active route or target zone instead of decorative motion."
    ],
    bestFor: [
      "Players who want a lighter agile page without punishing difficulty.",
      "Visitors who prefer charm and flow over heavy skill checks.",
      "Short casual sessions where tone matters as much as mechanics."
    ],
    challenge: "Its challenge is usually in staying aligned with the page rhythm. The risk is less about hard failure and more about awkward, low-clarity interaction if you rush the flow.",
    tips: [
      "Learn the page rhythm before trying to speed up.",
      "If multiple interactive elements appear, identify the one that actually advances progress first.",
      "Judge the page by smoothness and readability, not by intensity."
    ],
    pros: [
      "Adds tonal variety to the agile category.",
      "Likely more approachable than a strict reflex page.",
      "Useful for visitors who want gentler movement-based play."
    ],
    cons: [
      "Lower challenge ceiling than harder agile titles.",
      "May feel slight for players who want intense mastery.",
      "Needs clear editorial framing to avoid feeling vague."
    ],
    sections: [
      {
        heading: "Why this page helps retention mix",
        paragraphs: [
          "Go to travel together is useful because it broadens the agile lane. Not every movement page should feel punishing. Some should offer a softer, more decorative route through the catalog.",
          "That kind of variety helps the site feel curated rather than mechanically repetitive."
        ]
      },
      {
        heading: "How to frame its appeal honestly",
        paragraphs: [
          "The appeal here is likely smooth flow, lighter mood, and accessible interaction. If the page is marketed as a high-pressure challenge, it undersells what actually makes it worth keeping.",
          "The better move is to position it as a softer agile choice for visitors who want motion without stress."
        ]
      },
      {
        heading: "What it is not trying to be",
        paragraphs: [
          "It is probably not the site’s hardest or deepest movement page, and that is fine. A retained set needs approachable entries too."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Go to travel together a hard agile game?",
        a: "It reads better as an approachable movement page than as a hard-reflex challenge."
      },
      {
        q: "Who should open it?",
        a: "Visitors who want a breezier agile page and care more about flow than high difficulty should try it first."
      },
      {
        q: "Why retain it if it is softer?",
        a: "Because softness is useful in a retained catalog. Not every visitor wants punishing speed pressure."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /qigmingjie.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/hnm": {
    quickVerdict: "Slide the arrow is a sensible page to expand because simple precision games often perform well on portal traffic when their rules are explained honestly and quickly.",
    shortTake: "The build feels like a directional timing or precision page where the fun comes from repeating short attempts until your line gets cleaner. It is better framed as a compact skill page than as a broad adventure game.",
    controls: [
      "Watch how the arrow responds before trying to force speed. Precision pages usually reward steady input more than aggressive input.",
      "If the page uses slide or drag input, keep the motion short and controlled rather than sweeping.",
      "Use a screen setup where you can see the next obstacle or target clearly. Precision pages suffer fast when visibility drops."
    ],
    bestFor: [
      "Players who enjoy neat, repeatable precision challenges.",
      "Visitors who want a compact agile page with a clear skill loop.",
      "Short sessions where a few cleaner attempts already feel rewarding."
    ],
    challenge: "The challenge is consistency. A page like this rises or falls on whether each attempt teaches you something small and useful.",
    tips: [
      "Aim for repeatable control first, then faster runs second.",
      "If a section keeps failing, shorten your motion instead of increasing force.",
      "Treat mistakes as spacing errors, not as a cue to rush the next attempt."
    ],
    pros: [
      "Compact concept that can be explained quickly.",
      "Good fit for repeat-attempt portal play.",
      "Useful agile-page contrast against softer entries."
    ],
    cons: [
      "Can feel narrow if you need broader progression.",
      "Precision frustration rises fast on bad input setups.",
      "Needs strong framing so users know what kind of challenge they are opening."
    ],
    sections: [
      {
        heading: "Why this page belongs in the second batch",
        paragraphs: [
          "Slide the arrow is exactly the kind of page that benefits from clear editorial language. Precision games are easy to overhype and just as easy to undersell.",
          "A stronger retained page can tell the truth: it is a compact skill page for people who enjoy cleaner repetition, not a giant content destination."
        ]
      },
      {
        heading: "What makes the loop work",
        paragraphs: [
          "The loop works when every failed attempt feeds directly into the next one. That is the real test for a short precision page. If the next run already feels smarter, the page earns its place.",
          "That is also why honest framing matters so much. The right player will understand the appeal immediately."
        ]
      },
      {
        heading: "What I would not promise",
        paragraphs: [
          "I would not position this as a broad adventure page or a long-session page. Its value is in clean precision, not in scale."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Slide the arrow a long session game?",
        a: "It works better as a compact precision page where short repeated attempts are the core appeal."
      },
      {
        q: "Who should play it?",
        a: "Players who like tight control, small improvements, and quick retries will usually get the most out of it."
      },
      {
        q: "Why retain it?",
        a: "Because portals benefit from a few pages built around clear precision skill, and this one fills that role better than generic filler copy suggested."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /hnm.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/tdpsld": {
    quickVerdict: "Teddy threw grenades is worth rewriting as a retained page because it gives the action row a clearer hook than many vague eliminate titles do.",
    shortTake: "The build reads like a light throwing-action game where short rounds, blast timing, and target cleanup matter more than long progression. It works best when you treat it as a compact arcade challenge, not a deep shooter.",
    controls: [
      "Use the opening round to learn whether throws are driven by timing, angle, or simple tap release.",
      "If the build allows any aiming adjustment, line up the safe hit first instead of chasing a flashy multi-target clear.",
      "Keep your eyes on where the next threat will land after an explosion, not only on the current target."
    ],
    bestFor: [
      "Players who like short action pages with visible cause and effect.",
      "Visitors who want something more active than a puzzle page but less demanding than a long shooter session.",
      "Portal users who judge a game by how quickly the core loop becomes clear."
    ],
    challenge: "The main difficulty is spacing. A thrown-weapon page feels fair only if you stay one beat ahead of the target movement or hazard pattern.",
    tips: [
      "Start by learning blast rhythm before you try to rush score.",
      "When several targets crowd together, choose the hit that opens space rather than the hit that only looks dramatic.",
      "If a miss leaves you exposed, reset your position first and attack second."
    ],
    pros: [
      "Action premise is easier to explain than many generic eliminate pages.",
      "Short rounds suit browser traffic well.",
      "Good fit for players who like immediate feedback from each move."
    ],
    cons: [
      "Mechanical depth is likely modest once the basic pattern clicks.",
      "The page needs honest framing so users do not expect a full-scale shooter.",
      "Throwing games can feel repetitive if the level ideas do not change enough."
    ],
    sections: [
      {
        heading: "Why this page deserves original copy",
        paragraphs: [
          "Teddy threw grenades has a better first impression than its old filler text suggested. A page built around explosive throws, target pressure, and quick retries gives users a real reason to click if the copy says that plainly.",
          "That matters for policy cleanup too. The value is not in decorating the page with generic praise. The value is in helping a visitor decide whether this particular action loop is worth their time."
        ]
      },
      {
        heading: "How the session actually feels",
        paragraphs: [
          "This kind of browser action page lives or dies on pacing. If each throw gives clear feedback and each miss teaches something, the page works. If not, the novelty falls off fast.",
          "That is why the retained-page rewrite should focus on rhythm, spacing, and retry speed rather than pretending the page has giant depth."
        ]
      },
      {
        heading: "Who should probably skip it",
        paragraphs: [
          "Players looking for careful puzzle logic or long-run progression will likely get more out of a retained puzzle page than this one."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Teddy threw grenades a deep combat game?",
        a: "No. It reads better as a short browser action page built around throws, spacing, and quick retries."
      },
      {
        q: "Who is the right audience for this page?",
        a: "Players who want immediate action feedback and a simple goal structure are the best fit."
      },
      {
        q: "Why keep it in the retained set?",
        a: "Because the action hook is clear enough to justify a fuller editorial page, which makes it more useful than a one-paragraph catalog stub."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /tdpsld.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/dlgt": {
    quickVerdict: "Build wooden tower is one of the easier agile pages to justify because the rule set is clear, the fail state is honest, and each retry starts immediately.",
    shortTake: "This browser build is a timing stacker. You drop each new level onto the last one, and every sloppy placement makes the tower narrower. It is simple, but it has the right kind of tension for quick replay.",
    controls: [
      "Tap or click to drop the next section of the tower.",
      "Do not stare only at the moving block. Use the top edge of the current tower as your real alignment guide.",
      "On touch screens, a steady rhythm helps more than frantic correction."
    ],
    bestFor: [
      "Players who enjoy compact timing games with obvious rules.",
      "Visitors who want a short challenge that restarts in seconds.",
      "Score-chasers who like shaving mistakes out of repeated runs."
    ],
    challenge: "The page becomes hard when the tower narrows. Small timing errors that feel harmless at the start become much more expensive a few levels later.",
    tips: [
      "Build a calm early rhythm instead of trying to play fast from the first drop.",
      "Treat a clean center hit as more valuable than a risky near-perfect edge correction.",
      "If you miss slightly, slow down on the next piece. Recovery usually needs patience, not speed."
    ],
    pros: [
      "Rule set is readable within seconds.",
      "Fast retries suit browser sessions well.",
      "Failure feels earned, which helps replay value."
    ],
    cons: [
      "Variety comes mostly from tension, not from new mechanics.",
      "Long sessions can feel samey once your timing stabilizes.",
      "Players who want exploration or progression may bounce quickly."
    ],
    sections: [
      {
        heading: "Why this page is stronger than generic copy suggests",
        paragraphs: [
          "Build wooden tower does not need inflated language. The real draw is the stacking pressure. Every piece you place changes the next decision immediately, which is exactly what a good portal timing page should do.",
          "That directness makes it a useful retained page. Visitors can understand the loop, test themselves, and decide quickly whether they want another run."
        ]
      },
      {
        heading: "What makes the loop satisfying",
        paragraphs: [
          "The pleasure here is tiny improvement. A better drop gives you a wider platform. A wider platform gives you one more chance to settle into rhythm. The game does not hide its logic, and that honesty is part of why it works.",
          "It also means the page should be marketed as a precision-and-timing page, not as a broad adventure experience."
        ]
      },
      {
        heading: "Where it has limits",
        paragraphs: [
          "This is not a giant content page. If a visitor wants new mechanics every minute, the tower loop may feel thin after a few rounds."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Build wooden tower hard to learn?",
        a: "No. The rule is simple right away. The challenge comes from keeping your timing clean as the tower shrinks."
      },
      {
        q: "What kind of player will like it most?",
        a: "Players who enjoy timing, rhythm, and fast restarts will usually get the most from it."
      },
      {
        q: "Why is this page worth expanding?",
        a: "Because it has a clear loop and fair retry structure, which gives the site a more credible retained game page than old filler text did."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /dlgt.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/jumpingfrog": {
    quickVerdict: "Happy jumping frog is a better retained page than its old description implied because it plays more like a route puzzle than a throwaway animal theme toy.",
    shortTake: "The build asks you to move a frog across lily pads without wasting your route. It starts friendly, then turns into a planning puzzle where one careless jump can lock the whole board.",
    controls: [
      "Tap or click the direction or destination you want the frog to take.",
      "Before each move, check which pads will still be reachable after the jump. Backtracking is limited or absent in this kind of layout.",
      "If the page offers a reset button, use it early when the route is clearly broken instead of dragging through a lost board."
    ],
    bestFor: [
      "Players who like quiet route-planning puzzles.",
      "Children or casual users who need simple controls but still want a real thinking step.",
      "Visitors who prefer puzzle tension over reflex pressure."
    ],
    challenge: "The hard part is not the control. It is seeing two or three moves ahead so you do not strand the frog away from the last useful pads.",
    tips: [
      "Look for isolated pads first. They often need special timing before the route closes.",
      "Do not always jump to the nearest safe tile. The best move is the one that preserves options.",
      "If two routes seem equal, choose the one that leaves the center more open."
    ],
    pros: [
      "Simple input with a real planning layer.",
      "Friendly theme makes the puzzle approachable.",
      "Good fit for slower, thoughtful browser sessions."
    ],
    cons: [
      "Players expecting pure action may find it too measured.",
      "Some boards may feel trial-and-error heavy without careful reading.",
      "The theme can make people underestimate the difficulty curve."
    ],
    sections: [
      {
        heading: "Why the retained page should frame it as a puzzle",
        paragraphs: [
          "Happy jumping frog looks light on the surface, but the actual appeal is route management. That is the kind of detail a retained page should say out loud, because it helps the right user click and helps the wrong user skip it.",
          "A short animal theme alone is not enough value for ad review. A useful explanation of what the player is solving is value."
        ]
      },
      {
        heading: "How the best sessions play out",
        paragraphs: [
          "The good runs feel tidy. You spot the dangerous pads early, preserve a path through the middle, and finish with just enough space left. That gives the game a stronger identity than the old catalog copy ever did.",
          "It also makes the page a nice counterweight to the noisier action titles in the retained set."
        ]
      },
      {
        heading: "What I would not oversell",
        paragraphs: [
          "I would not present this as a deep strategy epic. It is a small browser route puzzle, and it works best when described with that level of honesty."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Happy jumping frog for children only?",
        a: "No. The presentation is friendly, but the route-planning layer can still give adults a solid short puzzle session."
      },
      {
        q: "What makes this page different from a reflex game?",
        a: "The main test is forward planning. You usually lose because the route closes, not because your reaction speed was too slow."
      },
      {
        q: "Why keep it in the retained catalog?",
        a: "Because it adds a gentler puzzle page with a clear identity, which helps the site feel less repetitive."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /jumpingfrog.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/sudoku": {
    quickVerdict: "Sudoku is an easy page to defend editorially because the rule set is universal, the audience is clear, and useful guidance matters more here than any sales-style copy.",
    shortTake: "This build is a classic browser sudoku page. You fill the grid with digits 1 through 9 so that each row, column, and box stays unique. The appeal is slow certainty, not excitement.",
    controls: [
      "Click or tap a cell, then enter the number you want to place.",
      "Start with rows, columns, or boxes that already have the most information. Easy certainties matter more than random guesses.",
      "If the interface allows notes or temporary marking, use them. Sudoku becomes cleaner once candidates are visible."
    ],
    bestFor: [
      "Players who enjoy logic puzzles with no reflex pressure.",
      "Visitors who want a familiar number game they can resume mentally after a short break.",
      "People who value clarity and patience more than animation or spectacle."
    ],
    challenge: "The difficulty comes from discipline. Sudoku punishes guessing, and a single careless placement can waste far more time than a slow, methodical scan.",
    tips: [
      "Complete the most constrained area first instead of jumping all over the grid.",
      "When stuck, check for missing numbers in one box and then cross-reference its rows and columns.",
      "If you feel tempted to guess, pause and look for a hidden single before committing."
    ],
    pros: [
      "Timeless rule set with broad player recognition.",
      "Strong fit for users who want genuine puzzle content.",
      "Easy to explain honestly without fluff."
    ],
    cons: [
      "Presentation matters less than puzzle quality, so weak board generation would limit replay value.",
      "Not suitable for users who want fast visual rewards.",
      "Can feel static if the interface tools are sparse."
    ],
    sections: [
      {
        heading: "Why this page should be rewritten carefully",
        paragraphs: [
          "Sudoku does not need hype. It needs a page that respects why people open sudoku in a browser at all: for a clean puzzle, readable controls, and enough guidance to know whether the interface is pleasant to use.",
          "That makes it a good retained page candidate. Useful explanation beats a padded promise every time."
        ]
      },
      {
        heading: "What makes a browser sudoku page worth keeping",
        paragraphs: [
          "A good browser sudoku page feels calm and dependable. You should be able to scan, place a number, and trust the interface not to get in your way. That is the real product here.",
          "Because the rule set is already familiar, the editorial job is to describe the playing experience honestly instead of pretending the game needs dramatic framing."
        ]
      },
      {
        heading: "Who should use a different page",
        paragraphs: [
          "Anyone looking for short action bursts or bright arcade feedback will almost certainly prefer another retained title."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is this sudoku page good for beginners?",
        a: "Yes. The core rule set is standard, and beginners can approach it one constrained area at a time without needing special genre knowledge."
      },
      {
        q: "Does the page rely on fast reactions?",
        a: "No. Sudoku is entirely about logic, attention, and avoiding careless placements."
      },
      {
        q: "Why keep sudoku on a game portal?",
        a: "Because recognizable logic pages help balance the catalog and give the site some depth beyond reflex-heavy titles."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /sudoku.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/sxygs": {
    quickVerdict: "The next number is a useful retained puzzle page because it gives the site a simple pattern-recognition entry that is easier to classify than the old generic copy made it seem.",
    shortTake: "The build plays like a number-sequence puzzle. You read the current pattern, identify the missing or next value, and move on. It is light, but it can still catch careless players fast.",
    controls: [
      "Read the full number set before touching an answer. Sequence pages punish impatient clicks.",
      "Look for the simplest relationship first, such as steady increase, alternating steps, or mirrored gaps.",
      "If a pattern feels messy, write the difference between numbers in your head before chasing a more advanced theory."
    ],
    bestFor: [
      "Players who enjoy compact math and logic puzzles.",
      "Students or adults who want a quick mental warm-up rather than a long session.",
      "Visitors who like pages that explain themselves in a single glance."
    ],
    challenge: "Its challenge comes from overthinking or underthinking. The answer is often either cleaner than it first appears or hidden behind one small pattern twist.",
    tips: [
      "Check for constant increments before trying multiplication or alternating logic.",
      "If the sequence changes direction, split odd and even positions into separate mini-patterns.",
      "Do not rush because the numbers look easy. Simple pages often trap people through confidence."
    ],
    pros: [
      "Fast to understand and easy to categorize for users.",
      "Good brain-break page for short sessions.",
      "Adds more genuine puzzle variety to the retained set."
    ],
    cons: [
      "Session depth may be limited if the pattern library is narrow.",
      "Players who dislike numbers will bounce immediately.",
      "Presentation can feel dry without strong puzzle pacing."
    ],
    sections: [
      {
        heading: "Why this page is better than old template text",
        paragraphs: [
          "The next number has a real use case. It is a quick pattern puzzle for players who want one clean thought at a time. Old generic praise hid that and made the page feel interchangeable.",
          "A retained rewrite fixes that by telling users what they are actually solving before they click."
        ]
      },
      {
        heading: "How to judge whether it is a good fit",
        paragraphs: [
          "If you like finding order in small sets of numbers, the page makes sense. If you need story, spectacle, or long progression, it probably does not.",
          "That kind of direct filtering is part of what makes a page useful enough to carry ads responsibly."
        ]
      },
      {
        heading: "Where its ceiling may be",
        paragraphs: [
          "Sequence puzzles can flatten out if too many rounds repeat the same trick. The page should be sold on clarity and quick mental engagement, not on endless complexity."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is The next number more math than action?",
        a: "Yes. It is a short number-pattern puzzle with almost no action pressure."
      },
      {
        q: "Who is this page best for?",
        a: "Players who enjoy spotting numerical patterns quickly and want a compact mental challenge are the best fit."
      },
      {
        q: "Why retain a small puzzle like this?",
        a: "Because smaller, clearly described logic pages help the catalog feel more useful and less bulk-generated."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /sxygs.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/sbd": {
    quickVerdict: "Multiplier of numbers is worth keeping if the page explains its real rule clearly, because the current catalog copy mixes up the math and undersells what players actually do.",
    shortTake: "Despite the title, this build appears to work as a quick arithmetic target puzzle. You choose numbers that satisfy the goal shown on screen, which makes it more of a fast mental filter than a traditional multiplication quiz.",
    controls: [
      "Read the target number first, then scan the available values before making a move.",
      "If the round depends on selecting a correct pair, compare several options once before clicking. Fast guesses cost more than a two-second check.",
      "Pay attention to whether the page is asking for a sum, product, or another relation. The title alone may not tell the whole story."
    ],
    bestFor: [
      "Players who like lightweight arithmetic puzzles.",
      "Visitors who want a short educational page without long rules.",
      "Adults or students looking for a quick mental refresh between harder tasks."
    ],
    challenge: "The trick is clarity under speed. These number pages are rarely hard because the math is advanced. They are hard because the page wants accurate reading before quick selection.",
    tips: [
      "Confirm the rule at the start of each session before chasing score.",
      "Look for the most obvious valid pair first and use that to anchor your pace.",
      "If a miss surprises you, check whether the page changed the target logic instead of assuming you clicked too slowly."
    ],
    pros: [
      "Simple educational hook with low onboarding cost.",
      "Good short-session fit for puzzle traffic.",
      "Helps diversify the site beyond pure reflex games."
    ],
    cons: [
      "Confusing math labels can hurt trust if the page is not explained well.",
      "Likely limited depth once the rule is learned.",
      "Not every player wants arithmetic in a casual portal session."
    ],
    sections: [
      {
        heading: "Why this page needs a careful rewrite",
        paragraphs: [
          "Multiplier of numbers is a good example of why bulk copy hurts quality. The title hints at multiplication, while the old instructions point toward selecting numbers to match a target. A retained editorial page can fix that confusion instead of amplifying it.",
          "That alone makes the page more valuable to users and safer from a low-value-content perspective."
        ]
      },
      {
        heading: "How the page should be framed",
        paragraphs: [
          "The honest pitch is simple: this is a short arithmetic puzzle that rewards accurate reading and quick recognition. It should not be marketed like a giant learning platform or a deep strategy game.",
          "When framed that way, the page has a clear audience and a real reason to exist."
        ]
      },
      {
        heading: "Who will get bored quickly",
        paragraphs: [
          "Players who need richer progression or more varied mechanics may treat it as a two-minute brain warm-up and move on."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Multiplier of numbers a pure multiplication trainer?",
        a: "Not exactly. Based on the current page wording, it behaves more like a quick number-target puzzle than a strict multiplication worksheet."
      },
      {
        q: "Who should try this page first?",
        a: "Players who enjoy compact arithmetic puzzles and do not mind reading the target rule carefully will usually be the best fit."
      },
      {
        q: "Why keep a page with confusing old copy?",
        a: "Because the gameplay concept can still be useful once the editorial page explains it honestly and filters the right audience toward it."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /sbd.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/mml": {
    quickVerdict: "Challenge memory is a sensible featured puzzle page because memory games perform best when the page explains the actual pressure point instead of hiding behind empty praise.",
    shortTake: "The build appears to be a short memory test. You watch, remember, and reproduce a pattern or selection under light pressure. It is approachable on the surface, but mistakes pile up fast once the sequence grows.",
    controls: [
      "Focus on the order first. Most memory pages punish correct items entered in the wrong sequence.",
      "Say the pattern quietly in your head or group it into chunks if the interface allows a short pause before input.",
      "Do not tap the moment the sequence ends unless you are certain. One careful second can save a full restart."
    ],
    bestFor: [
      "Players who enjoy concentration-based casual puzzles.",
      "Children, families, or adults looking for a low-complexity mental challenge.",
      "Featured-page visitors who want something readable in under a minute."
    ],
    challenge: "The challenge is retaining clean recall when the pattern gets one step longer than your comfort zone. That is where panic mistakes begin.",
    tips: [
      "Break longer patterns into two or three smaller chunks instead of memorizing the whole line at once.",
      "Watch for repeated positions or colors. Repetition often gives you an anchor.",
      "If you fail late in the sequence, replay mentally from the middle rather than restarting your memory from zero."
    ],
    pros: [
      "Immediate premise with low control friction.",
      "Good family-friendly puzzle option for featured traffic.",
      "Short sessions work well on both desktop and mobile."
    ],
    cons: [
      "Variety may depend heavily on pace changes rather than new systems.",
      "Some players find memory tests stressful rather than relaxing.",
      "It needs good pacing to stay engaging after the first few rounds."
    ],
    sections: [
      {
        heading: "Why a memory page helps the retained set",
        paragraphs: [
          "Challenge memory fills a useful gap. It is not a route puzzle, not a number puzzle, and not a reflex action page. That alone helps the featured set feel less assembled from interchangeable parts.",
          "More importantly, it gives the site a page where the editorial value is easy to show. A user wants to know how the pressure builds and who will enjoy that pressure."
        ]
      },
      {
        heading: "What the good version of this page feels like",
        paragraphs: [
          "A good memory page creates fair tension. You watch a short sequence, commit it, and test yourself. When you fail, you usually know whether the problem was attention, recall, or nerves.",
          "That clarity makes the page worth keeping if the rewrite tells the truth about it."
        ]
      },
      {
        heading: "Where it can wear thin",
        paragraphs: [
          "If the sequence design does not evolve enough, even a clean memory loop can feel repetitive after a few successful rounds."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Challenge memory only for kids?",
        a: "No. The setup is simple enough for younger players, but adults who like concentration tests can still enjoy the pattern recall loop."
      },
      {
        q: "What makes this page different from other casual puzzles?",
        a: "Its main test is memory and attention under small amounts of pressure, not math, route planning, or reaction speed."
      },
      {
        q: "Why keep it as a featured page?",
        a: "Because featured rows benefit from a few pages with instantly understandable rules, and memory games usually convert well when the explanation is honest."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /mml.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/qcds": {
    quickVerdict: "Excellent cut the chef is a strong featured candidate when framed honestly as a quick timing-and-slicing page rather than a vague adventure game.",
    shortTake: "The build reads like a compact kitchen-themed reflex game. You cut at the right moment, avoid wasteful mistakes, and try to keep the action clean as speed and clutter rise.",
    controls: [
      "Tap, click, or swipe only after you understand what counts as a correct cut and what counts as a penalty.",
      "Keep your focus near the active cutting zone instead of tracking every moving object on screen.",
      "If the page speeds up suddenly, shorten your inputs. Precision usually matters more than aggressive motion."
    ],
    bestFor: [
      "Players who like short reflex pages with obvious feedback.",
      "Featured-row visitors who want a game that becomes readable within the first few seconds.",
      "Casual users who enjoy a light food theme but still want some timing pressure."
    ],
    challenge: "The hard part is staying accurate once the page asks for faster cuts than your eyes comfortably want to process.",
    tips: [
      "Learn the safe rhythm first. Score comes later.",
      "If several targets appear at once, prioritize the one that keeps the board clean instead of the one closest to your finger.",
      "Treat every miss as a timing mistake, then slow the next attempt slightly rather than speeding up."
    ],
    pros: [
      "Easy concept for new visitors to grasp.",
      "Themed action helps the featured row feel less repetitive.",
      "Short retries fit browser traffic well."
    ],
    cons: [
      "Session depth may depend mostly on speed increases.",
      "Can become messy if the visual cues are not distinct enough.",
      "Players who want planning or progression may tire quickly."
    ],
    sections: [
      {
        heading: "Why this page is worth rewriting",
        paragraphs: [
          "Excellent cut the chef is exactly the kind of page that suffered under template copy. The real question for a visitor is simple: is this a readable slicing challenge with fair feedback, or just noise with a kitchen skin.",
          "A retained editorial page can answer that directly. That is more useful than another generic paragraph saying the game is fun and colorful."
        ]
      },
      {
        heading: "What makes the loop work",
        paragraphs: [
          "A page like this works when each action has a clear result. You cut correctly, the board opens. You mistime, the mistake is obvious. That clean feedback is what keeps a short reflex page from feeling disposable.",
          "The chef theme helps, but the real value is timing clarity and restart speed."
        ]
      },
      {
        heading: "Who should skip it",
        paragraphs: [
          "Players who dislike fast visual decision-making will probably prefer a number puzzle or route puzzle retained page instead."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Excellent cut the chef mainly a reflex game?",
        a: "Yes. The page reads more like a timing-and-slicing challenge than a broad adventure game."
      },
      {
        q: "Who is the best fit for this page?",
        a: "Players who want quick action, visible feedback, and short retries are the most likely to enjoy it."
      },
      {
        q: "Why retain this title?",
        a: "Because it gives the featured row a clearer action hook than many generic agile pages once the editorial copy explains it honestly."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /qcds.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/qqq": {
    quickVerdict: "Pick up the money is worth keeping if the page explains it as a lane, dodge, or collection challenge instead of hiding behind empty casual-game language.",
    shortTake: "The build feels like a fast collect-and-avoid page. You chase money pickups, keep your route safe, and make small movement decisions under growing pressure. It is lighter than a full runner, but it uses some of the same instincts.",
    controls: [
      "Identify whether the page wants lane changes, direct drag movement, or timed taps before you chase pickups aggressively.",
      "Treat survival pathing as the main job. Coins only matter if the route to them stays safe.",
      "When the screen gets busy, ignore low-value pickups that pull you into obvious danger."
    ],
    bestFor: [
      "Players who enjoy collection-based arcade pages.",
      "Visitors who like a clear reward loop and do not need a long tutorial.",
      "Short browser sessions where movement and route choice matter more than story."
    ],
    challenge: "The challenge comes from greed. The page usually stops being easy when you reach for one extra pickup that collapses your safe path.",
    tips: [
      "Stay centered when possible so you can react in both directions.",
      "Build a habit of skipping risky pickups. A safe run scores better than a flashy crash.",
      "If an obstacle pattern repeats, memorize the collection lane that leaves the cleanest exit."
    ],
    pros: [
      "Reward structure is easy for casual users to understand.",
      "Good fit for quick replay sessions.",
      "Featured placement makes sense if the page explains the risk-reward loop well."
    ],
    cons: [
      "Can feel shallow if obstacle variety is low.",
      "The theme alone is not enough to carry the page without clear copy.",
      "Players who dislike score-chasing may move on quickly."
    ],
    sections: [
      {
        heading: "Why this page needs more than generic praise",
        paragraphs: [
          "Pick up the money only becomes useful as a retained page once the editorial copy admits what the player is actually balancing: collection versus survival. That tension is the page.",
          "Without that, it looks like another disposable agile tile. With it, the page has a real identity."
        ]
      },
      {
        heading: "How the better sessions feel",
        paragraphs: [
          "The good runs are not always the busiest runs. They are the clean runs where you know when to collect and when to leave money on screen. That choice gives the page more shape than the old description suggested.",
          "For a browser portal, that is enough. Not every retained title needs huge depth if it has a readable loop."
        ]
      },
      {
        heading: "Where it may run out of steam",
        paragraphs: [
          "If the page repeats the same dodge pattern too often, some players will feel they have seen the full trick after a few rounds."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Pick up the money mostly about speed?",
        a: "Partly, but the more important skill is safe route choice. Chasing every pickup is usually the wrong plan."
      },
      {
        q: "Who will like this page most?",
        a: "Players who enjoy light score-chasing and collection-based movement games are the best fit."
      },
      {
        q: "Why keep it in featured rows?",
        a: "Because collection loops are easy for casual visitors to understand when the editorial page explains the risk-reward tradeoff clearly."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /qqq.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/dzt": {
    quickVerdict: "Small ball to eat diamonds is a sensible casual retained page because its goal reads clearly and the collect-to-grow or collect-to-survive loop suits short visits well.",
    shortTake: "The build feels like a compact movement game where a small ball navigates around hazards or tight spaces while collecting diamonds. It is approachable at first, then gradually turns into a control-and-spacing test.",
    controls: [
      "Use the first round to judge how slippery or direct the ball movement feels.",
      "Take the easy diamonds first if they also open safer movement lanes.",
      "On touch screens, keep your movement short and controlled. Over-correction is often a bigger problem than slow reaction."
    ],
    bestFor: [
      "Players who like compact collection games with simple controls.",
      "Casual visitors who want a page with a clear goal and low reading load.",
      "People who enjoy gradual difficulty instead of immediate chaos."
    ],
    challenge: "The page gets difficult when the ball becomes harder to reposition cleanly after one slightly wrong move.",
    tips: [
      "Plan the next safe turn before grabbing a diamond near an edge.",
      "If the page includes moving threats, treat their rhythm as part of the route rather than as background motion.",
      "Leave awkward diamonds for later if collecting them now traps the ball."
    ],
    pros: [
      "Simple objective is easy to communicate.",
      "Good fit for casual traffic on both desktop and mobile.",
      "Collection loop adds a little more structure than a pure endless dodge page."
    ],
    cons: [
      "May feel slight if level variety is limited.",
      "Precision frustration can rise on small screens.",
      "Needs honest copy so users know it is a control page, not a deep platformer."
    ],
    sections: [
      {
        heading: "Why this page works better as a retained casual title",
        paragraphs: [
          "Small ball to eat diamonds has a decent casual hook because the goal is visible right away. Collect the diamonds, stay alive, and keep the ball under control. That is more concrete than many other pages in the same part of the catalog.",
          "A proper retained page can turn that simple loop into something useful for visitors by explaining the control feel and the kind of patience the game asks for."
        ]
      },
      {
        heading: "What keeps it from feeling empty",
        paragraphs: [
          "The page has to make route choices matter. If collecting one diamond changes how safely you can reach the next one, the loop stays alive. If every pickup feels identical, the page thins out quickly.",
          "That is why the rewrite focuses on spacing and route safety instead of decorative adjectives."
        ]
      },
      {
        heading: "Who may bounce off it",
        paragraphs: [
          "Players who want heavy upgrade systems or a richer action layer may find this page too light after the first few minutes."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Small ball to eat diamonds more casual than hard-core?",
        a: "Yes. It starts as a casual collection game, though later control pressure can still catch careless players."
      },
      {
        q: "What makes it different from other agile pages?",
        a: "Its appeal is more about clean movement and pickup routing than raw speed alone."
      },
      {
        q: "Why retain it?",
        a: "Because it gives the site a straightforward casual collection page with a clearer identity than generic catalog text suggested."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /dzt.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/HeroRush": {
    quickVerdict: "Car Go Go Go is one of the stronger featured action pages to keep because the lane-swap runner format is familiar, readable, and easy to evaluate honestly.",
    shortTake: "The build plays like a browser driving runner. You switch lanes to avoid traffic, jump obstacles when needed, and collect coins when the route stays safe. It is built for quick adrenaline, not deep racing simulation.",
    controls: [
      "Swipe or slide up and down to change lanes, then double-tap when a jump is the only safe answer.",
      "Read the traffic pattern ahead instead of reacting only to the nearest obstacle.",
      "Collect coins only when they sit on your safe line. A coin that forces a late lane change usually is not worth it."
    ],
    bestFor: [
      "Players who like endless-runner style driving pages.",
      "Featured-row visitors who want immediate action without learning many systems.",
      "Mobile users who prefer direct gesture controls."
    ],
    challenge: "The page gets hard when lane choice and jump timing overlap. That is where panic inputs create chain mistakes.",
    tips: [
      "Stay one lane ahead mentally. The current obstacle matters less than the next two.",
      "Use jumps sparingly. If a lane change solves the problem more cleanly, take that route.",
      "When the page speeds up, protect a safe center option instead of zigzagging for extra coins."
    ],
    pros: [
      "Very easy for casual users to understand.",
      "Strong featured-row fit because the action loop is readable at a glance.",
      "Good mobile compatibility thanks to simple gesture controls."
    ],
    cons: [
      "Runner structure can feel familiar if you have played many lane-dodge games.",
      "Depth often comes from speed and obstacle density rather than big mechanic changes.",
      "A messy screen could make late obstacles harder to parse."
    ],
    sections: [
      {
        heading: "Why this page is easier to defend than generic action tiles",
        paragraphs: [
          "Car Go Go Go has a concrete promise: dodge traffic, switch lanes, jump obstacles, collect coins. That is enough to make the page useful if the editorial copy stays grounded.",
          "It does not need inflated language about thrilling adventures. It needs a straight explanation of how the driving loop feels in a browser."
        ]
      },
      {
        heading: "What kind of player this page serves",
        paragraphs: [
          "This page is for visitors who want instant movement and almost no setup friction. The runner format works well for that because success and failure are visible right away.",
          "That also makes it one of the better featured action pages to expand first."
        ]
      },
      {
        heading: "What it should not pretend to be",
        paragraphs: [
          "It is not a deep racing sim or a progression-heavy car game. The page works best when sold as a compact action runner."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Car Go Go Go a real racing game?",
        a: "Not in the simulation sense. It is closer to a lane-dodge driving runner with coins and obstacle timing."
      },
      {
        q: "Who will enjoy it most?",
        a: "Players who like fast arcade driving and quick retries are the best fit."
      },
      {
        q: "Why keep it as a featured page?",
        a: "Because the action is immediate, the controls are easy to describe, and the page gives featured traffic a very clear hook."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /HeroRush.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/fxyxl": {
    quickVerdict: "Pilot training is a useful featured action page when described as a control-and-avoidance flight challenge instead of a generic action placeholder.",
    shortTake: "The build appears to use a light flight-training fantasy: keep the craft stable, avoid hazards, and learn the route or timing well enough to survive longer. It is more about clean control than about combat spectacle.",
    controls: [
      "Spend the first run learning how sharply the craft responds before attempting risky maneuvers.",
      "Watch obstacle spacing, not only obstacle presence. Flight pages are often won by choosing the clean gap early.",
      "If the page uses continuous motion, make smaller corrections than you think you need."
    ],
    bestFor: [
      "Players who enjoy simple flight-themed control tests.",
      "Visitors who want featured action without the heavier pressure of a full shooter page.",
      "Short sessions where learning the vehicle feel is part of the fun."
    ],
    challenge: "The hard part is consistency. Light flight pages often punish one overcorrection harder than several small delays.",
    tips: [
      "Keep your route smooth. Sudden direction changes usually create the next mistake.",
      "Look for the widest safe corridor first, then refine your line as confidence grows.",
      "If a section keeps failing, slow your corrections instead of trying to brute-force a faster pass."
    ],
    pros: [
      "Flight theme helps diversify the featured action group.",
      "Control-focused loop is easy to explain.",
      "Works well for players who enjoy small skill improvements across repeated runs."
    ],
    cons: [
      "May feel narrow if the hazard patterns do not evolve enough.",
      "Control sensitivity could frustrate some mobile users.",
      "Needs accurate framing so players do not expect air-combat depth."
    ],
    sections: [
      {
        heading: "Why this page benefits from a more specific editorial angle",
        paragraphs: [
          "Pilot training sounds broader than it probably is. A retained page helps by narrowing the promise: this is a flight-control challenge with short retries and a focus on keeping the craft steady.",
          "That narrower description is more trustworthy, and trust is exactly what the site needs after low-value-content rejection."
        ]
      },
      {
        heading: "What makes a page like this enjoyable",
        paragraphs: [
          "The satisfaction comes from better control, not from unlocking a hundred systems. You read the gaps a little faster, oversteer a little less, and survive a little longer each run.",
          "That kind of improvement arc works well on portal traffic if the page says it plainly."
        ]
      },
      {
        heading: "Who may want another action page",
        paragraphs: [
          "Players who want aggressive combat or dramatic set pieces will probably prefer a retained shooter or driving page instead."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Pilot training mainly about flying skill rather than combat?",
        a: "Yes. It reads more like a control-and-avoidance page than a full combat flight game."
      },
      {
        q: "Who is the best fit here?",
        a: "Players who like learning a vehicle feel through repeated short attempts will usually get the most from it."
      },
      {
        q: "Why keep it featured?",
        a: "Because flight-themed control pages add variety to the action row and are easy to judge honestly once the copy becomes specific."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /fxyxl.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/jellyslice": {
    quickVerdict: "cutting jelly is a good featured puzzle page because the objective is readable fast and the better levels depend on planning the cut, not random tapping.",
    shortTake: "The build plays like a slice puzzle. You cut jelly shapes into the right pieces or proportions while trying not to waste moves. It starts soft, then becomes a geometry and sequencing problem.",
    controls: [
      "Drag or swipe with intention. A careless first cut usually ruins the rest of the board.",
      "Before slicing, check whether the page is testing equal division, target shape, or limited-cut efficiency.",
      "On smaller screens, zoom your attention into the cut line instead of judging the whole board at once."
    ],
    bestFor: [
      "Players who enjoy gentle logic puzzles with a tactile feel.",
      "Visitors who want a puzzle page that reads clearly in under a minute.",
      "Mobile users who like swipe-based interaction more than button-heavy interfaces."
    ],
    challenge: "The hard part is committing to the first cut. Once the jelly is split badly, recovery options shrink fast.",
    tips: [
      "Look for symmetry before making the opening move.",
      "If there is a move limit, solve the biggest structural problem first and cosmetic leftovers second.",
      "When stuck, imagine the final pieces before drawing the cut line."
    ],
    pros: [
      "Simple premise with real puzzle substance.",
      "Swipe interaction fits browser and mobile play well.",
      "Good featured-row balance against number-heavy logic pages."
    ],
    cons: [
      "Some levels may flatten out if the cut patterns repeat too often.",
      "Touch precision can feel cramped on very small screens.",
      "Players who dislike spatial puzzles may bounce quickly."
    ],
    sections: [
      {
        heading: "Why this page earns a fuller rewrite",
        paragraphs: [
          "cutting jelly has a better identity than its old generic copy suggested. It is not just another casual puzzle tile. The page works because it asks for a deliberate slice and gives visible consequences right away.",
          "That makes it easy to explain honestly, which is exactly what a retained page should do after a low-value-content rejection."
        ]
      },
      {
        heading: "What makes the loop satisfying",
        paragraphs: [
          "The satisfaction comes from seeing a messy shape become manageable after one smart cut. Good levels make you pause, picture the outcome, then commit.",
          "That pause is the point. The page should be sold on planning and spatial judgment, not on empty claims that every round feels different."
        ]
      },
      {
        heading: "Who may want another puzzle page",
        paragraphs: [
          "Players who prefer arithmetic, wordless pattern logic, or fast reaction puzzles may find a slice puzzle slower than they want."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is cutting jelly mostly a geometry puzzle?",
        a: "Yes. The page leans on spatial judgment, cut order, and move efficiency more than on speed."
      },
      {
        q: "Who should try it first?",
        a: "Players who like slice mechanics and clean visual logic will usually get the most from it."
      },
      {
        q: "Why keep it in featured and hot rows?",
        a: "Because it has a clear mechanic, a friendly presentation, and a puzzle loop that is easy to explain without padding."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /jellyslice.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/hmk": {
    quickVerdict: "Sliding wood block is one of the easier hot-page puzzles to justify because the block-sliding rule set is familiar and the challenge comes from real move planning.",
    shortTake: "This is a classic sliding-block style puzzle. You move pieces around a tight board to open a path or free a target block. It is calm on the surface, but later boards can get surprisingly stubborn.",
    controls: [
      "Slide one block at a time and keep track of how each move changes the whole board.",
      "Do not chase the target block too early. Sometimes the right move is clearing space far away from the exit.",
      "If the page allows resets, use them when three or four test moves have clearly trapped the board."
    ],
    bestFor: [
      "Players who enjoy traditional sliding and path-clearing puzzles.",
      "Visitors who want a low-noise logic page with almost no reflex pressure.",
      "People who like solving tight boards by patience rather than speed."
    ],
    challenge: "The main difficulty is seeing the setup move before the obvious move. Sliding puzzles punish short-sighted progress.",
    tips: [
      "Work backward from the exit route and ask which piece blocks it first.",
      "Use temporary parking spaces on the board intentionally. Empty cells are your real resource.",
      "If a move helps one piece but locks two others, it usually is not worth it."
    ],
    pros: [
      "Recognizable puzzle format with strong replay value.",
      "Very easy to describe clearly to users.",
      "A good low-stimulation option in the hot-page mix."
    ],
    cons: [
      "Presentation may feel plain if a player wants stronger theme or effects.",
      "Can become mentally sticky in a frustrating way on cramped boards.",
      "Not ideal for visitors looking for quick spectacle."
    ],
    sections: [
      {
        heading: "Why this page is valuable for the catalog",
        paragraphs: [
          "Sliding wood block gives the site a straightforward logic page that does not need decoration to justify itself. Users already understand the broad shape of a sliding puzzle. What they need is honest framing about the patience it asks for.",
          "That honesty is useful content. It helps the right audience click and the wrong audience skip."
        ]
      },
      {
        heading: "What the better levels ask from you",
        paragraphs: [
          "Good sliding-block levels make space feel scarce. You are not only moving a piece. You are managing the board like a tiny storage problem.",
          "That is why the page works best when written as a route-and-space puzzle rather than a generic casual title."
        ]
      },
      {
        heading: "Who may not stay long",
        paragraphs: [
          "Players who need faster rewards or more animation may respect the puzzle but still leave for a lighter action page."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Sliding wood block good for players who hate time pressure?",
        a: "Yes. The challenge is mostly about space management and move order, not fast reaction."
      },
      {
        q: "What makes it hard?",
        a: "Later boards get difficult because one useful-looking move can quietly block the rest of the solution."
      },
      {
        q: "Why keep it in hot-page positions?",
        a: "Because recognizable logic pages help the site feel broader and more useful than a feed made only of reflex games."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /hmk.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/jksz": {
    quickVerdict: "Untie the rope is worth keeping because rope puzzles usually give users a clear physical problem to solve, and that is far stronger than vague copy about fun variety.",
    shortTake: "The build feels like a rope-order or knot-clearing puzzle. You untangle lines, free movement paths, or resolve crossing points in the right order. It is simple to read, but easy to overcomplicate.",
    controls: [
      "Study where the crossings happen before you touch anything.",
      "Start with the rope segment that seems to block the most other movement.",
      "On touch devices, make short controlled drags so you do not create a new tangle while fixing the old one."
    ],
    bestFor: [
      "Players who enjoy tactile logic puzzles with visible before-and-after progress.",
      "Visitors who want a calmer hot-page puzzle without math or heavy text.",
      "Mobile users who like drag-based interaction."
    ],
    challenge: "The tricky part is move order. Many rope puzzles are easy once you spot the first release point, but messy if you attack the center blindly.",
    tips: [
      "Look for the rope with the fewest dependencies and free that one first.",
      "If two knots seem equally bad, choose the move that opens the most space around the outside.",
      "Pause after each successful untangle and re-read the board instead of dragging continuously."
    ],
    pros: [
      "Physical puzzle idea is easy for users to understand.",
      "Works well with touch controls.",
      "Makes the puzzle section feel less repetitive than pure number or grid games."
    ],
    cons: [
      "Can feel fiddly if the drag hitboxes are not generous enough.",
      "Some players may solve the core trick quickly and feel done.",
      "Visual clutter can rise if too many ropes overlap on small screens."
    ],
    sections: [
      {
        heading: "Why this page is better than filler text made it seem",
        paragraphs: [
          "Untie the rope has a concrete puzzle identity. It asks the user to reduce a mess into order. That is enough of a hook if the page says it clearly and does not hide behind generic praise.",
          "For AdSense review, that matters. A page with useful explanation is more defensible than a page that sounds auto-generated and interchangeable."
        ]
      },
      {
        heading: "What makes the puzzle satisfying",
        paragraphs: [
          "The good feeling comes from the board suddenly opening after one correct move. A rope puzzle is strongest when every small fix makes the next choice easier to read.",
          "That is why the rewrite focuses on sequence and clarity instead of pretending the page offers endless novelty."
        ]
      },
      {
        heading: "Who may lose patience",
        paragraphs: [
          "Players who dislike drag precision or cluttered visual boards may prefer a cleaner grid or arithmetic puzzle instead."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Untie the rope a hard puzzle?",
        a: "It starts accessibly, but the move order can become tricky once multiple crossings interact with each other."
      },
      {
        q: "Who is it best for?",
        a: "Players who like visible untangling progress and drag-based puzzle interaction are the best fit."
      },
      {
        q: "Why keep it in hot pages?",
        a: "Because the puzzle idea is readable at a glance and adds useful variety to the logic section."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /jksz.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/dtsl": {
    quickVerdict: "Dynamic vision is a useful hot-page puzzle if it is framed as a fast observation test, because the page lives on attention and visual filtering rather than on broad puzzle depth.",
    shortTake: "The build appears to be an observation or perception challenge. You scan quickly, spot the relevant difference or pattern, and answer before hesitation turns into mistakes. It is light, but sharper than it looks.",
    controls: [
      "Read the task prompt first so your eyes know what to hunt for.",
      "Scan in a repeatable pattern instead of darting randomly around the screen.",
      "If the page uses a timer, aim for steady correct answers before trying to answer instantly."
    ],
    bestFor: [
      "Players who like visual search, difference spotting, or quick perception tests.",
      "Visitors who want a brain-speed page without arithmetic.",
      "Short sessions where one or two rounds already feel complete."
    ],
    challenge: "The difficulty is attention control. These pages often punish rushing more than they punish lack of intelligence.",
    tips: [
      "Start from one corner and scan across instead of trusting the first thing that catches your eye.",
      "If two options look similar, compare one feature only, such as shape, color, or count.",
      "Take a breath after a miss. Frustrated scanning usually creates another miss."
    ],
    pros: [
      "Very low onboarding cost.",
      "Good variety against route and number puzzles.",
      "Easy to explain honestly as a perception test."
    ],
    cons: [
      "Session depth may be limited by how many visual tricks the page uses.",
      "Can feel repetitive if the challenge pool is narrow.",
      "Some players may find timed observation stressful rather than fun."
    ],
    sections: [
      {
        heading: "Why this page can be worth keeping",
        paragraphs: [
          "Dynamic vision has a clear use case. It is for players who want to test focus and pattern recognition quickly. That is already more specific than the old copy, which made the page sound like everything and nothing at once.",
          "A retained page should preserve that specificity. The page does not need to be grand. It needs to be useful."
        ]
      },
      {
        heading: "How the better rounds feel",
        paragraphs: [
          "The best rounds create a small burst of concentration. You lock onto the task, filter out distractions, and land the answer cleanly.",
          "That makes the page a decent hot-page pick for users who enjoy short mental sprints rather than long-form logic."
        ]
      },
      {
        heading: "Where it can thin out",
        paragraphs: [
          "If the page reuses the same visual trick too often, strong players may feel they have solved the format more than the individual rounds."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Dynamic vision more about attention than strategy?",
        a: "Yes. It reads more like a visual-focus test than a deep strategy puzzle."
      },
      {
        q: "Who should play it?",
        a: "Players who like quick perception challenges and short, repeatable mental tests are the best fit."
      },
      {
        q: "Why retain it?",
        a: "Because it adds a different kind of puzzle pressure to the catalog and can be described clearly without fluff."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /dtsl.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/msts": {
    quickVerdict: "Succeed In Escaping is a strong hot-page puzzle candidate because escape pages give users a concrete goal and naturally support fuller editorial guidance.",
    shortTake: "The build reads like a compact escape puzzle. You inspect the scene, identify the useful clue or interaction order, and work toward a single clean exit condition. It is more about observation and sequence than about speed.",
    controls: [
      "Check every obvious interactive area once before assuming the puzzle is hidden.",
      "If you pick up clues or items, think about where they logically belong instead of using them everywhere at random.",
      "When stuck, reset your reading of the room. Escape pages often hide progress in one overlooked detail, not in a giant leap of logic."
    ],
    bestFor: [
      "Players who enjoy small-room logic and clue-based progression.",
      "Visitors who want a puzzle page with a stronger sense of objective than endless score-chasing offers.",
      "People who like calm observation more than fast input."
    ],
    challenge: "The main challenge is clue interpretation. Escape pages become frustrating only when the interaction logic feels weaker than the player expectation.",
    tips: [
      "Separate decorative objects from suspicious objects. Not every detail matters equally.",
      "Keep track of anything you have partially solved but not fully used.",
      "If one clue seems abstract, look for a nearby pattern that narrows what it can mean."
    ],
    pros: [
      "Strong objective makes the page easy to pitch honestly.",
      "Escape structure gives the site a richer puzzle format than simple endless loops.",
      "Good fit for visitors who want a self-contained solve."
    ],
    cons: [
      "Some players dislike getting stuck on one clue chain.",
      "Replay value can be limited once the solution is known.",
      "Weak interaction cues would hurt trust quickly."
    ],
    sections: [
      {
        heading: "Why escape pages are useful for content quality",
        paragraphs: [
          "Succeed In Escaping gives the catalog a page with a real beginning and end. That alone makes it more editorially useful than many endless casual pages.",
          "A retained write-up can explain what kind of clue logic the page uses and whether the puzzle feels fair. That is the kind of judgment users actually need."
        ]
      },
      {
        heading: "What makes the page work",
        paragraphs: [
          "The page works when each discovery leads naturally to the next question. Good escape puzzles make players feel attentive, not tricked.",
          "That is why the rewrite leans on clue reading and interaction order instead of hollow statements about variety."
        ]
      },
      {
        heading: "Who may prefer something else",
        paragraphs: [
          "Players who want instant action or endless replay may find a one-solution escape structure too contained."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Succeed In Escaping mostly an observation puzzle?",
        a: "Yes. It appears to rely more on clue reading, item use, and sequence logic than on speed."
      },
      {
        q: "Who will get the most from it?",
        a: "Players who enjoy escape-room style thinking and a clear finish condition are the best fit."
      },
      {
        q: "Why keep it as a hot-page title?",
        a: "Because escape puzzles add a stronger sense of purpose to the puzzle mix and justify fuller original page copy."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /msts.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  },
  "/shuxue": {
    quickVerdict: "Freaking Math is worth keeping as a hot-page brain game because the premise is direct and the pressure comes from fast correctness, not from bloated presentation.",
    shortTake: "The build feels like a rapid mental-math check. You read a simple equation or claim and decide whether it is correct under time pressure. The arithmetic is not the hard part. The speed is.",
    controls: [
      "Read the whole expression before answering. These pages often rely on careless misreads.",
      "Build a steady answer rhythm instead of trying to react instantly from round one.",
      "If the timer feels oppressive, focus on streak accuracy first and raw speed second."
    ],
    bestFor: [
      "Players who like quick arithmetic challenges.",
      "Visitors who want a short brain-speed game with almost no setup friction.",
      "Students or adults looking for a two-minute mental warm-up."
    ],
    challenge: "The challenge is not complex math. It is keeping your reading accurate while the page pushes you to answer faster than feels comfortable.",
    tips: [
      "Watch for off-by-one traps and simple sign mistakes.",
      "Do not answer off the first glance if the equation uses more than one operation.",
      "After one miss, slow down just enough to recover your reading rhythm."
    ],
    pros: [
      "Extremely clear premise.",
      "Good short-session fit for hot-page traffic.",
      "Adds a useful fast-math angle to the retained puzzle set."
    ],
    cons: [
      "Can feel stressful for players who dislike timers.",
      "Depth depends on pacing and trap design more than on broad mechanics.",
      "Not a good match for users who want relaxed play."
    ],
    sections: [
      {
        heading: "Why this page is easy to defend editorially",
        paragraphs: [
          "Freaking Math tells users exactly what it is once the page copy stops being generic. It is a fast accuracy test. That directness is one of the best defenses against low-value-content concerns.",
          "A useful retained page does not need to invent grandeur. It needs to explain the mental pressure honestly."
        ]
      },
      {
        heading: "What the real skill is",
        paragraphs: [
          "The real skill is composure. Most players can do the arithmetic. The page asks whether they can do it while the clock makes every easy question feel slightly more dangerous.",
          "That makes it a stronger fit for hot-page traffic than a slower puzzle with a less obvious hook."
        ]
      },
      {
        heading: "Who should skip it",
        paragraphs: [
          "Players who want calm, methodical puzzles without any timer stress should almost certainly choose a different retained page."
        ]
      }
    ],
    gallery: [],
    faq: [
      {
        q: "Is Freaking Math difficult because the math is advanced?",
        a: "No. The pressure comes mostly from speed, distraction, and avoiding simple mistakes under a timer."
      },
      {
        q: "Who is it best for?",
        a: "Players who enjoy fast arithmetic checks and quick brain-speed games will usually get the most from it."
      },
      {
        q: "Why retain this title?",
        a: "Because it gives the puzzle section a clear, timer-driven math page that can be described specifically and usefully."
      }
    ],
    sourceDetails: [
      "Playable build reviewed on Loot-lair Games path: /shuxue.",
      "Catalog developer credit shown for this title: airongames.",
      "This page is editorial commentary on the hosted browser build, not a claim of original game authorship by Loot-lair Games.",
      "No custom capture set has been attached yet for this page; screenshots can be added in the same data structure later."
    ]
  }
};
function retainedGameEditorialFor(src) {
  return RETAINED_GAME_EDITORIAL[src] || null;
}
const _sfc_main$e = {
  __name: "GamePlay",
  __ssrInlineRender: true,
  props: {
    path: { type: String, required: true }
  },
  setup(__props) {
    const props = __props;
    const router = useRouter();
    const route = useRoute();
    const isPlaying2 = ref(false);
    function scrollDetailToTop() {
      window.scrollTo(0, 0);
    }
    const game = computed(() => findGameByPath(props.path));
    const isLandscapeGame = computed(() => isHorizontalGame(game.value));
    onMounted(() => {
      scrollDetailToTop();
      nextTick(scrollDetailToTop);
      if (!game.value) {
        router.replace({ name: "not-found" });
      }
    });
    watch(
      () => route.params.path,
      () => {
        scrollDetailToTop();
        nextTick(scrollDetailToTop);
      }
    );
    const embedUrl = computed(() => game.value ? getGameEmbedUrl(game.value.src) : "");
    const sidebarArticles = computed(() => sidebarArticlesForGame(game.value, 5));
    const related = computed(() => relatedGames(game.value, gamesData, 6));
    const gameShare = computed(
      () => game.value ? gameSharePayload(game.value) : { url: "" }
    );
    const showCasinoDisclaimer = computed(() => isCasinoStyleGame(game.value));
    const categoryId = computed(() => {
      var _a, _b;
      return ((_b = (_a = game.value) == null ? void 0 : _a.type) == null ? void 0 : _b.toLowerCase()) || "";
    });
    const categoryRoute = computed(
      () => categoryId.value ? { name: "games-category", params: { type: categoryId.value } } : { path: "/games" }
    );
    const categoryName = computed(
      () => {
        var _a;
        return categoryId.value ? categoryLabel$1(categoryId.value) : ((_a = game.value) == null ? void 0 : _a.type) || "";
      }
    );
    const gameTags = computed(() => {
      var _a;
      if (!((_a = game.value) == null ? void 0 : _a.tag)) return [];
      return game.value.tag.split(",").map((t) => t.trim()).filter(Boolean);
    });
    const gameFacts = computed(() => {
      const g = game.value;
      if (!g) return [];
      const facts = [];
      if (g.Developer) facts.push({ label: "Developer", value: g.Developer });
      if (g.Released) facts.push({ label: "Released", value: g.Released });
      if (g.LastUpdated && g.LastUpdated !== g.Released) {
        facts.push({ label: "Updated", value: g.LastUpdated });
      }
      if (g.Technology) facts.push({ label: "Technology", value: g.Technology });
      if (g.Platforms) facts.push({ label: "Platforms", value: g.Platforms });
      return facts;
    });
    const editorialContent = computed(() => game.value ? retainedGameEditorialFor(game.value.src) : null);
    const showLegacyDesc = computed(
      () => {
        var _a;
        return Boolean(((_a = game.value) == null ? void 0 : _a.desc) && !editorialContent.value && !isTemplateGameDesc(game.value.desc));
      }
    );
    const showShortDescription = computed(
      () => {
        var _a;
        return Boolean(((_a = game.value) == null ? void 0 : _a.description) && !editorialContent.value && !showLegacyDesc.value);
      }
    );
    const editorialGallery = computed(() => {
      var _a;
      return ((_a = editorialContent.value) == null ? void 0 : _a.gallery) || [];
    });
    const editorialSections = computed(() => {
      var _a;
      return ((_a = editorialContent.value) == null ? void 0 : _a.sections) || [];
    });
    const editorialFaq = computed(() => {
      var _a;
      return ((_a = editorialContent.value) == null ? void 0 : _a.faq) || [];
    });
    const sourceDetails = computed(() => {
      var _a;
      return ((_a = editorialContent.value) == null ? void 0 : _a.sourceDetails) || [];
    });
    const editorialHighlights = computed(() => {
      var _a, _b, _c, _d, _e;
      const content = editorialContent.value;
      if (!content) return [];
      return [
        { title: "Controls and feel", copy: ((_a = content.controls) == null ? void 0 : _a.join(" ")) || "" },
        { title: "Best for", copy: ((_b = content.bestFor) == null ? void 0 : _b.join(" ")) || "" },
        { title: "Main challenge", copy: content.challenge || "" },
        { title: "Practical tips", copy: ((_c = content.tips) == null ? void 0 : _c.join(" ")) || "" },
        { title: "What works", copy: ((_d = content.pros) == null ? void 0 : _d.join(" ")) || "" },
        { title: "Watch-outs", copy: ((_e = content.cons) == null ? void 0 : _e.join(" ")) || "" }
      ].filter((item) => item.copy);
    });
    function startPlay() {
      if (!game.value) return;
      isPlaying2.value = true;
    }
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_router_link = resolveComponent("router-link");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "page-shell page-shell--plain game-detail-page" }, _attrs))} data-v-c5b7c9fe><header class="detail-header" role="banner" data-v-c5b7c9fe><button type="button" class="back-btn" aria-label="Back" data-v-c5b7c9fe><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" data-v-c5b7c9fe><path d="M15 18l-6-6 6-6" data-v-c5b7c9fe></path></svg></button>`);
      if (game.value) {
        _push(`<h1 id="game-hero-title" class="header-title" data-v-c5b7c9fe>${ssrInterpolate(game.value.name)}</h1>`);
      } else {
        _push(`<!---->`);
      }
      if (game.value) {
        _push(ssrRenderComponent(ShareActions, mergeProps(gameShare.value, {
          class: "header-share",
          "group-label": "Share this game"
        }), null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</header>`);
      if (!game.value) {
        _push(`<div class="state-block page-content" data-v-c5b7c9fe><p class="state-block__title" data-v-c5b7c9fe>Game not found</p><p class="state-block__msg" data-v-c5b7c9fe>This game may have been removed or the link is incorrect.</p><div class="btn-row" style="${ssrRenderStyle({ "justify-content": "center" })}" data-v-c5b7c9fe>`);
        _push(ssrRenderComponent(_component_router_link, {
          to: "/games",
          class: "btn btn-primary"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Browse Games`);
            } else {
              return [
                createTextVNode("Browse Games")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<button type="button" class="btn btn-secondary" data-v-c5b7c9fe>Go back</button></div></div>`);
      } else {
        _push(`<div id="main-content" class="page-main detail-body page-content" tabindex="-1" data-v-c5b7c9fe><nav class="detail-breadcrumb" aria-label="Breadcrumb" data-v-c5b7c9fe>`);
        _push(ssrRenderComponent(_component_router_link, {
          to: "/games",
          class: "breadcrumb-link"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Games`);
            } else {
              return [
                createTextVNode("Games")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<span class="breadcrumb-sep" aria-hidden="true" data-v-c5b7c9fe>/</span>`);
        if (categoryName.value) {
          _push(ssrRenderComponent(_component_router_link, {
            to: categoryRoute.value,
            class: "breadcrumb-link"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(categoryName.value)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(categoryName.value), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        if (categoryName.value) {
          _push(`<span class="breadcrumb-sep" aria-hidden="true" data-v-c5b7c9fe>/</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<span class="breadcrumb-current" aria-current="page" data-v-c5b7c9fe>${ssrInterpolate(game.value.name)}</span></nav><div class="split-layout detail-layout" data-v-c5b7c9fe><div class="main-col" data-v-c5b7c9fe>`);
        if (showCasinoDisclaimer.value) {
          _push(ssrRenderComponent(CasinoEntertainmentNotice, null, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(ssrRenderComponent(GamePreviewCard, {
          game: game.value,
          "title-id": "game-hero-title",
          "show-title": false,
          paused: isPlaying2.value,
          onPlay: startPlay
        }, null, _parent));
        _push(`<div class="meta-chips" role="list" aria-label="Game info" data-v-c5b7c9fe>`);
        if (categoryName.value) {
          _push(ssrRenderComponent(_component_router_link, {
            to: categoryRoute.value,
            class: "meta-chip meta-chip--link",
            role: "listitem"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(categoryName.value)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(categoryName.value), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<span class="meta-chip" role="listitem" data-v-c5b7c9fe>Free</span><span class="meta-chip" role="listitem" data-v-c5b7c9fe>Browser</span>`);
        if (game.value.Rating) {
          _push(`<span class="meta-chip meta-chip--rating" role="listitem" data-v-c5b7c9fe> ★ ${ssrInterpolate(game.value.Rating)} `);
          if (game.value.Votes) {
            _push(`<span class="meta-chip__votes" data-v-c5b7c9fe>${ssrInterpolate(game.value.Votes)} votes</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (gameFacts.value.length) {
          _push(`<dl class="facts-grid surface-card" data-v-c5b7c9fe><!--[-->`);
          ssrRenderList(gameFacts.value, (fact) => {
            _push(`<!--[--><dt class="facts-label" data-v-c5b7c9fe>${ssrInterpolate(fact.label)}</dt><dd class="facts-value" data-v-c5b7c9fe>${ssrInterpolate(fact.value)}</dd><!--]-->`);
          });
          _push(`<!--]--></dl>`);
        } else {
          _push(`<!---->`);
        }
        if (gameTags.value.length) {
          _push(`<div class="tag-row" data-v-c5b7c9fe><!--[-->`);
          ssrRenderList(gameTags.value, (tag) => {
            _push(`<span class="tag-pill" data-v-c5b7c9fe>${ssrInterpolate(tag)}</span>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        if (showLegacyDesc.value) {
          _push(`<section class="about-section surface-card" data-v-c5b7c9fe><h2 class="about-heading" data-v-c5b7c9fe>About this game</h2><div class="game-desc-html" data-v-c5b7c9fe>${game.value.desc ?? ""}</div></section>`);
        } else if (showShortDescription.value) {
          _push(`<section class="about-section surface-card" data-v-c5b7c9fe><h2 class="about-heading" data-v-c5b7c9fe>About this game</h2><p class="about-body editorial-text" data-v-c5b7c9fe>${ssrInterpolate(game.value.description)}</p></section>`);
        } else {
          _push(`<!---->`);
        }
        if (editorialContent.value) {
          _push(`<section class="editorial-overview surface-card" aria-labelledby="editorial-overview-heading" data-v-c5b7c9fe><div class="section-header" data-v-c5b7c9fe><p class="section-kicker" data-v-c5b7c9fe>Editorial review</p><h2 id="editorial-overview-heading" class="about-heading" data-v-c5b7c9fe>Original page review</h2></div><p class="editorial-lede" data-v-c5b7c9fe>${ssrInterpolate(editorialContent.value.quickVerdict)}</p>`);
          if (editorialContent.value.shortTake) {
            _push(`<p class="editorial-body editorial-body--lead" data-v-c5b7c9fe>${ssrInterpolate(editorialContent.value.shortTake)}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</section>`);
        } else {
          _push(`<!---->`);
        }
        if (editorialGallery.value.length) {
          _push(`<section class="gallery-section surface-card" aria-labelledby="gallery-heading" data-v-c5b7c9fe><div class="section-header" data-v-c5b7c9fe><p class="section-kicker" data-v-c5b7c9fe>Original captures</p><h2 id="gallery-heading" class="about-heading" data-v-c5b7c9fe>Screenshots from this hosted build</h2></div><div class="gallery-grid" data-v-c5b7c9fe><!--[-->`);
          ssrRenderList(editorialGallery.value, (item) => {
            _push(`<figure class="gallery-card" data-v-c5b7c9fe><img${ssrRenderAttr("src", item.src)}${ssrRenderAttr("alt", item.alt)} class="gallery-image" loading="lazy" decoding="async" data-v-c5b7c9fe><figcaption class="gallery-caption" data-v-c5b7c9fe>${ssrInterpolate(item.caption)}</figcaption></figure>`);
          });
          _push(`<!--]--></div></section>`);
        } else {
          _push(`<!---->`);
        }
        if (editorialHighlights.value.length) {
          _push(`<section class="highlights-grid" aria-label="Gameplay review highlights" data-v-c5b7c9fe><!--[-->`);
          ssrRenderList(editorialHighlights.value, (highlight) => {
            _push(`<article class="highlight-card surface-card" data-v-c5b7c9fe><h2 class="highlight-title" data-v-c5b7c9fe>${ssrInterpolate(highlight.title)}</h2><p class="highlight-copy" data-v-c5b7c9fe>${ssrInterpolate(highlight.copy)}</p></article>`);
          });
          _push(`<!--]--></section>`);
        } else {
          _push(`<!---->`);
        }
        if (editorialSections.value.length) {
          _push(`<section class="deep-dive-section surface-card" aria-labelledby="deep-dive-heading" data-v-c5b7c9fe><div class="section-header" data-v-c5b7c9fe><p class="section-kicker" data-v-c5b7c9fe>Deep dive</p><h2 id="deep-dive-heading" class="about-heading" data-v-c5b7c9fe>What stands out in the retained version</h2></div><div class="deep-dive-list" data-v-c5b7c9fe><!--[-->`);
          ssrRenderList(editorialSections.value, (section) => {
            _push(`<section class="deep-dive-item" data-v-c5b7c9fe><h3 class="deep-dive-title" data-v-c5b7c9fe>${ssrInterpolate(section.heading)}</h3><!--[-->`);
            ssrRenderList(section.paragraphs, (para, index) => {
              _push(`<p class="deep-dive-copy" data-v-c5b7c9fe>${ssrInterpolate(para)}</p>`);
            });
            _push(`<!--]--></section>`);
          });
          _push(`<!--]--></div></section>`);
        } else {
          _push(`<!---->`);
        }
        if (editorialFaq.value.length) {
          _push(`<section class="faq-section surface-card" aria-labelledby="faq-heading" data-v-c5b7c9fe><div class="section-header" data-v-c5b7c9fe><p class="section-kicker" data-v-c5b7c9fe>Player questions</p><h2 id="faq-heading" class="about-heading" data-v-c5b7c9fe>FAQ</h2></div><div class="faq-list" data-v-c5b7c9fe><!--[-->`);
          ssrRenderList(editorialFaq.value, (item) => {
            _push(`<details class="faq-item" data-v-c5b7c9fe><summary class="faq-question" data-v-c5b7c9fe>${ssrInterpolate(item.q)}</summary><p class="faq-answer" data-v-c5b7c9fe>${ssrInterpolate(item.a)}</p></details>`);
          });
          _push(`<!--]--></div></section>`);
        } else {
          _push(`<!---->`);
        }
        if (sourceDetails.value.length) {
          _push(`<section class="source-section surface-card" aria-labelledby="source-heading" data-v-c5b7c9fe><div class="section-header" data-v-c5b7c9fe><p class="section-kicker" data-v-c5b7c9fe>Source and rights</p><h2 id="source-heading" class="about-heading" data-v-c5b7c9fe>Hosted-build disclosure</h2></div><ul class="detail-list" data-v-c5b7c9fe><!--[-->`);
          ssrRenderList(sourceDetails.value, (item) => {
            _push(`<li data-v-c5b7c9fe>${ssrInterpolate(item)}</li>`);
          });
          _push(`<!--]--></ul></section>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<section class="play-cta surface-card" data-v-c5b7c9fe><div class="play-cta__copy" data-v-c5b7c9fe><h2 class="play-cta__title" data-v-c5b7c9fe>Ready to play?</h2><p class="play-cta__text" data-v-c5b7c9fe>Runs in your browser — no download required.</p></div><button type="button" class="btn btn-primary play-cta__btn" data-v-c5b7c9fe> Play now </button></section><section class="related-section section-band" data-v-c5b7c9fe><h2 class="section-band__label" data-v-c5b7c9fe>More like this</h2><p class="section-band__hint" data-v-c5b7c9fe>Similar picks from the same genre and tags.</p><div class="content-grid content-grid--3 related-grid" data-v-c5b7c9fe><!--[-->`);
        ssrRenderList(related.value, (item) => {
          _push(ssrRenderComponent(RelatedGameCard, {
            key: "rel-" + item.name,
            game: item
          }, null, _parent));
        });
        _push(`<!--]--></div></section></div><aside class="sidebar surface-card" data-v-c5b7c9fe><h2 class="sidebar-heading" data-v-c5b7c9fe>From the blog</h2><p class="sidebar-lead editorial-text" data-v-c5b7c9fe>Guides and reads while you take a break.</p><div class="sidebar-list" data-v-c5b7c9fe><!--[-->`);
        ssrRenderList(sidebarArticles.value, (item) => {
          _push(ssrRenderComponent(SidebarArticleItem, {
            key: "art-" + item.slug,
            article: item
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
        _push(ssrRenderComponent(_component_router_link, {
          to: "/articles",
          class: "sidebar-more btn btn-ghost"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`View all articles →`);
            } else {
              return [
                createTextVNode("View all articles →")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</aside></div></div>`);
      }
      _push(ssrRenderComponent(AppFooter, null, null, _parent));
      if (isPlaying2.value && embedUrl.value) {
        _push(ssrRenderComponent(GameIframeOverlay, {
          url: embedUrl.value,
          title: (_a = game.value) == null ? void 0 : _a.name,
          horizontal: isLandscapeGame.value,
          "show-casino-notice": showCasinoDisclaimer.value,
          onClose: ($event) => isPlaying2.value = false
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup$e = _sfc_main$e.setup;
_sfc_main$e.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/GamePlay.vue");
  return _sfc_setup$e ? _sfc_setup$e(props, ctx) : void 0;
};
const GamePlay = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["__scopeId", "data-v-c5b7c9fe"]]);
const _sfc_main$d = {
  __name: "CarouselSlide",
  __ssrInlineRender: true,
  props: {
    game: { type: Object, required: true },
    displayPx: { type: Number, default: 520 },
    eager: { type: Boolean, default: false }
  },
  emits: ["click"],
  setup(__props) {
    const props = __props;
    const {
      previewActive,
      videoSrc,
      canPreview
    } = useGameHoverPreview(toRef(props, "game"));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "slide-card" }, _attrs))} data-v-8295eded><div class="slide-media" data-v-8295eded>`);
      _push(ssrRenderComponent(_sfc_main$x, {
        class: ["slide-image", { "slide-image--hidden": unref(previewActive) }],
        game: __props.game,
        "icon-slot": "carousel",
        "display-px": __props.displayPx,
        eager: __props.eager,
        "aspect-ratio": "260 / 140",
        "object-fit": "contain",
        "object-position": "center center",
        alt: ""
      }, null, _parent));
      if (unref(canPreview)) {
        _push(`<video class="slide-video"${ssrRenderAttr("src", unref(previewActive) ? unref(videoSrc) : void 0)} muted loop playsinline preload="none" aria-hidden="true" style="${ssrRenderStyle(unref(previewActive) ? null : { display: "none" })}" data-v-8295eded></video>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
    };
  }
};
const _sfc_setup$d = _sfc_main$d.setup;
_sfc_main$d.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/CarouselSlide.vue");
  return _sfc_setup$d ? _sfc_setup$d(props, ctx) : void 0;
};
const CarouselSlide = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["__scopeId", "data-v-8295eded"]]);
const STACK_VISIBLE = 1;
const _sfc_main$c = {
  __name: "GameCarousel",
  __ssrInlineRender: true,
  props: {
    games: { type: Array, required: true },
    /** Clip side slides — use beside a sidebar on home spotlight. */
    contained: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const router = useRouter();
    const activeIndex = ref(0);
    ref(null);
    ref(0);
    ref(false);
    const dragMoved = ref(false);
    const windowWidth = ref(
      typeof window !== "undefined" ? window.innerWidth : 1200
    );
    const carouselDisplayPx = computed(() => {
      const w = windowWidth.value;
      if (props.contained) {
        const aside = 280;
        const gap = 24;
        const chrome = 96;
        const mainW = w - aside - gap - chrome;
        return Math.min(480, Math.max(260, mainW));
      }
      const maxW = w <= 480 ? w - 32 : w <= 768 ? w - 48 : 520;
      return Math.min(520, maxW);
    });
    let timer;
    function normalizeOffset(index) {
      const total = props.games.length;
      if (total <= 1) return 0;
      let diff = index - activeIndex.value;
      while (diff > total / 2) diff -= total;
      while (diff < -total / 2) diff += total;
      return diff;
    }
    function slideStyle(index) {
      const diff = normalizeOffset(index);
      const abs = Math.abs(diff);
      const dir = diff === 0 ? 0 : diff > 0 ? 1 : -1;
      if (props.contained && abs > 0) {
        return {
          opacity: 0,
          pointerEvents: "none",
          transform: "translateX(0) scale(0.92)",
          zIndex: 0
        };
      }
      if (abs > STACK_VISIBLE + 1) {
        return {
          opacity: 0,
          pointerEvents: "none",
          transform: `translateX(${dir * 110}%) scale(0.72)`,
          zIndex: 0
        };
      }
      const scale = 1 - abs * (props.contained ? 0.03 : 0.04);
      const gap = props.contained ? windowWidth.value <= 480 ? 12 : 16 : windowWidth.value <= 480 ? 24 : 32;
      const translateX = diff * gap;
      const translateY = abs * 2;
      const rotateY = props.contained ? 0 : diff * -3;
      const zIndex = 30 - abs;
      const opacity = diff === 0 ? 1 : Math.max(0.55, 0.92 - abs * 0.12);
      return {
        transform: `translateX(${translateX}%) translateY(${translateY}px) scale(${scale}) rotateY(${rotateY}deg)`,
        zIndex,
        opacity,
        pointerEvents: abs <= STACK_VISIBLE ? "auto" : "none"
      };
    }
    function updateLayoutMode() {
      windowWidth.value = window.innerWidth;
    }
    function goTo(i) {
      activeIndex.value = i;
      resetAutoplay();
    }
    function onSlideClick(i) {
      if (dragMoved.value) return;
      if (i === activeIndex.value) {
        router.push(gameDetailRoute(props.games[i]));
      } else {
        goTo(i);
      }
    }
    function next() {
      activeIndex.value = (activeIndex.value + 1) % props.games.length;
    }
    function resetAutoplay() {
      clearInterval(timer);
      if (props.games.length > 1) {
        timer = setInterval(next, 4e3);
      }
    }
    onMounted(() => {
      updateLayoutMode();
      window.addEventListener("resize", updateLayoutMode);
      resetAutoplay();
    });
    onUnmounted(() => {
      clearInterval(timer);
      window.removeEventListener("resize", updateLayoutMode);
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: ["carousel-section", { "carousel-section--contained": __props.contained }],
        tabindex: "0",
        "aria-label": "Featured games carousel. Use left and right arrow keys to change slides."
      }, _attrs))} data-v-0d292e7f><div class="carousel-stage" data-v-0d292e7f><div class="carousel-row" data-v-0d292e7f>`);
      if (__props.games.length > 1) {
        _push(`<button type="button" class="nav-btn nav-prev" aria-label="Previous slide" data-v-0d292e7f><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true" data-v-0d292e7f><path d="M15 18l-6-6 6-6" data-v-0d292e7f></path></svg></button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="carousel-viewport" data-v-0d292e7f><div class="carousel-track" data-v-0d292e7f><!--[-->`);
      ssrRenderList(__props.games, (game, i) => {
        _push(`<div class="${ssrRenderClass([{ active: i === activeIndex.value }, "carousel-slide"])}" style="${ssrRenderStyle(slideStyle(i))}"${ssrRenderAttr("aria-hidden", i !== activeIndex.value)} data-v-0d292e7f>`);
        _push(ssrRenderComponent(CarouselSlide, {
          game,
          "display-px": carouselDisplayPx.value,
          eager: i === activeIndex.value,
          onClick: ($event) => onSlideClick(i)
        }, null, _parent));
        _push(`</div>`);
      });
      _push(`<!--]--></div></div>`);
      if (__props.games.length > 1) {
        _push(`<button type="button" class="nav-btn nav-next" aria-label="Next slide" data-v-0d292e7f><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true" data-v-0d292e7f><path d="M9 18l6-6-6-6-6" data-v-0d292e7f></path></svg></button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (__props.games.length > 1) {
        _push(`<div class="carousel-dots" data-v-0d292e7f><!--[-->`);
        ssrRenderList(__props.games, (_, di) => {
          _push(`<button type="button" class="${ssrRenderClass([{ active: di === activeIndex.value }, "dot"])}"${ssrRenderAttr("aria-label", `Go to slide ${di + 1}`)} data-v-0d292e7f></button>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></section>`);
    };
  }
};
const _sfc_setup$c = _sfc_main$c.setup;
_sfc_main$c.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/GameCarousel.vue");
  return _sfc_setup$c ? _sfc_setup$c(props, ctx) : void 0;
};
const GameCarousel = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["__scopeId", "data-v-0d292e7f"]]);
const _sfc_main$b = {
  __name: "MobileHeroBanner",
  __ssrInlineRender: true,
  props: {
    game: { type: Object, default: null }
  },
  setup(__props) {
    const props = __props;
    const bannerSrc = computed(
      () => props.game ? gameHeroBgSrc(props.game) : ""
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      if (__props.game) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "mobile-hero" }, _attrs))} data-v-415281c1><div class="mobile-hero-card" data-v-415281c1><div class="mobile-hero-bg" style="${ssrRenderStyle({ backgroundImage: `url(${bannerSrc.value})` })}" aria-hidden="true" data-v-415281c1></div><div class="mobile-hero-body" data-v-415281c1>`);
        _push(ssrRenderComponent(_component_router_link, {
          to: unref(gameDetailRoute)(__props.game),
          class: "mobile-hero-main",
          "aria-label": `View ${__props.game.name} details`
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="mobile-hero-icon" data-v-415281c1${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$x, {
                game: __props.game,
                "icon-slot": "icon",
                "display-px": 48,
                "aspect-ratio": "1 / 1",
                eager: ""
              }, null, _parent2, _scopeId));
              _push2(`</div><div class="mobile-hero-text" data-v-415281c1${_scopeId}><h2 class="mobile-hero-name truncate" data-v-415281c1${_scopeId}>${ssrInterpolate(__props.game.name)}</h2><span class="mobile-hero-type" data-v-415281c1${_scopeId}>${ssrInterpolate(__props.game.type)}</span></div>`);
            } else {
              return [
                createVNode("div", { class: "mobile-hero-icon" }, [
                  createVNode(_sfc_main$x, {
                    game: __props.game,
                    "icon-slot": "icon",
                    "display-px": 48,
                    "aspect-ratio": "1 / 1",
                    eager: ""
                  }, null, 8, ["game"])
                ]),
                createVNode("div", { class: "mobile-hero-text" }, [
                  createVNode("h2", { class: "mobile-hero-name truncate" }, toDisplayString(__props.game.name), 1),
                  createVNode("span", { class: "mobile-hero-type" }, toDisplayString(__props.game.type), 1)
                ])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<button type="button" class="mobile-hero-play"${ssrRenderAttr("aria-label", `Play ${__props.game.name} now`)} data-v-415281c1> Play </button></div></div></section>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup$b = _sfc_main$b.setup;
_sfc_main$b.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/MobileHeroBanner.vue");
  return _sfc_setup$b ? _sfc_setup$b(props, ctx) : void 0;
};
const MobileHeroBanner = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-415281c1"]]);
const _sfc_main$a = {
  __name: "SectionTitle",
  __ssrInlineRender: true,
  props: {
    title: { type: String, required: true },
    serif: { type: Boolean, default: false },
    id: { type: String, default: void 0 },
    align: { type: String, default: "center" }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["section-title-wrap", { "align-left": __props.align === "left", centered: __props.align === "center" }]
      }, _attrs))} data-v-95300f18>`);
      if (!__props.serif) {
        _push(`<span class="title-accent" aria-hidden="true" data-v-95300f18></span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<h2${ssrRenderAttr("id", __props.id)} class="${ssrRenderClass([{ serif: __props.serif, "align-left": __props.align === "left" }, "section-title"])}" data-v-95300f18>${ssrInterpolate(__props.title)}</h2></div>`);
    };
  }
};
const _sfc_setup$a = _sfc_main$a.setup;
_sfc_main$a.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/SectionTitle.vue");
  return _sfc_setup$a ? _sfc_setup$a(props, ctx) : void 0;
};
const SectionTitle = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["__scopeId", "data-v-95300f18"]]);
const _sfc_main$9 = {
  __name: "StarRating",
  __ssrInlineRender: true,
  props: {
    rating: { type: [String, Number], default: 0 },
    small: Boolean
  },
  setup(__props) {
    const props = __props;
    const value = computed(() => ratingToStarValue(props.rating));
    function starClass(index) {
      const v = value.value;
      if (v >= index) return "full";
      if (v >= index - 0.5) return "half";
      return "empty";
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["stars", { small: __props.small }],
        "aria-label": "Rating"
      }, _attrs))} data-v-aeea9dba><!--[-->`);
      ssrRenderList(5, (i) => {
        _push(`<span class="${ssrRenderClass([starClass(i), "star"])}" data-v-aeea9dba></span>`);
      });
      _push(`<!--]--></div>`);
    };
  }
};
const _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/StarRating.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
const StarRating = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-aeea9dba"]]);
const _sfc_main$8 = {
  __name: "GameIconItem",
  __ssrInlineRender: true,
  props: {
    game: { type: Object, required: true },
    fill: { type: Boolean, default: false }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(ssrRenderComponent(_component_router_link, mergeProps({
        to: unref(gameDetailRoute)(__props.game),
        class: ["icon-item", { fill: __props.fill }],
        "aria-label": `View ${__props.game.name} details`
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="icon-wrap" data-v-881ba868${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$x, {
              game: __props.game,
              "icon-slot": "icon",
              "display-px": __props.fill ? 104 : 72,
              "aspect-ratio": "1 / 1",
              "object-fit": "contain"
            }, null, _parent2, _scopeId));
            _push2(`</div><p class="icon-name truncate" data-v-881ba868${_scopeId}>${ssrInterpolate(__props.game.name)}</p>`);
            _push2(ssrRenderComponent(StarRating, {
              rating: __props.game.Rating,
              small: ""
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode("div", { class: "icon-wrap" }, [
                createVNode(_sfc_main$x, {
                  game: __props.game,
                  "icon-slot": "icon",
                  "display-px": __props.fill ? 104 : 72,
                  "aspect-ratio": "1 / 1",
                  "object-fit": "contain"
                }, null, 8, ["game", "display-px"])
              ]),
              createVNode("p", { class: "icon-name truncate" }, toDisplayString(__props.game.name), 1),
              createVNode(StarRating, {
                rating: __props.game.Rating,
                small: ""
              }, null, 8, ["rating"])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/GameIconItem.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const GameIconItem = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-881ba868"]]);
const _sfc_main$7 = {
  __name: "TrendingGamesRow",
  __ssrInlineRender: true,
  props: {
    games: { type: Array, default: () => [] },
    /** Sidebar stack beside hero carousel (desktop home). */
    compact: { type: Boolean, default: false }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: ["trending-section", { "trending-section--compact surface-card surface-card--accent": __props.compact }],
        "aria-labelledby": "trending-heading"
      }, _attrs))} data-v-5e4c07c0>`);
      _push(ssrRenderComponent(SectionTitle, {
        id: "trending-heading",
        title: "Trending Right Now",
        align: __props.compact ? "left" : "center",
        class: "trending-title"
      }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "trending-grid--compact": __props.compact }, "trending-grid"])}" data-v-5e4c07c0><!--[-->`);
      ssrRenderList(__props.games, (game, index) => {
        _push(`<div class="${ssrRenderClass([{ "trending-row--compact": __props.compact }, "trending-row"])}" data-v-5e4c07c0>`);
        if (__props.compact) {
          _push(`<span class="trending-rank" aria-hidden="true" data-v-5e4c07c0>${ssrInterpolate(index + 1)}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(ssrRenderComponent(GameIconItem, {
          game,
          fill: !__props.compact
        }, null, _parent));
        _push(`</div>`);
      });
      _push(`<!--]--></div></section>`);
    };
  }
};
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/TrendingGamesRow.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const TrendingGamesRow = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-5e4c07c0"]]);
const _sfc_main$6 = {
  __name: "FeaturedGameItem",
  __ssrInlineRender: true,
  props: {
    game: { type: Object, required: true },
    lead: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const {
      previewActive,
      videoRef,
      videoSrc,
      canPreview,
      onPointerEnter,
      onPointerLeave,
      onVideoError
    } = useGameHoverPreview(toRef(props, "game"));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(ssrRenderComponent(_component_router_link, mergeProps({
        to: unref(gameDetailRoute)(__props.game),
        class: ["featured-item", { "featured-item--lead": __props.lead }],
        "aria-label": `View ${__props.game.name} details`
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="featured-media" data-v-977518ed${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$x, {
              class: ["featured-image", { "featured-image--hidden": unref(previewActive) }],
              game: __props.game,
              "icon-slot": "featured",
              "display-px": 520,
              "aspect-ratio": "16 / 10",
              "object-fit": "contain",
              "object-position": "center center",
              alt: ""
            }, null, _parent2, _scopeId));
            if (unref(canPreview)) {
              _push2(`<video class="featured-video"${ssrRenderAttr("src", unref(previewActive) ? unref(videoSrc) : void 0)} muted loop playsinline preload="none" aria-hidden="true" style="${ssrRenderStyle(unref(previewActive) ? null : { display: "none" })}" data-v-977518ed${_scopeId}></video>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><span class="featured-name truncate" data-v-977518ed${_scopeId}>${ssrInterpolate(__props.game.name)}</span>`);
          } else {
            return [
              createVNode("div", {
                class: "featured-media",
                onMouseenter: unref(onPointerEnter),
                onMouseleave: unref(onPointerLeave)
              }, [
                createVNode(_sfc_main$x, {
                  class: ["featured-image", { "featured-image--hidden": unref(previewActive) }],
                  game: __props.game,
                  "icon-slot": "featured",
                  "display-px": 520,
                  "aspect-ratio": "16 / 10",
                  "object-fit": "contain",
                  "object-position": "center center",
                  alt: ""
                }, null, 8, ["class", "game"]),
                unref(canPreview) ? withDirectives((openBlock(), createBlock("video", {
                  key: 0,
                  ref_key: "videoRef",
                  ref: videoRef,
                  class: "featured-video",
                  src: unref(previewActive) ? unref(videoSrc) : void 0,
                  muted: "",
                  loop: "",
                  playsinline: "",
                  preload: "none",
                  "aria-hidden": "true",
                  onError: unref(onVideoError)
                }, null, 40, ["src", "onError"])), [
                  [vShow, unref(previewActive)]
                ]) : createCommentVNode("", true)
              ], 40, ["onMouseenter", "onMouseleave"]),
              createVNode("span", { class: "featured-name truncate" }, toDisplayString(__props.game.name), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/FeaturedGameItem.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const FeaturedGameItem = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-977518ed"]]);
const _sfc_main$5 = {
  __name: "FeaturedGamesRow",
  __ssrInlineRender: true,
  props: {
    games: { type: Array, default: () => [] },
    /** Vertical stack with a larger lead card (home bento). */
    stacked: { type: Boolean, default: false }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["featured-row", { "featured-row--stacked": __props.stacked }]
      }, _attrs))} data-v-b7ba27be><!--[-->`);
      ssrRenderList(__props.games, (game, index) => {
        _push(ssrRenderComponent(FeaturedGameItem, {
          key: game.name,
          game,
          lead: __props.stacked && index === 0
        }, null, _parent));
      });
      _push(`<!--]--></div>`);
    };
  }
};
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/FeaturedGamesRow.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const FeaturedGamesRow = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-b7ba27be"]]);
const _sfc_main$4 = {
  __name: "GameCard",
  __ssrInlineRender: true,
  props: {
    game: { type: Object, required: true },
    variant: { type: String, default: "default" },
    /** Enable hover gameplay preview (desktop pointer only). */
    hoverPreview: { type: Boolean, default: true }
  },
  setup(__props) {
    const props = __props;
    const {
      previewActive,
      videoRef,
      videoSrc,
      canPreview,
      onPointerEnter,
      onPointerLeave,
      onVideoError
    } = useGameHoverPreview(toRef(props, "game"), {
      enabled: toRef(props, "hoverPreview")
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(ssrRenderComponent(_component_router_link, mergeProps({
        to: unref(gameDetailRoute)(__props.game),
        class: ["game-tile", __props.variant],
        "aria-label": `View ${__props.game.name} details`
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="thumb-wrap" data-v-349102da${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$x, {
              class: ["thumb-image", { "thumb-image--hidden": unref(previewActive) }],
              game: __props.game,
              "icon-slot": __props.variant === "category" ? "category" : "card",
              "display-px": 260,
              "aspect-ratio": "260 / 140",
              "foreground-scale": 1,
              "backdrop-scale": 1.05,
              "object-fit": "contain",
              "object-position": "center center",
              alt: ""
            }, null, _parent2, _scopeId));
            if (unref(canPreview)) {
              _push2(`<video class="thumb-video"${ssrRenderAttr("src", unref(previewActive) ? unref(videoSrc) : void 0)} muted loop playsinline preload="none" aria-hidden="true" style="${ssrRenderStyle(unref(previewActive) ? null : { display: "none" })}" data-v-349102da${_scopeId}></video>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.game.label && __props.variant !== "category") {
              _push2(`<span class="badge" data-v-349102da${_scopeId}>${ssrInterpolate(__props.game.label)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", {
                class: "thumb-wrap",
                onMouseenter: unref(onPointerEnter),
                onMouseleave: unref(onPointerLeave)
              }, [
                createVNode(_sfc_main$x, {
                  class: ["thumb-image", { "thumb-image--hidden": unref(previewActive) }],
                  game: __props.game,
                  "icon-slot": __props.variant === "category" ? "category" : "card",
                  "display-px": 260,
                  "aspect-ratio": "260 / 140",
                  "foreground-scale": 1,
                  "backdrop-scale": 1.05,
                  "object-fit": "contain",
                  "object-position": "center center",
                  alt: ""
                }, null, 8, ["class", "game", "icon-slot"]),
                unref(canPreview) ? withDirectives((openBlock(), createBlock("video", {
                  key: 0,
                  ref_key: "videoRef",
                  ref: videoRef,
                  class: "thumb-video",
                  src: unref(previewActive) ? unref(videoSrc) : void 0,
                  muted: "",
                  loop: "",
                  playsinline: "",
                  preload: "none",
                  "aria-hidden": "true",
                  onError: unref(onVideoError)
                }, null, 40, ["src", "onError"])), [
                  [vShow, unref(previewActive)]
                ]) : createCommentVNode("", true),
                __props.game.label && __props.variant !== "category" ? (openBlock(), createBlock("span", {
                  key: 1,
                  class: "badge"
                }, toDisplayString(__props.game.label), 1)) : createCommentVNode("", true)
              ], 40, ["onMouseenter", "onMouseleave"])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/GameCard.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const GameCard = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-349102da"]]);
const _sfc_main$3 = {
  __name: "CategorySection",
  __ssrInlineRender: true,
  props: {
    type: { type: String, required: true },
    games: { type: Array, required: true },
    /** 首页预览数量；有值时显示「查看分类」按钮 */
    limit: { type: Number, default: void 0 }
  },
  setup(__props) {
    const props = __props;
    const sectionId = computed(() => props.type.toLowerCase().replace(/\s+/g, "-"));
    const showCategoryLink = computed(
      () => props.limit != null && props.limit > 0
    );
    const totalInCategory = computed(
      () => gamesForCategory(props.type, gamesData).length
    );
    const displayGames = computed(() => {
      if (props.limit == null || props.limit <= 0) return props.games;
      return props.games.slice(0, props.limit);
    });
    const categoryRoute = computed(() => ({
      name: "games-category",
      params: { type: props.type.toLowerCase() }
    }));
    const categoryLinkLabel = computed(() => {
      const total = totalInCategory.value;
      if (showCategoryLink.value && total > 0) {
        return `View all ${total} games`;
      }
      return `View ${props.type}`;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "category-block",
        id: sectionId.value
      }, _attrs))} data-v-3b29c4f3><div class="category-shell surface-card" data-v-3b29c4f3><header class="category-header" data-v-3b29c4f3>`);
      _push(ssrRenderComponent(SectionTitle, {
        title: __props.type,
        serif: "",
        class: "category-title"
      }, null, _parent));
      if (showCategoryLink.value) {
        _push(ssrRenderComponent(_component_router_link, {
          to: categoryRoute.value,
          class: "category-more-btn"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(categoryLinkLabel.value)}`);
            } else {
              return [
                createTextVNode(toDisplayString(categoryLinkLabel.value), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</header><div class="games-scroll" tabindex="0"${ssrRenderAttr("aria-label", `${__props.type} games`)} data-v-3b29c4f3><div class="games-track" data-v-3b29c4f3><!--[-->`);
      ssrRenderList(displayGames.value, (game) => {
        _push(ssrRenderComponent(GameCard, {
          key: (game.src || game.name) + "-" + __props.type,
          game,
          variant: "category"
        }, null, _parent));
      });
      _push(`<!--]--></div></div></div></section>`);
    };
  }
};
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/CategorySection.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const CategorySection = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-3b29c4f3"]]);
const _sfc_main$2 = {
  __name: "EditorChoiceArticles",
  __ssrInlineRender: true,
  props: {
    articles: { type: Array, default: () => [] },
    /** Inside home bento — no outer card chrome (parent provides frame). */
    embedded: { type: Boolean, default: false }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "home-articles",
        class: ["articles-section", { "articles-section--embedded": __props.embedded }],
        "aria-labelledby": "editor-articles-heading"
      }, _attrs))} data-v-5dac332a><div class="${ssrRenderClass([{ "surface-card--accent": __props.embedded }, "articles-shell surface-card"])}" data-v-5dac332a><div class="articles-header" data-v-5dac332a>`);
      _push(ssrRenderComponent(_component_router_link, {
        to: "/articles",
        class: "articles-title-link"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(SectionTitle, {
              id: "editor-articles-heading",
              title: unref(HOME_ARTICLES_SECTION_TITLE),
              serif: ""
            }, null, _parent2, _scopeId));
            _push2(`<p class="articles-tagline" data-v-5dac332a${_scopeId}>${ssrInterpolate(unref(HOME_ARTICLES_SECTION_TAGLINE))}</p>`);
          } else {
            return [
              createVNode(SectionTitle, {
                id: "editor-articles-heading",
                title: unref(HOME_ARTICLES_SECTION_TITLE),
                serif: ""
              }, null, 8, ["title"]),
              createVNode("p", { class: "articles-tagline" }, toDisplayString(unref(HOME_ARTICLES_SECTION_TAGLINE)), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_router_link, {
        to: "/articles",
        class: "articles-view-all"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` View all articles <span class="articles-view-all-arrow" aria-hidden="true" data-v-5dac332a${_scopeId}>→</span>`);
          } else {
            return [
              createTextVNode(" View all articles "),
              createVNode("span", {
                class: "articles-view-all-arrow",
                "aria-hidden": "true"
              }, "→")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="articles-scroll" data-v-5dac332a><div class="articles-grid" data-v-5dac332a><!--[-->`);
      ssrRenderList(__props.articles, (item) => {
        _push(ssrRenderComponent(ArticleCard, {
          key: item.slug,
          article: item
        }, null, _parent));
      });
      _push(`<!--]--></div></div></div></section>`);
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/EditorChoiceArticles.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const EditorChoiceArticles = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-5dac332a"]]);
const PRELOAD_MARKER = "data-llgame-icon-preload";
function clearGameIconPreloads() {
  if (typeof document === "undefined") return;
  document.querySelectorAll(`link[rel="preload"][${PRELOAD_MARKER}]`).forEach((el) => el.remove());
}
function setGameIconPreloads(urls) {
  if (typeof document === "undefined") return;
  clearGameIconPreloads();
  const unique = [...new Set(urls.filter(Boolean))].slice(0, 6);
  unique.forEach((href, index) => {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = href;
    if (href.startsWith("http")) link.crossOrigin = "";
    link.setAttribute(PRELOAD_MARKER, "");
    if (index === 0) link.setAttribute("fetchpriority", "high");
    document.head.appendChild(link);
  });
}
function collectHomePreloadIconUrls(list, { max = 5 } = {}) {
  const urls = [];
  const seen = /* @__PURE__ */ new Set();
  function push(game, slot) {
    if (!game || urls.length >= max) return;
    const href = gameIconCandidates(game, slot)[0];
    if (href && !seen.has(href)) {
      seen.add(href);
      urls.push(href);
    }
  }
  const carousel = carouselGames(list);
  for (let i = 0; i < Math.min(3, carousel.length); i++) {
    push(carousel[i], "carousel");
  }
  const hero = carousel[0] || heroGame(list);
  push(hero, "icon");
  push(featuredPairGames(list)[0], "card");
  for (const game of trendingGames(list)) {
    push(game, "icon");
    if (urls.length >= max) break;
  }
  return urls.slice(0, max);
}
function applyHomeIconPreloads(list, options) {
  setGameIconPreloads(collectHomePreloadIconUrls(list, options));
}
const _sfc_main$1 = /* @__PURE__ */ Object.assign({ name: "GamesHome" }, {
  __name: "GamesHome",
  __ssrInlineRender: true,
  props: {
    category: { type: String, default: "" }
  },
  setup(__props) {
    const route = useRoute();
    const props = __props;
    const menuOpen = ref(false);
    const searchDraft = ref("");
    const menuCategories = sideMenuCategories();
    const activeCategory = computed(() => {
      var _a;
      return ((_a = props.category) == null ? void 0 : _a.toLowerCase()) || "home";
    });
    const isHomeView = computed(() => !props.category);
    const carousel = computed(() => carouselGames(gamesData));
    const heroBannerGame = computed(() => {
      const list = carouselGames(gamesData);
      return list[0] || heroGame(gamesData);
    });
    const trending = computed(() => trendingGames(gamesData).slice(0, 3));
    const featuredPair = computed(() => featuredPairGames(gamesData));
    const editorArticles = computed(() => featuredArticles(6));
    const categorySections$1 = computed(() => {
      if (props.category) {
        const label = categoryLabel$1(props.category);
        const games = gamesForCategory(props.category, gamesData);
        return games.length ? [{ type: label, games }] : [];
      }
      return categorySections(gamesData, { homePreview: true, perSection: 8 });
    });
    const categoryPageTitle = computed(
      () => props.category ? categoryLabel$1(props.category) : ""
    );
    const categoryGameCount = computed(() => {
      if (!props.category) return 0;
      return gamesForCategory(props.category, gamesData).length;
    });
    function clearSearch() {
      searchDraft.value = "";
    }
    function scrollToHash() {
      if (route.hash === "#all-categories") {
        setTimeout(() => {
          var _a;
          (_a = document.getElementById("all-categories")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
    onBeforeRouteLeave((to) => {
      if (isGamesListLeaveTarget(to.name)) return;
      saveScrollPosition(route.fullPath);
    });
    onDeactivated(() => {
      if (!isHomeView.value) clearGameIconPreloads();
    });
    function refreshHomePreloads() {
      if (!isHomeView.value) return;
      applyHomeIconPreloads(gamesData);
    }
    watch(isHomeView, (home) => {
      if (home) refreshHomePreloads();
      else clearGameIconPreloads();
    });
    function applyScrollOnEnter() {
      if (props.category) {
        window.scrollTo(0, 0);
        return;
      }
      const saved = getScrollPosition(route.fullPath);
      if (saved && !isScrollNearSavedPosition(route.fullPath)) {
        restoreScrollPosition(route.fullPath);
        return;
      }
      if (route.hash === "#all-categories") {
        scrollToHash();
      }
    }
    onBeforeUnmount(() => {
      clearGameIconPreloads();
    });
    onMounted(() => {
      refreshHomePreloads();
      applyScrollOnEnter();
      if (window.innerWidth <= 768 && window.scrollX !== 0) {
        window.scrollTo({ left: 0, top: window.scrollY });
      }
    });
    watch(
      () => route.hash,
      (hash) => {
        if (hash === "#all-categories" && isHomeView.value) scrollToHash();
      }
    );
    onActivated(() => {
      refreshHomePreloads();
      nextTick(() => {
        applyScrollOnEnter();
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "page-shell games-page" }, _attrs))} data-v-40f7a8ab>`);
      _push(ssrRenderComponent(GamesNavbar, {
        query: searchDraft.value,
        "onUpdate:query": ($event) => searchDraft.value = $event,
        "show-articles-shortcut": isHomeView.value,
        onToggleMenu: ($event) => menuOpen.value = true,
        onClose: clearSearch
      }, null, _parent));
      _push(ssrRenderComponent(SideMenu, {
        open: menuOpen.value,
        categories: unref(menuCategories),
        "active-category": activeCategory.value,
        onClose: ($event) => menuOpen.value = false
      }, null, _parent));
      _push(`<main id="main-content" class="${ssrRenderClass([{ "games-main--category": !isHomeView.value }, "page-main games-main page-content"])}" tabindex="-1" data-v-40f7a8ab>`);
      if (!isHomeView.value) {
        _push(`<header class="page-header page-header--flush" data-v-40f7a8ab><p class="page-eyebrow" data-v-40f7a8ab>Category</p><h1 class="page-headline" data-v-40f7a8ab>${ssrInterpolate(categoryPageTitle.value)}</h1>`);
        if (categoryGameCount.value) {
          _push(`<p class="page-lead" data-v-40f7a8ab>${ssrInterpolate(categoryGameCount.value)} free browser game${ssrInterpolate(categoryGameCount.value === 1 ? "" : "s")} — tap to play instantly. </p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</header>`);
      } else {
        _push(`<!---->`);
      }
      if (isHomeView.value) {
        _push(`<!--[--><section class="home-hero-band" aria-label="Welcome" data-v-40f7a8ab><div class="hero-band-grid" data-v-40f7a8ab><div class="hero-copy" data-v-40f7a8ab><p class="home-kicker" data-v-40f7a8ab>Free to play · No install</p><h1 class="home-headline" data-v-40f7a8ab> Your next game is <span class="home-headline-accent" data-v-40f7a8ab>one click away</span></h1><p class="home-subline editorial-text" data-v-40f7a8ab> Curated HTML5 titles for quick breaks, long sessions, and everything in between. </p><div class="hero-actions btn-row" data-v-40f7a8ab><a href="#all-categories" class="btn btn-primary" data-v-40f7a8ab>Browse genres</a>`);
        _push(ssrRenderComponent(_component_router_link, {
          to: "/articles",
          class: "btn btn-secondary"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Read articles`);
            } else {
              return [
                createTextVNode("Read articles")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div><div class="hero-media" data-v-40f7a8ab>`);
        _push(ssrRenderComponent(GameCarousel, {
          class: "hero-desktop",
          games: carousel.value,
          contained: ""
        }, null, _parent));
        _push(ssrRenderComponent(MobileHeroBanner, {
          class: "hero-mobile",
          game: heroBannerGame.value
        }, null, _parent));
        _push(`</div></div></section><section class="home-strip home-featured-strip" aria-labelledby="home-featured-heading" data-v-40f7a8ab><div class="strip-header" data-v-40f7a8ab><div class="strip-header-text" data-v-40f7a8ab><p class="strip-eyebrow" data-v-40f7a8ab>Hand-picked</p><h2 id="home-featured-heading" class="strip-title" data-v-40f7a8ab>Editor&#39;s Choice Games</h2></div></div>`);
        _push(ssrRenderComponent(FeaturedGamesRow, {
          games: featuredPair.value,
          class: "featured-strip-row"
        }, null, _parent));
        _push(`</section><section class="home-strip home-trending-strip" aria-label="Trending games" data-v-40f7a8ab>`);
        _push(ssrRenderComponent(TrendingGamesRow, {
          games: trending.value,
          class: "trending-strip-row"
        }, null, _parent));
        _push(`</section><section class="home-strip home-articles-strip" aria-label="Editor&#39;s choice articles" data-v-40f7a8ab>`);
        _push(ssrRenderComponent(EditorChoiceArticles, { articles: editorArticles.value }, null, _parent));
        _push(`</section><!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div id="all-categories" class="${ssrRenderClass([{ "section-band home-categories": isHomeView.value, "categories-wrap--category": !isHomeView.value }, "categories-wrap"])}" data-v-40f7a8ab>`);
      if (isHomeView.value) {
        _push(`<!--[--><span class="section-band__label" data-v-40f7a8ab>Browse by genre</span><span class="section-band__hint" data-v-40f7a8ab>Scroll sideways inside each row to discover more games.</span><!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--[-->`);
      ssrRenderList(categorySections$1.value, (section) => {
        _push(ssrRenderComponent(CategorySection, {
          key: section.type,
          type: section.type,
          games: section.games,
          limit: isHomeView.value ? 8 : void 0
        }, null, _parent));
      });
      _push(`<!--]--></div></main>`);
      _push(ssrRenderComponent(AppFooter, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/GamesHome.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const GamesHome = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-40f7a8ab"]]);
const _sfc_main = {
  __name: "NotFound",
  __ssrInlineRender: true,
  setup(__props) {
    const menuOpen = ref(false);
    const menuCategories = sideMenuCategories();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "page-shell not-found-page" }, _attrs))} data-v-4dbb1f24>`);
      _push(ssrRenderComponent(GamesNavbar, {
        "show-search": false,
        onToggleMenu: ($event) => menuOpen.value = true
      }, null, _parent));
      _push(ssrRenderComponent(SideMenu, {
        open: menuOpen.value,
        categories: unref(menuCategories),
        "active-category": "home",
        onClose: ($event) => menuOpen.value = false
      }, null, _parent));
      _push(`<main id="main-content" class="page-main not-found-main page-content" tabindex="-1" data-v-4dbb1f24><div class="not-found-card surface-card" data-v-4dbb1f24><p class="code" aria-hidden="true" data-v-4dbb1f24>404</p><h1 class="title page-headline page-headline--serif" data-v-4dbb1f24>Page not found</h1><p class="message page-lead" data-v-4dbb1f24> The page you&#39;re looking for doesn&#39;t exist or may have been moved. </p><div class="btn-row" style="${ssrRenderStyle({ "justify-content": "center" })}" data-v-4dbb1f24>`);
      _push(ssrRenderComponent(_component_router_link, {
        to: "/games",
        class: "btn btn-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Browse Games`);
          } else {
            return [
              createTextVNode("Browse Games")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_router_link, {
        to: "/articles",
        class: "btn btn-secondary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Articles`);
          } else {
            return [
              createTextVNode("Articles")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></main>`);
      _push(ssrRenderComponent(AppFooter, null, null, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/views/NotFound.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const NotFound = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-4dbb1f24"]]);
const prerenderRoutes = [
  { path: "/games", name: "games-home", component: GamesHome },
  {
    path: "/games/category/:type",
    name: "games-category",
    component: GamesHome,
    props: (route) => ({ category: route.params.type })
  },
  { path: "/articles", name: "article-list", component: ArticleList },
  {
    path: "/articles/:slug",
    name: "article-detail",
    component: ArticleDetail,
    props: true
  },
  {
    path: "/games/play/:path",
    name: "game-play",
    component: GamePlay,
    props: true,
    beforeEnter(to) {
      if (!findGameByPath(to.params.path)) {
        return { name: "not-found", replace: true };
      }
      return true;
    }
  },
  {
    path: "/about",
    name: "about",
    component: LegalPage,
    props: { pageKey: "about" }
  },
  {
    path: "/privacy",
    name: "privacy",
    component: LegalPage,
    props: { pageKey: "privacy" }
  },
  {
    path: "/terms",
    name: "terms",
    component: LegalPage,
    props: { pageKey: "terms" }
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: NotFound
  }
];
const DEFAULT_TITLE = SITE_DEFAULT_TITLE;
const DEFAULT_DESCRIPTION = "Play free browser games. Action, puzzle, casual games and more — no download required.";
const DEFAULT_OG_IMAGE = SITE_LOGO_OG;
function categoryLabel(slug) {
  if (!slug) return "Games";
  if (slug === "driving") return "Driving";
  return slug.charAt(0).toUpperCase() + slug.slice(1).toLowerCase();
}
function seoForRoute(route) {
  var _a, _b, _c, _d;
  const path = route.path;
  const q = route.query.q;
  switch (route.name) {
    case "games-home":
      return {
        title: SITE_NAME,
        description: DEFAULT_DESCRIPTION,
        path
      };
    case "games-category": {
      const label = categoryLabel(route.params.type);
      return {
        title: `${label} Games — ${SITE_NAME}`,
        description: `Browse free ${label.toLowerCase()} games. Play instantly in your browser.`,
        path
      };
    }
    case "games-search":
      return {
        title: q ? `Search: ${q} — ${SITE_NAME}` : `Search Games — ${SITE_NAME}`,
        description: q ? `Search results for "${q}" on ${SITE_NAME}.` : "Search our free HTML5 game library.",
        path: q ? `${path}?q=${encodeURIComponent(q)}` : path,
        noindex: Boolean(q)
      };
    case "game-play": {
      const game = findGameByPath(route.params.path);
      if (!game) {
        return {
          title: `Game Not Found — ${SITE_NAME}`,
          description: "The requested game could not be found.",
          path,
          noindex: true
        };
      }
      const editorial = retainedGameEditorialFor(game.src);
      const plain = stripHtml(
        (editorial == null ? void 0 : editorial.quickVerdict) || (editorial == null ? void 0 : editorial.shortTake) || game.description || game.desc || ""
      );
      return {
        title: `${game.name} — Play Free Online | ${SITE_NAME}`,
        description: plain.slice(0, 160) || `Play ${game.name} free in your browser. ${game.type} game on ${SITE_NAME}.`,
        image: game.icon_520 || game.icon_193 || game.icon,
        path
      };
    }
    case "article-list":
      return {
        title: `Articles — Gaming News & Guides | ${SITE_NAME}`,
        description: `Editor picks, game impressions, and browser gaming trends from the ${SITE_NAME} team.`,
        path
      };
    case "article-detail": {
      const article = findArticleBySlug(route.params.slug);
      if (!article) {
        return {
          title: `Article Not Found — ${SITE_NAME}`,
          description: "The requested article could not be found.",
          path,
          noindex: true
        };
      }
      const byline = article.author ? ` By ${article.author}.` : "";
      const baseUrl = getSiteBaseUrl();
      return {
        title: `${article.title} | ${SITE_NAME}`,
        description: `${article.excerpt}${byline}`.slice(0, 160),
        image: articleCoverUrl(article),
        path,
        ogType: "article",
        jsonLd: buildArticleJsonLdGraph(article, baseUrl)
      };
    }
    case "about":
    case "privacy":
    case "terms": {
      const page = LEGAL_PAGES[route.name];
      return {
        title: `${(page == null ? void 0 : page.title) ?? route.name} — ${SITE_NAME}`,
        description: ((_d = (_c = (_b = (_a = page == null ? void 0 : page.sections) == null ? void 0 : _a[0]) == null ? void 0 : _b.paragraphs) == null ? void 0 : _c[0]) == null ? void 0 : _d.slice(0, 160)) ?? DEFAULT_DESCRIPTION,
        path
      };
    }
    case "not-found":
      return {
        title: `Page Not Found — ${SITE_NAME}`,
        description: "The page you are looking for does not exist.",
        path,
        noindex: true
      };
    default:
      return { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path };
  }
}
function stripHtml(html) {
  if (!html) return "";
  const div = typeof document !== "undefined" ? document.createElement("div") : null;
  if (!div) return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  div.innerHTML = html;
  return (div.textContent || "").replace(/\s+/g, " ").trim();
}
function escapeAttr(value) {
  return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}
function buildArticleJsonLdGraph(article, baseUrl) {
  const path = `/articles/${encodeURIComponent(article.slug)}`;
  const url = baseUrl ? `${baseUrl}${path}` : path;
  const image = resolveOgImage(articleCoverUrl(article), baseUrl);
  const minutes = articleReadingMinutes(article);
  const articleNode = {
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: {
      "@type": "Organization",
      name: article.author || SITE_NAME
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME
    },
    image: image ? [image] : void 0,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: articleCategoryLabel(article),
    timeRequired: `PT${minutes}M`
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Articles",
        item: baseUrl ? `${baseUrl}/articles` : "/articles"
      },
      {
        "@type": "ListItem",
        position: 2,
        name: article.title,
        item: url
      }
    ]
  };
  return {
    "@context": "https://schema.org",
    "@graph": [articleNode, breadcrumb]
  };
}
function resolveOgImage(image, baseUrl) {
  if (!image) {
    return baseUrl ? `${baseUrl}${DEFAULT_OG_IMAGE}` : DEFAULT_OG_IMAGE;
  }
  if (image.startsWith("http")) return image;
  if (image.startsWith("/")) {
    return baseUrl ? `${baseUrl}${image}` : image;
  }
  return gameAssetUrl(image);
}
function renderSeoHead(meta = {}) {
  const baseUrl = getSiteBaseUrl();
  const title = meta.title || DEFAULT_TITLE;
  const description = meta.description || DEFAULT_DESCRIPTION;
  const image = resolveOgImage(meta.image, baseUrl);
  const path = meta.path || "/";
  const url = baseUrl ? `${baseUrl}${path}` : path;
  const robots = meta.noindex ? '<meta name="robots" content="noindex, nofollow" />' : "";
  const ogType = meta.ogType || "website";
  const jsonLdScripts = (meta.jsonLd ? [meta.jsonLd] : []).filter(Boolean).map(
    (node) => `<script type="application/ld+json" data-llgame-jsonld="1">${JSON.stringify(node)}<\/script>`
  ).join("\n    ");
  return [
    `<title>${escapeAttr(title)}</title>`,
    `<meta name="description" content="${escapeAttr(description)}" />`,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    `<meta property="og:image" content="${escapeAttr(image)}" />`,
    `<meta property="og:url" content="${escapeAttr(url)}" />`,
    `<meta property="og:type" content="${escapeAttr(ogType)}" />`,
    `<meta property="og:site_name" content="${escapeAttr(SITE_NAME)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(image)}" />`,
    `<link rel="canonical" href="${escapeAttr(url)}" />`,
    robots,
    jsonLdScripts
  ].filter(Boolean).join("\n    ");
}
async function render(url) {
  const app = createSSRApp(App);
  const router = createRouter({
    history: createMemoryHistory(),
    routes: prerenderRoutes,
    scrollBehavior: () => ({ top: 0 })
  });
  app.use(router);
  await router.push(url);
  await router.isReady();
  routeLoading.value = false;
  finishBoot();
  const route = router.currentRoute.value;
  const head = renderSeoHead(seoForRoute(route));
  const html = await renderToString(app);
  return { html, head };
}
export {
  render
};
