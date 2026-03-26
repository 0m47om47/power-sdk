"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
var _auth = require("../utils/auth");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t4 in e) "default" !== _t4 && {}.hasOwnProperty.call(e, _t4) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t4)) && (i.get || i.set) ? o(f, _t4, i) : f[_t4] = e[_t4]); return f; })(e, t); }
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
var PowrFormsAdmin = function PowrFormsAdmin(_ref) {
  var projectId = _ref.projectId,
    apiUrl = _ref.apiUrl,
    onFormAction = _ref.onFormAction,
    onRefresh = _ref.onRefresh;
  var _useState = (0, _react.useState)([]),
    _useState2 = _slicedToArray(_useState, 2),
    forms = _useState2[0],
    setForms = _useState2[1];
  var _useState3 = (0, _react.useState)(true),
    _useState4 = _slicedToArray(_useState3, 2),
    loading = _useState4[0],
    setLoading = _useState4[1];
  var _useState5 = (0, _react.useState)(''),
    _useState6 = _slicedToArray(_useState5, 2),
    error = _useState6[0],
    setError = _useState6[1];
  var _useState7 = (0, _react.useState)(false),
    _useState8 = _slicedToArray(_useState7, 2),
    showCreateModal = _useState8[0],
    setShowCreateModal = _useState8[1];
  var _useState9 = (0, _react.useState)(null),
    _useState0 = _slicedToArray(_useState9, 2),
    selectedFile = _useState0[0],
    setSelectedFile = _useState0[1];
  var _useState1 = (0, _react.useState)(false),
    _useState10 = _slicedToArray(_useState1, 2),
    isUploading = _useState10[0],
    setIsUploading = _useState10[1];
  var _useState11 = (0, _react.useState)(null),
    _useState12 = _slicedToArray(_useState11, 2),
    selectedForm = _useState12[0],
    setSelectedForm = _useState12[1];
  var _useState13 = (0, _react.useState)(false),
    _useState14 = _slicedToArray(_useState13, 2),
    showDetailModal = _useState14[0],
    setShowDetailModal = _useState14[1];
  var _useState15 = (0, _react.useState)('structure'),
    _useState16 = _slicedToArray(_useState15, 2),
    activeTab = _useState16[0],
    setActiveTab = _useState16[1];
  var _useState17 = (0, _react.useState)([]),
    _useState18 = _slicedToArray(_useState17, 2),
    formResponses = _useState18[0],
    setFormResponses = _useState18[1];
  var _useState19 = (0, _react.useState)(0),
    _useState20 = _slicedToArray(_useState19, 2),
    responseCount = _useState20[0],
    setResponseCount = _useState20[1];
  var _useState21 = (0, _react.useState)(false),
    _useState22 = _slicedToArray(_useState21, 2),
    loadingResponses = _useState22[0],
    setLoadingResponses = _useState22[1];
  var fetchForms = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var _yield$apiCall, data, ok, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.p = 0;
            setLoading(true);
            setError('');
            _context.n = 1;
            return (0, _auth.apiCall)(apiUrl, "/forms", projectId);
          case 1:
            _yield$apiCall = _context.v;
            data = _yield$apiCall.data;
            ok = _yield$apiCall.ok;
            if (ok) {
              _context.n = 2;
              break;
            }
            throw new Error('Failed to fetch forms');
          case 2:
            if (!(data.success && data.data)) {
              _context.n = 3;
              break;
            }
            setForms(data.data || []);
            _context.n = 4;
            break;
          case 3:
            throw new Error(data.message || 'Failed to load forms');
          case 4:
            _context.n = 6;
            break;
          case 5:
            _context.p = 5;
            _t = _context.v;
            setError(_t.message || 'Something went wrong');
            console.error('Error fetching forms:', _t);
            if (onFormAction) {
              onFormAction('error', 'Failed to load forms');
            }
          case 6:
            _context.p = 6;
            setLoading(false);
            return _context.f(6);
          case 7:
            return _context.a(2);
        }
      }, _callee, null, [[0, 5, 6, 7]]);
    }));
    return function fetchForms() {
      return _ref2.apply(this, arguments);
    };
  }();
  var fetchFormResponses = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(formName) {
      var _yield$apiCall2, data, ok, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            setLoadingResponses(true);
            _context2.p = 1;
            _context2.n = 2;
            return (0, _auth.apiCall)(apiUrl, "/getCount/".concat(formName), projectId);
          case 2:
            _yield$apiCall2 = _context2.v;
            data = _yield$apiCall2.data;
            ok = _yield$apiCall2.ok;
            if (!ok) {
              _context2.n = 3;
              break;
            }
            if (data.success) {
              setResponseCount(data.count || 0);
              setFormResponses(data.data || []);
            }
            _context2.n = 4;
            break;
          case 3:
            throw new Error('Failed to fetch responses');
          case 4:
            _context2.n = 6;
            break;
          case 5:
            _context2.p = 5;
            _t2 = _context2.v;
            console.error('Error fetching form responses:', _t2);
            setResponseCount(0);
            setFormResponses([]);
            if (onFormAction) {
              onFormAction('error', 'Failed to load form responses');
            }
          case 6:
            _context2.p = 6;
            setLoadingResponses(false);
            return _context2.f(6);
          case 7:
            return _context2.a(2);
        }
      }, _callee2, null, [[1, 5, 6, 7]]);
    }));
    return function fetchFormResponses(_x) {
      return _ref3.apply(this, arguments);
    };
  }();
  var createForm = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var formData, _yield$apiCall3, result, ok, errorMessage, _errorMessage, _t3;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            if (!(!projectId || !selectedFile)) {
              _context3.n = 1;
              break;
            }
            if (onFormAction) {
              onFormAction('error', 'Please select a JSON file to upload');
            }
            return _context3.a(2);
          case 1:
            setIsUploading(true);
            _context3.p = 2;
            formData = new FormData();
            formData.append('jsonFile', selectedFile);
            _context3.n = 3;
            return (0, _auth.apiCall)(apiUrl, "/forms/create-form", projectId, {
              method: 'POST',
              body: formData
            });
          case 3:
            _yield$apiCall3 = _context3.v;
            result = _yield$apiCall3.data;
            ok = _yield$apiCall3.ok;
            if (ok) {
              _context3.n = 4;
              break;
            }
            errorMessage = result.message || 'Failed to create form';
            throw new Error(errorMessage);
          case 4:
            if (onFormAction) {
              onFormAction('success', result.message || 'Form created successfully!');
            }
            setSelectedFile(null);
            setShowCreateModal(false);
            fetchForms();
            if (onRefresh) {
              onRefresh();
            }
            _context3.n = 6;
            break;
          case 5:
            _context3.p = 5;
            _t3 = _context3.v;
            console.error('Error creating form:', _t3);
            _errorMessage = _t3 instanceof Error ? _t3.message : 'Failed to create form';
            if (onFormAction) {
              onFormAction('error', _errorMessage);
            }
            setSelectedFile(null);
            setShowCreateModal(false);
          case 6:
            _context3.p = 6;
            setIsUploading(false);
            return _context3.f(6);
          case 7:
            return _context3.a(2);
        }
      }, _callee3, null, [[2, 5, 6, 7]]);
    }));
    return function createForm() {
      return _ref4.apply(this, arguments);
    };
  }();
  var handleFileChange = function handleFileChange(e) {
    var _e$target$files;
    var file = (_e$target$files = e.target.files) === null || _e$target$files === void 0 ? void 0 : _e$target$files[0];
    if (file && file.type === 'application/json') {
      setSelectedFile(file);
    } else {
      if (onFormAction) {
        onFormAction('error', 'Please select a valid JSON file');
      }
    }
  };
  var handleViewForm = function handleViewForm(form) {
    setSelectedForm(form);
    setActiveTab('structure');
    setShowDetailModal(true);
    fetchFormResponses(form.formName);
  };
  (0, _react.useEffect)(function () {
    fetchForms();
  }, [projectId, apiUrl]);
  if (loading) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex items-center justify-center h-64"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full"
    }));
  }
  if (error) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-center py-8 text-red-500"
    }, /*#__PURE__*/_react["default"].createElement("p", null, error));
  }
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-6"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("h1", {
    className: "text-2xl font-bold text-gray-900"
  }, "Forms Management"), /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-gray-600 mt-1"
  }, "Create and manage your dynamic forms")), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      return setShowCreateModal(true);
    },
    className: "bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
  }, /*#__PURE__*/_react["default"].createElement("svg", {
    className: "h-4 w-4",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/_react["default"].createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M12 4v16m8-8H4"
  })), "Create Form")), /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white rounded-lg shadow"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "px-6 py-4 border-b border-gray-200"
  }, /*#__PURE__*/_react["default"].createElement("h3", {
    className: "text-lg font-semibold text-gray-900"
  }, "Your Forms")), /*#__PURE__*/_react["default"].createElement("div", {
    className: "p-6"
  }, forms.length === 0 ? /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-center py-8 text-gray-500"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "h-12 w-12 mx-auto mb-4 text-gray-300"
  }, /*#__PURE__*/_react["default"].createElement("svg", {
    fill: "currentColor",
    viewBox: "0 0 20 20"
  }, /*#__PURE__*/_react["default"].createElement("path", {
    fillRule: "evenodd",
    d: "M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm3 2h6v4H7V6zm8 8H5v-2h10v2z",
    clipRule: "evenodd"
  }))), /*#__PURE__*/_react["default"].createElement("p", null, "No forms created yet"), /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-sm"
  }, "Create your first form to get started")) : /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-4"
  }, forms.map(function (form) {
    var _form$fields;
    return /*#__PURE__*/_react["default"].createElement("div", {
      key: form._id,
      className: "flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer",
      onClick: function onClick() {
        return handleViewForm(form);
      }
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex-1"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex items-center space-x-3"
    }, /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("p", {
      className: "text-sm font-medium text-gray-900"
    }, form.formTitle), /*#__PURE__*/_react["default"].createElement("p", {
      className: "text-xs text-gray-400"
    }, "ID: ", form.formId), /*#__PURE__*/_react["default"].createElement("p", {
      className: "text-xs text-gray-400"
    }, "Name: ", form.formName)))), /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-sm text-gray-500"
    }, ((_form$fields = form.fields) === null || _form$fields === void 0 ? void 0 : _form$fields.length) || 0, " fields"));
  })))), showCreateModal && /*#__PURE__*/_react["default"].createElement("div", {
    className: "fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg"
  }, /*#__PURE__*/_react["default"].createElement("h2", {
    className: "text-xl font-bold text-gray-800 mb-6"
  }, "Create New Form"), /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    htmlFor: "jsonFile",
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "JSON Form Schema *"), /*#__PURE__*/_react["default"].createElement("input", {
    id: "jsonFile",
    name: "jsonFile",
    type: "file",
    accept: ".json",
    onChange: handleFileChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
  }), /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-xs text-gray-500 mt-1"
  }, "Upload a JSON file containing your form schema"))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-end gap-4 mt-6"
  }, /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      return setShowCreateModal(false);
    },
    className: "bg-gray-300 text-gray-700 hover:bg-gray-400 px-4 py-2 rounded-md"
  }, "Cancel"), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: createForm,
    disabled: isUploading || !selectedFile,
    className: "bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-md disabled:opacity-50"
  }, isUploading ? /*#__PURE__*/_react["default"].createElement("div", {
    className: "animate-spin h-5 w-5 mx-auto border-2 border-white border-t-transparent rounded-full"
  }) : 'Create Form')))), showDetailModal && selectedForm && /*#__PURE__*/_react["default"].createElement("div", {
    className: "fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white rounded-2xl shadow-xl p-8 w-full max-w-4xl max-h-[90vh] overflow-y-auto"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center justify-between mb-6"
  }, /*#__PURE__*/_react["default"].createElement("h2", {
    className: "text-xl font-bold text-gray-800"
  }, selectedForm.formTitle), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      return setShowDetailModal(false);
    },
    className: "text-gray-400 hover:text-gray-600"
  }, /*#__PURE__*/_react["default"].createElement("svg", {
    className: "h-6 w-6",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/_react["default"].createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M6 18L18 6M6 6l12 12"
  })))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-4"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex space-x-4 border-b border-gray-200"
  }, /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      return setActiveTab('structure');
    },
    className: "py-2 px-4 ".concat(activeTab === 'structure' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500')
  }, "Form Structure"), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      return setActiveTab('responses');
    },
    className: "py-2 px-4 ".concat(activeTab === 'responses' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500')
  }, "Responses (", responseCount, ")"))), activeTab === 'structure' && /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "grid grid-cols-2 gap-4 text-sm"
  }, /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("p", {
    className: "font-medium text-gray-700"
  }, "Form ID:"), /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-gray-900"
  }, selectedForm.formId)), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("p", {
    className: "font-medium text-gray-700"
  }, "Form Name:"), /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-gray-900"
  }, selectedForm.formName))), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("p", {
    className: "font-medium text-gray-700 mb-2"
  }, "Form Fields:"), /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-gray-50 p-4 rounded-lg"
  }, /*#__PURE__*/_react["default"].createElement("pre", {
    className: "text-sm overflow-x-auto"
  }, JSON.stringify(selectedForm.fields, null, 2))))), activeTab === 'responses' && /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-4"
  }, loadingResponses ? /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center justify-center h-32"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "animate-spin h-6 w-6 border-4 border-blue-600 border-t-transparent rounded-full"
  })) : formResponses.length === 0 ? /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-center py-8 text-gray-500"
  }, /*#__PURE__*/_react["default"].createElement("p", null, "No responses yet"), /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-sm"
  }, "Share your form to start collecting responses")) : /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-4"
  }, formResponses.map(function (response, index) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      key: index,
      className: "border rounded-lg p-4"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-sm text-gray-500 mb-2"
    }, "Response #", index + 1), /*#__PURE__*/_react["default"].createElement("pre", {
      className: "text-sm bg-gray-50 p-3 rounded overflow-x-auto"
    }, JSON.stringify(response, null, 2)));
  }))))));
};
var _default = exports["default"] = PowrFormsAdmin;