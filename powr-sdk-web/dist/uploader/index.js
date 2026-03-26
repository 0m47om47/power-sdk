"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _auth = require("../utils/auth");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t3 in e) "default" !== _t3 && {}.hasOwnProperty.call(e, _t3) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t3)) && (i.get || i.set) ? o(f, _t3, i) : f[_t3] = e[_t3]); return f; })(e, t); }
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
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
var getFileIcon = function getFileIcon(mimeType) {
  if (mimeType.startsWith('image/')) return '🖼️';
  if (mimeType.startsWith('video/')) return '🎥';
  if (mimeType.startsWith('audio/')) return '🎵';
  if (mimeType.includes('pdf')) return '📄';
  if (mimeType.includes('word') || mimeType.includes('document')) return '📝';
  if (mimeType.includes('excel') || mimeType.includes('spreadsheet')) return '📊';
  if (mimeType.includes('presentation') || mimeType.includes('powerpoint')) return '📑';
  if (mimeType.includes('zip') || mimeType.includes('compressed')) return '📦';
  if (mimeType.includes('text')) return '📃';
  return '📎';
};
var PowrBaseUploader = function PowrBaseUploader(_ref) {
  var apiUrl = _ref.apiUrl,
    projectId = _ref.projectId,
    onUploadComplete = _ref.onUploadComplete,
    onUploadError = _ref.onUploadError,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$style = _ref.style,
    style = _ref$style === void 0 ? {} : _ref$style,
    _ref$maxFiles = _ref.maxFiles,
    maxFiles = _ref$maxFiles === void 0 ? 10 : _ref$maxFiles,
    _ref$acceptedFileType = _ref.acceptedFileTypes,
    acceptedFileTypes = _ref$acceptedFileType === void 0 ? '*' : _ref$acceptedFileType,
    _ref$showPreview = _ref.showPreview,
    showPreview = _ref$showPreview === void 0 ? true : _ref$showPreview,
    _ref$showProgress = _ref.showProgress,
    showProgress = _ref$showProgress === void 0 ? true : _ref$showProgress;
  var _useState = (0, _react.useState)([]),
    _useState2 = _slicedToArray(_useState, 2),
    files = _useState2[0],
    setFiles = _useState2[1];
  var _useState3 = (0, _react.useState)(false),
    _useState4 = _slicedToArray(_useState3, 2),
    isUploading = _useState4[0],
    setIsUploading = _useState4[1];
  var _useState5 = (0, _react.useState)(0),
    _useState6 = _slicedToArray(_useState5, 2),
    uploadProgress = _useState6[0],
    setUploadProgress = _useState6[1];
  var fileInputRef = (0, _react.useRef)(null);
  var uploadFile = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(file) {
      var formData, _yield$apiCall, data, ok, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            formData = new FormData();
            formData.append('file', file);
            _context.p = 1;
            _context.n = 2;
            return (0, _auth.apiCall)(apiUrl, "/files", projectId, {
              method: 'POST',
              body: formData
            });
          case 2:
            _yield$apiCall = _context.v;
            data = _yield$apiCall.data;
            ok = _yield$apiCall.ok;
            if (ok) {
              _context.n = 3;
              break;
            }
            throw new Error('Upload failed');
          case 3:
            return _context.a(2, data);
          case 4:
            _context.p = 4;
            _t = _context.v;
            console.error('Error uploading file:', _t);
            throw _t;
          case 5:
            return _context.a(2);
        }
      }, _callee, null, [[1, 4]]);
    }));
    return function uploadFile(_x) {
      return _ref2.apply(this, arguments);
    };
  }();
  var handleFileUpload = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(filesList) {
      var uploadedFiles, totalFiles, completedFiles, placeholderFiles, _loop, i, updatedFiles, _t2;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            if (!(!filesList || isUploading)) {
              _context3.n = 1;
              break;
            }
            return _context3.a(2);
          case 1:
            setIsUploading(true);
            setUploadProgress(0);
            _context3.p = 2;
            uploadedFiles = [];
            totalFiles = filesList.length;
            completedFiles = 0; // Add placeholder files first
            placeholderFiles = Array.from(filesList).map(function (file) {
              return {
                url: URL.createObjectURL(file),
                name: file.name,
                type: file.type,
                size: file.size,
                isUploading: true
              };
            });
            setFiles(function (prev) {
              return [].concat(_toConsumableArray(prev), _toConsumableArray(placeholderFiles));
            });
            _loop = /*#__PURE__*/_regenerator().m(function _loop(i) {
              var file, data, uploadedFile;
              return _regenerator().w(function (_context2) {
                while (1) switch (_context2.n) {
                  case 0:
                    file = filesList[i];
                    _context2.n = 1;
                    return uploadFile(file);
                  case 1:
                    data = _context2.v;
                    uploadedFile = {
                      url: data.url,
                      name: data.originalname || file.name,
                      type: data.mimetype || file.type,
                      size: data.size || file.size,
                      isUploading: false
                    }; // Replace the placeholder with the actual file
                    setFiles(function (prev) {
                      return prev.map(function (f, index) {
                        return index === prev.length - filesList.length + i ? uploadedFile : f;
                      });
                    });
                    uploadedFiles.push(uploadedFile);
                    completedFiles++;
                    setUploadProgress(completedFiles / totalFiles * 100);
                  case 2:
                    return _context2.a(2);
                }
              }, _loop);
            });
            i = 0;
          case 3:
            if (!(i < filesList.length)) {
              _context3.n = 5;
              break;
            }
            return _context3.d(_regeneratorValues(_loop(i)), 4);
          case 4:
            i++;
            _context3.n = 3;
            break;
          case 5:
            updatedFiles = [].concat(_toConsumableArray(files.filter(function (f) {
              return !f.isUploading;
            })), uploadedFiles);
            setFiles(updatedFiles);
            onUploadComplete === null || onUploadComplete === void 0 || onUploadComplete(updatedFiles);
            _context3.n = 7;
            break;
          case 6:
            _context3.p = 6;
            _t2 = _context3.v;
            console.error('Error uploading files:', _t2);
            onUploadError === null || onUploadError === void 0 || onUploadError(_t2);

            // Remove failed uploads
            setFiles(function (prev) {
              return prev.filter(function (f) {
                return !f.isUploading;
              });
            });
          case 7:
            _context3.p = 7;
            setIsUploading(false);
            setTimeout(function () {
              return setUploadProgress(0);
            }, 1000);
            return _context3.f(7);
          case 8:
            return _context3.a(2);
        }
      }, _callee2, null, [[2, 6, 7, 8]]);
    }));
    return function handleFileUpload(_x2) {
      return _ref3.apply(this, arguments);
    };
  }();
  var handleDrop = function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    handleFileUpload(e.dataTransfer.files);
  };
  var handleDragOver = function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
  };
  var handleRemoveFile = function handleRemoveFile(fileIndex) {
    setFiles(function (prev) {
      return prev.filter(function (_, index) {
        return index !== fileIndex;
      });
    });
  };
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: className,
    style: style
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "border-2 border-dashed rounded-lg ".concat(files.length ? 'p-4' : 'p-6', " hover:border-primary transition-colors"),
    onDrop: handleDrop,
    onDragOver: handleDragOver
  }, files.length > 0 ? /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-xs text-muted-foreground text-center pb-4 border-b border-border/50"
  }, "Drag and drop files anywhere in this area, or click the plus button to add files"), /*#__PURE__*/_react["default"].createElement("div", {
    className: "grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2"
  }, files.map(function (file, index) {
    var isImage = file.type.startsWith('image/');
    var fileIcon = getFileIcon(file.type);
    return /*#__PURE__*/_react["default"].createElement("div", {
      key: index,
      className: "group relative aspect-square bg-muted/50 rounded-md overflow-hidden border border-border hover:border-primary transition-colors"
    }, isImage && showPreview ? /*#__PURE__*/_react["default"].createElement(_react["default"].Fragment, null, /*#__PURE__*/_react["default"].createElement("img", {
      src: file.url,
      alt: file.name,
      className: "w-full h-full object-cover ".concat(file.isUploading ? 'opacity-50' : '')
    }), file.isUploading && /*#__PURE__*/_react["default"].createElement("div", {
      className: "absolute inset-0 flex items-center justify-center bg-background/20"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"
    }))) : /*#__PURE__*/_react["default"].createElement("div", {
      className: "w-full h-full flex flex-col items-center justify-center p-2"
    }, file.isUploading ? /*#__PURE__*/_react["default"].createElement("div", {
      className: "animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"
    }) : /*#__PURE__*/_react["default"].createElement(_react["default"].Fragment, null, /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-2xl text-muted-foreground mb-1"
    }, fileIcon), /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-[10px] text-muted-foreground text-center truncate w-full"
    }, file.name))), !file.isUploading && /*#__PURE__*/_react["default"].createElement("div", {
      className: "absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2"
    }, /*#__PURE__*/_react["default"].createElement("a", {
      href: file.url,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "text-white hover:text-primary-foreground p-1.5 rounded-full hover:bg-primary/20 transition-colors",
      onClick: function onClick(e) {
        return e.stopPropagation();
      }
    }, /*#__PURE__*/_react["default"].createElement("svg", {
      className: "w-4 h-4",
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/_react["default"].createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: 2,
      d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    }), /*#__PURE__*/_react["default"].createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: 2,
      d: "M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
    }))), /*#__PURE__*/_react["default"].createElement("button", {
      className: "text-white hover:text-destructive p-1.5 rounded-full hover:bg-destructive/20 transition-colors",
      onClick: function onClick(e) {
        e.stopPropagation();
        handleRemoveFile(index);
      }
    }, /*#__PURE__*/_react["default"].createElement("svg", {
      className: "w-4 h-4",
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/_react["default"].createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: 2,
      d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
    })))));
  }), files.length < maxFiles && /*#__PURE__*/_react["default"].createElement("div", {
    className: "aspect-square bg-muted/30 rounded-md border-2 border-dashed border-border hover:border-primary transition-colors cursor-pointer flex flex-col items-center justify-center p-2",
    onClick: function onClick() {
      var _fileInputRef$current;
      return (_fileInputRef$current = fileInputRef.current) === null || _fileInputRef$current === void 0 ? void 0 : _fileInputRef$current.click();
    }
  }, /*#__PURE__*/_react["default"].createElement("input", {
    type: "file",
    ref: fileInputRef,
    className: "hidden",
    multiple: true,
    accept: acceptedFileTypes,
    onChange: function onChange(e) {
      return handleFileUpload(e.target.files);
    }
  }), /*#__PURE__*/_react["default"].createElement("svg", {
    className: "w-6 h-6 text-muted-foreground mb-1",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/_react["default"].createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M12 4v16m8-8H4"
  })), /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-[10px] text-muted-foreground text-center"
  }, "Add Files")))) : /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-center cursor-pointer",
    onClick: function onClick() {
      var _fileInputRef$current2;
      return (_fileInputRef$current2 = fileInputRef.current) === null || _fileInputRef$current2 === void 0 ? void 0 : _fileInputRef$current2.click();
    }
  }, /*#__PURE__*/_react["default"].createElement("input", {
    type: "file",
    ref: fileInputRef,
    className: "hidden",
    multiple: true,
    accept: acceptedFileTypes,
    onChange: function onChange(e) {
      return handleFileUpload(e.target.files);
    }
  }), /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center justify-center"
  }, /*#__PURE__*/_react["default"].createElement("svg", {
    className: "w-8 h-8 text-muted-foreground",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/_react["default"].createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
  }))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-sm text-muted-foreground"
  }, "Drag and drop files here, or click to select files")))), showProgress && isUploading && /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-2 mt-4"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center justify-end text-xs text-muted-foreground"
  }, /*#__PURE__*/_react["default"].createElement("span", null, Math.round(uploadProgress), "%")), /*#__PURE__*/_react["default"].createElement("div", {
    className: "w-full bg-muted rounded-full h-1.5"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-primary h-1.5 rounded-full transition-all duration-300",
    style: {
      width: "".concat(uploadProgress, "%")
    }
  }))));
};
PowrBaseUploader.propTypes = {
  projectId: _propTypes["default"].string.isRequired,
  onUploadComplete: _propTypes["default"].func,
  onUploadError: _propTypes["default"].func,
  className: _propTypes["default"].string,
  style: _propTypes["default"].object,
  maxFiles: _propTypes["default"].number,
  acceptedFileTypes: _propTypes["default"].string,
  showPreview: _propTypes["default"].bool,
  showProgress: _propTypes["default"].bool
};
var _default = exports["default"] = PowrBaseUploader;