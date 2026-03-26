"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactHookForm = require("react-hook-form");
var _axios = _interopRequireDefault(require("axios"));
var _config = require("../config");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t3 in e) "default" !== _t3 && {}.hasOwnProperty.call(e, _t3) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t3)) && (i.get || i.set) ? o(f, _t3, i) : f[_t3] = e[_t3]); return f; })(e, t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
var PowrForm = function PowrForm(_ref) {
  var formName = _ref.formName,
    projectId = _ref.projectId,
    _ref$apiUrl = _ref.apiUrl,
    apiUrl = _ref$apiUrl === void 0 ? _config.DEFAULT_API_URL : _ref$apiUrl,
    onSubmitSuccess = _ref.onSubmitSuccess,
    onSubmitError = _ref.onSubmitError,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? "" : _ref$className,
    _ref$theme = _ref.theme,
    theme = _ref$theme === void 0 ? "purple" : _ref$theme;
  var _useState = (0, _react.useState)(null),
    _useState2 = _slicedToArray(_useState, 2),
    uploadedFileUrl = _useState2[0],
    setUploadedFileUrl = _useState2[1];
  var _useState3 = (0, _react.useState)(false),
    _useState4 = _slicedToArray(_useState3, 2),
    hasSubmitted = _useState4[0],
    setHasSubmitted = _useState4[1];
  var _useState5 = (0, _react.useState)(null),
    _useState6 = _slicedToArray(_useState5, 2),
    formSchema = _useState6[0],
    setFormSchema = _useState6[1];
  var _useState7 = (0, _react.useState)(true),
    _useState8 = _slicedToArray(_useState7, 2),
    isLoading = _useState8[0],
    setIsLoading = _useState8[1];
  var _useState9 = (0, _react.useState)(null),
    _useState0 = _slicedToArray(_useState9, 2),
    error = _useState0[0],
    setError = _useState0[1];
  var _useState1 = (0, _react.useState)(null),
    _useState10 = _slicedToArray(_useState1, 2),
    successMessage = _useState10[0],
    setSuccessMessage = _useState10[1];
  var _useState11 = (0, _react.useState)(null),
    _useState12 = _slicedToArray(_useState11, 2),
    submitError = _useState12[0],
    setSubmitError = _useState12[1];
  var submissionId = Math.random().toString(36).substring(2, 10);
  (0, _react.useEffect)(function () {
    var fetchFormSchema = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var response, apiResponse, formData, _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              if (!(!formName || !projectId)) {
                _context.n = 1;
                break;
              }
              setError('Form name and project ID are required');
              setIsLoading(false);
              return _context.a(2);
            case 1:
              _context.p = 1;
              _context.n = 2;
              return _axios["default"].get("".concat(apiUrl, "/forms/").concat(formName, "?projectId=").concat(projectId));
            case 2:
              response = _context.v;
              apiResponse = response.data;
              formData = apiResponse === null || apiResponse === void 0 ? void 0 : apiResponse.data;
              setFormSchema(formData);
              _context.n = 4;
              break;
            case 3:
              _context.p = 3;
              _t = _context.v;
              setError(_t instanceof Error ? _t.message : 'An error occurred');
            case 4:
              _context.p = 4;
              setIsLoading(false);
              return _context.f(4);
            case 5:
              return _context.a(2);
          }
        }, _callee, null, [[1, 3, 4, 5]]);
      }));
      return function fetchFormSchema() {
        return _ref2.apply(this, arguments);
      };
    }();
    fetchFormSchema();
  }, [formName, projectId, apiUrl]);
  var _useForm = (0, _reactHookForm.useForm)({
      mode: 'onChange'
    }),
    register = _useForm.register,
    handleSubmit = _useForm.handleSubmit,
    errors = _useForm.formState.errors;
  var onSubmit = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(data) {
      var finalData, response, resData, errorMsg, _errorMsg, _error$response, _errorMsg2, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            setHasSubmitted(true);
            setSubmitError(null);
            setSuccessMessage(null);
            finalData = _objectSpread(_objectSpread({}, data), {}, {
              paymentProofUrls: uploadedFileUrl ? [uploadedFileUrl] : [],
              id: submissionId,
              formTitle: formSchema === null || formSchema === void 0 ? void 0 : formSchema.formTitle,
              formName: formSchema === null || formSchema === void 0 ? void 0 : formSchema.formName
            });
            _context2.p = 1;
            _context2.n = 2;
            return _axios["default"].post("".concat(apiUrl, "/forms/studentform?projectId=").concat(projectId), finalData);
          case 2:
            response = _context2.v;
            resData = response.data;
            if (resData && resData.existingFormId) {
              errorMsg = "You have already submitted this form. Only one submission per form type is allowed.";
              setSubmitError(errorMsg);
              if (onSubmitError) onSubmitError(errorMsg);
            } else if (response.status === 200 || response.status === 201) {
              setSuccessMessage("Form submitted successfully!");
              if (onSubmitSuccess) onSubmitSuccess(resData);
            } else {
              _errorMsg = "Submission failed. Please try again.";
              setSubmitError(_errorMsg);
              if (onSubmitError) onSubmitError(_errorMsg);
            }
            _context2.n = 4;
            break;
          case 3:
            _context2.p = 3;
            _t2 = _context2.v;
            _errorMsg2 = (_t2 === null || _t2 === void 0 || (_error$response = _t2.response) === null || _error$response === void 0 || (_error$response = _error$response.data) === null || _error$response === void 0 ? void 0 : _error$response.message) || "Submission failed. Please try again.";
            setSubmitError(_errorMsg2);
            if (onSubmitError) onSubmitError(_errorMsg2);
          case 4:
            return _context2.a(2);
        }
      }, _callee2, null, [[1, 3]]);
    }));
    return function onSubmit(_x) {
      return _ref3.apply(this, arguments);
    };
  }();
  var renderField = function renderField(field) {
    var inputClass = "\n      w-full border border-gray-300 rounded-md px-4 py-2 h-14 text-sm \n      focus:outline-none focus:ring-2 focus:ring-".concat(theme, "-400\n    ");
    switch (field.type) {
      case "email":
        return /*#__PURE__*/_react["default"].createElement(InputField, {
          key: field.name,
          label: field.label,
          required: field.required,
          error: errors[field.name],
          theme: theme
        }, /*#__PURE__*/_react["default"].createElement("input", _extends({
          type: "email"
        }, register(field.name, {
          required: field.required,
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: "Invalid email address"
          }
        }), {
          className: inputClass
        })));
      case "text":
        return /*#__PURE__*/_react["default"].createElement(InputField, {
          key: field.name,
          label: field.label,
          required: field.required,
          error: errors[field.name],
          theme: theme
        }, /*#__PURE__*/_react["default"].createElement("input", _extends({
          type: "text"
        }, register(field.name, {
          required: field.required
        }), {
          className: inputClass
        })));
      case "radio":
        return /*#__PURE__*/_react["default"].createElement(RadioGroup, {
          key: field.name,
          label: field.label,
          name: field.name,
          options: field.options || [],
          register: register,
          error: errors[field.name],
          theme: theme
        });
      case "custom":
        if (field.name === "qr") {
          return /*#__PURE__*/_react["default"].createElement("div", {
            key: field.name
          }, /*#__PURE__*/_react["default"].createElement("label", {
            className: "block text-base font-medium mb-2"
          }, field.label), /*#__PURE__*/_react["default"].createElement("div", {
            className: "flex justify-start"
          }, /*#__PURE__*/_react["default"].createElement("img", {
            src: "/qr.jpg",
            alt: "Payment QR Code",
            width: 200,
            height: 200,
            className: "rounded-md"
          })));
        }
        return null;
      case "fileUploader":
        return /*#__PURE__*/_react["default"].createElement("div", {
          key: field.name,
          className: "space-y-4"
        }, /*#__PURE__*/_react["default"].createElement("label", {
          className: "block text-base font-medium mb-1"
        }, field.label, " ", field.required && /*#__PURE__*/_react["default"].createElement("span", {
          className: "text-red-600"
        }, "*")), /*#__PURE__*/_react["default"].createElement("input", {
          type: "file",
          accept: "image/*,application/pdf",
          onChange: function onChange(e) {
            var _e$target$files;
            var file = (_e$target$files = e.target.files) === null || _e$target$files === void 0 ? void 0 : _e$target$files[0];
            if (file) {
              setUploadedFileUrl("uploaded-".concat(file.name));
            }
          },
          className: inputClass
        }), uploadedFileUrl && /*#__PURE__*/_react["default"].createElement("p", null, "File uploaded: ", uploadedFileUrl), hasSubmitted && !uploadedFileUrl && field.required && /*#__PURE__*/_react["default"].createElement("p", {
          className: "text-red-600 text-sm mt-1"
        }, "Payment proof is required."));
      default:
        return null;
    }
  };
  if (isLoading) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "min-h-screen bg-gray-50 flex justify-center items-center"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-xl text-gray-600"
    }, "Loading form..."));
  }
  if (error) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "min-h-screen bg-gray-50 flex justify-center items-center"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-xl text-red-600"
    }, "Error: ", error));
  }
  if (!formSchema) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "min-h-screen bg-gray-50 flex justify-center items-center"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-xl text-red-600"
    }, "No form schema found"));
  }
  var bgColor = theme === "purple" ? "bg-[#f3eaff]" : "bg-".concat(theme, "-50");
  var borderColor = theme === "purple" ? "border-purple-600" : "border-".concat(theme, "-600");
  var buttonColor = theme === "purple" ? "bg-purple-600 hover:bg-purple-700" : "bg-".concat(theme, "-600 hover:bg-").concat(theme, "-700");
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "min-h-screen ".concat(bgColor, " flex justify-center items-start py-12 px-4 ").concat(className)
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white w-full max-w-3xl rounded-lg shadow-lg p-10"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "border-b-4 ".concat(borderColor, " pb-6 mb-8")
  }, /*#__PURE__*/_react["default"].createElement("h1", {
    className: "text-3xl font-bold text-gray-800"
  }, formSchema.formTitle)), successMessage && /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-8 flex flex-col items-center justify-center p-6 bg-green-50 border border-green-300 rounded-lg shadow animate-fade-in"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-2"
  }, /*#__PURE__*/_react["default"].createElement("svg", {
    className: "w-12 h-12 text-green-500",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/_react["default"].createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M5 13l4 4L19 7"
  }))), /*#__PURE__*/_react["default"].createElement("h2", {
    className: "text-2xl font-bold text-green-700 mb-1"
  }, "Your response has been recorded!"), /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-green-600 text-lg"
  }, successMessage)), submitError && /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-8 p-4 rounded text-base font-medium ".concat(submitError.includes('already submitted') ? 'bg-yellow-100 text-yellow-800 border border-yellow-300' : 'bg-red-100 text-red-800')
  }, submitError), !successMessage && /*#__PURE__*/_react["default"].createElement("form", {
    onSubmit: handleSubmit(onSubmit),
    className: "space-y-8"
  }, formSchema !== null && formSchema !== void 0 && formSchema.fields && Array.isArray(formSchema === null || formSchema === void 0 ? void 0 : formSchema.fields) ? formSchema === null || formSchema === void 0 ? void 0 : formSchema.fields.map(function (field) {
    if ((field === null || field === void 0 ? void 0 : field.name) === "university") {
      return /*#__PURE__*/_react["default"].createElement(_react["default"].Fragment, {
        key: field.name
      }, renderField(field), (formSchema === null || formSchema === void 0 ? void 0 : formSchema.fields.find(function (f) {
        return f.name === "city";
      })) && renderField(formSchema.fields.find(function (f) {
        return f.name === "city";
      })));
    }
    if (field.name === "city") {
      return null;
    }
    return renderField(field);
  }) : /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-red-600"
  }, "No form fields found or invalid form structure"), /*#__PURE__*/_react["default"].createElement("button", {
    type: "submit",
    className: "w-full ".concat(buttonColor, " text-white py-3 px-4 rounded-md transition-colors")
  }, "Submit Application"))));
};

// Input field wrapper component
var InputField = function InputField(_ref4) {
  var label = _ref4.label,
    required = _ref4.required,
    error = _ref4.error,
    children = _ref4.children,
    _ref4$theme = _ref4.theme,
    theme = _ref4$theme === void 0 ? "purple" : _ref4$theme;
  return /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-base font-medium mb-1"
  }, label, " ", required && /*#__PURE__*/_react["default"].createElement("span", {
    className: "text-red-600"
  }, "*")), children, error && /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-red-600 text-sm mt-1"
  }, error.message));
};

// Radio group field component
var RadioGroup = function RadioGroup(_ref5) {
  var label = _ref5.label,
    name = _ref5.name,
    options = _ref5.options,
    register = _ref5.register,
    error = _ref5.error,
    _ref5$theme = _ref5.theme,
    theme = _ref5$theme === void 0 ? "purple" : _ref5$theme;
  return /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-base font-medium mb-2"
  }, label, " ", /*#__PURE__*/_react["default"].createElement("span", {
    className: "text-red-600"
  }, "*")), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex flex-col gap-3"
  }, options.map(function (option) {
    return /*#__PURE__*/_react["default"].createElement("label", {
      key: option,
      className: "flex items-center gap-4 text-gray-700 font-bold"
    }, /*#__PURE__*/_react["default"].createElement("input", _extends({
      type: "radio",
      value: option
    }, register(name), {
      className: "accent-".concat(theme, "-600")
    })), option);
  })), error && /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-red-600 text-sm mt-1"
  }, error.message));
};
var _default = exports["default"] = PowrForm;