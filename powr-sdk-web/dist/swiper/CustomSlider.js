"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var CustomSlider = function CustomSlider(_ref) {
  var children = _ref.children,
    _ref$autoplay = _ref.autoplay,
    autoplay = _ref$autoplay === void 0 ? true : _ref$autoplay,
    _ref$delay = _ref.delay,
    delay = _ref$delay === void 0 ? 5000 : _ref$delay;
  var _useState = (0, _react.useState)(0),
    _useState2 = _slicedToArray(_useState, 2),
    currentSlide = _useState2[0],
    setCurrentSlide = _useState2[1];
  var _useState3 = (0, _react.useState)(false),
    _useState4 = _slicedToArray(_useState3, 2),
    isTransitioning = _useState4[0],
    setIsTransitioning = _useState4[1];
  var slides = _react["default"].Children.toArray(children);
  var autoplayRef = (0, _react.useRef)(null);
  var goToSlide = function goToSlide(index) {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide(index);
    setTimeout(function () {
      return setIsTransitioning(false);
    }, 500); // Match transition duration
  };
  var nextSlide = function nextSlide() {
    var next = (currentSlide + 1) % slides.length;
    goToSlide(next);
  };
  var prevSlide = function prevSlide() {
    var prev = (currentSlide - 1 + slides.length) % slides.length;
    goToSlide(prev);
  };
  (0, _react.useEffect)(function () {
    if (autoplay) {
      autoplayRef.current = setInterval(nextSlide, delay);
    }
    return function () {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    };
  }, [currentSlide, autoplay, delay]);
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "relative w-full h-full overflow-hidden"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "relative w-full h-full transition-opacity duration-500",
    style: {
      opacity: isTransitioning ? 0 : 1
    }
  }, slides[currentSlide]), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: prevSlide,
    className: "absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all",
    "aria-label": "Previous slide"
  }, /*#__PURE__*/_react["default"].createElement("svg", {
    className: "w-6 h-6",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/_react["default"].createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M15 19l-7-7 7-7"
  }))), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: nextSlide,
    className: "absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all",
    "aria-label": "Next slide"
  }, /*#__PURE__*/_react["default"].createElement("svg", {
    className: "w-6 h-6",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/_react["default"].createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M9 5l7 7-7 7"
  }))), /*#__PURE__*/_react["default"].createElement("div", {
    className: "absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2"
  }, slides.map(function (_, index) {
    return /*#__PURE__*/_react["default"].createElement("button", {
      key: index,
      onClick: function onClick() {
        return goToSlide(index);
      },
      className: "w-2 h-2 rounded-full transition-all ".concat(currentSlide === index ? 'bg-white scale-125' : 'bg-white/50'),
      "aria-label": "Go to slide ".concat(index + 1)
    });
  })));
};
var _default = exports["default"] = CustomSlider;