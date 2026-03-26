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
var PowrBaseUsersAdmin = function PowrBaseUsersAdmin(_ref) {
  var apiUrl = _ref.apiUrl,
    projectId = _ref.projectId,
    _ref$theme = _ref.theme,
    theme = _ref$theme === void 0 ? "blue" : _ref$theme,
    _ref$onUserClick = _ref.onUserClick,
    onUserClick = _ref$onUserClick === void 0 ? null : _ref$onUserClick,
    _ref$showActions = _ref.showActions,
    showActions = _ref$showActions === void 0 ? true : _ref$showActions;
  var _useState = (0, _react.useState)([]),
    _useState2 = _slicedToArray(_useState, 2),
    users = _useState2[0],
    setUsers = _useState2[1];
  var _useState3 = (0, _react.useState)(true),
    _useState4 = _slicedToArray(_useState3, 2),
    loading = _useState4[0],
    setLoading = _useState4[1];
  var _useState5 = (0, _react.useState)(null),
    _useState6 = _slicedToArray(_useState5, 2),
    error = _useState6[0],
    setError = _useState6[1];
  (0, _react.useEffect)(function () {
    fetchUsers();
  }, [projectId]);
  var fetchUsers = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var _yield$apiCall, data, ok, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.p = 0;
            setLoading(true);
            _context.n = 1;
            return (0, _auth.apiCall)(apiUrl, "/profiles", projectId);
          case 1:
            _yield$apiCall = _context.v;
            data = _yield$apiCall.data;
            ok = _yield$apiCall.ok;
            if (ok) {
              _context.n = 2;
              break;
            }
            throw new Error('Failed to fetch users');
          case 2:
            if (data.success) {
              setUsers(data.users || []);
            } else {
              setError(data.message || 'Failed to fetch users');
            }
            _context.n = 4;
            break;
          case 3:
            _context.p = 3;
            _t = _context.v;
            setError(_t.message);
          case 4:
            _context.p = 4;
            setLoading(false);
            return _context.f(4);
          case 5:
            return _context.a(2);
        }
      }, _callee, null, [[0, 3, 4, 5]]);
    }));
    return function fetchUsers() {
      return _ref2.apply(this, arguments);
    };
  }();
  var getBadgeVariant = function getBadgeVariant(access) {
    if (access === 100) return "bg-red-100 text-red-800";
    if (access === 900) return "bg-blue-100 text-blue-800";
    return "bg-gray-100 text-gray-800";
  };
  var getBadgeText = function getBadgeText(access) {
    if (access === 100) return "Admin";
    if (access === 900) return "Client";
    return "Employee";
  };
  var formatDate = function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString();
  };
  if (loading) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex items-center justify-center p-8"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-gray-500"
    }, "Loading users..."));
  }
  if (error) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex items-center justify-center p-8"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-red-500"
    }, "Error: ", error));
  }
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white rounded-lg shadow"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "px-6 py-4 border-b border-gray-200"
  }, /*#__PURE__*/_react["default"].createElement("h3", {
    className: "text-lg font-medium text-gray-900"
  }, "Project Users"), /*#__PURE__*/_react["default"].createElement("p", {
    className: "mt-1 text-sm text-gray-500"
  }, users.length, " user", users.length !== 1 ? 's' : '', " found")), /*#__PURE__*/_react["default"].createElement("div", {
    className: "overflow-x-auto"
  }, /*#__PURE__*/_react["default"].createElement("table", {
    className: "min-w-full divide-y divide-gray-200"
  }, /*#__PURE__*/_react["default"].createElement("thead", {
    className: "bg-gray-50"
  }, /*#__PURE__*/_react["default"].createElement("tr", null, /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  }, "User"), /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  }, "Role"), /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  }, "Joined"), showActions && /*#__PURE__*/_react["default"].createElement("th", {
    className: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  }, "Actions"))), /*#__PURE__*/_react["default"].createElement("tbody", {
    className: "bg-white divide-y divide-gray-200"
  }, users.map(function (user) {
    var _user$fullName;
    return /*#__PURE__*/_react["default"].createElement("tr", {
      key: user._id,
      className: onUserClick ? "cursor-pointer hover:bg-gray-50" : "",
      onClick: function onClick() {
        return onUserClick && onUserClick(user);
      }
    }, /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-6 py-4 whitespace-nowrap"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex items-center"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "flex-shrink-0 h-10 w-10"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center"
    }, /*#__PURE__*/_react["default"].createElement("span", {
      className: "text-sm font-medium text-gray-700"
    }, ((_user$fullName = user.fullName) === null || _user$fullName === void 0 ? void 0 : _user$fullName.charAt(0)) || 'U'))), /*#__PURE__*/_react["default"].createElement("div", {
      className: "ml-4"
    }, /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-sm font-medium text-gray-900"
    }, user.fullName || 'Unknown User'), /*#__PURE__*/_react["default"].createElement("div", {
      className: "text-sm text-gray-500"
    }, user.email || user.phoneNumber || 'No contact info')))), /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-6 py-4 whitespace-nowrap"
    }, /*#__PURE__*/_react["default"].createElement("span", {
      className: "inline-flex px-2 py-1 text-xs font-semibold rounded-full ".concat(getBadgeVariant(user.access))
    }, getBadgeText(user.access))), /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-6 py-4 whitespace-nowrap text-sm text-gray-500"
    }, formatDate(user.createdAt)), showActions && /*#__PURE__*/_react["default"].createElement("td", {
      className: "px-6 py-4 whitespace-nowrap text-sm font-medium"
    }, /*#__PURE__*/_react["default"].createElement("button", {
      className: "text-indigo-600 hover:text-indigo-900 mr-3"
    }, "Edit"), /*#__PURE__*/_react["default"].createElement("button", {
      className: "text-red-600 hover:text-red-900"
    }, "Remove")));
  })))), users.length === 0 && /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-center py-8"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-gray-500"
  }, "No users found for this project")));
};
var _default = exports["default"] = PowrBaseUsersAdmin;