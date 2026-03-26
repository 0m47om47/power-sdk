"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
var _auth = require("../utils/auth");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t3 in e) "default" !== _t3 && {}.hasOwnProperty.call(e, _t3) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t3)) && (i.get || i.set) ? o(f, _t3, i) : f[_t3] = e[_t3]); return f; })(e, t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var PowrLogin = function PowrLogin(_ref) {
  var apiUrl = _ref.apiUrl,
    onLogin = _ref.onLogin,
    onRegister = _ref.onRegister,
    appName = _ref.appName,
    appLogo = _ref.appLogo,
    _ref$mode = _ref.mode,
    mode = _ref$mode === void 0 ? 'toggle' : _ref$mode,
    projectId = _ref.projectId;
  var _useState = (0, _react.useState)(function () {
      switch (mode) {
        case 'login':
          return true;
        case 'register':
          return false;
        case 'toggle':
        default:
          return true;
      }
    }),
    _useState2 = _slicedToArray(_useState, 2),
    isLogin = _useState2[0],
    setIsLogin = _useState2[1];
  var _useState3 = (0, _react.useState)({
      phoneOrEmail: '',
      password: '',
      confirmPassword: '',
      fullName: ''
    }),
    _useState4 = _slicedToArray(_useState3, 2),
    formData = _useState4[0],
    setFormData = _useState4[1];
  var _useState5 = (0, _react.useState)(false),
    _useState6 = _slicedToArray(_useState5, 2),
    loading = _useState6[0],
    setLoading = _useState6[1];
  var _useState7 = (0, _react.useState)(''),
    _useState8 = _slicedToArray(_useState7, 2),
    error = _useState8[0],
    setError = _useState8[1];
  var _useState9 = (0, _react.useState)(''),
    _useState0 = _slicedToArray(_useState9, 2),
    success = _useState0[0],
    setSuccess = _useState0[1];
  var _useState1 = (0, _react.useState)({}),
    _useState10 = _slicedToArray(_useState1, 2),
    fieldErrors = _useState10[0],
    setFieldErrors = _useState10[1];
  var _useState11 = (0, _react.useState)(false),
    _useState12 = _slicedToArray(_useState11, 2),
    showPassword = _useState12[0],
    setShowPassword = _useState12[1];
  var _useState13 = (0, _react.useState)(false),
    _useState14 = _slicedToArray(_useState13, 2),
    showConfirmPassword = _useState14[0],
    setShowConfirmPassword = _useState14[1];
  var _useState15 = (0, _react.useState)(false),
    _useState16 = _slicedToArray(_useState15, 2),
    showTooltip = _useState16[0],
    setShowTooltip = _useState16[1];
  var _useState17 = (0, _react.useState)(false),
    _useState18 = _slicedToArray(_useState17, 2),
    showOtpOption = _useState18[0],
    setShowOtpOption = _useState18[1];
  var _useState19 = (0, _react.useState)(false),
    _useState20 = _slicedToArray(_useState19, 2),
    otpSent = _useState20[0],
    setOtpSent = _useState20[1];
  var _useState21 = (0, _react.useState)(false),
    _useState22 = _slicedToArray(_useState21, 2),
    otpLoading = _useState22[0],
    setOtpLoading = _useState22[1];
  var shouldShowToggle = mode === 'toggle';
  var handleInputChange = function handleInputChange(e) {
    var _e$target = e.target,
      name = _e$target.name,
      value = _e$target.value;
    setFormData(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, name, value));
    });
    setError('');
    if (fieldErrors[name]) {
      setFieldErrors(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, name, ''));
      });
    }
  };

  // Validation functions
  var isValidEmail = function isValidEmail(email) {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  var isValidPhone = function isValidPhone(phone) {
    // Remove all non-digit characters
    var cleanPhone = phone.replace(/\D/g, '');
    // Check if it's a valid phone number (7-15 digits)
    return cleanPhone.length >= 7 && cleanPhone.length <= 15;
  };
  var handleSubmit = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(e) {
      var errors, value, isEmail, endpoint, payload, _yield$apiCall, data, ok, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            e.preventDefault();
            setLoading(true);
            setError('');
            setSuccess('');
            setFieldErrors({});
            errors = {};
            if (!formData.phoneOrEmail.trim()) {
              errors.phoneOrEmail = 'Phone or email is required';
            } else {
              value = formData.phoneOrEmail.trim();
              isEmail = value.includes('@');
              if (isEmail) {
                if (!isValidEmail(value)) {
                  errors.phoneOrEmail = 'Please enter a valid email address';
                }
              } else {
                if (!isValidPhone(value)) {
                  errors.phoneOrEmail = 'Please enter a valid phone number';
                }
              }
            }
            if (!formData.password.trim()) {
              errors.password = 'Password is required';
            } else if (formData.password.length < 6) {
              errors.password = 'Password must be at least 6 characters';
            }
            if (!isLogin && !formData.fullName.trim()) {
              errors.fullName = 'Full name is required';
            }
            if (!isLogin && formData.password !== formData.confirmPassword) {
              errors.confirmPassword = 'Passwords do not match';
            }
            if (!(Object.keys(errors).length > 0)) {
              _context.n = 1;
              break;
            }
            setFieldErrors(errors);
            setLoading(false);
            return _context.a(2);
          case 1:
            _context.p = 1;
            endpoint = isLogin ? "/auth/login" : "/auth/register";
            payload = isLogin ? {
              phoneOrEmail: formData.phoneOrEmail,
              password: formData.password
            } : {
              fullName: formData.fullName,
              phoneOrEmail: formData.phoneOrEmail,
              password: formData.password
            };
            _context.n = 2;
            return (0, _auth.apiCall)(apiUrl, endpoint, projectId, {
              method: 'POST',
              body: payload
            });
          case 2:
            _yield$apiCall = _context.v;
            data = _yield$apiCall.data;
            ok = _yield$apiCall.ok;
            if (ok) {
              setSuccess(isLogin ? 'Login successful!' : 'Registration successful!');
              if (isLogin && onLogin) {
                onLogin(data);
              } else if (!isLogin && onRegister) {
                onRegister(data);
              }
              setFormData({
                phoneOrEmail: '',
                password: '',
                confirmPassword: '',
                fullName: ''
              });
            } else {
              if (data.message) {
                setError(data.message);
              } else if (data.error) {
                setError(data.error);
              } else if (data.errors) {
                if (_typeof(data.errors) === 'object') {
                  setFieldErrors(data.errors);
                } else {
                  setError(data.errors);
                }
              } else {
                setError("".concat(isLogin ? 'Login' : 'Registration', " failed. Please try again."));
              }
            }
            _context.n = 4;
            break;
          case 3:
            _context.p = 3;
            _t = _context.v;
            setError('Network error. Please try again.');
          case 4:
            _context.p = 4;
            setLoading(false);
            return _context.f(4);
          case 5:
            return _context.a(2);
        }
      }, _callee, null, [[1, 3, 4, 5]]);
    }));
    return function handleSubmit(_x) {
      return _ref2.apply(this, arguments);
    };
  }();
  var toggleMode = function toggleMode() {
    setIsLogin(!isLogin);
    setError('');
    setSuccess('');
    setFieldErrors({});
    setShowOtpOption(false);
    setOtpSent(false);
    setFormData({
      phoneOrEmail: '',
      password: '',
      confirmPassword: '',
      fullName: ''
    });
  };
  var handleGetOtp = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var _yield$apiCall2, data, ok, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (formData.phoneOrEmail.trim()) {
              _context2.n = 1;
              break;
            }
            setFieldErrors({
              phoneOrEmail: 'Phone or email is required for OTP'
            });
            return _context2.a(2);
          case 1:
            setOtpLoading(true);
            setError('');
            setFieldErrors({});
            _context2.p = 2;
            _context2.n = 3;
            return (0, _auth.apiCall)(apiUrl, "/auth/send-otp", projectId, {
              method: 'POST',
              body: {
                phoneOrEmail: formData.phoneOrEmail
              }
            });
          case 3:
            _yield$apiCall2 = _context2.v;
            data = _yield$apiCall2.data;
            ok = _yield$apiCall2.ok;
            if (ok) {
              setOtpSent(true);
              setSuccess('OTP sent successfully! Check your phone/email.');
              setShowOtpOption(false);
            } else {
              setError(data.message || 'Failed to send OTP. Please try again.');
            }
            _context2.n = 5;
            break;
          case 4:
            _context2.p = 4;
            _t2 = _context2.v;
            setError('Network error. Please try again.');
          case 5:
            _context2.p = 5;
            setOtpLoading(false);
            return _context2.f(5);
          case 6:
            return _context2.a(2);
        }
      }, _callee2, null, [[2, 4, 5, 6]]);
    }));
    return function handleGetOtp() {
      return _ref3.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.container
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.card
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.header
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.logoContainer
  }, /*#__PURE__*/_react["default"].createElement("img", {
    src: appLogo,
    alt: "".concat(appName, " Logo"),
    style: styles.logoImage
  })), /*#__PURE__*/_react["default"].createElement("h1", {
    style: styles.title
  }, isLogin ? 'Welcome to' : 'Join', " ", appName), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.subtitleContainer
  }, /*#__PURE__*/_react["default"].createElement("p", {
    style: styles.subtitle
  }, isLogin ? 'Sign in to your ' : 'Create your ', /*#__PURE__*/_react["default"].createElement("span", {
    style: styles.powrAccountText,
    onMouseEnter: function onMouseEnter() {
      return setShowTooltip(true);
    },
    onMouseLeave: function onMouseLeave() {
      return setShowTooltip(false);
    }
  }, "PowrAccount")), showTooltip && /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.tooltip
  }, "Secure authentication powered by Lawazia Tech"))), /*#__PURE__*/_react["default"].createElement("form", {
    onSubmit: handleSubmit,
    style: styles.form
  }, !isLogin && /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.formGroup
  }, /*#__PURE__*/_react["default"].createElement("label", {
    htmlFor: "fullName",
    style: styles.label
  }, "Full Name"), /*#__PURE__*/_react["default"].createElement("input", {
    type: "text",
    id: "fullName",
    name: "fullName",
    value: formData.fullName,
    onChange: handleInputChange,
    style: _objectSpread(_objectSpread({}, styles.input), fieldErrors.fullName ? styles.inputError : {}),
    placeholder: "Enter your full name",
    required: true
  }), fieldErrors.fullName && /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.fieldError
  }, fieldErrors.fullName)), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.formGroup
  }, /*#__PURE__*/_react["default"].createElement("label", {
    htmlFor: "phoneOrEmail",
    style: styles.label
  }, "Phone"), /*#__PURE__*/_react["default"].createElement("input", {
    type: "text",
    id: "phoneOrEmail",
    name: "phoneOrEmail",
    value: formData.phoneOrEmail,
    onChange: handleInputChange,
    style: _objectSpread(_objectSpread({}, styles.input), fieldErrors.phoneOrEmail ? styles.inputError : {}),
    placeholder: "Enter your phone",
    required: true
  }), fieldErrors.phoneOrEmail && /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.fieldError
  }, fieldErrors.phoneOrEmail)), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.formGroup
  }, /*#__PURE__*/_react["default"].createElement("label", {
    htmlFor: "password",
    style: styles.label
  }, "Password"), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.passwordContainer
  }, /*#__PURE__*/_react["default"].createElement("input", {
    type: showPassword ? "text" : "password",
    id: "password",
    name: "password",
    value: formData.password,
    onChange: handleInputChange,
    style: _objectSpread(_objectSpread(_objectSpread({}, styles.input), styles.passwordInput), fieldErrors.password ? styles.inputError : {}),
    placeholder: "Enter your password",
    required: true
  }), /*#__PURE__*/_react["default"].createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setShowPassword(!showPassword);
    },
    style: styles.eyeButton,
    tabIndex: -1
  }, showPassword ? /*#__PURE__*/_react["default"].createElement("span", {
    style: styles.eyeIcon
  }, "\uD83D\uDC41\uFE0F") : /*#__PURE__*/_react["default"].createElement("span", {
    style: styles.eyeIcon
  }, "\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8\uFE0F"))), fieldErrors.password && /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.fieldError
  }, fieldErrors.password)), !isLogin && /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.formGroup
  }, /*#__PURE__*/_react["default"].createElement("label", {
    htmlFor: "confirmPassword",
    style: styles.label
  }, "Confirm Password"), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.passwordContainer
  }, /*#__PURE__*/_react["default"].createElement("input", {
    type: showConfirmPassword ? "text" : "password",
    id: "confirmPassword",
    name: "confirmPassword",
    value: formData.confirmPassword,
    onChange: handleInputChange,
    style: _objectSpread(_objectSpread(_objectSpread({}, styles.input), styles.passwordInput), fieldErrors.confirmPassword ? styles.inputError : {}),
    placeholder: "Confirm your password",
    required: true
  }), /*#__PURE__*/_react["default"].createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setShowConfirmPassword(!showConfirmPassword);
    },
    style: styles.eyeButton,
    tabIndex: -1
  }, showConfirmPassword ? /*#__PURE__*/_react["default"].createElement("span", {
    style: styles.eyeIcon
  }, "\uD83D\uDC41\uFE0F") : /*#__PURE__*/_react["default"].createElement("span", {
    style: styles.eyeIcon
  }, "\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8\uFE0F"))), fieldErrors.confirmPassword && /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.fieldError
  }, fieldErrors.confirmPassword)), isLogin && /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.rememberSection
  }, /*#__PURE__*/_react["default"].createElement("label", {
    style: styles.checkboxLabel
  }, /*#__PURE__*/_react["default"].createElement("input", {
    type: "checkbox",
    style: styles.checkbox
  }), /*#__PURE__*/_react["default"].createElement("span", {
    style: styles.checkboxText
  }, "Remember me")), /*#__PURE__*/_react["default"].createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setShowOtpOption(!showOtpOption);
    },
    style: styles.forgotPasswordLink
  }, "Forgot password?")), isLogin && showOtpOption && /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.otpSection
  }, /*#__PURE__*/_react["default"].createElement("p", {
    style: styles.otpText
  }, "Having trouble signing in? Get a one-time password sent to your phone or email."), /*#__PURE__*/_react["default"].createElement("button", {
    type: "button",
    onClick: handleGetOtp,
    disabled: otpLoading,
    style: _objectSpread(_objectSpread({}, styles.otpButton), otpLoading ? styles.buttonDisabled : {})
  }, otpLoading ? /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.spinner
  }) : 'Get OTP')), error && /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.errorMessage
  }, error), success && /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.successMessage
  }, success), /*#__PURE__*/_react["default"].createElement("button", {
    type: "submit",
    disabled: loading,
    style: _objectSpread(_objectSpread({}, styles.button), loading ? styles.buttonDisabled : {})
  }, loading ? /*#__PURE__*/_react["default"].createElement("div", {
    style: _objectSpread(_objectSpread({}, styles.spinner), {}, {
      animation: 'spin 1s linear infinite'
    })
  }) : isLogin ? 'Sign In' : 'Sign Up')), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.navigationSection
  }, /*#__PURE__*/_react["default"].createElement("p", {
    style: styles.navigationText
  }, isLogin ? /*#__PURE__*/_react["default"].createElement(_react["default"].Fragment, null, "Don't have an account?", ' ', shouldShowToggle ? /*#__PURE__*/_react["default"].createElement("button", {
    type: "button",
    onClick: toggleMode,
    style: styles.navigationLink
  }, "Create one here") : /*#__PURE__*/_react["default"].createElement("a", {
    href: "/signup",
    style: styles.navigationLink
  }, "Create one here")) : /*#__PURE__*/_react["default"].createElement(_react["default"].Fragment, null, "Already have an account?", ' ', shouldShowToggle ? /*#__PURE__*/_react["default"].createElement("button", {
    type: "button",
    onClick: toggleMode,
    style: styles.navigationLink
  }, "Sign in here") : /*#__PURE__*/_react["default"].createElement("a", {
    href: "/login",
    style: styles.navigationLink
  }, "Sign in here"))))));
};
var styles = {
  container: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
    padding: '20px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  card: {
    borderRadius: '16px',
    padding: '40px',
    width: '400px',
    maxWidth: '400px',
    minWidth: '400px'
  },
  header: {
    textAlign: 'center',
    marginBottom: '32px'
  },
  icon: {
    width: '64px',
    height: '64px',
    margin: '0 auto 16px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white'
  },
  logoContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '16px'
  },
  logoImage: {
    width: '80px',
    height: '80px',
    objectFit: 'contain'
  },
  title: {
    fontSize: '32px',
    fontWeight: '800',
    color: '#1f2937',
    margin: '0 0 8px 0',
    lineHeight: '1.2'
  },
  subtitle: _defineProperty({
    fontSize: '24px',
    color: '#666',
    fontWeight: '600',
    margin: '0'
  }, "fontWeight", '600'),
  text: {
    fontSize: '16px',
    margin: '0',
    color: '#666',
    fontWeight: '400'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#374151',
    margin: '0'
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    border: '2px solid #e5e7eb',
    borderRadius: '8px',
    fontSize: '16px',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    background: '#fff',
    boxSizing: 'border-box',
    outline: 'none',
    height: '48px'
  },
  inputFocus: {
    borderColor: '#667eea',
    boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)'
  },
  button: {
    width: '100%',
    padding: '14px 20px',
    background: '#ff6b35',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '48px'
  },
  buttonDisabled: {
    opacity: '0.7',
    cursor: 'not-allowed',
    transform: 'none'
  },
  spinner: {
    width: '20px',
    height: '20px',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderTop: '2px solid white',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  },
  errorMessage: {
    background: '#fef2f2',
    color: '#dc2626',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid #fecaca',
    fontSize: '14px',
    fontWeight: '500'
  },
  successMessage: {
    background: '#f0fdf4',
    color: '#16a34a',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid #bbf7d0',
    fontSize: '14px',
    fontWeight: '500'
  },
  toggleSection: {
    marginTop: '24px',
    textAlign: 'center',
    paddingTop: '20px',
    borderTop: '1px solid #e5e7eb'
  },
  toggleText: {
    fontSize: '14px',
    color: '#6b7280',
    margin: '0'
  },
  toggleButton: {
    background: 'none',
    border: 'none',
    color: '#667eea',
    fontWeight: '600',
    cursor: 'pointer',
    textDecoration: 'none',
    marginLeft: '4px',
    fontSize: '14px',
    transition: 'color 0.2s ease'
  },
  navigationSection: {
    marginTop: '24px',
    textAlign: 'center',
    paddingTop: '20px',
    borderTop: '1px solid #e5e7eb'
  },
  navigationText: {
    fontSize: '14px',
    color: '#6b7280',
    margin: '0'
  },
  navigationLink: {
    background: 'none',
    border: 'none',
    color: '#ff6b35',
    fontWeight: '400',
    cursor: 'pointer',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'color 0.2s ease',
    padding: '0'
  },
  rememberSection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: '0px 0'
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    fontSize: '14px',
    color: '#374151'
  },
  checkbox: {
    marginRight: '8px',
    cursor: 'pointer',
    width: '16px',
    height: '16px'
  },
  checkboxText: {
    fontSize: '14px',
    color: '#374151',
    fontWeight: '400'
  },
  forgotPasswordLink: {
    background: 'none',
    border: 'none',
    color: '#ff6b35',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
    padding: '0'
  },
  otpSection: {
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: '16px',
    marginTop: '8px'
  },
  otpText: {
    fontSize: '14px',
    color: '#64748b',
    margin: '0 0 12px 0',
    lineHeight: '1.4'
  },
  otpButton: {
    width: '100%',
    padding: '10px 16px',
    background: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '36px'
  },
  fieldError: {
    color: '#dc2626',
    fontSize: '12px',
    marginTop: '4px',
    fontWeight: '400'
  },
  inputError: {
    borderColor: '#dc2626 !important',
    boxShadow: '0 0 0 3px rgba(220, 38, 38, 0.1) !important'
  },
  passwordContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    minHeight: '48px'
  },
  passwordInput: {
    paddingRight: '45px',
    width: '100%',
    boxSizing: 'border-box'
  },
  eyeButton: {
    position: 'absolute',
    right: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#9ca3af',
    transition: 'color 0.2s ease',
    zIndex: 1
  },
  eyeIcon: {
    width: '20px',
    height: '20px'
  },
  poweredBySection: {
    marginTop: '24px',
    textAlign: 'center',
    paddingTop: '16px',
    borderTop: '1px solid #e5e7eb'
  },
  poweredByText: {
    fontSize: '13px',
    color: '#6b7280',
    fontWeight: '500',
    margin: '0',
    opacity: '0.8'
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  modalContent: {
    background: 'white',
    borderRadius: '16px',
    padding: '30px',
    width: '90%',
    maxWidth: '400px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
    position: 'relative'
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px'
  },
  modalTitle: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#1f2937',
    margin: 0
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    color: '#6b7280',
    padding: '0',
    width: '30px',
    height: '30px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  modalButtons: {
    display: 'flex',
    gap: '12px',
    marginTop: '24px'
  },
  cancelButton: {
    flex: 1,
    padding: '12px 20px',
    background: '#f3f4f6',
    color: '#374151',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease'
  },
  subtitleContainer: {
    position: 'relative',
    display: 'inline-block'
  },
  powrAccountText: {
    color: '#ff6b35',
    fontWeight: '600',
    cursor: 'help'
  },
  tooltip: {
    position: 'absolute',
    top: '100%',
    left: '50%',
    transform: 'translateX(-50%)',
    background: '#333',
    color: 'white',
    padding: '8px 12px',
    borderRadius: '6px',
    fontSize: '12px',
    whiteSpace: 'nowrap',
    zIndex: 1001,
    marginTop: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
  }
};
var _default = exports["default"] = PowrLogin;