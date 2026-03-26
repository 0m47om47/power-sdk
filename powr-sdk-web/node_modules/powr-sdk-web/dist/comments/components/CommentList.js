"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _CommentItem = _interopRequireDefault(require("./CommentItem"));
var _Loader = _interopRequireDefault(require("./Loader"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var CommentList = function CommentList(_ref) {
  var comments = _ref.comments,
    isLoading = _ref.isLoading,
    showTimestamp = _ref.showTimestamp,
    onImageClick = _ref.onImageClick;
  if (isLoading) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "powrbase-loading",
      style: {
        textAlign: 'center',
        color: '#555',
        marginTop: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '10px'
      }
    }, /*#__PURE__*/_react["default"].createElement(_Loader["default"], {
      size: "medium",
      color: "#28a745"
    }));
  }
  if (comments.length === 0) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "powrbase-no-comments",
      style: {
        textAlign: 'center',
        color: '#555',
        marginTop: '20px'
      }
    }, "No comments yet. Be the first to comment!");
  }
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "powrbase-comments-list",
    style: {
      flexGrow: 1,
      overflowY: 'auto',
      paddingRight: '10px',
      paddingLeft: '5px',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none',
      '&::-webkit-scrollbar': {
        display: 'none'
      },
      minHeight: '400px'
    }
  }, comments.map(function (dateGroup, groupIndex) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      key: dateGroup.date || groupIndex
    }, /*#__PURE__*/_react["default"].createElement("div", {
      style: {
        textAlign: 'center',
        margin: '15px 0',
        position: 'sticky',
        top: '0',
        zIndex: 1
      }
    }, /*#__PURE__*/_react["default"].createElement("span", {
      style: {
        backgroundColor: '#e0e0e0',
        padding: '4px 12px',
        borderRadius: '15px',
        fontSize: '12px',
        color: '#555',
        fontWeight: '500'
      }
    }, dateGroup.date)), dateGroup.comments.map(function (comment) {
      return /*#__PURE__*/_react["default"].createElement(_CommentItem["default"], {
        key: comment._id,
        comment: comment,
        showTimestamp: showTimestamp,
        onImageClick: onImageClick
      });
    }));
  }));
};
CommentList.propTypes = {
  comments: _propTypes["default"].arrayOf(_propTypes["default"].shape({
    date: _propTypes["default"].string,
    comments: _propTypes["default"].arrayOf(_propTypes["default"].shape({
      _id: _propTypes["default"].string.isRequired,
      comment: _propTypes["default"].string,
      files: _propTypes["default"].array,
      formattedTime: _propTypes["default"].string
    }))
  })).isRequired,
  isLoading: _propTypes["default"].bool,
  showTimestamp: _propTypes["default"].bool,
  onImageClick: _propTypes["default"].func.isRequired
};
var _default = exports["default"] = CommentList;