"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactFilepond = require("react-filepond");
var _filepond = require("filepond");
var _reactToastify = require("react-toastify");
var _auth = require("../utils/auth");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t4 in e) "default" !== _t4 && {}.hasOwnProperty.call(e, _t4) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t4)) && (i.get || i.set) ? o(f, _t4, i) : f[_t4] = e[_t4]); return f; })(e, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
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
var PowrBaseSlidesAdmin = function PowrBaseSlidesAdmin(_ref) {
  var _banners$slides;
  var projectId = _ref.projectId,
    apiUrl = _ref.apiUrl,
    onSlideAction = _ref.onSlideAction,
    onRefresh = _ref.onRefresh;
  var _useState = (0, _react.useState)([]),
    _useState2 = _slicedToArray(_useState, 2),
    files = _useState2[0],
    setFiles = _useState2[1];
  var _useState3 = (0, _react.useState)(true),
    _useState4 = _slicedToArray(_useState3, 2),
    loading = _useState4[0],
    setLoading = _useState4[1];
  var _useState5 = (0, _react.useState)(null),
    _useState6 = _slicedToArray(_useState5, 2),
    banners = _useState6[0],
    setBanners = _useState6[1];
  var _useState7 = (0, _react.useState)(null),
    _useState8 = _slicedToArray(_useState7, 2),
    error = _useState8[0],
    setError = _useState8[1];
  var _useState9 = (0, _react.useState)(false),
    _useState0 = _slicedToArray(_useState9, 2),
    showModal = _useState0[0],
    setShowModal = _useState0[1];
  var _useState1 = (0, _react.useState)(false),
    _useState10 = _slicedToArray(_useState1, 2),
    isSubmitting = _useState10[0],
    setIsSubmitting = _useState10[1];
  var _useState11 = (0, _react.useState)([]),
    _useState12 = _slicedToArray(_useState11, 2),
    images = _useState12[0],
    setImages = _useState12[1];
  var _useState13 = (0, _react.useState)(false),
    _useState14 = _slicedToArray(_useState13, 2),
    isOpen = _useState14[0],
    setIsOpen = _useState14[1];
  var _useState15 = (0, _react.useState)(false),
    _useState16 = _slicedToArray(_useState15, 2),
    loadingGCS = _useState16[0],
    setLoadingGCS = _useState16[1];
  var _useState17 = (0, _react.useState)(null),
    _useState18 = _slicedToArray(_useState17, 2),
    selectedImageurl = _useState18[0],
    setSelectedImageurl = _useState18[1];
  var _useState19 = (0, _react.useState)({
      tag: '',
      title: '',
      description: '',
      city: '',
      expiry: ''
    }),
    _useState20 = _slicedToArray(_useState19, 2),
    formData = _useState20[0],
    setFormData = _useState20[1];
  var fetchBanners = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(projectId) {
      var _yield$apiCall, bannerInfo, ok, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.p = 0;
            _context.n = 1;
            return (0, _auth.apiCall)(apiUrl, "/slides", projectId, {
              method: 'POST',
              body: {
                projectId: projectId
              }
            });
          case 1:
            _yield$apiCall = _context.v;
            bannerInfo = _yield$apiCall.data;
            ok = _yield$apiCall.ok;
            if (ok) {
              _context.n = 2;
              break;
            }
            throw new Error('Failed to fetch banners');
          case 2:
            setBanners(bannerInfo);
            _context.n = 4;
            break;
          case 3:
            _context.p = 3;
            _t = _context.v;
            setError(_t instanceof Error ? _t.message : 'Failed to load banners');
          case 4:
            _context.p = 4;
            setLoading(false);
            return _context.f(4);
          case 5:
            return _context.a(2);
        }
      }, _callee, null, [[0, 3, 4, 5]]);
    }));
    return function fetchBanners(_x) {
      return _ref2.apply(this, arguments);
    };
  }();
  (0, _react.useEffect)(function () {
    fetchBanners(projectId);
  }, []);
  (0, _react.useEffect)(function () {
    if (selectedImageurl) {
      setFormData(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          url: selectedImageurl
        });
      });
      setShowModal(true);
    }
  }, [selectedImageurl]);
  var handleFileUpload = function handleFileUpload(response) {
    var jsonResponse = JSON.parse(response);
    var success = jsonResponse.results.find(function (result) {
      return result.status === 'success';
    });
    if (success) {
      setFormData(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          url: success.url
        });
      });
      setShowModal(true);
    }
  };
  var handleInputChange = function handleInputChange(e) {
    var _e$target = e.target,
      name = _e$target.name,
      value = _e$target.value;
    setFormData(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, name, value));
    });
  };
  var handleSubmit = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var _yield$apiCall2, data, ok, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            setIsSubmitting(true);
            _context2.p = 1;
            _context2.n = 2;
            return (0, _auth.apiCall)(apiUrl, "/slides/add", projectId, {
              method: 'POST',
              body: _objectSpread({}, formData)
            });
          case 2:
            _yield$apiCall2 = _context2.v;
            data = _yield$apiCall2.data;
            ok = _yield$apiCall2.ok;
            if (ok) {
              _context2.n = 3;
              break;
            }
            throw new Error('Failed to save slide');
          case 3:
            _context2.n = 4;
            return fetchBanners(projectId);
          case 4:
            if (onSlideAction) {
              onSlideAction('success', 'New slide has been added!');
            } else {
              _reactToastify.toast.success('New slide has been added!');
            }
            setFiles([]);
            setFormData({
              tag: '',
              title: '',
              city: '',
              description: '',
              expiry: ''
            });
            _context2.n = 6;
            break;
          case 5:
            _context2.p = 5;
            _t2 = _context2.v;
            console.error(_t2, 'error');
            if (onSlideAction) {
              onSlideAction('error', 'Failed to add slide!');
            } else {
              _reactToastify.toast.error('Failed to add slide!');
            }
          case 6:
            _context2.p = 6;
            setIsSubmitting(false);
            setShowModal(false);
            return _context2.f(6);
          case 7:
            return _context2.a(2);
        }
      }, _callee2, null, [[1, 5, 6, 7]]);
    }));
    return function handleSubmit() {
      return _ref3.apply(this, arguments);
    };
  }();
  var handlegcs = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var response, data, _t3;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            setLoadingGCS(true);
            _context3.p = 1;
            _context3.n = 2;
            return fetch('/api/getimage');
          case 2:
            response = _context3.v;
            _context3.n = 3;
            return response.json();
          case 3:
            data = _context3.v;
            setImages(data.images);
            setIsOpen(true);
            _context3.n = 5;
            break;
          case 4:
            _context3.p = 4;
            _t3 = _context3.v;
            console.error('Error fetching images:', _t3);
          case 5:
            _context3.p = 5;
            setLoadingGCS(false);
            return _context3.f(5);
          case 6:
            return _context3.a(2);
        }
      }, _callee3, null, [[1, 4, 5, 6]]);
    }));
    return function handlegcs() {
      return _ref4.apply(this, arguments);
    };
  }();
  if (loading) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex items-center justify-center h-64"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"
    }));
  }
  if (error) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-center text-red-600 p-4"
    }, "Error: ", error);
  }
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "max-w-full"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center justify-between mb-6"
  }, /*#__PURE__*/_react["default"].createElement(_reactToastify.ToastContainer, null), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex-1"
  }, /*#__PURE__*/_react["default"].createElement(_reactFilepond.FilePond, {
    allowMultiple: false,
    credits: false,
    className: "text-sm",
    labelIdle: "Drag & Drop your files or <span class=\"filepond--label-action\">Browse</span>",
    server: {
      process: {
        url: '/api/upload',
        onload: function onload(response) {
          handleFileUpload(response);
          return 'loaded';
        },
        ondata: function ondata(formData) {
          formData.append('projectId', projectId);
          return formData;
        },
        onerror: function onerror(response) {
          var data = JSON.parse(response);
          setError('Failed to upload file');
          return (data === null || data === void 0 ? void 0 : data.message) || 'Upload failed';
        }
      }
    },
    files: files,
    onupdatefiles: function onupdatefiles(fileItems) {
      setFiles(fileItems.map(function (fileItem) {
        return fileItem.file;
      }));
    }
  })), /*#__PURE__*/_react["default"].createElement("div", {
    className: "ml-4"
  }, /*#__PURE__*/_react["default"].createElement("button", {
    onClick: handlegcs,
    disabled: loadingGCS,
    className: "bg-orange-700 text-white px-6 py-6 mb-4 rounded-lg shadow-lg hover:bg-orange-500 focus:outline-none transition-all duration-200 flex items-center justify-center ".concat(loadingGCS ? 'opacity-75 cursor-not-allowed' : '')
  }, loadingGCS ? /*#__PURE__*/_react["default"].createElement("div", {
    className: "animate-spin rounded-full h-5 w-5 border-b-2 border-white"
  }) : 'GCS'))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "font-sans"
  }, /*#__PURE__*/_react["default"].createElement("table", {
    className: "min-w-full border border-gray-200 shadow-lg rounded-lg overflow-hidden"
  }, /*#__PURE__*/_react["default"].createElement("thead", {
    className: "bg-orange-700 text-white"
  }, /*#__PURE__*/_react["default"].createElement("tr", null, /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-4 py-2 text-left"
  }, "Tag"), /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-4 py-2 text-left"
  }, "Image"), /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-4 py-2 text-left"
  }, "Title"), /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-4 py-2 text-left"
  }, "City"), /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-4 py-2 text-left"
  }, "Description"), /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-4 py-2 text-left"
  }, "CreatedAt"), /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-4 py-2 text-left"
  }, "Expiry"))), /*#__PURE__*/_react["default"].createElement("tbody", null, banners === null || banners === void 0 || (_banners$slides = banners.slides) === null || _banners$slides === void 0 ? void 0 : _banners$slides.map(function (item, index) {
    return /*#__PURE__*/_react["default"].createElement("tr", {
      key: item._id,
      className: "border-b cursor-pointer ".concat(index % 2 === 0 ? 'bg-gray-100' : 'bg-white')
    }, /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-4 py-2"
    }, item.tag || item.title), /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-4 py-2"
    }, /*#__PURE__*/_react["default"].createElement("img", {
      src: item.url,
      alt: item.title,
      className: "max-w-24 max-h-24 w-auto h-auto rounded-md shadow-md object-contain"
    })), /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-4 py-2 font-medium"
    }, item.title), /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-4 py-2"
    }, item.city), /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-4 py-2"
    }, item.description), /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-4 py-2"
    }, item.createdAt), /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-4 py-2"
    }, item.expiry));
  })))), showModal && /*#__PURE__*/_react["default"].createElement("div", {
    className: "fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg"
  }, /*#__PURE__*/_react["default"].createElement("h2", {
    className: "text-xl font-bold text-gray-800 mb-6"
  }, "Add Slide Details"), /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "text-sm text-gray-700"
  }, "Tag"), /*#__PURE__*/_react["default"].createElement("input", {
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500",
    name: "tag",
    value: formData.tag || '',
    onChange: handleInputChange,
    placeholder: "Tag"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "text-sm text-gray-700"
  }, "Title"), /*#__PURE__*/_react["default"].createElement("input", {
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500",
    name: "title",
    value: formData.title || '',
    onChange: handleInputChange,
    placeholder: "Title"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "text-sm text-gray-700"
  }, "City"), /*#__PURE__*/_react["default"].createElement("input", {
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500",
    name: "city",
    value: formData.city || '',
    onChange: handleInputChange,
    placeholder: "City"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "text-sm text-gray-700"
  }, "Description"), /*#__PURE__*/_react["default"].createElement("input", {
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500",
    name: "description",
    value: formData.description || '',
    onChange: handleInputChange,
    placeholder: "Description"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "text-sm text-gray-700"
  }, "Expiry Date"), /*#__PURE__*/_react["default"].createElement("input", {
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500",
    name: "expiry",
    value: formData.expiry || '',
    onChange: handleInputChange,
    placeholder: "Expiry Date",
    type: "date"
  }))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-end gap-4 mt-6"
  }, /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      return setShowModal(false);
    },
    className: "px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
  }, "Cancel"), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: handleSubmit,
    disabled: isSubmitting,
    className: "px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors disabled:opacity-50"
  }, isSubmitting ? /*#__PURE__*/_react["default"].createElement("div", {
    className: "animate-spin rounded-full h-5 w-5 border-b-2 border-white"
  }) : 'Submit')))));
};
var _default = exports["default"] = PowrBaseSlidesAdmin;