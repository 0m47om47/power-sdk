"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = PowrBaseActivities;
var _react = _interopRequireWildcard(require("react"));
var _navigation = require("next/navigation");
var _auth = require("../utils/auth");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t2 in e) "default" !== _t2 && {}.hasOwnProperty.call(e, _t2) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t2)) && (i.get || i.set) ? o(f, _t2, i) : f[_t2] = e[_t2]); return f; })(e, t); }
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
function PowrBaseActivities(_ref) {
  var projectId = _ref.projectId,
    contentId = _ref.contentId,
    apiUrl = _ref.apiUrl;
  var _useState = (0, _react.useState)([]),
    _useState2 = _slicedToArray(_useState, 2),
    activities = _useState2[0],
    setActivities = _useState2[1];
  var _useState3 = (0, _react.useState)(null),
    _useState4 = _slicedToArray(_useState3, 2),
    editingTaskId = _useState4[0],
    setEditingTaskId = _useState4[1];
  var _useState5 = (0, _react.useState)(""),
    _useState6 = _slicedToArray(_useState5, 2),
    editedTaskText = _useState6[0],
    setEditedTaskText = _useState6[1];
  var _useState7 = (0, _react.useState)(true),
    _useState8 = _slicedToArray(_useState7, 2),
    loading = _useState8[0],
    setLoading = _useState8[1];
  var _useState9 = (0, _react.useState)(null),
    _useState0 = _slicedToArray(_useState9, 2),
    error = _useState0[0],
    setError = _useState0[1];
  var router = (0, _navigation.useRouter)();
  (0, _react.useEffect)(function () {
    var fetchActivities = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var _yield$apiCall, data, ok, _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              setLoading(true);
              setError(null);
              _context.p = 1;
              _context.n = 2;
              return (0, _auth.apiCall)(apiUrl, "/activities?contentId=".concat(contentId), projectId);
            case 2:
              _yield$apiCall = _context.v;
              data = _yield$apiCall.data;
              ok = _yield$apiCall.ok;
              if (ok && data.success && Array.isArray(data.activities)) {
                setActivities(data.activities);
              } else {
                setError("Failed to load activities");
              }
              _context.n = 4;
              break;
            case 3:
              _context.p = 3;
              _t = _context.v;
              setError("Error fetching activities");
            case 4:
              _context.p = 4;
              setLoading(false);
              return _context.f(4);
            case 5:
              return _context.a(2);
          }
        }, _callee, null, [[1, 3, 4, 5]]);
      }));
      return function fetchActivities() {
        return _ref2.apply(this, arguments);
      };
    }();
    fetchActivities();
  }, [projectId]);
  var handleEdit = function handleEdit(task) {
    setEditingTaskId(task.id);
    setEditedTaskText(task.task);
  };
  var handleSave = function handleSave(taskId) {
    setEditingTaskId(null);
  };
  var getStatusDot = function getStatusDot(status) {
    return status && status.toLowerCase() === "completed" ? "bg-cyan-500" : "bg-yellow-400";
  };
  var updatedActivity = null;
  var createdActivity = null;
  if (activities.length > 0) {
    var sorted = _toConsumableArray(activities).sort(function (a, b) {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
    updatedActivity = sorted[0];
    createdActivity = sorted[sorted.length - 1];
  }
  if (loading) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "p-6"
    }, "Loading activities...");
  }
  if (error) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "p-6 text-red-500"
    }, error);
  }
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "rounded-xl shadow p-6"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex flex-col gap-3"
  }, activities.map(function (item) {
    var _item$activity, _item$activity2, _item$activity3;
    return /*#__PURE__*/_react["default"].createElement("div", {
      key: item._id,
      className: "rounded-lg px-4 py-4 flex flex-col mb-2 shadow-sm",
      style: {
        background: "linear-gradient(90deg, #fff7f0 0%, #f6fbfc 100%)"
      }
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-gray-500 text-xs font-semibold mb-1"
    }, createdActivity && /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex items-center gap-3 mb-2"
    }, /*#__PURE__*/_react["default"].createElement("span", {
      className: "px-2 py-0.5 rounded-md border border-green-200 bg-green-50 text-green-600 text-xs font-semibold"
    }, createdActivity.createdAt ? new Date(createdActivity.createdAt).toLocaleString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }) : "-"))), /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex flex-wrap items-center text-sm gap-4"
    }, /*#__PURE__*/_react["default"].createElement("span", {
      className: "flex items-center gap-1"
    }, /*#__PURE__*/_react["default"].createElement("svg", {
      className: "w-4 h-4 text-blue-400",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/_react["default"].createElement("circle", {
      cx: "12",
      cy: "12",
      r: "10",
      stroke: "currentColor",
      strokeWidth: "2",
      fill: "none"
    }), /*#__PURE__*/_react["default"].createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      d: "M12 8v4l3 3"
    })), /*#__PURE__*/_react["default"].createElement("span", {
      className: "font-semibold text-gray-600"
    }, "Activity:")), /*#__PURE__*/_react["default"].createElement("span", {
      className: "mr-2 font-medium text-gray-800"
    }, ((_item$activity = item.activity) === null || _item$activity === void 0 ? void 0 : _item$activity.activity) || "-"), /*#__PURE__*/_react["default"].createElement("span", {
      className: "flex items-center gap-1"
    }, /*#__PURE__*/_react["default"].createElement("svg", {
      className: "w-4 h-4 text-orange-400",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/_react["default"].createElement("circle", {
      cx: "12",
      cy: "7",
      r: "4"
    }), /*#__PURE__*/_react["default"].createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      d: "M5.5 21a7.5 7.5 0 0113 0"
    })), /*#__PURE__*/_react["default"].createElement("span", {
      className: "font-semibold text-gray-600"
    }, "Done by:")), /*#__PURE__*/_react["default"].createElement("span", {
      className: "mr-2 font-medium text-gray-800"
    }, ((_item$activity2 = item.activity) === null || _item$activity2 === void 0 ? void 0 : _item$activity2.actor) || "-"), /*#__PURE__*/_react["default"].createElement("span", {
      className: "flex items-center gap-1"
    }, /*#__PURE__*/_react["default"].createElement("svg", {
      className: "w-4 h-4 text-green-500",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/_react["default"].createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      d: "M5 13l4 4L19 7"
    })), /*#__PURE__*/_react["default"].createElement("span", {
      className: "font-semibold text-gray-600"
    }, "Action:")), /*#__PURE__*/_react["default"].createElement("span", {
      className: "font-medium text-green-700"
    }, ((_item$activity3 = item.activity) === null || _item$activity3 === void 0 ? void 0 : _item$activity3.action) || "-")));
  })));
}