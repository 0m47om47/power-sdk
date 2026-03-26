"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
var _auth = require("../utils/auth");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t2 in e) "default" !== _t2 && {}.hasOwnProperty.call(e, _t2) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t2)) && (i.get || i.set) ? o(f, _t2, i) : f[_t2] = e[_t2]); return f; })(e, t); }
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
var PowrBaseInvoice = function PowrBaseInvoice(_ref) {
  var _invoice$customerInfo, _invoice$customerInfo2, _invoice$customerInfo3, _invoice$customerInfo4, _invoice$serviceSecti, _invoice$serviceSecti2, _invoice$serviceSecti3, _invoice$paymentSecti, _invoice$paymentSecti2, _invoice$paymentSecti3, _invoice$paymentSecti4, _invoice$serviceSecti4, _invoice$serviceSecti5;
  var projectId = _ref.projectId,
    invoiceId = _ref.invoiceId,
    apiUrl = _ref.apiUrl;
  var _useState = (0, _react.useState)(null),
    _useState2 = _slicedToArray(_useState, 2),
    invoice = _useState2[0],
    setInvoice = _useState2[1];
  var _useState3 = (0, _react.useState)(true),
    _useState4 = _slicedToArray(_useState3, 2),
    loading = _useState4[0],
    setLoading = _useState4[1];
  (0, _react.useEffect)(function () {
    var fetchInvoice = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var _yield$apiCall, data, ok, _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              _context.p = 0;
              _context.n = 1;
              return (0, _auth.apiCall)(apiUrl, "/invoices/".concat(invoiceId), projectId);
            case 1:
              _yield$apiCall = _context.v;
              data = _yield$apiCall.data;
              ok = _yield$apiCall.ok;
              if (ok) {
                setInvoice(data === null || data === void 0 ? void 0 : data.invoice);
              }
              _context.n = 3;
              break;
            case 2:
              _context.p = 2;
              _t = _context.v;
              console.error("Error fetching invoice:", _t);
            case 3:
              _context.p = 3;
              setLoading(false);
              return _context.f(3);
            case 4:
              return _context.a(2);
          }
        }, _callee, null, [[0, 2, 3, 4]]);
      }));
      return function fetchInvoice() {
        return _ref2.apply(this, arguments);
      };
    }();
    fetchInvoice();
  }, [invoiceId, projectId]);
  if (loading) return /*#__PURE__*/_react["default"].createElement("div", null, "Loading...");
  if (!invoice) return /*#__PURE__*/_react["default"].createElement("div", null, "No invoice found.");
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "z-50 flex items-center justify-center"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white rounded-lg shadow-lg max-w-3xl w-full p-4 md:p-8 relative flex flex-col md:flex-row gap-8",
    style: {
      maxHeight: "90vh",
      overflowY: "auto",
      margin: "5vw",
      boxSizing: "border-box"
    }
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex-1 min-w-0"
  }, /*#__PURE__*/_react["default"].createElement("h2", {
    className: "text-2xl font-bold mb-6"
  }, "Invoice Details"), /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-4"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-lg font-semibold"
  }, invoice.invoiceNumber), /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-gray-500 text-sm"
  }, "Issued: ", invoice.dateOfIssue), /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-sm mt-2"
  }, "Status:", " ", /*#__PURE__*/_react["default"].createElement("span", {
    className: invoice.paymentStatus === "Paid" ? "text-green-600" : "text-yellow-600"
  }, invoice.paymentStatus))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-4"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "font-semibold mb-1"
  }, "Customer"), /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-sm"
  }, (_invoice$customerInfo = invoice.customerInfo) === null || _invoice$customerInfo === void 0 ? void 0 : _invoice$customerInfo.name), /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-sm text-gray-500"
  }, (_invoice$customerInfo2 = invoice.customerInfo) === null || _invoice$customerInfo2 === void 0 ? void 0 : _invoice$customerInfo2.email), /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-sm text-gray-500"
  }, "Phone: ", (_invoice$customerInfo3 = invoice.customerInfo) === null || _invoice$customerInfo3 === void 0 ? void 0 : _invoice$customerInfo3.phoneNumber), /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-sm text-gray-500"
  }, "Customer ID: ", (_invoice$customerInfo4 = invoice.customerInfo) === null || _invoice$customerInfo4 === void 0 ? void 0 : _invoice$customerInfo4.customerId)), /*#__PURE__*/_react["default"].createElement("div", {
    className: "mb-4"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "font-semibold mb-1"
  }, "Service"), /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-sm"
  }, (_invoice$serviceSecti = invoice.serviceSection) === null || _invoice$serviceSecti === void 0 ? void 0 : _invoice$serviceSecti.serviceTitle), /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-sm text-gray-500"
  }, "Provider: ", (_invoice$serviceSecti2 = invoice.serviceSection) === null || _invoice$serviceSecti2 === void 0 ? void 0 : _invoice$serviceSecti2.providerName), /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-sm text-gray-500"
  }, "Duration: ", (_invoice$serviceSecti3 = invoice.serviceSection) === null || _invoice$serviceSecti3 === void 0 ? void 0 : _invoice$serviceSecti3.duration))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "w-full md:w-80 flex-shrink-0 bg-gray-50 rounded-lg p-6 flex flex-col justify-between"
  }, /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("div", {
    className: "font-semibold mb-2"
  }, "Payment Summary"), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-between text-sm mb-1"
  }, /*#__PURE__*/_react["default"].createElement("span", null, "Base Amount"), /*#__PURE__*/_react["default"].createElement("span", null, "\u20B9", (_invoice$paymentSecti = invoice.paymentSection) === null || _invoice$paymentSecti === void 0 || (_invoice$paymentSecti = _invoice$paymentSecti.baseAmount) === null || _invoice$paymentSecti === void 0 ? void 0 : _invoice$paymentSecti.toLocaleString())), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-between text-sm mb-1"
  }, /*#__PURE__*/_react["default"].createElement("span", null, "Tax"), /*#__PURE__*/_react["default"].createElement("span", null, "\u20B9", (_invoice$paymentSecti2 = invoice.paymentSection) === null || _invoice$paymentSecti2 === void 0 || (_invoice$paymentSecti2 = _invoice$paymentSecti2.tax) === null || _invoice$paymentSecti2 === void 0 ? void 0 : _invoice$paymentSecti2.toLocaleString())), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-between text-sm mb-1"
  }, /*#__PURE__*/_react["default"].createElement("span", null, "Discount"), /*#__PURE__*/_react["default"].createElement("span", null, "-\u20B9", (_invoice$paymentSecti3 = invoice.paymentSection) === null || _invoice$paymentSecti3 === void 0 || (_invoice$paymentSecti3 = _invoice$paymentSecti3.discount) === null || _invoice$paymentSecti3 === void 0 ? void 0 : _invoice$paymentSecti3.toLocaleString())), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex justify-between text-base font-bold border-t pt-2 mt-2"
  }, /*#__PURE__*/_react["default"].createElement("span", null, "Total"), /*#__PURE__*/_react["default"].createElement("span", null, "\u20B9", (_invoice$paymentSecti4 = invoice.paymentSection) === null || _invoice$paymentSecti4 === void 0 || (_invoice$paymentSecti4 = _invoice$paymentSecti4.totalAmount) === null || _invoice$paymentSecti4 === void 0 ? void 0 : _invoice$paymentSecti4.toLocaleString()))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "mt-8"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "font-semibold mb-1"
  }, "Schedule"), /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-sm"
  }, (_invoice$serviceSecti4 = invoice.serviceSection) === null || _invoice$serviceSecti4 === void 0 ? void 0 : _invoice$serviceSecti4.schedule), /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-sm text-gray-500"
  }, "Mode: ", (_invoice$serviceSecti5 = invoice.serviceSection) === null || _invoice$serviceSecti5 === void 0 ? void 0 : _invoice$serviceSecti5.deliveryMode)))));
};
var _default = exports["default"] = PowrBaseInvoice;