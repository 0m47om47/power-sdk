"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _CommentList = _interopRequireDefault(require("./components/CommentList"));
var _CommentForm = _interopRequireDefault(require("./components/CommentForm"));
var _UploadModal = _interopRequireDefault(require("./components/UploadModal"));
var _ImageModal = _interopRequireDefault(require("./components/ImageModal"));
var _auth = require("../utils/auth");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t3 in e) "default" !== _t3 && {}.hasOwnProperty.call(e, _t3) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t3)) && (i.get || i.set) ? o(f, _t3, i) : f[_t3] = e[_t3]); return f; })(e, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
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
var PowrBaseComments = function PowrBaseComments(_ref) {
  var apiUrl = _ref.apiUrl,
    projectId = _ref.projectId,
    contentId = _ref.contentId,
    onCommentPosted = _ref.onCommentPosted,
    onCommentError = _ref.onCommentError,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$style = _ref.style,
    style = _ref$style === void 0 ? {} : _ref$style,
    _ref$showUserAvatar = _ref.showUserAvatar,
    showUserAvatar = _ref$showUserAvatar === void 0 ? true : _ref$showUserAvatar,
    _ref$showTimestamp = _ref.showTimestamp,
    showTimestamp = _ref$showTimestamp === void 0 ? true : _ref$showTimestamp,
    _ref$maxComments = _ref.maxComments,
    maxComments = _ref$maxComments === void 0 ? 50 : _ref$maxComments;
  var _useState = (0, _react.useState)([]),
    _useState2 = _slicedToArray(_useState, 2),
    comments = _useState2[0],
    setComments = _useState2[1];
  var _useState3 = (0, _react.useState)(''),
    _useState4 = _slicedToArray(_useState3, 2),
    newComment = _useState4[0],
    setNewComment = _useState4[1];
  var _useState5 = (0, _react.useState)(false),
    _useState6 = _slicedToArray(_useState5, 2),
    isLoading = _useState6[0],
    setIsLoading = _useState6[1];
  var _useState7 = (0, _react.useState)(false),
    _useState8 = _slicedToArray(_useState7, 2),
    isPosting = _useState8[0],
    setIsPosting = _useState8[1];
  var _useState9 = (0, _react.useState)(false),
    _useState0 = _slicedToArray(_useState9, 2),
    isUploading = _useState0[0],
    setIsUploading = _useState0[1];
  var _useState1 = (0, _react.useState)([]),
    _useState10 = _slicedToArray(_useState1, 2),
    selectedFiles = _useState10[0],
    setSelectedFiles = _useState10[1];
  var _useState11 = (0, _react.useState)(false),
    _useState12 = _slicedToArray(_useState11, 2),
    showUploadModal = _useState12[0],
    setShowUploadModal = _useState12[1];
  var _useState13 = (0, _react.useState)(null),
    _useState14 = _slicedToArray(_useState13, 2),
    selectedImageUrl = _useState14[0],
    setSelectedImageUrl = _useState14[1];
  (0, _react.useEffect)(function () {
    if (contentId) {
      fetchComments();
    }
  }, [contentId, projectId]);
  var fetchComments = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var _yield$apiCall, data, ok, sortedComments, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (contentId) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            setIsLoading(true);
            _context.p = 2;
            _context.n = 3;
            return (0, _auth.apiCall)(apiUrl, "/comments?contentId=".concat(contentId), projectId);
          case 3:
            _yield$apiCall = _context.v;
            data = _yield$apiCall.data;
            ok = _yield$apiCall.ok;
            if (ok && data.success) {
              if (Array.isArray(data.comments)) {
                sortedComments = data.comments.sort(function (a, b) {
                  return new Date(a.createdAt) - new Date(b.createdAt);
                });
                setComments(sortedComments);
              } else {
                setComments([]);
              }
            } else {
              console.error('Failed to fetch comments:', data.message);
            }
            _context.n = 5;
            break;
          case 4:
            _context.p = 4;
            _t = _context.v;
            console.error('Error fetching comments:', _t);
          case 5:
            _context.p = 5;
            setIsLoading(false);
            return _context.f(5);
          case 6:
            return _context.a(2);
        }
      }, _callee, null, [[2, 4, 5, 6]]);
    }));
    return function fetchComments() {
      return _ref2.apply(this, arguments);
    };
  }();
  var handlePostComment = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var commentPayload, _yield$apiCall2, data, ok, tempNewComment, _t2;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            if (!(!contentId || !newComment.trim() && selectedFiles.length === 0)) {
              _context3.n = 1;
              break;
            }
            return _context3.a(2);
          case 1:
            setIsPosting(true);
            setIsUploading(true);
            _context3.p = 2;
            commentPayload = {
              contentId: contentId,
              comment: newComment.trim(),
              files: selectedFiles.length > 0 ? selectedFiles : undefined
            };
            if (!(!commentPayload.comment && (!commentPayload.files || commentPayload.files.length === 0))) {
              _context3.n = 3;
              break;
            }
            console.log('Nothing to post (no text and no files uploaded successfully).');
            return _context3.a(2);
          case 3:
            _context3.n = 4;
            return (0, _auth.apiCall)(apiUrl, "/comments", projectId, {
              method: 'POST',
              body: commentPayload
            });
          case 4:
            _yield$apiCall2 = _context3.v;
            data = _yield$apiCall2.data;
            ok = _yield$apiCall2.ok;
            if (data.success) {
              setNewComment('');
              setSelectedFiles([]);
              if (onCommentPosted) {
                onCommentPosted({
                  comment: commentPayload.comment,
                  files: selectedFiles
                });
              }
              tempNewComment = {
                _id: "temp-".concat(Date.now()),
                comment: commentPayload.comment,
                files: selectedFiles,
                createdAt: new Date().toISOString()
              };
              setComments(function (prevComments) {
                return [].concat(_toConsumableArray(prevComments), [tempNewComment]);
              });
              setTimeout(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
                return _regenerator().w(function (_context2) {
                  while (1) switch (_context2.n) {
                    case 0:
                      console.log('Fetching comments after optimistic update...');
                      _context2.n = 1;
                      return fetchComments();
                    case 1:
                      return _context2.a(2);
                  }
                }, _callee2);
              })), 1000);
            } else {
              console.error('Failed to post comment:', data.message);
              if (onCommentError) {
                onCommentError(data.message);
              }
            }
            _context3.n = 6;
            break;
          case 5:
            _context3.p = 5;
            _t2 = _context3.v;
            console.error('Error during post process:', _t2);
            if (onCommentError) {
              onCommentError(_t2);
            }
          case 6:
            _context3.p = 6;
            setIsPosting(false);
            setIsUploading(false);
            return _context3.f(6);
          case 7:
            return _context3.a(2);
        }
      }, _callee3, null, [[2, 5, 6, 7]]);
    }));
    return function handlePostComment() {
      return _ref3.apply(this, arguments);
    };
  }();
  var handleRemoveUploadedFile = function handleRemoveUploadedFile(indexToRemove) {
    setSelectedFiles(function (prevFiles) {
      return prevFiles.filter(function (_, index) {
        return index !== indexToRemove;
      });
    });
  };
  var formatDate = function formatDate(dateString) {
    var date = new Date(dateString);
    var today = new Date();
    var commentDate = new Date(dateString);
    today.setHours(0, 0, 0, 0);
    commentDate.setHours(0, 0, 0, 0);
    var diffTime = commentDate - today;
    var diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    var hours = new Date(dateString).getHours();
    var minutes = new Date(dateString).getMinutes();
    var ampm = hours >= 12 ? 'pm' : 'am';
    var formattedHours = hours % 12 || 12;
    var formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    var timeString = "".concat(formattedHours, ":").concat(formattedMinutes, " ").concat(ampm);
    if (diffDays === 0) {
      return {
        date: 'Today',
        time: timeString
      };
    } else if (diffDays === -1) {
      return {
        date: 'Yesterday',
        time: timeString
      };
    } else {
      var day = new Date(dateString).getDate();
      var month = new Date(dateString).getMonth() + 1;
      var year = new Date(dateString).getFullYear();
      var formattedDay = day < 10 ? '0' + day : day;
      var formattedMonth = month < 10 ? '0' + month : month;
      return {
        date: "".concat(formattedDay, "/").concat(formattedMonth, "/").concat(year),
        time: timeString
      };
    }
  };
  var groupedComments = comments.reduce(function (acc, comment) {
    if (!comment || _typeof(comment) !== 'object' || comment === null || !comment._id || !comment.createdAt) {
      return acc;
    }
    var _formatDate = formatDate(comment.createdAt),
      date = _formatDate.date,
      time = _formatDate.time;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(_objectSpread(_objectSpread({}, comment), {}, {
      formattedTime: time
    }));
    return acc;
  }, {});
  var dateGroups = Object.keys(groupedComments).sort(function (a, b) {
    return new Date(groupedComments[a][0].createdAt) - new Date(groupedComments[b][0].createdAt);
  }).map(function (date) {
    return {
      date: date,
      comments: groupedComments[date]
    };
  });
  var handleUploadComplete = function handleUploadComplete(uploadedFiles) {
    setSelectedFiles(uploadedFiles);
    console.log('Upload complete. Closing modal.');
    setShowUploadModal(false);
  };
  var handleUploadError = function handleUploadError(error) {
    console.error('Upload error:', error);
    if (onCommentError) {
      onCommentError(error);
    }
  };
  var handleOverallKeyPress = function handleOverallKeyPress(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!isPosting && !isUploading && (newComment.trim() || selectedFiles.length > 0)) {
        handlePostComment();
      }
    }
  };
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "powrbase-comments ".concat(className),
    style: _objectSpread(_objectSpread({}, style), {}, {
      border: 'none',
      borderRadius: '18px',
      padding: '20px',
      backgroundColor: '#ffffff',
      fontFamily: 'Roboto, sans-serif',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      maxHeight: style && style.maxHeight ? style.maxHeight : '650px',
      boxSizing: 'border-box'
    }),
    onKeyPress: handleOverallKeyPress
  }, /*#__PURE__*/_react["default"].createElement(_CommentList["default"], {
    comments: dateGroups,
    isLoading: isLoading,
    showTimestamp: showTimestamp,
    onImageClick: setSelectedImageUrl
  }), /*#__PURE__*/_react["default"].createElement(_CommentForm["default"], {
    newComment: newComment,
    setNewComment: setNewComment,
    handlePostComment: handlePostComment,
    isPosting: isPosting,
    isUploading: isUploading,
    selectedFiles: selectedFiles,
    setShowUploadModal: setShowUploadModal,
    handleRemoveUploadedFile: handleRemoveUploadedFile
  }), /*#__PURE__*/_react["default"].createElement(_UploadModal["default"], {
    showUploadModal: showUploadModal,
    setShowUploadModal: setShowUploadModal,
    projectId: projectId,
    onUploadComplete: handleUploadComplete,
    onUploadError: handleUploadError,
    isUploading: isUploading
  }), /*#__PURE__*/_react["default"].createElement(_ImageModal["default"], {
    selectedImageUrl: selectedImageUrl,
    onClose: function onClose() {
      return setSelectedImageUrl(null);
    }
  }));
};
PowrBaseComments.propTypes = {
  contentId: _propTypes["default"].string.isRequired,
  onCommentPosted: _propTypes["default"].func,
  onCommentError: _propTypes["default"].func,
  className: _propTypes["default"].string,
  style: _propTypes["default"].object,
  showUserAvatar: _propTypes["default"].bool,
  showTimestamp: _propTypes["default"].bool,
  maxComments: _propTypes["default"].number,
  projectId: _propTypes["default"].string.isRequired
};
var _default = exports["default"] = PowrBaseComments;