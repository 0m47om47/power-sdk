"use strict";
"use client";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
var _lucideReact = require("lucide-react");
var _reactToastify = require("react-toastify");
var _react2 = require("@monaco-editor/react");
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
var PowrBasePlexxAdmin = function PowrBasePlexxAdmin(_ref) {
  var projectId = _ref.projectId,
    _ref$apiUrl = _ref.apiUrl,
    apiUrl = _ref$apiUrl === void 0 ? "https://api.powrbase.cloud/plexx" : _ref$apiUrl,
    _ref$theme = _ref.theme,
    theme = _ref$theme === void 0 ? "default" : _ref$theme,
    onRouteAdded = _ref.onRouteAdded,
    onRouteUpdated = _ref.onRouteUpdated,
    onError = _ref.onError;
  var _useState = (0, _react.useState)([]),
    _useState2 = _slicedToArray(_useState, 2),
    routes = _useState2[0],
    setRoutes = _useState2[1];
  var _useState3 = (0, _react.useState)(true),
    _useState4 = _slicedToArray(_useState3, 2),
    loading = _useState4[0],
    setLoading = _useState4[1];
  var _useState5 = (0, _react.useState)(false),
    _useState6 = _slicedToArray(_useState5, 2),
    isSubmitting = _useState6[0],
    setIsSubmitting = _useState6[1];
  var _useState7 = (0, _react.useState)(false),
    _useState8 = _slicedToArray(_useState7, 2),
    showAddModal = _useState8[0],
    setShowAddModal = _useState8[1];
  var _useState9 = (0, _react.useState)(false),
    _useState0 = _slicedToArray(_useState9, 2),
    showEditModal = _useState0[0],
    setShowEditModal = _useState0[1];
  var _useState1 = (0, _react.useState)(null),
    _useState10 = _slicedToArray(_useState1, 2),
    editingRoute = _useState10[0],
    setEditingRoute = _useState10[1];
  var _useState11 = (0, _react.useState)(''),
    _useState12 = _slicedToArray(_useState11, 2),
    iframeSrcDoc = _useState12[0],
    setIframeSrcDoc = _useState12[1];

  // Separate state for add modal testing
  var _useState13 = (0, _react.useState)(''),
    _useState14 = _slicedToArray(_useState13, 2),
    addUserInput = _useState14[0],
    setAddUserInput = _useState14[1];
  var _useState15 = (0, _react.useState)(''),
    _useState16 = _slicedToArray(_useState15, 2),
    addOutput = _useState16[0],
    setAddOutput = _useState16[1];

  // Separate state for edit modal testing
  var _useState17 = (0, _react.useState)(''),
    _useState18 = _slicedToArray(_useState17, 2),
    editUserInput = _useState18[0],
    setEditUserInput = _useState18[1];
  var _useState19 = (0, _react.useState)(''),
    _useState20 = _slicedToArray(_useState19, 2),
    editOutput = _useState20[0],
    setEditOutput = _useState20[1];

  // Test mode to track which modal is being tested
  var _useState21 = (0, _react.useState)(null),
    _useState22 = _slicedToArray(_useState21, 2),
    testMode = _useState22[0],
    setTestMode = _useState22[1];
  var _useState23 = (0, _react.useState)({
      name: '',
      // Default code for testing
      path: ''
    }),
    _useState24 = _slicedToArray(_useState23, 2),
    formData = _useState24[0],
    setFormData = _useState24[1];
  var _useState25 = (0, _react.useState)({
      code: ''
    }),
    _useState26 = _slicedToArray(_useState25, 2),
    editFormData = _useState26[0],
    setEditFormData = _useState26[1];
  var iframeRef = (0, _react.useRef)(null);
  var handleTestAddCode = function handleTestAddCode() {
    setAddOutput("");
    setTestMode('add');
    console.log("Testing add code with user input:", addUserInput, formData);
    var escapedUserInput = addUserInput.replace(/`/g, "\\`");
    var wrappedCode = "\n    <script>\n      const userInput = `".concat(escapedUserInput, "`;\n      const log = console.log;\n      console.log = function(...args) {\n        parent.postMessage({ type: 'console', message: args.join(' ') }, '*');\n        log.apply(console, args);\n      };\n      try {\n        ").concat(formData.name, "\n      } catch (err) {\n        console.log(\"Error:\", err.message);\n      }\n    </script>\n  ");
    setIframeSrcDoc("<html><body>".concat(wrappedCode, "</body></html>"));
  };
  var handleTestEditCode = function handleTestEditCode() {
    setEditOutput("");
    setTestMode('edit');
    console.log("Testing edit code with user input:", editUserInput, editFormData);
    var escapedUserInput = editUserInput.replace(/`/g, "\\`");
    var wrappedCode = "\n    <script>\n      const userInput = `".concat(escapedUserInput, "`;\n      const log = console.log;\n      console.log = function(...args) {\n        parent.postMessage({ type: 'console', message: args.join(' ') }, '*');\n        log.apply(console, args);\n      };\n      try {\n        ").concat(editFormData.code, "\n      } catch (err) {\n        console.log(\"Error:\", err.message);\n      }\n    </script>\n  ");
    setIframeSrcDoc("<html><body>".concat(wrappedCode, "</body></html>"));
  };
  (0, _react.useEffect)(function () {
    var handleMessage = function handleMessage(event) {
      var _event$data;
      if (((_event$data = event.data) === null || _event$data === void 0 ? void 0 : _event$data.type) === 'console') {
        if (testMode === 'add') {
          setAddOutput(function (prev) {
            return prev + event.data.message + '\n';
          });
        } else if (testMode === 'edit') {
          setEditOutput(function (prev) {
            return prev + event.data.message + '\n';
          });
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return function () {
      return window.removeEventListener('message', handleMessage);
    };
  }, [testMode]);
  var fetchRoutes = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var response, data, errorMsg, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.p = 0;
            setLoading(true);
            _context.n = 1;
            return fetch("".concat(apiUrl, "/routes?projectId=").concat(projectId), {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json'
              }
            });
          case 1:
            response = _context.v;
            if (response.ok) {
              _context.n = 2;
              break;
            }
            throw new Error('Failed to fetch routes');
          case 2:
            _context.n = 3;
            return response.json();
          case 3:
            data = _context.v;
            if (!data.success) {
              _context.n = 4;
              break;
            }
            setRoutes(data.allroutes || []);
            _context.n = 5;
            break;
          case 4:
            throw new Error('API response indicates failure');
          case 5:
            _context.n = 7;
            break;
          case 6:
            _context.p = 6;
            _t = _context.v;
            console.error('Error fetching routes:', _t);
            errorMsg = 'Failed to load routes';
            _reactToastify.toast.error(errorMsg);
            onError && onError(_t, errorMsg);
          case 7:
            _context.p = 7;
            setLoading(false);
            return _context.f(7);
          case 8:
            return _context.a(2);
        }
      }, _callee, null, [[0, 6, 7, 8]]);
    }));
    return function fetchRoutes() {
      return _ref2.apply(this, arguments);
    };
  }();
  (0, _react.useEffect)(function () {
    if (projectId) {
      fetchRoutes();
    }
  }, [projectId]);
  var handleInputChange = function handleInputChange(e) {
    var _e$target = e.target,
      name = _e$target.name,
      value = _e$target.value;
    setFormData(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, name, value));
    });
  };
  var handleEditInputChange = function handleEditInputChange(e) {
    var _e$target2 = e.target,
      name = _e$target2.name,
      value = _e$target2.value;
    setEditFormData(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, name, value));
    });
  };
  var handleSubmit = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var errorMsg, response, contentType, result, successMsg, _errorMsg, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (!(!formData.name || !formData.path)) {
              _context2.n = 1;
              break;
            }
            errorMsg = 'Name and path are required';
            _reactToastify.toast.error(errorMsg);
            onError && onError(new Error(errorMsg), errorMsg);
            return _context2.a(2);
          case 1:
            setIsSubmitting(true);
            _context2.p = 2;
            _context2.n = 3;
            return fetch("".concat(apiUrl, "/routes?projectId=").concat(projectId), {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                code: formData.name,
                route: formData.path
              })
            });
          case 3:
            response = _context2.v;
            if (response.ok) {
              _context2.n = 4;
              break;
            }
            throw new Error("HTTP ".concat(response.status, ": ").concat(response.statusText));
          case 4:
            contentType = response.headers.get('content-type');
            if (!(!contentType || !contentType.includes('application/json'))) {
              _context2.n = 5;
              break;
            }
            throw new Error('Server returned non-JSON response');
          case 5:
            _context2.n = 6;
            return response.json();
          case 6:
            result = _context2.v;
            if (!result.success) {
              _context2.n = 7;
              break;
            }
            successMsg = 'Route added successfully!';
            _reactToastify.toast.success(successMsg);
            onRouteAdded && onRouteAdded(result.entry);
            setFormData({
              name: '',
              path: ''
            });
            setShowAddModal(false);
            setAddUserInput('');
            setAddOutput('');
            setTestMode(null);
            fetchRoutes();
            _context2.n = 8;
            break;
          case 7:
            throw new Error(result.message || 'Failed to add route');
          case 8:
            _context2.n = 10;
            break;
          case 9:
            _context2.p = 9;
            _t2 = _context2.v;
            console.error('Error adding route:', _t2);
            _errorMsg = _t2 instanceof Error ? _t2.message : 'Failed to add route';
            _reactToastify.toast.error(_errorMsg);
            onError && onError(_t2, _errorMsg);
          case 10:
            _context2.p = 10;
            setIsSubmitting(false);
            return _context2.f(10);
          case 11:
            return _context2.a(2);
        }
      }, _callee2, null, [[2, 9, 10, 11]]);
    }));
    return function handleSubmit() {
      return _ref3.apply(this, arguments);
    };
  }();
  var handleEditClick = function handleEditClick(route) {
    setEditingRoute(route);
    setEditFormData({
      code: route.code
    });
    setEditUserInput('');
    setEditOutput('');
    setTestMode(null);
    setShowEditModal(true);
  };
  var handleEditSubmit = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var errorMsg, response, contentType, result, successMsg, _errorMsg2, _t3;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            if (!(!editingRoute || !editFormData.code)) {
              _context3.n = 1;
              break;
            }
            errorMsg = 'Code is required';
            _reactToastify.toast.error(errorMsg);
            onError && onError(new Error(errorMsg), errorMsg);
            return _context3.a(2);
          case 1:
            setIsSubmitting(true);
            _context3.p = 2;
            _context3.n = 3;
            return fetch("".concat(apiUrl, "/routes/").concat(editingRoute.route.replace('/', ''), "?projectId=").concat(projectId), {
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                code: editFormData.code
              })
            });
          case 3:
            response = _context3.v;
            if (response.ok) {
              _context3.n = 4;
              break;
            }
            throw new Error("HTTP ".concat(response.status, ": ").concat(response.statusText));
          case 4:
            contentType = response.headers.get('content-type');
            if (!(!contentType || !contentType.includes('application/json'))) {
              _context3.n = 5;
              break;
            }
            throw new Error('Server returned non-JSON response');
          case 5:
            _context3.n = 6;
            return response.json();
          case 6:
            result = _context3.v;
            if (!result.success) {
              _context3.n = 7;
              break;
            }
            successMsg = 'Route updated successfully!';
            _reactToastify.toast.success(successMsg);
            onRouteUpdated && onRouteUpdated(result.entry);
            setEditFormData({
              code: ''
            });
            setShowEditModal(false);
            setEditingRoute(null);
            setEditUserInput('');
            setEditOutput('');
            setTestMode(null);
            fetchRoutes();
            _context3.n = 8;
            break;
          case 7:
            throw new Error(result.message || 'Failed to update route');
          case 8:
            _context3.n = 10;
            break;
          case 9:
            _context3.p = 9;
            _t3 = _context3.v;
            console.log('Error updating route:', _t3);
            _errorMsg2 = _t3 instanceof Error ? _t3.message : 'Failed to update route';
            _reactToastify.toast.error(_errorMsg2);
            onError && onError(_t3, _errorMsg2);
          case 10:
            _context3.p = 10;
            setIsSubmitting(false);
            return _context3.f(10);
          case 11:
            return _context3.a(2);
        }
      }, _callee3, null, [[2, 9, 10, 11]]);
    }));
    return function handleEditSubmit() {
      return _ref4.apply(this, arguments);
    };
  }();
  if (loading) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex items-center justify-center h-64"
    }, /*#__PURE__*/_react["default"].createElement(_lucideReact.Loader, {
      className: "animate-spin size-8"
    }));
  }
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: ""
  }, /*#__PURE__*/_react["default"].createElement(_reactToastify.ToastContainer, null), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("h1", {
    className: "text-2xl font-bold text-gray-900"
  }, "Plexx Routes Management"), /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-gray-600 mt-1"
  }, "Manage your dynamic API routes and endpoints")), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      setShowAddModal(true);
      setAddUserInput('');
      setAddOutput('');
      setTestMode(null);
    },
    className: "bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-md flex items-center"
  }, /*#__PURE__*/_react["default"].createElement(_lucideReact.Plus, {
    className: "size-4 mr-2"
  }), "Add Route")), /*#__PURE__*/_react["default"].createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-1 gap-4 mt-6"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white p-4 rounded-lg shadow-md"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center"
  }, /*#__PURE__*/_react["default"].createElement(_lucideReact.Route, {
    className: "size-8 text-blue-600"
  }), /*#__PURE__*/_react["default"].createElement("div", {
    className: "ml-3"
  }, /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-sm font-medium text-gray-600"
  }, "Total Routes"), /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-2xl font-bold text-gray-900"
  }, routes.length))))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "mt-6"
  }, /*#__PURE__*/_react["default"].createElement("h2", {
    className: "text-xl font-bold text-gray-800 mb-4"
  }, "All API Routes"), routes.length === 0 ? /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-center py-8 text-gray-500"
  }, /*#__PURE__*/_react["default"].createElement(_lucideReact.Route, {
    className: "size-12 mx-auto mb-4 text-gray-300"
  }), /*#__PURE__*/_react["default"].createElement("p", null, "No routes configured yet"), /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-sm"
  }, "Add your first route to get started")) : /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-4"
  }, routes.map(function (route) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      key: route._id,
      className: "bg-white p-4 rounded-lg shadow-md hover:bg-gray-50"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex items-center justify-between"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex-1"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex items-center space-x-3"
    }, /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("p", {
      className: "text-sm font-medium text-gray-900"
    }, "/", route.route), /*#__PURE__*/_react["default"].createElement("p", {
      className: "text-xs text-gray-400 font-mono bg-gray-100 px-2 py-1 rounded"
    }, route.code)))), /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex items-center space-x-2"
    }, /*#__PURE__*/_react["default"].createElement("button", {
      onClick: function onClick() {
        return handleEditClick(route);
      },
      className: "p-2 hover:bg-gray-100 rounded-md"
    }, /*#__PURE__*/_react["default"].createElement(_lucideReact.Edit, {
      className: "size-4 text-gray-500"
    })))));
  }))), showAddModal && /*#__PURE__*/_react["default"].createElement("div", {
    className: "fixed inset-0 flex items-center justify-center bg-black/50 z-50"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white rounded-2xl shadow-xl p-6 w-full max-w-3xl overflow-y-auto max-h-[90vh]"
  }, /*#__PURE__*/_react["default"].createElement("h2", {
    className: "text-xl font-bold text-gray-800 mb-6"
  }, "Add New Route"), /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    htmlFor: "name",
    className: "block text-sm font-medium text-gray-700"
  }, "Code * ", /*#__PURE__*/_react["default"].createElement("span", {
    className: "text-xs text-gray-400"
  }, "(Use ", /*#__PURE__*/_react["default"].createElement("code", null, "userInput"), " to access test input)")), /*#__PURE__*/_react["default"].createElement(_react2.Editor, {
    height: "40vh",
    language: "javascript",
    value: formData.name,
    onChange: function onChange(newValue) {
      return setFormData(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          name: newValue || ''
        });
      });
    },
    theme: "vs-dark"
  })), /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/_react["default"].createElement("label", {
    htmlFor: "userInput",
    className: "block text-sm font-medium text-gray-700"
  }, "Test Input (optional)"), /*#__PURE__*/_react["default"].createElement("textarea", {
    id: "userInput",
    rows: 3,
    className: "w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:border-orange-600 focus:ring-1 focus:ring-orange-600",
    value: addUserInput,
    onChange: function onChange(e) {
      return setAddUserInput(e.target.value);
    },
    placeholder: "Enter test input if required"
  }), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-end gap-4 mt-4"
  }, /*#__PURE__*/_react["default"].createElement("button", {
    onClick: handleTestAddCode,
    disabled: loading,
    className: "bg-orange-600 text-white hover:bg-orange-700 px-4 py-2 rounded-md"
  }, "Test Code")), addOutput && /*#__PURE__*/_react["default"].createElement("div", {
    className: "mt-6"
  }, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Output"), /*#__PURE__*/_react["default"].createElement("pre", {
    className: "bg-gray-800 text-green-200 p-4 rounded-md overflow-auto max-h-64"
  }, addOutput))), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    htmlFor: "path",
    className: "block text-sm font-medium text-gray-700"
  }, "Route *"), /*#__PURE__*/_react["default"].createElement("input", {
    type: "text",
    id: "path",
    name: "path",
    value: formData.path,
    onChange: handleInputChange,
    placeholder: "welcome",
    required: true,
    className: "w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:border-orange-600 focus:ring-1 focus:ring-orange-600"
  }))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-end gap-4 mt-6"
  }, /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      setShowAddModal(false);
      setAddUserInput('');
      setAddOutput('');
      setTestMode(null);
    },
    className: "bg-gray-300 text-gray-700 hover:bg-gray-400 px-4 py-2 rounded-md"
  }, "Cancel"), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: handleSubmit,
    disabled: isSubmitting,
    className: "bg-orange-600 text-white hover:bg-orange-700 px-4 py-2 rounded-md"
  }, isSubmitting ? /*#__PURE__*/_react["default"].createElement(_lucideReact.Loader, {
    className: "animate-spin size-5 mx-auto"
  }) : 'Add Route')))), showEditModal && editingRoute && /*#__PURE__*/_react["default"].createElement("div", {
    className: "fixed inset-0 flex items-center justify-center bg-black/50 z-50"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white rounded-2xl shadow-xl p-6 w-full max-w-3xl overflow-y-auto max-h-[90vh]"
  }, /*#__PURE__*/_react["default"].createElement("h2", {
    className: "text-xl font-bold text-gray-800 mb-6"
  }, "Edit Route: /", editingRoute.route), /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    htmlFor: "name",
    className: "block text-sm font-medium text-gray-700"
  }, "Code * ", /*#__PURE__*/_react["default"].createElement("span", {
    className: "text-xs text-gray-400"
  }, "(Use ", /*#__PURE__*/_react["default"].createElement("code", null, "userInput"), " to access test input)")), /*#__PURE__*/_react["default"].createElement(_react2.Editor, {
    height: "40vh",
    language: "javascript",
    value: editFormData.code,
    onChange: function onChange(newValue) {
      return setEditFormData(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          code: newValue || ''
        });
      });
    },
    theme: "vs-dark"
  })), /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/_react["default"].createElement("label", {
    htmlFor: "userInput",
    className: "block text-sm font-medium text-gray-700"
  }, "Test Input (optional)"), /*#__PURE__*/_react["default"].createElement("textarea", {
    id: "userInput",
    rows: 3,
    className: "w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:border-orange-600 focus:ring-1 focus:ring-orange-600",
    value: editUserInput,
    onChange: function onChange(e) {
      return setEditUserInput(e.target.value);
    },
    placeholder: "Enter test input if required"
  }), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-end gap-4 mt-4"
  }, /*#__PURE__*/_react["default"].createElement("button", {
    onClick: handleTestEditCode,
    disabled: loading,
    className: "bg-orange-600 text-white hover:bg-orange-700 px-4 py-2 rounded-md"
  }, "Test Code")), editOutput && /*#__PURE__*/_react["default"].createElement("div", {
    className: "mt-6"
  }, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Output"), /*#__PURE__*/_react["default"].createElement("pre", {
    className: "bg-gray-800 text-green-200 p-4 rounded-md overflow-auto max-h-64"
  }, editOutput)))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-end gap-4 mt-6"
  }, /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      setShowEditModal(false);
      setEditingRoute(null);
      setEditFormData({
        code: ''
      });
      setEditUserInput('');
      setEditOutput('');
      setTestMode(null);
    },
    className: "bg-gray-300 text-gray-700 hover:bg-gray-400 px-4 py-2 rounded-md"
  }, "Cancel"), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: handleEditSubmit,
    disabled: isSubmitting,
    className: "bg-orange-600 text-white hover:bg-orange-700 px-4 py-2 rounded-md"
  }, isSubmitting ? /*#__PURE__*/_react["default"].createElement(_lucideReact.Loader, {
    className: "animate-spin size-5 mx-auto"
  }) : 'Update Route')))), /*#__PURE__*/_react["default"].createElement("iframe", {
    title: "code-runner",
    sandbox: "allow-scripts",
    srcDoc: iframeSrcDoc,
    style: {
      display: 'none'
    }
  }));
};
var _default = exports["default"] = PowrBasePlexxAdmin;