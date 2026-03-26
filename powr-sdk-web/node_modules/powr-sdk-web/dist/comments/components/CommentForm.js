"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _Loader = _interopRequireDefault(require("./Loader"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var CommentForm = function CommentForm(_ref) {
  var newComment = _ref.newComment,
    setNewComment = _ref.setNewComment,
    handlePostComment = _ref.handlePostComment,
    isPosting = _ref.isPosting,
    isUploading = _ref.isUploading,
    selectedFiles = _ref.selectedFiles,
    setShowUploadModal = _ref.setShowUploadModal,
    handleRemoveUploadedFile = _ref.handleRemoveUploadedFile;
  return /*#__PURE__*/_react["default"].createElement(_react["default"].Fragment, null, selectedFiles.length > 0 && /*#__PURE__*/_react["default"].createElement("div", {
    className: "powrbase-attachment-preview",
    style: {
      marginTop: '15px',
      padding: '10px',
      border: '1px solid #eee',
      borderRadius: '8px',
      backgroundColor: '#f9f9f9',
      marginBottom: '15px'
    }
  }, selectedFiles.map(function (file, index) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      key: index,
      style: {
        marginBottom: '10px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }
    }, file.type && file.type.startsWith('image/') ? /*#__PURE__*/_react["default"].createElement("img", {
      src: file.url,
      alt: file.name,
      style: {
        width: '50px',
        height: '50px',
        objectFit: 'cover',
        borderRadius: '4px'
      }
    }) : /*#__PURE__*/_react["default"].createElement("span", {
      style: {
        fontSize: '24px'
      }
    }, "\uD83D\uDCCE"), /*#__PURE__*/_react["default"].createElement("span", {
      style: {
        fontSize: '14px',
        flexGrow: 1
      }
    }, file.name), /*#__PURE__*/_react["default"].createElement("button", {
      onClick: function onClick() {
        return handleRemoveUploadedFile(index);
      },
      style: {
        border: 'none',
        background: 'none',
        cursor: 'pointer',
        fontSize: '18px',
        color: '#888'
      }
    }, "\xD7"));
  })), /*#__PURE__*/_react["default"].createElement("div", {
    className: "powrbase-comment-form",
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      marginTop: selectedFiles.length > 0 ? '0' : '15px',
      padding: '8px 15px',
      backgroundColor: selectedFiles.length > 0 ? 'transparent' : '#ffffff',
      borderRadius: '25px',
      gap: '8px',
      boxShadow: selectedFiles.length > 0 ? 'none' : '0 2px 8px rgba(0,0,0,0.05)'
    }
  }, /*#__PURE__*/_react["default"].createElement("button", {
    style: {
      borderRadius: '50%',
      width: '35px',
      height: '35px',
      border: 'none',
      backgroundColor: 'transparent',
      color: isUploading ? '#cccccc' : '#555',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      cursor: isUploading ? 'not-allowed' : 'pointer',
      fontSize: '20px',
      flexShrink: 0
    },
    onClick: function onClick() {
      return setShowUploadModal(true);
    },
    disabled: isUploading || isPosting
  }, "+"), /*#__PURE__*/_react["default"].createElement("textarea", {
    className: "powrbase-comment-input",
    placeholder: selectedFiles.length > 0 ? 'Add a caption...' : 'Write a comment...',
    value: newComment,
    onChange: function onChange(e) {
      return setNewComment(e.target.value);
    },
    rows: 1,
    style: {
      flexGrow: 1,
      border: 'none',
      outline: 'none',
      padding: '8px 0',
      fontSize: '16px',
      resize: 'none',
      backgroundColor: 'transparent',
      minHeight: '20px',
      maxHeight: '100px',
      overflowY: 'auto'
    }
  }), /*#__PURE__*/_react["default"].createElement("button", {
    className: "powrbase-comment-submit",
    onClick: handlePostComment,
    disabled: isPosting || isUploading || !newComment.trim() && selectedFiles.length === 0,
    style: {
      borderRadius: '50%',
      width: '35px',
      height: '35px',
      border: 'none',
      backgroundColor: isPosting || isUploading || !newComment.trim() && selectedFiles.length === 0 ? '#cccccc' : '#28a745',
      color: 'white',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      cursor: isPosting || isUploading || !newComment.trim() && selectedFiles.length === 0 ? 'not-allowed' : 'pointer',
      fontSize: '18px',
      flexShrink: 0,
      transition: 'background-color 0.2s ease-in-out'
    }
  }, isPosting || isUploading ? /*#__PURE__*/_react["default"].createElement(_Loader["default"], {
    size: "small",
    color: "white"
  }) : "\u25BA")));
};
CommentForm.propTypes = {
  newComment: _propTypes["default"].string.isRequired,
  setNewComment: _propTypes["default"].func.isRequired,
  handlePostComment: _propTypes["default"].func.isRequired,
  isPosting: _propTypes["default"].bool,
  isUploading: _propTypes["default"].bool,
  selectedFiles: _propTypes["default"].array.isRequired,
  setShowUploadModal: _propTypes["default"].func.isRequired,
  handleRemoveUploadedFile: _propTypes["default"].func.isRequired
};
var _default = exports["default"] = CommentForm;