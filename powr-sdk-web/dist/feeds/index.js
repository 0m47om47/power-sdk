"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _auth = require("../utils/auth");
var _FeedPost = _interopRequireDefault(require("./components/FeedPost"));
var _CreatePost = _interopRequireDefault(require("./components/CreatePost"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t2 in e) "default" !== _t2 && {}.hasOwnProperty.call(e, _t2) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t2)) && (i.get || i.set) ? o(f, _t2, i) : f[_t2] = e[_t2]); return f; })(e, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var PowrBaseFeed = function PowrBaseFeed(_ref) {
  var apiUrl = _ref.apiUrl,
    projectId = _ref.projectId,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$style = _ref.style,
    style = _ref$style === void 0 ? {} : _ref$style,
    _ref$showCreatePost = _ref.showCreatePost,
    showCreatePost = _ref$showCreatePost === void 0 ? true : _ref$showCreatePost,
    _ref$maxPosts = _ref.maxPosts,
    maxPosts = _ref$maxPosts === void 0 ? 20 : _ref$maxPosts,
    _ref$autoRefresh = _ref.autoRefresh,
    autoRefresh = _ref$autoRefresh === void 0 ? true : _ref$autoRefresh,
    _ref$refreshInterval = _ref.refreshInterval,
    refreshInterval = _ref$refreshInterval === void 0 ? 30000 : _ref$refreshInterval,
    onPostCreated = _ref.onPostCreated,
    onPostError = _ref.onPostError;
  var _useState = (0, _react.useState)([]),
    _useState2 = _slicedToArray(_useState, 2),
    posts = _useState2[0],
    setPosts = _useState2[1];
  var _useState3 = (0, _react.useState)(true),
    _useState4 = _slicedToArray(_useState3, 2),
    loading = _useState4[0],
    setLoading = _useState4[1];
  var _useState5 = (0, _react.useState)(true),
    _useState6 = _slicedToArray(_useState5, 2),
    hasMore = _useState6[0],
    setHasMore = _useState6[1];
  var _useState7 = (0, _react.useState)(1),
    _useState8 = _slicedToArray(_useState7, 2),
    page = _useState8[0],
    setPage = _useState8[1];
  var _useState9 = (0, _react.useState)(false),
    _useState0 = _slicedToArray(_useState9, 2),
    refreshing = _useState0[0],
    setRefreshing = _useState0[1];
  var fetchPosts = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var pageNum,
        append,
        _yield$apiCall,
        data,
        ok,
        _args = arguments,
        _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            pageNum = _args.length > 0 && _args[0] !== undefined ? _args[0] : 1;
            append = _args.length > 1 && _args[1] !== undefined ? _args[1] : false;
            _context.p = 1;
            _context.n = 2;
            return (0, _auth.apiCall)(apiUrl, "/feeds?page=".concat(pageNum, "&limit=").concat(maxPosts), projectId);
          case 2:
            _yield$apiCall = _context.v;
            data = _yield$apiCall.data;
            ok = _yield$apiCall.ok;
            if (ok && data.success) {
              if (append) {
                setPosts(function (prev) {
                  return [].concat(_toConsumableArray(prev), _toConsumableArray(data.data));
                });
              } else {
                setPosts(data.data);
              }
              setHasMore(data.pagination.page < data.pagination.pages);
              setPage(data.pagination.page);
            }
            _context.n = 4;
            break;
          case 3:
            _context.p = 3;
            _t = _context.v;
            console.error('Error fetching posts:', _t);
          case 4:
            _context.p = 4;
            setLoading(false);
            setRefreshing(false);
            return _context.f(4);
          case 5:
            return _context.a(2);
        }
      }, _callee, null, [[1, 3, 4, 5]]);
    }));
    return function fetchPosts() {
      return _ref2.apply(this, arguments);
    };
  }();
  (0, _react.useEffect)(function () {
    fetchPosts();
  }, []);
  (0, _react.useEffect)(function () {
    if (!autoRefresh) return;
    var interval = setInterval(function () {
      setRefreshing(true);
      fetchPosts();
    }, refreshInterval);
    return function () {
      return clearInterval(interval);
    };
  }, [autoRefresh, refreshInterval]);
  var handleLoadMore = function handleLoadMore() {
    if (!hasMore || loading) return;
    fetchPosts(page + 1, true);
  };
  var handlePostCreated = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(newPost) {
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            setPosts(function (prev) {
              return [newPost].concat(_toConsumableArray(prev));
            });
            if (onPostCreated) {
              onPostCreated(newPost);
            }
          case 1:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return function handlePostCreated(_x) {
      return _ref3.apply(this, arguments);
    };
  }();
  var handlePostDeleted = function handlePostDeleted(postId) {
    setPosts(function (prev) {
      return prev.filter(function (post) {
        return post._id !== postId;
      });
    });
  };
  var handlePostUpdated = function handlePostUpdated(updatedPost) {
    setPosts(function (prev) {
      return prev.map(function (post) {
        return post._id === updatedPost._id ? updatedPost : post;
      });
    });
  };
  var handleLikeUpdate = function handleLikeUpdate(postId, newLikeCount) {
    setPosts(function (prev) {
      return prev.map(function (post) {
        return post._id === postId ? _objectSpread(_objectSpread({}, post), {}, {
          likesCount: newLikeCount
        }) : post;
      });
    });
  };
  var handleCommentUpdate = function handleCommentUpdate(postId, newCommentCount) {
    setPosts(function (prev) {
      return prev.map(function (post) {
        return post._id === postId ? _objectSpread(_objectSpread({}, post), {}, {
          commentsCount: newCommentCount
        }) : post;
      });
    });
  };
  if (loading && posts.length === 0) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "powrbase-feed ".concat(className),
      style: style
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex items-center justify-center p-8"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"
    })));
  }
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "powrbase-feed ".concat(className),
    style: _objectSpread(_objectSpread({}, style), {}, {
      maxWidth: '100%',
      margin: '0 auto'
    })
  }, showCreatePost && /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-6"
  }, /*#__PURE__*/_react["default"].createElement(_CreatePost["default"], {
    apiUrl: apiUrl,
    projectId: projectId,
    onPostCreated: handlePostCreated,
    onPostError: onPostError
  })), /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-6"
  }, posts.map(function (post) {
    return /*#__PURE__*/_react["default"].createElement(_FeedPost["default"], {
      key: post._id,
      apiUrl: apiUrl,
      projectId: projectId,
      post: post,
      onDelete: handlePostDeleted,
      onUpdate: handlePostUpdated,
      onLikeUpdate: handleLikeUpdate,
      onCommentUpdate: handleCommentUpdate
    });
  })), hasMore && /*#__PURE__*/_react["default"].createElement("div", {
    className: "mt-6 text-center"
  }, /*#__PURE__*/_react["default"].createElement("button", {
    onClick: handleLoadMore,
    disabled: loading,
    className: "px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
  }, loading ? 'Loading...' : 'Load More')), refreshing && /*#__PURE__*/_react["default"].createElement("div", {
    className: "fixed top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm"
  }, "Refreshing..."));
};
PowrBaseFeed.propTypes = {
  apiUrl: _propTypes["default"].string,
  projectId: _propTypes["default"].string,
  className: _propTypes["default"].string,
  style: _propTypes["default"].object,
  showCreatePost: _propTypes["default"].bool,
  maxPosts: _propTypes["default"].number,
  autoRefresh: _propTypes["default"].bool,
  refreshInterval: _propTypes["default"].number,
  onPostCreated: _propTypes["default"].func,
  onPostError: _propTypes["default"].func
};
var _default = exports["default"] = PowrBaseFeed;