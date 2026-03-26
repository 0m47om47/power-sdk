"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _index = _interopRequireDefault(require("../../uploader/index.js"));
var _Loader = _interopRequireDefault(require("./Loader"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var UploadModal = function UploadModal(_ref) {
  var showUploadModal = _ref.showUploadModal,
    setShowUploadModal = _ref.setShowUploadModal,
    projectId = _ref.projectId,
    onUploadComplete = _ref.onUploadComplete,
    onUploadError = _ref.onUploadError,
    isUploading = _ref.isUploading;
  if (!showUploadModal) return null;
  return /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    },
    onClick: function onClick() {
      return setShowUploadModal(false);
    }
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '12px',
      width: '50%',
      maxWidth: '600px',
      maxHeight: '60vh',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
    },
    onClick: function onClick(e) {
      return e.stopPropagation();
    }
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    }
  }, /*#__PURE__*/_react["default"].createElement("h3", {
    style: {
      margin: 0,
      fontSize: '18px',
      fontWeight: '500'
    }
  }, "Upload Files"), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      return setShowUploadModal(false);
    },
    style: {
      border: 'none',
      background: 'none',
      fontSize: '24px',
      cursor: 'pointer',
      color: '#666'
    }
  }, "\xD7")), /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      backgroundColor: '#ffffff',
      padding: '10px',
      borderRadius: '8px',
      width: '80%',
      maxWidth: '260px',
      overflowY: 'auto',
      justifyContent: 'center',
      alignItems: 'center',
      display: 'flex',
      flexDirection: 'column',
      margin: '0 auto'
    }
  }, isUploading ? /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '10px',
      padding: '20px'
    }
  }, /*#__PURE__*/_react["default"].createElement(_Loader["default"], {
    size: "medium",
    color: "#28a745"
  }), /*#__PURE__*/_react["default"].createElement("span", {
    style: {
      color: '#555'
    }
  }, "Uploading files...")) : /*#__PURE__*/_react["default"].createElement(_index["default"], {
    projectId: projectId,
    onUploadComplete: onUploadComplete,
    onUploadError: onUploadError,
    maxFiles: 10,
    showPreview: true,
    showProgress: true
  }))));
};
UploadModal.propTypes = {
  showUploadModal: _propTypes["default"].bool.isRequired,
  setShowUploadModal: _propTypes["default"].func.isRequired,
  projectId: _propTypes["default"].string.isRequired,
  onUploadComplete: _propTypes["default"].func.isRequired,
  onUploadError: _propTypes["default"].func.isRequired,
  isUploading: _propTypes["default"].bool
};
var _default = exports["default"] = UploadModal;