"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var Loader = function Loader(_ref) {
  var _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'medium' : _ref$size,
    _ref$color = _ref.color,
    color = _ref$color === void 0 ? '#28a745' : _ref$color;
  var sizeMap = {
    small: '20px',
    medium: '30px',
    large: '40px'
  };
  return /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '10px'
    }
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      width: sizeMap[size],
      height: sizeMap[size],
      border: "3px solid ".concat(color, "20"),
      borderTop: "3px solid ".concat(color),
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
      '@keyframes spin': {
        '0%': {
          transform: 'rotate(0deg)'
        },
        '100%': {
          transform: 'rotate(360deg)'
        }
      }
    }
  }));
};
Loader.propTypes = {
  size: _propTypes["default"].oneOf(['small', 'medium', 'large']),
  color: _propTypes["default"].string
};
var _default = exports["default"] = Loader;