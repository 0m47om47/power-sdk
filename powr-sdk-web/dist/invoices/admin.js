"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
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
var PowrBaseInvoicesAdmin = function PowrBaseInvoicesAdmin(_ref) {
  var projectId = _ref.projectId,
    apiUrl = _ref.apiUrl,
    onInvoiceAction = _ref.onInvoiceAction,
    onRefresh = _ref.onRefresh;
  var _useState = (0, _react.useState)([]),
    _useState2 = _slicedToArray(_useState, 2),
    invoices = _useState2[0],
    setInvoices = _useState2[1];
  var _useState3 = (0, _react.useState)(true),
    _useState4 = _slicedToArray(_useState3, 2),
    loading = _useState4[0],
    setLoading = _useState4[1];
  var _useState5 = (0, _react.useState)(null),
    _useState6 = _slicedToArray(_useState5, 2),
    error = _useState6[0],
    setError = _useState6[1];
  var _useState7 = (0, _react.useState)(false),
    _useState8 = _slicedToArray(_useState7, 2),
    showAddModal = _useState8[0],
    setShowAddModal = _useState8[1];
  var _useState9 = (0, _react.useState)(false),
    _useState0 = _slicedToArray(_useState9, 2),
    addLoading = _useState0[0],
    setAddLoading = _useState0[1];
  var _useState1 = (0, _react.useState)({
      invoiceNumber: 'INV-20250707',
      dateOfIssue: '2025-07-07',
      paymentStatus: 'Paid',
      customerInfo: {
        name: 'Raj Nandani',
        email: 'raj@example.com',
        phoneNumber: '9876543210',
        customerId: 'CUS123'
      },
      serviceSection: {
        serviceTitle: 'Web Development Bootcamp',
        providerName: 'John Doe',
        duration: '3 months',
        schedule: 'July - Sept 2025',
        deliveryMode: 'Online'
      },
      paymentSection: {
        baseAmount: 15000,
        tax: 2700,
        discount: 1000,
        totalAmount: 16700
      }
    }),
    _useState10 = _slicedToArray(_useState1, 2),
    form = _useState10[0],
    setForm = _useState10[1];
  var _useState11 = (0, _react.useState)(null),
    _useState12 = _slicedToArray(_useState11, 2),
    addError = _useState12[0],
    setAddError = _useState12[1];
  var _useState13 = (0, _react.useState)(null),
    _useState14 = _slicedToArray(_useState13, 2),
    editInvoiceId = _useState14[0],
    setEditInvoiceId = _useState14[1];
  var _useState15 = (0, _react.useState)(null),
    _useState16 = _slicedToArray(_useState15, 2),
    editForm = _useState16[0],
    setEditForm = _useState16[1];
  var _useState17 = (0, _react.useState)(false),
    _useState18 = _slicedToArray(_useState17, 2),
    editLoading = _useState18[0],
    setEditLoading = _useState18[1];
  var _useState19 = (0, _react.useState)(null),
    _useState20 = _slicedToArray(_useState19, 2),
    editError = _useState20[0],
    setEditError = _useState20[1];
  var _useState21 = (0, _react.useState)(null),
    _useState22 = _slicedToArray(_useState21, 2),
    detailInvoice = _useState22[0],
    setDetailInvoice = _useState22[1];
  var fetchInvoices = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var _yield$apiCall, data, ok, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            setLoading(true);
            setError(null);
            _context.p = 1;
            _context.n = 2;
            return (0, _auth.apiCall)(apiUrl, "/invoices", projectId);
          case 2:
            _yield$apiCall = _context.v;
            data = _yield$apiCall.data;
            ok = _yield$apiCall.ok;
            if (ok) {
              _context.n = 3;
              break;
            }
            throw new Error('Failed to fetch invoices');
          case 3:
            if (data.success && data.invoices) {
              setInvoices(data.invoices);
            } else {
              setInvoices([]);
            }
            _context.n = 5;
            break;
          case 4:
            _context.p = 4;
            _t = _context.v;
            setError('Failed to load invoices');
            setInvoices([]);
          case 5:
            _context.p = 5;
            setLoading(false);
            return _context.f(5);
          case 6:
            return _context.a(2);
        }
      }, _callee, null, [[1, 4, 5, 6]]);
    }));
    return function fetchInvoices() {
      return _ref2.apply(this, arguments);
    };
  }();
  (0, _react.useEffect)(function () {
    fetchInvoices();
  }, []);
  var handleAddInvoice = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(e) {
      var _yield$apiCall2, data, ok, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            e.preventDefault();
            setAddLoading(true);
            setAddError(null);
            _context2.p = 1;
            _context2.n = 2;
            return (0, _auth.apiCall)(apiUrl, "/invoices", projectId, {
              method: 'POST',
              body: form
            });
          case 2:
            _yield$apiCall2 = _context2.v;
            data = _yield$apiCall2.data;
            ok = _yield$apiCall2.ok;
            if (ok) {
              _context2.n = 3;
              break;
            }
            throw new Error('Failed to add invoice');
          case 3:
            if (!data.success) {
              _context2.n = 5;
              break;
            }
            setShowAddModal(false);
            setForm({
              invoiceNumber: 'INV-20250707',
              dateOfIssue: '2025-07-07',
              paymentStatus: 'Paid',
              customerInfo: {
                name: 'Raj Nandani',
                email: 'raj@example.com',
                phoneNumber: '9876543210',
                customerId: 'CUS123'
              },
              serviceSection: {
                serviceTitle: 'Web Development Bootcamp',
                providerName: 'John Doe',
                duration: '3 months',
                schedule: 'July - Sept 2025',
                deliveryMode: 'Online'
              },
              paymentSection: {
                baseAmount: 15000,
                tax: 2700,
                discount: 1000,
                totalAmount: 16700
              }
            });
            setAddError(null);
            _context2.n = 4;
            return fetchInvoices();
          case 4:
            if (onInvoiceAction) {
              onInvoiceAction('success', 'Invoice added successfully!');
            } else {
              _reactToastify.toast.success('Invoice added successfully!');
            }
            _context2.n = 6;
            break;
          case 5:
            setAddError('Failed to add invoice');
            if (onInvoiceAction) {
              onInvoiceAction('error', 'Failed to add invoice');
            } else {
              _reactToastify.toast.error('Failed to add invoice');
            }
          case 6:
            _context2.n = 8;
            break;
          case 7:
            _context2.p = 7;
            _t2 = _context2.v;
            setAddError('Failed to add invoice');
            if (onInvoiceAction) {
              onInvoiceAction('error', 'Failed to add invoice');
            } else {
              _reactToastify.toast.error('Failed to add invoice');
            }
          case 8:
            _context2.p = 8;
            setAddLoading(false);
            return _context2.f(8);
          case 9:
            return _context2.a(2);
        }
      }, _callee2, null, [[1, 7, 8, 9]]);
    }));
    return function handleAddInvoice(_x) {
      return _ref3.apply(this, arguments);
    };
  }();
  var handleFormChange = function handleFormChange(e) {
    var _e$target = e.target,
      name = _e$target.name,
      value = _e$target.value;
    if (name.startsWith('customerInfo.')) {
      setForm(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          customerInfo: _objectSpread(_objectSpread({}, prev.customerInfo), {}, _defineProperty({}, name.replace('customerInfo.', ''), value))
        });
      });
    } else if (name.startsWith('serviceSection.')) {
      setForm(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          serviceSection: _objectSpread(_objectSpread({}, prev.serviceSection), {}, _defineProperty({}, name.replace('serviceSection.', ''), value))
        });
      });
    } else if (name.startsWith('paymentSection.')) {
      setForm(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          paymentSection: _objectSpread(_objectSpread({}, prev.paymentSection), {}, _defineProperty({}, name.replace('paymentSection.', ''), Number(value)))
        });
      });
    } else {
      setForm(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, name, value));
      });
    }
  };
  var handleEditClick = function handleEditClick(invoice) {
    setEditInvoiceId(invoice._id);
    setEditForm({
      invoiceNumber: invoice.invoiceNumber,
      dateOfIssue: invoice.dateOfIssue,
      paymentStatus: invoice.paymentStatus,
      customerInfo: _objectSpread({}, invoice.customerInfo),
      serviceSection: _objectSpread({}, invoice.serviceSection),
      paymentSection: _objectSpread({}, invoice.paymentSection)
    });
    setEditError(null);
  };
  var handleEditFormChange = function handleEditFormChange(e) {
    var _e$target2 = e.target,
      name = _e$target2.name,
      value = _e$target2.value;
    if (name.startsWith('customerInfo.')) {
      setEditForm(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          customerInfo: _objectSpread(_objectSpread({}, prev.customerInfo), {}, _defineProperty({}, name.replace('customerInfo.', ''), value))
        });
      });
    } else if (name.startsWith('serviceSection.')) {
      setEditForm(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          serviceSection: _objectSpread(_objectSpread({}, prev.serviceSection), {}, _defineProperty({}, name.replace('serviceSection.', ''), value))
        });
      });
    } else if (name.startsWith('paymentSection.')) {
      setEditForm(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          paymentSection: _objectSpread(_objectSpread({}, prev.paymentSection), {}, _defineProperty({}, name.replace('paymentSection.', ''), Number(value)))
        });
      });
    } else {
      setEditForm(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, name, value));
      });
    }
  };
  var handleEditSubmit = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(e) {
      var _yield$apiCall3, data, ok, _t3;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            e.preventDefault();
            if (editInvoiceId) {
              _context3.n = 1;
              break;
            }
            return _context3.a(2);
          case 1:
            setEditLoading(true);
            setEditError(null);
            _context3.p = 2;
            _context3.n = 3;
            return (0, _auth.apiCall)(apiUrl, "/invoices/".concat(editInvoiceId), projectId, {
              method: 'PUT',
              body: editForm
            });
          case 3:
            _yield$apiCall3 = _context3.v;
            data = _yield$apiCall3.data;
            ok = _yield$apiCall3.ok;
            if (ok) {
              _context3.n = 4;
              break;
            }
            throw new Error('Failed to update invoice');
          case 4:
            if (!data.success) {
              _context3.n = 6;
              break;
            }
            setEditInvoiceId(null);
            setEditForm(null);
            setEditError(null);
            _context3.n = 5;
            return fetchInvoices();
          case 5:
            if (onInvoiceAction) {
              onInvoiceAction('success', 'Invoice updated successfully!');
            } else {
              _reactToastify.toast.success('Invoice updated successfully!');
            }
            _context3.n = 7;
            break;
          case 6:
            setEditError('Failed to update invoice');
            if (onInvoiceAction) {
              onInvoiceAction('error', 'Failed to update invoice');
            } else {
              _reactToastify.toast.error('Failed to update invoice');
            }
          case 7:
            _context3.n = 9;
            break;
          case 8:
            _context3.p = 8;
            _t3 = _context3.v;
            setEditError('Failed to update invoice');
            if (onInvoiceAction) {
              onInvoiceAction('error', 'Failed to update invoice');
            } else {
              _reactToastify.toast.error('Failed to update invoice');
            }
          case 9:
            _context3.p = 9;
            setEditLoading(false);
            return _context3.f(9);
          case 10:
            return _context3.a(2);
        }
      }, _callee3, null, [[2, 8, 9, 10]]);
    }));
    return function handleEditSubmit(_x2) {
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
      className: "flex items-center justify-center h-64"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-center text-red-500"
    }, error));
  }
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-6"
  }, /*#__PURE__*/_react["default"].createElement(_reactToastify.ToastContainer, null), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("h1", {
    className: "text-2xl font-bold text-gray-900"
  }, "Invoice Management"), /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-gray-600 mt-1"
  }, "View and manage your project invoices")), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      return setShowAddModal(true);
    },
    className: "bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md transition-colors text-lg font-bold border-2 border-red-800"
  }, "\u2795 Add Invoice")), showAddModal && /*#__PURE__*/_react["default"].createElement("div", {
    className: "fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-between items-center mb-4"
  }, /*#__PURE__*/_react["default"].createElement("h2", {
    className: "text-xl font-bold"
  }, "Add Invoice"), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      return setShowAddModal(false);
    },
    className: "text-gray-500 hover:text-gray-700"
  }, "\u2715")), /*#__PURE__*/_react["default"].createElement("form", {
    onSubmit: handleAddInvoice,
    className: "space-y-4"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-4"
  }, /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Invoice Number"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "invoiceNumber",
    value: form.invoiceNumber,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Date of Issue"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "dateOfIssue",
    type: "date",
    value: form.dateOfIssue,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Payment Status"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "paymentStatus",
    value: form.paymentStatus,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Customer Name"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "customerInfo.name",
    value: form.customerInfo.name,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Customer Email"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "customerInfo.email",
    value: form.customerInfo.email,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Customer Phone"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "customerInfo.phoneNumber",
    value: form.customerInfo.phoneNumber,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Customer ID"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "customerInfo.customerId",
    value: form.customerInfo.customerId,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Service Title"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "serviceSection.serviceTitle",
    value: form.serviceSection.serviceTitle,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Provider Name"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "serviceSection.providerName",
    value: form.serviceSection.providerName,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Duration"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "serviceSection.duration",
    value: form.serviceSection.duration,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Schedule"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "serviceSection.schedule",
    value: form.serviceSection.schedule,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Delivery Mode"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "serviceSection.deliveryMode",
    value: form.serviceSection.deliveryMode,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Base Amount"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "paymentSection.baseAmount",
    type: "number",
    value: form.paymentSection.baseAmount,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Tax"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "paymentSection.tax",
    type: "number",
    value: form.paymentSection.tax,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Discount"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "paymentSection.discount",
    type: "number",
    value: form.paymentSection.discount,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Total Amount"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "paymentSection.totalAmount",
    type: "number",
    value: form.paymentSection.totalAmount,
    onChange: handleFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  }))), addError && /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-red-500 text-sm"
  }, addError), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-end gap-4"
  }, /*#__PURE__*/_react["default"].createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setShowAddModal(false);
    },
    className: "px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
  }, "Cancel"), /*#__PURE__*/_react["default"].createElement("button", {
    type: "submit",
    disabled: addLoading,
    className: "px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors disabled:opacity-50"
  }, addLoading ? 'Adding...' : 'Add Invoice'))))), editInvoiceId && /*#__PURE__*/_react["default"].createElement("div", {
    className: "fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-between items-center mb-4"
  }, /*#__PURE__*/_react["default"].createElement("h2", {
    className: "text-xl font-bold"
  }, "Edit Invoice"), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      return setEditInvoiceId(null);
    },
    className: "text-gray-500 hover:text-gray-700"
  }, "\u2715")), editForm && /*#__PURE__*/_react["default"].createElement("form", {
    onSubmit: handleEditSubmit,
    className: "space-y-4"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-4"
  }, /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Invoice Number"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "invoiceNumber",
    value: editForm.invoiceNumber,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Date of Issue"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "dateOfIssue",
    type: "date",
    value: editForm.dateOfIssue,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Payment Status"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "paymentStatus",
    value: editForm.paymentStatus,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Customer Name"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "customerInfo.name",
    value: editForm.customerInfo.name,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Customer Email"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "customerInfo.email",
    value: editForm.customerInfo.email,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Customer Phone"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "customerInfo.phoneNumber",
    value: editForm.customerInfo.phoneNumber,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Customer ID"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "customerInfo.customerId",
    value: editForm.customerInfo.customerId,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Service Title"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "serviceSection.serviceTitle",
    value: editForm.serviceSection.serviceTitle,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Provider Name"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "serviceSection.providerName",
    value: editForm.serviceSection.providerName,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Duration"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "serviceSection.duration",
    value: editForm.serviceSection.duration,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Schedule"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "serviceSection.schedule",
    value: editForm.serviceSection.schedule,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Delivery Mode"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "serviceSection.deliveryMode",
    value: editForm.serviceSection.deliveryMode,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Base Amount"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "paymentSection.baseAmount",
    type: "number",
    value: editForm.paymentSection.baseAmount,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Tax"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "paymentSection.tax",
    type: "number",
    value: editForm.paymentSection.tax,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Discount"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "paymentSection.discount",
    type: "number",
    value: editForm.paymentSection.discount,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  })), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("label", {
    className: "block text-sm font-medium text-gray-700 mb-1"
  }, "Total Amount"), /*#__PURE__*/_react["default"].createElement("input", {
    name: "paymentSection.totalAmount",
    type: "number",
    value: editForm.paymentSection.totalAmount,
    onChange: handleEditFormChange,
    required: true,
    className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
  }))), editError && /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-red-500 text-sm"
  }, editError), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-end gap-4"
  }, /*#__PURE__*/_react["default"].createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setEditInvoiceId(null);
    },
    className: "px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
  }, "Cancel"), /*#__PURE__*/_react["default"].createElement("button", {
    type: "submit",
    disabled: editLoading,
    className: "px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors disabled:opacity-50"
  }, editLoading ? 'Saving...' : 'Save'))))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white rounded-lg shadow"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "p-6"
  }, /*#__PURE__*/_react["default"].createElement("h3", {
    className: "text-lg font-semibold mb-4"
  }, "Available Invoices"), invoices.length === 0 ? /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-center py-8 text-gray-500"
  }, /*#__PURE__*/_react["default"].createElement("p", null, "No invoices available yet"), /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-sm"
  }, "Invoices will appear here when generated")) : /*#__PURE__*/_react["default"].createElement("div", {
    className: "space-y-4"
  }, invoices.map(function (invoice) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      key: invoice._id,
      className: "border p-4 relative cursor-pointer hover:shadow-lg transition-shadow rounded-lg",
      onClick: function onClick(e) {
        if (e.target.closest('button')) return;
        setDetailInvoice(invoice);
      }
    }, /*#__PURE__*/_react["default"].createElement("button", {
      className: "absolute top-3 right-3 p-2 hover:bg-gray-100 rounded-md",
      onClick: function onClick(e) {
        e.stopPropagation();
        handleEditClick(invoice);
      }
    }, "\u270F\uFE0F"), /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex flex-col md:flex-row md:justify-between md:items-center gap-2"
    }, /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("div", {
      className: "font-semibold text-lg"
    }, invoice.invoiceNumber), /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-sm text-gray-500"
    }, "Issued: ", invoice.dateOfIssue), /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-sm text-gray-500"
    }, "Status: ", /*#__PURE__*/_react["default"].createElement("span", {
      className: invoice.paymentStatus === 'Paid' ? 'text-green-600' : 'text-yellow-600'
    }, invoice.paymentStatus))), /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-sm"
    }, /*#__PURE__*/_react["default"].createElement("div", null, "Customer: ", invoice.customerInfo.name, " (", invoice.customerInfo.email, ")"), /*#__PURE__*/_react["default"].createElement("div", null, "Service: ", invoice.serviceSection.serviceTitle, " (", invoice.serviceSection.duration, ")"), /*#__PURE__*/_react["default"].createElement("div", null, "Provider: ", invoice.serviceSection.providerName), /*#__PURE__*/_react["default"].createElement("div", null, "Schedule: ", invoice.serviceSection.schedule), /*#__PURE__*/_react["default"].createElement("div", null, "Mode: ", invoice.serviceSection.deliveryMode)), /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-right"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "font-bold text-xl"
    }, "\u20B9", invoice.paymentSection.totalAmount.toLocaleString()), /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-xs text-gray-400"
    }, "Base: \u20B9", invoice.paymentSection.baseAmount.toLocaleString(), " | Tax: \u20B9", invoice.paymentSection.tax.toLocaleString(), " | Discount: \u20B9", invoice.paymentSection.discount.toLocaleString()))));
  })))));
};
var _default = exports["default"] = PowrBaseInvoicesAdmin;