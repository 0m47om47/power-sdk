"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _admin = _interopRequireDefault(require("../users/admin"));
var _admin2 = _interopRequireDefault(require("../functions/admin"));
var _admin3 = _interopRequireDefault(require("../notifications/admin"));
var _admin4 = _interopRequireDefault(require("../invoices/admin"));
var _admin5 = _interopRequireDefault(require("../slides/admin"));
var _admin6 = _interopRequireDefault(require("../forms/admin"));
var _admin7 = _interopRequireDefault(require("../waitlists/admin"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; } // Import all admin components
var AdminDashboard = function AdminDashboard(_ref) {
  var projectId = _ref.projectId,
    _ref$adminCards = _ref.adminCards,
    adminCards = _ref$adminCards === void 0 ? [] : _ref$adminCards,
    _ref$theme = _ref.theme,
    theme = _ref$theme === void 0 ? "default" : _ref$theme;
  var _useState = (0, _react.useState)(null),
    _useState2 = _slicedToArray(_useState, 2),
    currentSection = _useState2[0],
    setCurrentSection = _useState2[1];
  var getThemeStyles = function getThemeStyles() {
    var baseStyles = {
      container: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
        padding: '24px',
        maxWidth: '1200px',
        margin: '0 auto'
      },
      header: {
        marginBottom: '32px'
      },
      title: {
        fontSize: '32px',
        fontWeight: '800',
        color: '#1f2937',
        margin: '0 0 8px 0',
        lineHeight: '1.2'
      },
      subtitle: {
        fontSize: '16px',
        color: '#6b7280',
        margin: '0'
      },
      backButton: {
        background: 'none',
        border: 'none',
        color: '#3b82f6',
        fontSize: '16px',
        cursor: 'pointer',
        padding: '8px 0',
        marginBottom: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      },
      grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px',
        marginBottom: '32px'
      },
      card: {
        background: '#ffffff',
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        padding: '24px',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
      },
      cardHover: {
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        transform: 'translateY(-2px)'
      },
      cardHeader: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '16px'
      },
      cardIcon: {
        width: '24px',
        height: '24px',
        marginRight: '12px'
      },
      cardTitle: {
        fontSize: '18px',
        fontWeight: '600',
        color: '#1f2937',
        margin: '0'
      },
      cardDescription: {
        fontSize: '14px',
        color: '#6b7280',
        margin: '0 0 16px 0',
        lineHeight: '1.5'
      },
      cardButton: {
        width: '100%',
        padding: '12px 16px',
        background: '#3b82f6',
        color: '#ffffff',
        border: 'none',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '500',
        cursor: 'pointer',
        transition: 'background-color 0.2s ease'
      },
      cardButtonHover: {
        background: '#2563eb'
      },
      statsCard: {
        background: '#ffffff',
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        padding: '24px',
        marginTop: '32px'
      },
      statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '16px'
      },
      statItem: {
        textAlign: 'center'
      },
      statValue: {
        fontSize: '24px',
        fontWeight: '700',
        color: '#3b82f6',
        margin: '0 0 4px 0'
      },
      statLabel: {
        fontSize: '14px',
        color: '#6b7280',
        margin: '0'
      },
      sectionContainer: {
        background: '#ffffff',
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        padding: '24px',
        marginTop: '16px'
      }
    };

    // Theme variations
    if (theme === 'dark') {
      baseStyles.container.backgroundColor = '#1f2937';
      baseStyles.title.color = '#f9fafb';
      baseStyles.subtitle.color = '#9ca3af';
      baseStyles.card.backgroundColor = '#374151';
      baseStyles.card.borderColor = '#4b5563';
      baseStyles.cardTitle.color = '#f9fafb';
      baseStyles.cardDescription.color = '#9ca3af';
      baseStyles.statsCard.backgroundColor = '#374151';
      baseStyles.statsCard.borderColor = '#4b5563';
      baseStyles.statLabel.color = '#9ca3af';
      baseStyles.sectionContainer.backgroundColor = '#374151';
      baseStyles.sectionContainer.borderColor = '#4b5563';
    }
    return baseStyles;
  };
  var styles = getThemeStyles();
  var handleCardClick = function handleCardClick(card) {
    setCurrentSection(card.title.toLowerCase());
  };
  var handleBackToDashboard = function handleBackToDashboard() {
    setCurrentSection(null);
  };
  var renderAdminSection = function renderAdminSection() {
    var sectionProps = {
      projectId: projectId,
      theme: theme === 'dark' ? 'dark' : 'blue'
    };
    switch (currentSection) {
      case 'users':
        return /*#__PURE__*/_react["default"].createElement(_admin["default"], _extends({}, sectionProps, {
          showActions: true
        }));
      case 'functions':
        return /*#__PURE__*/_react["default"].createElement(_admin2["default"], sectionProps);
      case 'notifications':
        return /*#__PURE__*/_react["default"].createElement(_admin3["default"], sectionProps);
      case 'invoices':
        return /*#__PURE__*/_react["default"].createElement(_admin4["default"], sectionProps);
      case 'slides':
        return /*#__PURE__*/_react["default"].createElement(_admin5["default"], sectionProps);
      case 'forms':
        return /*#__PURE__*/_react["default"].createElement(_admin6["default"], sectionProps);
      case 'waitlist':
        return /*#__PURE__*/_react["default"].createElement(_admin7["default"], sectionProps);
      default:
        return null;
    }
  };
  if (!projectId) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      style: _objectSpread(_objectSpread({}, styles.container), {}, {
        textAlign: 'center',
        padding: '40px'
      })
    }, /*#__PURE__*/_react["default"].createElement("p", {
      style: {
        color: '#6b7280',
        fontSize: '16px'
      }
    }, "Project ID is required for admin functionality"));
  }

  // If a section is selected, show that section
  if (currentSection) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      style: styles.container
    }, /*#__PURE__*/_react["default"].createElement("button", {
      style: styles.backButton,
      onClick: handleBackToDashboard
    }, "\u2190 Back to Dashboard"), /*#__PURE__*/_react["default"].createElement("div", {
      style: styles.header
    }, /*#__PURE__*/_react["default"].createElement("h1", {
      style: styles.title
    }, currentSection.charAt(0).toUpperCase() + currentSection.slice(1), " Management"), /*#__PURE__*/_react["default"].createElement("p", {
      style: styles.subtitle
    }, "Manage your ", currentSection, " settings")), /*#__PURE__*/_react["default"].createElement("div", {
      style: styles.sectionContainer
    }, renderAdminSection()));
  }

  // Show the main dashboard
  return /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.container
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.header
  }, /*#__PURE__*/_react["default"].createElement("h1", {
    style: styles.title
  }, "Admin Dashboard"), /*#__PURE__*/_react["default"].createElement("p", {
    style: styles.subtitle
  }, "Manage your project settings and users")), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.grid
  }, adminCards.map(function (card, index) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      key: card.href || index,
      style: styles.card,
      onMouseEnter: function onMouseEnter(e) {
        e.currentTarget.style.transform = styles.cardHover.transform;
        e.currentTarget.style.boxShadow = styles.cardHover.boxShadow;
      },
      onMouseLeave: function onMouseLeave(e) {
        e.currentTarget.style.transform = 'none';
        e.currentTarget.style.boxShadow = styles.card.boxShadow;
      },
      onClick: function onClick() {
        return handleCardClick(card);
      }
    }, /*#__PURE__*/_react["default"].createElement("div", {
      style: styles.cardHeader
    }, card.icon && /*#__PURE__*/_react["default"].createElement("div", {
      style: _objectSpread(_objectSpread({}, styles.cardIcon), {}, {
        color: '#3b82f6'
      })
    }, /*#__PURE__*/_react["default"].createElement(card.icon)), /*#__PURE__*/_react["default"].createElement("h3", {
      style: styles.cardTitle
    }, card.title)), /*#__PURE__*/_react["default"].createElement("p", {
      style: styles.cardDescription
    }, card.description), /*#__PURE__*/_react["default"].createElement("button", {
      style: styles.cardButton,
      onMouseEnter: function onMouseEnter(e) {
        e.target.style.background = styles.cardButtonHover.background;
      },
      onMouseLeave: function onMouseLeave(e) {
        e.target.style.background = styles.cardButton.background;
      }
    }, "Manage ", card.title));
  })), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.statsCard
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.cardHeader
  }, /*#__PURE__*/_react["default"].createElement("h3", {
    style: styles.cardTitle
  }, "Quick Stats")), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.statsGrid
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.statItem
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.statValue
  }, "0"), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.statLabel
  }, "Total Users")), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.statItem
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.statValue
  }, "0"), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.statLabel
  }, "Active Projects")), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.statItem
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.statValue
  }, "0"), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.statLabel
  }, "Pending Tasks")))));
};
AdminDashboard.propTypes = {
  projectId: _propTypes["default"].string.isRequired,
  adminCards: _propTypes["default"].arrayOf(_propTypes["default"].shape({
    title: _propTypes["default"].string.isRequired,
    description: _propTypes["default"].string.isRequired,
    icon: _propTypes["default"].elementType
  })),
  theme: _propTypes["default"].oneOf(['default', 'dark'])
};
var _default = exports["default"] = AdminDashboard;