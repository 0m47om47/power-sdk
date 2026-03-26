"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var CommentItem = function CommentItem(_ref) {
  var comment = _ref.comment,
    showTimestamp = _ref.showTimestamp,
    onImageClick = _ref.onImageClick;
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "powrbase-comment",
    style: {
      marginBottom: '12px',
      padding: '8px 75px 8px 12px',
      borderRadius: '18px 18px 5px 18px',
      backgroundColor: '#ffffff',
      wordBreak: 'break-word',
      maxWidth: '80%',
      marginRight: 'auto',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      alignSelf: 'flex-start',
      width: 'fit-content',
      minWidth: '0'
    }
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "powrbase-comment-content"
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "powrbase-comment-header"
  }, comment.comment && /*#__PURE__*/_react["default"].createElement("div", {
    className: "powrbase-comment-text",
    style: {
      fontSize: '15px',
      lineHeight: '1.4',
      marginTop: '5px'
    }
  }, comment.comment), comment.files && Array.isArray(comment.files) && comment.files.length > 0 && /*#__PURE__*/_react["default"].createElement("div", {
    className: "powrbase-comment-attachments",
    style: {
      marginTop: '10px'
    }
  }, comment.files.map(function (file, index) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      key: index,
      style: {
        marginBottom: '5px'
      }
    }, /*#__PURE__*/_react["default"].createElement("div", {
      onClick: function onClick() {
        return file.type && file.type.startsWith('image/') ? onImageClick(file.url) : window.open(file.url, '_blank');
      },
      style: {
        cursor: 'pointer'
      }
    }, file.type && file.type.startsWith('image/') ? /*#__PURE__*/_react["default"].createElement("img", {
      src: file.url,
      alt: file.name,
      style: {
        maxWidth: '200px',
        maxHeight: '200px',
        height: 'auto',
        borderRadius: '8px',
        cursor: 'pointer'
      }
    }) : /*#__PURE__*/_react["default"].createElement("a", {
      href: file.url,
      target: "_blank",
      rel: "noopener noreferrer",
      style: {
        textDecoration: 'none',
        color: '#007bff',
        fontSize: '14px'
      }
    }, "\uD83D\uDCCE ", file.name, " (", file.size ? (file.size / 1024).toFixed(2) + ' KB' : 'N/A', ")")));
  })))), showTimestamp && /*#__PURE__*/_react["default"].createElement("span", {
    className: "powrbase-comment-time",
    style: {
      fontSize: '11px',
      color: '#888',
      position: 'absolute',
      bottom: '2px',
      right: '10px'
    }
  }, comment.formattedTime || 'Time unavailable'));
};
CommentItem.propTypes = {
  comment: _propTypes["default"].shape({
    comment: _propTypes["default"].string,
    files: _propTypes["default"].array,
    formattedTime: _propTypes["default"].string
  }).isRequired,
  showTimestamp: _propTypes["default"].bool,
  onImageClick: _propTypes["default"].func.isRequired
};
var _default = exports["default"] = CommentItem;