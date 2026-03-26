"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireDefault(require("react"));
var _powrSdkWeb = require("powr-sdk-web");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var BlogCard = function BlogCard(_ref) {
  var imageUrl = _ref.imageUrl,
    tags = _ref.tags,
    title = _ref.title,
    description = _ref.description,
    author = _ref.author,
    date = _ref.date,
    projectId = _ref.projectId,
    userId = _ref.userId,
    contentId = _ref.contentId;
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: "bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col transition-transform hover:scale-105 duration-200 w-full"
  }, /*#__PURE__*/_react["default"].createElement("img", {
    src: imageUrl || "https://tse3.mm.bing.net/th/id/OIP.rlpNF9-6aK12Vm8dSRAGjgHaHa?pid=Api&P=0&h=220",
    alt: title,
    className: "w-full h-48 object-cover object-center"
  }), /*#__PURE__*/_react["default"].createElement("div", {
    className: "p-6 flex flex-col flex-1"
  }, /*#__PURE__*/_react["default"].createElement("h3", {
    className: "text-xl font-bold mb-2 text-gray-900"
  }, title), /*#__PURE__*/_react["default"].createElement("p", {
    className: "text-gray-600 text-sm flex-1 mb-4"
  }, description), /*#__PURE__*/_react["default"].createElement("div", {
    className: "flex items-center justify-between mt-auto pt-2"
  }, /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("div", {
    className: "font-semibold text-sm text-gray-800"
  }, author || 'Unknown'), /*#__PURE__*/_react["default"].createElement("div", {
    className: "text-xs text-gray-500"
  }, date)), /*#__PURE__*/_react["default"].createElement(_powrSdkWeb.PowrLike, {
    userId: userId,
    projectId: projectId,
    contentId: contentId
  }))));
};
var _default = exports["default"] = BlogCard;