"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
var _auth = require("../utils/auth");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t3 in e) "default" !== _t3 && {}.hasOwnProperty.call(e, _t3) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t3)) && (i.get || i.set) ? o(f, _t3, i) : f[_t3] = e[_t3]); return f; })(e, t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var PowrBaseFeedsAdmin = function PowrBaseFeedsAdmin(_ref) {
  var apiUrl = _ref.apiUrl,
    projectId = _ref.projectId;
  var _useState = (0, _react.useState)([]),
    _useState2 = _slicedToArray(_useState, 2),
    posts = _useState2[0],
    setPosts = _useState2[1];
  var _useState3 = (0, _react.useState)(true),
    _useState4 = _slicedToArray(_useState3, 2),
    loading = _useState4[0],
    setLoading = _useState4[1];
  var _useState5 = (0, _react.useState)(null),
    _useState6 = _slicedToArray(_useState5, 2),
    selectedPost = _useState6[0],
    setSelectedPost = _useState6[1];
  var _useState7 = (0, _react.useState)(false),
    _useState8 = _slicedToArray(_useState7, 2),
    showDeleteModal = _useState8[0],
    setShowDeleteModal = _useState8[1];
  (0, _react.useEffect)(function () {
    fetchPosts();
  }, []);
  var fetchPosts = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var _yield$apiCall, data, ok, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.p = 0;
            _context.n = 1;
            return (0, _auth.apiCall)(apiUrl, '/feeds?limit=100', projectId);
          case 1:
            _yield$apiCall = _context.v;
            data = _yield$apiCall.data;
            ok = _yield$apiCall.ok;
            if (ok && data.success) {
              setPosts(data.data);
            }
            _context.n = 3;
            break;
          case 2:
            _context.p = 2;
            _t = _context.v;
            console.error('Error fetching posts:', _t);
          case 3:
            _context.p = 3;
            setLoading(false);
            return _context.f(3);
          case 4:
            return _context.a(2);
        }
      }, _callee, null, [[0, 2, 3, 4]]);
    }));
    return function fetchPosts() {
      return _ref2.apply(this, arguments);
    };
  }();
  var handleDeletePost = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var _yield$apiCall2, data, ok, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (selectedPost) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2);
          case 1:
            _context2.p = 1;
            _context2.n = 2;
            return (0, _auth.apiCall)(apiUrl, "/feeds/".concat(selectedPost._id), projectId, {
              method: 'DELETE'
            });
          case 2:
            _yield$apiCall2 = _context2.v;
            data = _yield$apiCall2.data;
            ok = _yield$apiCall2.ok;
            if (ok && data.success) {
              setPosts(function (prev) {
                return prev.filter(function (post) {
                  return post._id !== selectedPost._id;
                });
              });
              setShowDeleteModal(false);
              setSelectedPost(null);
            }
            _context2.n = 4;
            break;
          case 3:
            _context2.p = 3;
            _t2 = _context2.v;
            console.error('Error deleting post:', _t2);
          case 4:
            return _context2.a(2);
        }
      }, _callee2, null, [[1, 3]]);
    }));
    return function handleDeletePost() {
      return _ref3.apply(this, arguments);
    };
  }();
  var formatDate = function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString() + ' ' + new Date(dateString).toLocaleTimeString();
  };
  var truncateText = function truncateText(text) {
    var maxLength = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 100;
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };
  if (loading) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex items-center justify-center p-8"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"
    }));
  }
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-6"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/_react["default"].createElement("h2", {
    className: "text-2xl font-bold text-gray-900"
  }, "Feed Management"), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: fetchPosts,
    className: "px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
  }, "Refresh")), /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white rounded-lg shadow overflow-hidden"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "overflow-x-auto"
  }, /*#__PURE__*/_react["default"].createElement("table", {
    className: "min-w-full divide-y divide-gray-200"
  }, /*#__PURE__*/_react["default"].createElement("thead", {
    className: "bg-gray-50"
  }, /*#__PURE__*/_react["default"].createElement("tr", null, /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  }, "Author"), /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  }, "Content"), /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  }, "Stats"), /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  }, "Created"), /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  }, "Status"), /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  }, "Actions"))), /*#__PURE__*/_react["default"].createElement("tbody", {
    className: "bg-white divide-y divide-gray-200"
  }, posts.map(function (post) {
    var _post$author, _post$author2, _post$author3;
    return /*#__PURE__*/_react["default"].createElement("tr", {
      key: post._id,
      className: "hover:bg-gray-50"
    }, /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-6 py-4 whitespace-nowrap"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex items-center"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold"
    }, ((_post$author = post.author) === null || _post$author === void 0 || (_post$author = _post$author.fullName) === null || _post$author === void 0 ? void 0 : _post$author.charAt(0)) || 'U'), /*#__PURE__*/_react["default"].createElement("div", {
      className: "ml-3"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-sm font-medium text-gray-900"
    }, ((_post$author2 = post.author) === null || _post$author2 === void 0 ? void 0 : _post$author2.fullName) || 'Unknown User'), /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-sm text-gray-500"
    }, (_post$author3 = post.author) === null || _post$author3 === void 0 ? void 0 : _post$author3.email)))), /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-6 py-4"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-sm text-gray-900"
    }, truncateText(post.content)), post.tags && post.tags.length > 0 && /*#__PURE__*/_react["default"].createElement("div", {
      className: "mt-1 flex flex-wrap gap-1"
    }, post.tags.slice(0, 3).map(function (tag, index) {
      return /*#__PURE__*/_react["default"].createElement("span", {
        key: index,
        className: "px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
      }, "#", tag);
    }), post.tags.length > 3 && /*#__PURE__*/_react["default"].createElement("span", {
      className: "text-xs text-gray-500"
    }, "+", post.tags.length - 3, " more"))), /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-6 py-4 whitespace-nowrap text-sm text-gray-500"
    }, /*#__PURE__*/_react["default"].createElement("div", null, "\u2764\uFE0F ", post.likesCount || 0), /*#__PURE__*/_react["default"].createElement("div", null, "\uD83D\uDCAC ", post.commentsCount || 0), post.media && post.media.length > 0 && /*#__PURE__*/_react["default"].createElement("div", null, "\uD83D\uDCCE ", post.media.length)), /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-6 py-4 whitespace-nowrap text-sm text-gray-500"
    }, formatDate(post.createdAt)), /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-6 py-4 whitespace-nowrap"
    }, /*#__PURE__*/_react["default"].createElement("span", {
      className: "inline-flex px-2 py-1 text-xs font-semibold rounded-full ".concat(post.isPublic ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800')
    }, post.isPublic ? 'Public' : 'Private')), /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-6 py-4 whitespace-nowrap text-sm font-medium"
    }, /*#__PURE__*/_react["default"].createElement("button", {
      onClick: function onClick() {
        setSelectedPost(post);
        setShowDeleteModal(true);
      },
      className: "text-red-600 hover:text-red-900"
    }, "Delete")));
  }))))), showDeleteModal && selectedPost && /*#__PURE__*/_react["default"].createElement("div", {
    className: "fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "mt-3 text-center"
  }, /*#__PURE__*/_react["default"].createElement("h3", {
    className: "text-lg font-medium text-gray-900 mb-4"
  }, "Delete Post"), /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-sm text-gray-500 mb-6"
  }, "Are you sure you want to delete this post? This action cannot be undone."), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-center space-x-4"
  }, /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      setShowDeleteModal(false);
      setSelectedPost(null);
    },
    className: "px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
  }, "Cancel"), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: handleDeletePost,
    className: "px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
  }, "Delete"))))));
};
var _default = exports["default"] = PowrBaseFeedsAdmin;