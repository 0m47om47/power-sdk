"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
var _auth = require("../../utils/auth");
var _reactHotToast = _interopRequireDefault(require("react-hot-toast"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t4 in e) "default" !== _t4 && {}.hasOwnProperty.call(e, _t4) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t4)) && (i.get || i.set) ? o(f, _t4, i) : f[_t4] = e[_t4]); return f; })(e, t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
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
var CreatePost = function CreatePost(_ref) {
  var apiUrl = _ref.apiUrl,
    projectId = _ref.projectId,
    onPostCreated = _ref.onPostCreated,
    onPostError = _ref.onPostError;
  var _useState = (0, _react.useState)(''),
    _useState2 = _slicedToArray(_useState, 2),
    content = _useState2[0],
    setContent = _useState2[1];
  var _useState3 = (0, _react.useState)([]),
    _useState4 = _slicedToArray(_useState3, 2),
    media = _useState4[0],
    setMedia = _useState4[1];
  var _useState5 = (0, _react.useState)(true),
    _useState6 = _slicedToArray(_useState5, 2),
    isPublic = _useState6[0],
    setIsPublic = _useState6[1];
  var _useState7 = (0, _react.useState)(''),
    _useState8 = _slicedToArray(_useState7, 2),
    tags = _useState8[0],
    setTags = _useState8[1];
  var _useState9 = (0, _react.useState)(false),
    _useState0 = _slicedToArray(_useState9, 2),
    isSubmitting = _useState0[0],
    setIsSubmitting = _useState0[1];
  var _useState1 = (0, _react.useState)(false),
    _useState10 = _slicedToArray(_useState1, 2),
    showMediaUpload = _useState10[0],
    setShowMediaUpload = _useState10[1];
  var handleSubmit = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(e) {
      var postData, _yield$apiCall, data, ok, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            e.preventDefault();

            // Check if there's any content or media
            if (!(!content.trim() && media.length === 0)) {
              _context.n = 1;
              break;
            }
            // For validation errors, show a toast notification
            _reactHotToast["default"].error('Please add some content or media to your post');
            return _context.a(2);
          case 1:
            setIsSubmitting(true);
            _context.p = 2;
            postData = {
              content: content.trim(),
              media: media,
              isPublic: isPublic,
              tags: tags.split(',').map(function (tag) {
                return tag.trim();
              }).filter(function (tag) {
                return tag.length > 0;
              })
            };
            _context.n = 3;
            return (0, _auth.apiCall)(apiUrl, '/feeds', projectId, {
              method: 'POST',
              body: postData
            });
          case 3:
            _yield$apiCall = _context.v;
            data = _yield$apiCall.data;
            ok = _yield$apiCall.ok;
            if (ok && data.success) {
              setContent('');
              setMedia([]);
              setTags('');
              setIsPublic(true);
              if (onPostCreated) {
                onPostCreated(data.data);
              }
            } else {
              if (onPostError) {
                onPostError(data.message || 'Failed to create post');
              }
            }
            _context.n = 5;
            break;
          case 4:
            _context.p = 4;
            _t = _context.v;
            console.error('Error creating post:', _t);
            if (onPostError) {
              onPostError('Failed to create post');
            }
          case 5:
            _context.p = 5;
            setIsSubmitting(false);
            return _context.f(5);
          case 6:
            return _context.a(2);
        }
      }, _callee, null, [[2, 4, 5, 6]]);
    }));
    return function handleSubmit(_x) {
      return _ref2.apply(this, arguments);
    };
  }();
  var handleFileUpload = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(files) {
      var uploadedFiles, _iterator, _step, file, formData, _yield$apiCall2, data, ok, _t2, _t3;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            uploadedFiles = [];
            _iterator = _createForOfIteratorHelper(files);
            _context2.p = 1;
            _iterator.s();
          case 2:
            if ((_step = _iterator.n()).done) {
              _context2.n = 7;
              break;
            }
            file = _step.value;
            _context2.p = 3;
            formData = new FormData();
            formData.append('file', file);
            formData.append('projectId', process.env.NEXT_PUBLIC_PROJECT_ID);
            _context2.n = 4;
            return (0, _auth.apiCall)(apiUrl, '/files/upload', projectId, {
              method: 'POST',
              body: formData
            });
          case 4:
            _yield$apiCall2 = _context2.v;
            data = _yield$apiCall2.data;
            ok = _yield$apiCall2.ok;
            if (ok && data.success) {
              uploadedFiles.push({
                url: data.data.url,
                type: file.type.startsWith('image/') ? 'image' : 'document',
                filename: file.name
              });
            }
            _context2.n = 6;
            break;
          case 5:
            _context2.p = 5;
            _t2 = _context2.v;
            console.error('Error uploading file:', _t2);
          case 6:
            _context2.n = 2;
            break;
          case 7:
            _context2.n = 9;
            break;
          case 8:
            _context2.p = 8;
            _t3 = _context2.v;
            _iterator.e(_t3);
          case 9:
            _context2.p = 9;
            _iterator.f();
            return _context2.f(9);
          case 10:
            setMedia(function (prev) {
              return [].concat(_toConsumableArray(prev), uploadedFiles);
            });
          case 11:
            return _context2.a(2);
        }
      }, _callee2, null, [[3, 5], [1, 8, 9, 10]]);
    }));
    return function handleFileUpload(_x2) {
      return _ref3.apply(this, arguments);
    };
  }();
  var handleFileChange = function handleFileChange(e) {
    var files = Array.from(e.target.files);
    handleFileUpload(files);
  };
  var removeMedia = function removeMedia(index) {
    setMedia(function (prev) {
      return prev.filter(function (_, i) {
        return i !== index;
      });
    });
  };
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white rounded-lg shadow-sm border p-6"
  }, /*#__PURE__*/_react["default"].createElement("form", {
    onSubmit: handleSubmit
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-4"
  }, /*#__PURE__*/_react["default"].createElement("textarea", {
    value: content,
    onChange: function onChange(e) {
      return setContent(e.target.value);
    },
    placeholder: "What's on your mind?",
    className: "w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
    rows: 3,
    disabled: isSubmitting
  })), media.length > 0 && /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-4"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex flex-wrap gap-2"
  }, media.map(function (file, index) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      key: index,
      className: "relative"
    }, file.type === 'image' ? /*#__PURE__*/_react["default"].createElement("img", {
      src: file.url,
      alt: file.filename,
      className: "w-20 h-20 object-cover rounded-lg"
    }) : /*#__PURE__*/_react["default"].createElement("div", {
      className: "w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center"
    }, /*#__PURE__*/_react["default"].createElement("span", {
      className: "text-xs text-gray-500"
    }, "\uD83D\uDCC4")), /*#__PURE__*/_react["default"].createElement("button", {
      type: "button",
      onClick: function onClick() {
        return removeMedia(index);
      },
      className: "absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
    }, "\xD7"));
  }))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-4"
  }, /*#__PURE__*/_react["default"].createElement("input", {
    type: "text",
    value: tags,
    onChange: function onChange(e) {
      return setTags(e.target.value);
    },
    placeholder: "Tags (comma separated)",
    className: "w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
    disabled: isSubmitting
  })), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center justify-between mb-4"
  }, /*#__PURE__*/_react["default"].createElement("label", {
    className: "flex items-center"
  }, /*#__PURE__*/_react["default"].createElement("input", {
    type: "checkbox",
    checked: isPublic,
    onChange: function onChange(e) {
      return setIsPublic(e.target.checked);
    },
    className: "mr-2",
    disabled: isSubmitting
  }), /*#__PURE__*/_react["default"].createElement("span", {
    className: "text-sm text-gray-600"
  }, "Public post")), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/_react["default"].createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setShowMediaUpload(!showMediaUpload);
    },
    className: "px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50",
    disabled: isSubmitting
  }, "\uD83D\uDCCE Media"))), showMediaUpload && /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-4 p-4 border border-gray-200 rounded-lg bg-gray-50"
  }, /*#__PURE__*/_react["default"].createElement("input", {
    type: "file",
    multiple: true,
    onChange: handleFileChange,
    accept: "image/*,.pdf,.doc,.docx,.txt",
    className: "w-full",
    disabled: isSubmitting
  }), /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-xs text-gray-500 mt-1"
  }, "Supported: Images, PDF, DOC, DOCX, TXT")), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-end mt-4",
    style: {
      position: 'relative',
      zIndex: 10
    }
  }, /*#__PURE__*/_react["default"].createElement("button", {
    type: "submit",
    disabled: isSubmitting || !content.trim() && media.length === 0,
    style: {
      padding: '12px 24px',
      backgroundColor: !content.trim() && media.length === 0 ? '#9ca3af' : 'hsl(24, 100%, 50%)',
      color: 'white',
      border: "2px solid ".concat(!content.trim() && media.length === 0 ? '#9ca3af' : 'hsl(24, 100%, 50%)'),
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: !content.trim() && media.length === 0 ? 'not-allowed' : 'pointer',
      minWidth: '120px',
      minHeight: '48px',
      opacity: !content.trim() && media.length === 0 ? 0.6 : 1
    }
  }, isSubmitting ? 'Posting...' : 'Post'))));
};
var _default = exports["default"] = CreatePost;