"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var ImageModal = function ImageModal(_ref) {
  var selectedImageUrl = _ref.selectedImageUrl,
    onClose = _ref.onClose;
  if (!selectedImageUrl) return null;
  return /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    },
    onClick: onClose
  }, /*#__PURE__*/_react["default"].createElement("img", {
    src: selectedImageUrl,
    alt: "Enlarged view",
    style: {
      maxWidth: '90%',
      maxHeight: '90%',
      objectFit: 'contain',
      borderRadius: '8px'
    },
    onClick: function onClick(e) {
      return e.stopPropagation();
    }
  }));
};
ImageModal.propTypes = {
  selectedImageUrl: _propTypes["default"].string,
  onClose: _propTypes["default"].func.isRequired
};
var _default = exports["default"] = ImageModal;