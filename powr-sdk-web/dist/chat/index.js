"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _auth = require("../utils/auth");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t6 in e) "default" !== _t6 && {}.hasOwnProperty.call(e, _t6) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t6)) && (i.get || i.set) ? o(f, _t6, i) : f[_t6] = e[_t6]); return f; })(e, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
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
var PowrBaseChat = function PowrBaseChat(_ref) {
  var _selectedConversation;
  var projectId = _ref.projectId,
    apiUrl = _ref.apiUrl,
    onMessageSent = _ref.onMessageSent,
    onConversationCreated = _ref.onConversationCreated,
    onError = _ref.onError,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$style = _ref.style,
    style = _ref$style === void 0 ? {} : _ref$style,
    _ref$theme = _ref.theme,
    theme = _ref$theme === void 0 ? 'default' : _ref$theme;
  var _useState = (0, _react.useState)(null),
    _useState2 = _slicedToArray(_useState, 2),
    selectedChat = _useState2[0],
    setSelectedChat = _useState2[1];
  var _useState3 = (0, _react.useState)(''),
    _useState4 = _slicedToArray(_useState3, 2),
    message = _useState4[0],
    setMessage = _useState4[1];
  var _useState5 = (0, _react.useState)(''),
    _useState6 = _slicedToArray(_useState5, 2),
    searchQuery = _useState6[0],
    setSearchQuery = _useState6[1];
  var _useState7 = (0, _react.useState)([]),
    _useState8 = _slicedToArray(_useState7, 2),
    conversations = _useState8[0],
    setConversations = _useState8[1];
  var _useState9 = (0, _react.useState)([]),
    _useState0 = _slicedToArray(_useState9, 2),
    messages = _useState0[0],
    setMessages = _useState0[1];
  var _useState1 = (0, _react.useState)(false),
    _useState10 = _slicedToArray(_useState1, 2),
    loading = _useState10[0],
    setLoading = _useState10[1];
  var _useState11 = (0, _react.useState)(false),
    _useState12 = _slicedToArray(_useState11, 2),
    sending = _useState12[0],
    setSending = _useState12[1];
  var _useState13 = (0, _react.useState)(false),
    _useState14 = _slicedToArray(_useState13, 2),
    showNewChat = _useState14[0],
    setShowNewChat = _useState14[1];
  var _useState15 = (0, _react.useState)([]),
    _useState16 = _slicedToArray(_useState15, 2),
    users = _useState16[0],
    setUsers = _useState16[1];
  var messagesEndRef = (0, _react.useRef)(null);
  var pollingInterval = (0, _react.useRef)(undefined);

  // Scroll to bottom of messages
  var scrollToBottom = function scrollToBottom() {
    var _messagesEndRef$curre;
    (_messagesEndRef$curre = messagesEndRef.current) === null || _messagesEndRef$curre === void 0 || _messagesEndRef$curre.scrollIntoView({
      behavior: 'smooth'
    });
  };

  // Fetch conversations
  var fetchConversations = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var _yield$apiCall, data, ok, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.p = 0;
            console.log('Fetching conversations...');
            _context.n = 1;
            return (0, _auth.apiCall)(apiUrl, "/chat/conversations", projectId);
          case 1:
            _yield$apiCall = _context.v;
            data = _yield$apiCall.data;
            ok = _yield$apiCall.ok;
            if (ok && data.success && Array.isArray(data.data)) {
              setConversations(data.data);
            } else {
              console.error('Invalid conversations data:', data);
              setConversations([]);
            }
            _context.n = 3;
            break;
          case 2:
            _context.p = 2;
            _t = _context.v;
            console.error('Error fetching conversations:', _t);
            setConversations([]);
            onError === null || onError === void 0 || onError(_t);
          case 3:
            return _context.a(2);
        }
      }, _callee, null, [[0, 2]]);
    }));
    return function fetchConversations() {
      return _ref2.apply(this, arguments);
    };
  }();

  // Fetch users for new chat
  var fetchUsers = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var _yield$apiCall2, data, ok, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.p = 0;
            console.log('Fetching users...');
            _context2.n = 1;
            return (0, _auth.apiCall)(apiUrl, "/chat/users", projectId);
          case 1:
            _yield$apiCall2 = _context2.v;
            data = _yield$apiCall2.data;
            ok = _yield$apiCall2.ok;
            if (ok && data.success && Array.isArray(data.data)) {
              console.log('Setting users:', data.data);
              setUsers(data.data);
            } else {
              console.error('Invalid users data:', data);
              setUsers([]);
            }
            _context2.n = 3;
            break;
          case 2:
            _context2.p = 2;
            _t2 = _context2.v;
            console.error('Error fetching users:', _t2);
            setUsers([]);
            onError === null || onError === void 0 || onError(_t2);
          case 3:
            return _context2.a(2);
        }
      }, _callee2, null, [[0, 2]]);
    }));
    return function fetchUsers() {
      return _ref3.apply(this, arguments);
    };
  }();

  // Create new conversation
  var createConversation = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(userId) {
      var _yield$apiCall3, data, ok, _t3;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.p = 0;
            _context3.n = 1;
            return (0, _auth.apiCall)(apiUrl, "/chat/conversations", projectId, {
              method: 'POST',
              body: {
                participantId: userId
              }
            });
          case 1:
            _yield$apiCall3 = _context3.v;
            data = _yield$apiCall3.data;
            ok = _yield$apiCall3.ok;
            if (ok && data.success && data.data) {
              setSelectedChat(data.data.id);
              setShowNewChat(false);
              fetchConversations(); // Refresh conversations list
              onConversationCreated === null || onConversationCreated === void 0 || onConversationCreated(data.data);
            }
            _context3.n = 3;
            break;
          case 2:
            _context3.p = 2;
            _t3 = _context3.v;
            console.error('Error creating conversation:', _t3);
            onError === null || onError === void 0 || onError(_t3);
          case 3:
            return _context3.a(2);
        }
      }, _callee3, null, [[0, 2]]);
    }));
    return function createConversation(_x) {
      return _ref4.apply(this, arguments);
    };
  }();

  // Fetch messages for a conversation
  var fetchMessages = /*#__PURE__*/function () {
    var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(conversationId) {
      var _yield$apiCall4, data, ok, _t4;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _context4.p = 0;
            setLoading(true);
            _context4.n = 1;
            return (0, _auth.apiCall)(apiUrl, "/chat/conversations/".concat(conversationId, "/messages"), projectId);
          case 1:
            _yield$apiCall4 = _context4.v;
            data = _yield$apiCall4.data;
            ok = _yield$apiCall4.ok;
            if (ok && data.success && Array.isArray(data.data)) {
              setMessages(data.data);
              setTimeout(scrollToBottom, 100);
            } else {
              console.error('Invalid messages data:', data);
              setMessages([]);
            }
            _context4.n = 3;
            break;
          case 2:
            _context4.p = 2;
            _t4 = _context4.v;
            console.error('Error fetching messages:', _t4);
            setMessages([]);
            onError === null || onError === void 0 || onError(_t4);
          case 3:
            _context4.p = 3;
            setLoading(false);
            return _context4.f(3);
          case 4:
            return _context4.a(2);
        }
      }, _callee4, null, [[0, 2, 3, 4]]);
    }));
    return function fetchMessages(_x2) {
      return _ref5.apply(this, arguments);
    };
  }();

  // Send message
  var handleSendMessage = /*#__PURE__*/function () {
    var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      var _yield$apiCall5, data, ok, _t5;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            if (!(!message.trim() || !selectedChat || sending)) {
              _context5.n = 1;
              break;
            }
            return _context5.a(2);
          case 1:
            _context5.p = 1;
            setSending(true);
            _context5.n = 2;
            return (0, _auth.apiCall)(apiUrl, "/chat/conversations/".concat(selectedChat, "/messages"), projectId, {
              method: 'POST',
              body: {
                content: message.trim(),
                projectId: projectId
              }
            });
          case 2:
            _yield$apiCall5 = _context5.v;
            data = _yield$apiCall5.data;
            ok = _yield$apiCall5.ok;
            if (ok && data.success && data.data) {
              setMessages(function (prev) {
                return [].concat(_toConsumableArray(prev), [data.data]);
              });
              setMessage('');
              setTimeout(scrollToBottom, 100);
              // Refresh conversations to update last message
              fetchConversations();
              onMessageSent === null || onMessageSent === void 0 || onMessageSent(data.data);
            }
            _context5.n = 4;
            break;
          case 3:
            _context5.p = 3;
            _t5 = _context5.v;
            console.error('Error sending message:', _t5);
            onError === null || onError === void 0 || onError(_t5);
          case 4:
            _context5.p = 4;
            setSending(false);
            return _context5.f(4);
          case 5:
            return _context5.a(2);
        }
      }, _callee5, null, [[1, 3, 4, 5]]);
    }));
    return function handleSendMessage() {
      return _ref6.apply(this, arguments);
    };
  }();

  // Poll for new messages when a conversation is selected
  (0, _react.useEffect)(function () {
    if (selectedChat) {
      // Initial fetch
      fetchMessages(selectedChat);

      // Set up polling every 3 seconds
      pollingInterval.current = setInterval(function () {
        fetchMessages(selectedChat);
      }, 3000);
      return function () {
        if (pollingInterval.current) {
          clearInterval(pollingInterval.current);
        }
      };
    }
  }, [selectedChat]);

  // Initial load of conversations
  (0, _react.useEffect)(function () {
    fetchConversations();
  }, []);

  // Poll for new conversations every 30 seconds
  (0, _react.useEffect)(function () {
    var conversationPolling = setInterval(function () {
      fetchConversations();
    }, 30000);
    return function () {
      return clearInterval(conversationPolling);
    };
  }, []);
  var filteredConversations = Array.isArray(conversations) ? conversations.filter(function (conv) {
    return conv.name.toLowerCase().includes(searchQuery.toLowerCase());
  }) : [];
  var selectedConversation = Array.isArray(conversations) ? conversations.find(function (conv) {
    return conv.id === selectedChat;
  }) : null;
  var formatTime = function formatTime(date) {
    var dateObj = typeof date === 'string' ? new Date(date) : date;
    var now = new Date();
    var diffInHours = (now.getTime() - dateObj.getTime()) / (1000 * 60 * 60);
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return "".concat(Math.floor(diffInHours), "h ago");
    } else {
      return dateObj.toLocaleDateString();
    }
  };
  var getThemeStyles = function getThemeStyles() {
    var baseStyles = {
      container: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
        display: 'flex',
        height: '100%',
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
        border: '1px solid #e5e7eb'
      },
      sidebar: {
        width: '320px',
        borderRight: '1px solid #e5e7eb',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#f9fafb'
      },
      header: {
        padding: '20px',
        borderBottom: '1px solid #e5e7eb',
        backgroundColor: '#ffffff'
      },
      title: {
        fontSize: '20px',
        fontWeight: '600',
        color: '#111827',
        margin: '0 0 16px 0'
      },
      searchInput: {
        width: '100%',
        padding: '10px 12px',
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        fontSize: '14px',
        outline: 'none',
        backgroundColor: '#ffffff'
      },
      conversationList: {
        flex: 1,
        overflowY: 'auto',
        padding: '8px'
      },
      conversationItem: {
        padding: '12px',
        margin: '4px 0',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'background-color 0.2s',
        backgroundColor: '#ffffff',
        border: '1px solid #e5e7eb'
      },
      conversationItemSelected: {
        backgroundColor: '#eff6ff',
        borderColor: '#3b82f6'
      },
      conversationItemHover: {
        backgroundColor: '#f3f4f6'
      },
      chatArea: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#ffffff'
      },
      chatHeader: {
        padding: '20px',
        borderBottom: '1px solid #e5e7eb',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      },
      messagesArea: {
        flex: 1,
        overflowY: 'auto',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      },
      messageInput: {
        padding: '20px',
        borderTop: '1px solid #e5e7eb',
        display: 'flex',
        gap: '12px',
        alignItems: 'center'
      },
      input: {
        flex: 1,
        padding: '12px 16px',
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        fontSize: '14px',
        outline: 'none',
        resize: 'none'
      },
      sendButton: {
        padding: '12px 20px',
        backgroundColor: '#3b82f6',
        color: '#ffffff',
        border: 'none',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '500',
        cursor: 'pointer',
        transition: 'background-color 0.2s'
      },
      sendButtonDisabled: {
        backgroundColor: '#9ca3af',
        cursor: 'not-allowed'
      },
      message: {
        maxWidth: '70%',
        padding: '12px 16px',
        borderRadius: '12px',
        fontSize: '14px',
        lineHeight: '1.4'
      },
      messageOwn: {
        backgroundColor: '#3b82f6',
        color: '#ffffff',
        alignSelf: 'flex-end'
      },
      messageOther: {
        backgroundColor: '#f3f4f6',
        color: '#111827',
        alignSelf: 'flex-start'
      },
      emptyState: {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#6b7280',
        fontSize: '16px'
      }
    };

    // Theme variations
    if (theme === 'dark') {
      baseStyles.container.backgroundColor = '#1f2937';
      baseStyles.sidebar.backgroundColor = '#111827';
      baseStyles.header.backgroundColor = '#1f2937';
      baseStyles.title.color = '#f9fafb';
      baseStyles.searchInput.backgroundColor = '#374151';
      baseStyles.searchInput.borderColor = '#4b5563';
      baseStyles.searchInput.color = '#f9fafb';
      baseStyles.conversationItem.backgroundColor = '#374151';
      baseStyles.conversationItem.borderColor = '#4b5563';
      baseStyles.conversationItemSelected.backgroundColor = '#1e40af';
      baseStyles.conversationItemHover.backgroundColor = '#4b5563';
      baseStyles.chatArea.backgroundColor = '#1f2937';
      baseStyles.chatHeader.borderBottomColor = '#4b5563';
      baseStyles.input.backgroundColor = '#374151';
      baseStyles.input.borderColor = '#4b5563';
      baseStyles.input.color = '#f9fafb';
      baseStyles.messageOther.backgroundColor = '#374151';
      baseStyles.messageOther.color = '#f9fafb';
    }
    return baseStyles;
  };
  var styles = getThemeStyles();
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: className,
    style: _objectSpread(_objectSpread({}, styles.container), style)
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.sidebar
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.header
  }, /*#__PURE__*/_react["default"].createElement("h2", {
    style: styles.title
  }, "Messages"), /*#__PURE__*/_react["default"].createElement("input", {
    type: "text",
    placeholder: "Search conversations...",
    value: searchQuery,
    onChange: function onChange(e) {
      return setSearchQuery(e.target.value);
    },
    style: styles.searchInput
  }), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: function onClick() {
      if (!showNewChat) {
        fetchUsers(); // Load users only when opening new chat
      }
      setShowNewChat(!showNewChat);
    },
    style: _objectSpread(_objectSpread({}, styles.sendButton), {}, {
      marginTop: '12px',
      width: '100%'
    })
  }, showNewChat ? 'Cancel' : 'New Chat')), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.conversationList
  }, showNewChat && /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      padding: '16px',
      borderBottom: '1px solid #e5e7eb'
    }
  }, /*#__PURE__*/_react["default"].createElement("h3", {
    style: {
      fontSize: '16px',
      fontWeight: '600',
      margin: '0 0 12px 0'
    }
  }, "Start a new conversation"), /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, users.length === 0 ? /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      textAlign: 'center',
      color: '#6b7280',
      padding: '20px'
    }
  }, /*#__PURE__*/_react["default"].createElement("p", null, "No users available"), /*#__PURE__*/_react["default"].createElement("p", {
    style: {
      fontSize: '12px'
    }
  }, "Make sure you have other users registered in the system")) : users.map(function (user) {
    var _user$name;
    return /*#__PURE__*/_react["default"].createElement("div", {
      key: user.id,
      style: _objectSpread(_objectSpread({}, styles.conversationItem), styles.conversationItemHover),
      onClick: function onClick() {
        return createConversation(user.id);
      }
    }, /*#__PURE__*/_react["default"].createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }
    }, /*#__PURE__*/_react["default"].createElement("div", {
      style: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        backgroundColor: '#3b82f6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#ffffff',
        fontWeight: '600',
        fontSize: '14px'
      }
    }, (_user$name = user.name) === null || _user$name === void 0 ? void 0 : _user$name.split(' ').map(function (n) {
      return n[0];
    }).join('')), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("p", {
      style: {
        margin: '0',
        fontWeight: '500',
        fontSize: '14px'
      }
    }, user.name), /*#__PURE__*/_react["default"].createElement("p", {
      style: {
        margin: '0',
        fontSize: '12px',
        color: '#6b7280'
      }
    }, user.username))));
  }))), filteredConversations.map(function (conversation) {
    var _conversation$name;
    return /*#__PURE__*/_react["default"].createElement("div", {
      key: conversation.id,
      style: _objectSpread(_objectSpread(_objectSpread({}, styles.conversationItem), selectedChat === conversation.id ? styles.conversationItemSelected : {}), styles.conversationItemHover),
      onClick: function onClick() {
        return setSelectedChat(conversation.id);
      }
    }, /*#__PURE__*/_react["default"].createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }
    }, /*#__PURE__*/_react["default"].createElement("div", {
      style: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        backgroundColor: '#3b82f6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#ffffff',
        fontWeight: '600',
        fontSize: '14px'
      }
    }, (_conversation$name = conversation.name) === null || _conversation$name === void 0 ? void 0 : _conversation$name.split(' ').map(function (n) {
      return n[0];
    }).join('')), /*#__PURE__*/_react["default"].createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/_react["default"].createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/_react["default"].createElement("p", {
      style: {
        margin: '0',
        fontWeight: '500',
        fontSize: '14px'
      }
    }, conversation.name), /*#__PURE__*/_react["default"].createElement("span", {
      style: {
        fontSize: '12px',
        color: '#6b7280'
      }
    }, conversation.lastMessageTime ? formatTime(conversation.lastMessageTime) : 'No messages')), /*#__PURE__*/_react["default"].createElement("p", {
      style: {
        margin: '4px 0 0 0',
        fontSize: '12px',
        color: '#6b7280',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, conversation.lastMessage)), conversation.unreadCount > 0 && /*#__PURE__*/_react["default"].createElement("div", {
      style: {
        backgroundColor: '#ef4444',
        color: '#ffffff',
        borderRadius: '50%',
        width: '20px',
        height: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '12px',
        fontWeight: '600'
      }
    }, conversation.unreadCount)));
  }))), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.chatArea
  }, selectedChat ? /*#__PURE__*/_react["default"].createElement(_react["default"].Fragment, null, /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.chatHeader
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    }
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: '#3b82f6',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#ffffff',
      fontWeight: '600',
      fontSize: '14px'
    }
  }, selectedConversation === null || selectedConversation === void 0 || (_selectedConversation = selectedConversation.name) === null || _selectedConversation === void 0 ? void 0 : _selectedConversation.split(' ').map(function (n) {
    return n[0];
  }).join('')), /*#__PURE__*/_react["default"].createElement("div", null, /*#__PURE__*/_react["default"].createElement("h3", {
    style: {
      margin: '0',
      fontWeight: '600',
      fontSize: '16px'
    }
  }, selectedConversation === null || selectedConversation === void 0 ? void 0 : selectedConversation.name), /*#__PURE__*/_react["default"].createElement("p", {
    style: {
      margin: '0',
      fontSize: '12px',
      color: '#6b7280'
    }
  }, selectedConversation !== null && selectedConversation !== void 0 && selectedConversation.isOnline ? 'Online' : 'Offline')))), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.messagesArea
  }, loading && /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      textAlign: 'center',
      color: '#6b7280'
    }
  }, "Loading messages..."), !loading && messages.map(function (msg) {
    return /*#__PURE__*/_react["default"].createElement("div", {
      key: msg.id,
      style: _objectSpread(_objectSpread({}, styles.message), msg.isOwn ? styles.messageOwn : styles.messageOther)
    }, /*#__PURE__*/_react["default"].createElement("p", {
      style: {
        margin: '0 0 4px 0'
      }
    }, msg.message), /*#__PURE__*/_react["default"].createElement("p", {
      style: {
        margin: '0',
        fontSize: '11px',
        opacity: '0.7',
        textAlign: msg.isOwn ? 'right' : 'left'
      }
    }, new Date(msg.timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    })));
  }), /*#__PURE__*/_react["default"].createElement("div", {
    ref: messagesEndRef
  })), /*#__PURE__*/_react["default"].createElement("div", {
    style: styles.messageInput
  }, /*#__PURE__*/_react["default"].createElement("textarea", {
    placeholder: "Type a message...",
    value: message,
    onChange: function onChange(e) {
      return setMessage(e.target.value);
    },
    onKeyPress: function onKeyPress(e) {
      return e.key === 'Enter' && !e.shiftKey && handleSendMessage();
    },
    style: _objectSpread(_objectSpread({}, styles.input), {}, {
      minHeight: '44px',
      maxHeight: '120px',
      resize: 'none'
    }),
    disabled: sending
  }), /*#__PURE__*/_react["default"].createElement("button", {
    onClick: handleSendMessage,
    disabled: sending || !message.trim(),
    style: _objectSpread(_objectSpread({}, styles.sendButton), sending || !message.trim() ? styles.sendButtonDisabled : {})
  }, sending ? 'Sending...' : 'Send'))) :
  /*#__PURE__*/
  /* Empty State */
  _react["default"].createElement("div", {
    style: styles.emptyState
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      fontSize: '48px',
      marginBottom: '16px'
    }
  }, "\uD83D\uDCAC"), /*#__PURE__*/_react["default"].createElement("h3", {
    style: {
      margin: '0 0 8px 0',
      fontSize: '18px',
      fontWeight: '600'
    }
  }, "Select a conversation"), /*#__PURE__*/_react["default"].createElement("p", {
    style: {
      margin: '0',
      fontSize: '14px'
    }
  }, "Choose a conversation from the list to start messaging")))));
};
PowrBaseChat.propTypes = {
  projectId: _propTypes["default"].string,
  apiUrl: _propTypes["default"].string,
  onMessageSent: _propTypes["default"].func,
  onConversationCreated: _propTypes["default"].func,
  onError: _propTypes["default"].func,
  className: _propTypes["default"].string,
  style: _propTypes["default"].object,
  theme: _propTypes["default"].oneOf(['default', 'dark'])
};
var _default = exports["default"] = PowrBaseChat;