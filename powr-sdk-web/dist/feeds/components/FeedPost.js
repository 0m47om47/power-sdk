"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
var _auth = require("../../utils/auth");
var _comments = _interopRequireDefault(require("../../comments"));
var _likes = _interopRequireDefault(require("../../likes"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t3 in e) "default" !== _t3 && {}.hasOwnProperty.call(e, _t3) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t3)) && (i.get || i.set) ? o(f, _t3, i) : f[_t3] = e[_t3]); return f; })(e, t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var FeedPost = function FeedPost(_ref) {
  var _post$author, _post$author2;
  var apiUrl = _ref.apiUrl,
    projectId = _ref.projectId,
    post = _ref.post,
    onDelete = _ref.onDelete,
    onUpdate = _ref.onUpdate,
    onLikeUpdate = _ref.onLikeUpdate,
    onCommentUpdate = _ref.onCommentUpdate;
  var _useState = (0, _react.useState)(false),
    _useState2 = _slicedToArray(_useState, 2),
    showComments = _useState2[0],
    setShowComments = _useState2[1];
  var _useState3 = (0, _react.useState)(false),
    _useState4 = _slicedToArray(_useState3, 2),
    isEditing = _useState4[0],
    setIsEditing = _useState4[1];
  var _useState5 = (0, _react.useState)(post.content),
    _useState6 = _slicedToArray(_useState5, 2),
    editContent = _useState6[0],
    setEditContent = _useState6[1];
  var _useState7 = (0, _react.useState)(false),
    _useState8 = _slicedToArray(_useState7, 2),
    isSubmitting = _useState8[0],
    setIsSubmitting = _useState8[1];
  var formatDate = function formatDate(dateString) {
    var date = new Date(dateString);
    var now = new Date();
    var diffInHours = (now - date) / (1000 * 60 * 60);
    if (diffInHours < 1) {
      var diffInMinutes = Math.floor((now - date) / (1000 * 60));
      return "".concat(diffInMinutes, "m ago");
    } else if (diffInHours < 24) {
      return "".concat(Math.floor(diffInHours), "h ago");
    } else {
      return date.toLocaleDateString();
    }
  };
  var handleEdit = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var _yield$apiCall, data, ok, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (editContent.trim()) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            setIsSubmitting(true);
            _context.p = 2;
            _context.n = 3;
            return (0, _auth.apiCall)(apiUrl, "/feeds/".concat(post._id), projectId, {
              method: 'PUT',
              body: {
                content: editContent.trim()
              }
            });
          case 3:
            _yield$apiCall = _context.v;
            data = _yield$apiCall.data;
            ok = _yield$apiCall.ok;
            if (ok && data.success) {
              onUpdate(_objectSpread(_objectSpread({}, post), {}, {
                content: editContent.trim()
              }));
              setIsEditing(false);
            }
            _context.n = 5;
            break;
          case 4:
            _context.p = 4;
            _t = _context.v;
            console.error('Error updating post:', _t);
          case 5:
            _context.p = 5;
            setIsSubmitting(false);
            return _context.f(5);
          case 6:
            return _context.a(2);
        }
      }, _callee, null, [[2, 4, 5, 6]]);
    }));
    return function handleEdit() {
      return _ref2.apply(this, arguments);
    };
  }();
  var handleDelete = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var _yield$apiCall2, data, ok, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (confirm('Are you sure you want to delete this post?')) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2);
          case 1:
            _context2.p = 1;
            _context2.n = 2;
            return (0, _auth.apiCall)(apiUrl, "/feeds/".concat(post._id), projectId, {
              method: 'DELETE'
            });
          case 2:
            _yield$apiCall2 = _context2.v;
            data = _yield$apiCall2.data;
            ok = _yield$apiCall2.ok;
            if (ok && data.success) {
              onDelete(post._id);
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
    return function handleDelete() {
      return _ref3.apply(this, arguments);
    };
  }();
  var handleLikeChange = function handleLikeChange(newLikeCount) {
    onLikeUpdate(post._id, newLikeCount);
  };
  var handleCommentChange = function handleCommentChange(newCommentCount) {
    onCommentUpdate(post._id, newCommentCount);
  };
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white rounded-lg shadow-sm border p-6"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center justify-between mb-4"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center space-x-3"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold"
  }, ((_post$author = post.author) === null || _post$author === void 0 || (_post$author = _post$author.fullName) === null || _post$author === void 0 ? void 0 : _post$author.charAt(0)) || 'U'), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("div", {
    className: "font-semibold text-gray-900"
  }, ((_post$author2 = post.author) === null || _post$author2 === void 0 ? void 0 : _post$author2.fullName) || 'Unknown User'), /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-sm text-gray-500"
  }, formatDate(post.createdAt), !post.isPublic && /*#__PURE__*/_react["default"].createElement("span", {
    className: "ml-2 text-blue-500"
  }, "\uD83D\uDD12 Private")))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      return setIsEditing(!isEditing);
    },
    className: "text-gray-500 hover:text-gray-700 p-1"
  }, "\u270F\uFE0F"), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: handleDelete,
    className: "text-gray-500 hover:text-red-500 p-1"
  }, "\uD83D\uDDD1\uFE0F"))), isEditing ? /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-4"
  }, /*#__PURE__*/_react["default"].createElement("textarea", {
    value: editContent,
    onChange: function onChange(e) {
      return setEditContent(e.target.value);
    },
    className: "w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
    rows: 3
  }), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-end space-x-2 mt-2"
  }, /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      return setIsEditing(false);
    },
    className: "px-3 py-1 text-sm bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
  }, "Cancel"), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: handleEdit,
    disabled: isSubmitting,
    className: "px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
  }, isSubmitting ? 'Saving...' : 'Save'))) : /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-4"
  }, /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-gray-900 whitespace-pre-wrap"
  }, post.content)), post.media && post.media.length > 0 && /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-4"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2"
  }, post.media.map(function (file, index) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      key: index,
      className: "relative"
    }, file.type === 'image' ? /*#__PURE__*/_react["default"].createElement("img", {
      src: file.url,
      alt: file.filename,
      className: "w-full h-48 object-cover rounded-lg"
    }) : /*#__PURE__*/_react["default"].createElement("div", {
      className: "w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-center"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-3xl mb-2"
    }, "\uD83D\uDCC4"), /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-sm text-gray-600"
    }, file.filename))));
  }))), post.tags && post.tags.length > 0 && /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-4"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex flex-wrap gap-1"
  }, post.tags.map(function (tag, index) {
    return /*#__PURE__*/_react["default"].createElement("span", {
      key: index,
      className: "px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
    }, "#", tag);
  }))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center justify-between mb-4 text-sm text-gray-500"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center space-x-4"
  }, /*#__PURE__*/_react["default"].createElement("span", null, post.likesCount || 0, " likes"), /*#__PURE__*/_react["default"].createElement("span", null, post.commentsCount || 0, " comments"))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center space-x-4 border-t pt-4"
  }, /*#__PURE__*/_react["default"].createElement(_likes["default"], {
    apiUrl: apiUrl,
    projectId: projectId,
    contentId: post._id,
    onLikeChange: handleLikeChange
  }), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      return setShowComments(!showComments);
    },
    className: "flex items-center space-x-2 text-gray-500 hover:text-blue-600"
  }, /*#__PURE__*/_react["default"].createElement("span", null, "\uD83D\uDCAC"), /*#__PURE__*/_react["default"].createElement("span", null, "Comment"))), showComments && /*#__PURE__*/_react["default"].createElement("div", {
    className: "mt-4 border-t pt-4"
  }, /*#__PURE__*/_react["default"].createElement(_comments["default"], {
    apiUrl: apiUrl,
    projectId: projectId,
    contentId: post._id,
    onCommentPosted: function onCommentPosted() {
      var newCount = (post.commentsCount || 0) + 1;
      handleCommentChange(newCount);
    },
    onCommentError: function onCommentError(error) {
      return console.error('Comment error:', error);
    },
    maxComments: 10
  })));
};
var _default = exports["default"] = FeedPost;