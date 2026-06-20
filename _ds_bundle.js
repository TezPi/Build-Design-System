/* @ds-bundle: {"format":3,"namespace":"TezPiDesignSystem_05acc0","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"Switch","sourcePath":"components/core/Switch.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"69fd6adb45c3","components/core/Button.jsx":"5c4b10587348","components/core/Card.jsx":"e84eb309660b","components/core/Input.jsx":"f2043d0ea649","components/core/Switch.jsx":"c64792b0db09","components/feedback/Alert.jsx":"c85d02363055","ui_kits/console/Console.jsx":"c9eb23f352cc"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.TezPiDesignSystem_05acc0 = window.TezPiDesignSystem_05acc0 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — compact status / category label. Two visual tones (soft fill
 * and solid) across the semantic color intents. Pill-shaped by default.
 */
function Badge({
  intent = 'neutral',
  tone = 'soft',
  dot = false,
  style = {},
  children,
  ...rest
}) {
  const map = {
    neutral: {
      soft: ['var(--neutral-100)', 'var(--neutral-700)'],
      solid: ['var(--neutral-800)', 'var(--neutral-0)']
    },
    brand: {
      soft: ['var(--brand-subtle)', 'var(--brand-subtle-fg)'],
      solid: ['var(--brand)', 'var(--text-on-brand)']
    },
    success: {
      soft: ['var(--success-subtle)', 'var(--success-subtle-fg)'],
      solid: ['var(--success)', 'var(--neutral-0)']
    },
    warning: {
      soft: ['var(--warning-subtle)', 'var(--warning-subtle-fg)'],
      solid: ['var(--warning)', 'var(--neutral-900)']
    },
    danger: {
      soft: ['var(--danger-subtle)', 'var(--danger-subtle-fg)'],
      solid: ['var(--danger)', 'var(--neutral-0)']
    }
  };
  const [bg, fg] = (map[intent] || map.neutral)[tone] || map.neutral.soft;
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 'var(--space-1-5, 6px)',
    padding: 'var(--badge-padding-y) var(--badge-padding-x)',
    background: bg,
    color: fg,
    borderRadius: 'var(--badge-radius)',
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--badge-font-size)',
    fontWeight: 'var(--badge-font-weight)',
    lineHeight: 1.4,
    letterSpacing: '0.01em',
    whiteSpace: 'nowrap',
    ...style
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: base
  }, rest), dot ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'currentColor'
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — the primary interactive control.
 * Anatomy & states follow the TezPi button spec:
 *  - Hug-contents sizing, icon↔label gap of 10–12px
 *  - 5 states: default, hover (brighter), pressed (darker, no shadow),
 *    disabled (lowered opacity + not-allowed), focus (ring)
 *  - All sizes keep a ≥24px target; md/lg meet the 44px comfortable size
 */
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  type = 'button',
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  style = {},
  children,
  ...rest
}) {
  const palettes = {
    primary: {
      '--_bg': 'var(--button-primary-bg)',
      '--_bg-hover': 'var(--button-primary-bg-hover)',
      '--_bg-pressed': 'var(--button-primary-bg-pressed)',
      '--_fg': 'var(--button-primary-fg)',
      '--_border': 'transparent',
      '--_shadow': 'var(--shadow-sm)'
    },
    secondary: {
      '--_bg': 'var(--button-secondary-bg)',
      '--_bg-hover': 'var(--button-secondary-bg-hover)',
      '--_bg-pressed': 'var(--surface-card)',
      '--_fg': 'var(--button-secondary-fg)',
      '--_border': 'var(--button-secondary-border)',
      '--_shadow': 'var(--shadow-sm)'
    },
    ghost: {
      '--_bg': 'transparent',
      '--_bg-hover': 'var(--button-ghost-bg-hover)',
      '--_bg-pressed': 'var(--surface-card)',
      '--_fg': 'var(--button-ghost-fg)',
      '--_border': 'transparent',
      '--_shadow': 'none'
    },
    danger: {
      '--_bg': 'var(--button-danger-bg)',
      '--_bg-hover': 'var(--button-danger-bg-hover)',
      '--_bg-pressed': 'var(--button-danger-bg-pressed)',
      '--_fg': 'var(--button-danger-fg)',
      '--_border': 'transparent',
      '--_shadow': 'var(--shadow-sm)'
    }
  };
  const sizes = {
    sm: {
      padding: 'var(--button-sm-padding-y) var(--button-sm-padding-x)',
      minHeight: 'var(--control-height-sm)',
      fontSize: 'var(--text-sm)',
      gap: 'var(--space-2)'
    },
    md: {
      padding: 'var(--button-padding-y) var(--button-padding-x)',
      minHeight: 'var(--button-min-height)',
      fontSize: 'var(--button-font-size)',
      gap: 'var(--button-gap)'
    },
    lg: {
      padding: 'var(--button-cta-padding-y) var(--button-cta-padding-x)',
      minHeight: 'var(--control-height-lg)',
      fontSize: 'var(--button-cta-font-size)',
      gap: 'var(--button-cta-gap)'
    }
  };
  const s = sizes[size] || sizes.md;
  const p = palettes[variant] || palettes.primary;
  const base = {
    ...p,
    display: fullWidth ? 'flex' : 'inline-flex',
    width: fullWidth ? '100%' : 'auto',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s.gap,
    padding: s.padding,
    minHeight: s.minHeight,
    fontFamily: 'var(--font-sans)',
    fontSize: s.fontSize,
    fontWeight: 'var(--button-font-weight)',
    lineHeight: 1,
    letterSpacing: '0.01em',
    color: 'var(--_fg)',
    background: 'var(--_bg)',
    border: '1px solid var(--_border)',
    borderRadius: 'var(--button-radius)',
    boxShadow: 'var(--_shadow)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 'var(--button-disabled-opacity)' : 1,
    transition: 'background var(--button-transition), box-shadow var(--button-transition), transform var(--button-transition)',
    userSelect: 'none',
    WebkitTapHighlightColor: 'transparent',
    ...style
  };
  const onEnter = e => {
    if (!disabled) e.currentTarget.style.background = 'var(--_bg-hover)';
  };
  const onLeave = e => {
    if (!disabled) {
      e.currentTarget.style.background = 'var(--_bg)';
      e.currentTarget.style.boxShadow = 'var(--_shadow)';
    }
  };
  const onDown = e => {
    if (!disabled) {
      e.currentTarget.style.background = 'var(--_bg-pressed)';
      e.currentTarget.style.boxShadow = 'none';
    }
  };
  const onUp = e => {
    if (!disabled) {
      e.currentTarget.style.background = 'var(--_bg-hover)';
      e.currentTarget.style.boxShadow = 'var(--_shadow)';
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    "aria-disabled": disabled || undefined,
    style: base,
    onMouseEnter: onEnter,
    onMouseLeave: onLeave,
    onMouseDown: onDown,
    onMouseUp: onUp
  }, rest), iconLeft ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: 'inline-flex'
    }
  }, iconLeft) : null, children, iconRight ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: 'inline-flex'
    }
  }, iconRight) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — elevated surface container. Composes header / body / footer
 * via children. Uses the layered shadow system; optional interactive
 * hover lift for clickable cards.
 */
function Card({
  as: Tag = 'div',
  interactive = false,
  padded = true,
  elevation = 'sm',
  style = {},
  children,
  ...rest
}) {
  const shadowMap = {
    none: 'none',
    sm: 'var(--shadow-sm)',
    md: 'var(--shadow-md)',
    lg: 'var(--shadow-lg)'
  };
  const base = {
    background: 'var(--card-bg)',
    border: '1px solid var(--card-border)',
    borderRadius: 'var(--card-radius)',
    boxShadow: shadowMap[elevation] ?? shadowMap.sm,
    padding: padded ? 'var(--card-padding)' : 0,
    transition: 'box-shadow var(--duration-base) var(--ease-standard), transform var(--duration-base) var(--ease-standard)',
    cursor: interactive ? 'pointer' : 'default',
    ...style
  };
  const hoverIn = e => {
    if (interactive) {
      e.currentTarget.style.boxShadow = 'var(--card-shadow-hover)';
      e.currentTarget.style.transform = 'translateY(-2px)';
    }
  };
  const hoverOut = e => {
    if (interactive) {
      e.currentTarget.style.boxShadow = shadowMap[elevation] ?? shadowMap.sm;
      e.currentTarget.style.transform = 'none';
    }
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: base,
    onMouseEnter: hoverIn,
    onMouseLeave: hoverOut
  }, rest), children);
}

/** Card.Title — heading slot. */
Card.Title = function CardTitle({
  style = {},
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("h3", _extends({
    style: {
      fontSize: 'var(--text-h5)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-heading)',
      lineHeight: 'var(--leading-snug)',
      letterSpacing: 'var(--tracking-tight)',
      ...style
    }
  }, rest), children);
};

/** Card.Body — muted supporting copy slot. */
Card.Body = function CardBody({
  style = {},
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("p", _extends({
    style: {
      marginTop: 'var(--space-2)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-muted)',
      lineHeight: 'var(--leading-normal)',
      ...style
    }
  }, rest), children);
};

/** Card.Footer — action row slot. */
Card.Footer = function CardFooter({
  style = {},
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      marginTop: 'var(--space-6)',
      ...style
    }
  }, rest), children);
};
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — single-line text field wired to input component tokens.
 * Supports label, helper/error text, optional leading/trailing adornment,
 * and an invalid state. Height meets the 44px-comfortable target by default.
 */
function Input({
  label,
  id,
  type = 'text',
  invalid = false,
  disabled = false,
  helperText,
  errorText,
  prefix = null,
  suffix = null,
  style = {},
  ...rest
}) {
  const autoId = React.useId();
  const inputId = id || autoId;
  const describedBy = invalid && errorText ? `${inputId}-err` : helperText ? `${inputId}-help` : undefined;
  const [focused, setFocused] = React.useState(false);
  const borderColor = invalid ? 'var(--input-invalid-border)' : focused ? 'var(--input-border-focus)' : 'var(--input-border)';
  const wrap = {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--space-2)',
    minHeight: 'var(--target-comfortable)',
    height: 'var(--input-height)',
    padding: `0 var(--input-padding-x)`,
    background: disabled ? 'var(--input-bg-disabled)' : 'var(--input-bg)',
    border: `1px solid ${borderColor}`,
    borderRadius: 'var(--input-radius)',
    boxShadow: focused ? 'var(--shadow-focus)' : 'none',
    transition: 'border-color var(--duration-base) var(--ease-standard), box-shadow var(--duration-base) var(--ease-standard)',
    opacity: disabled ? 0.6 : 1,
    cursor: disabled ? 'not-allowed' : 'text',
    ...style
  };
  const field = {
    flex: 1,
    minWidth: 0,
    border: 'none',
    outline: 'none',
    background: 'transparent',
    color: 'var(--input-fg)',
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--input-font-size)',
    lineHeight: 'var(--leading-normal)'
  };
  const adorn = {
    display: 'inline-flex',
    color: 'var(--text-muted)',
    flex: 'none'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-1-5, 6px)'
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--weight-medium)',
      color: 'var(--text-body)',
      marginBottom: 'var(--space-1)'
    }
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, prefix ? /*#__PURE__*/React.createElement("span", {
    style: adorn,
    "aria-hidden": "true"
  }, prefix) : null, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    disabled: disabled,
    "aria-invalid": invalid || undefined,
    "aria-describedby": describedBy,
    style: field,
    onFocus: e => {
      setFocused(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocused(false);
      rest.onBlur && rest.onBlur(e);
    }
  }, rest)), suffix ? /*#__PURE__*/React.createElement("span", {
    style: adorn,
    "aria-hidden": "true"
  }, suffix) : null), invalid && errorText ? /*#__PURE__*/React.createElement("span", {
    id: `${inputId}-err`,
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--danger)'
    }
  }, errorText) : helperText ? /*#__PURE__*/React.createElement("span", {
    id: `${inputId}-help`,
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, helperText) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Switch — binary on/off toggle. Track + thumb meet the 44px
 * comfortable hit area via padding around a 40×24 visual track.
 * Controlled (checked + onChange) or uncontrolled (defaultChecked).
 */
function Switch({
  checked,
  defaultChecked = false,
  disabled = false,
  label,
  id,
  onChange,
  style = {},
  ...rest
}) {
  const autoId = React.useId();
  const switchId = id || autoId;
  const isControlled = checked !== undefined;
  const [internal, setInternal] = React.useState(defaultChecked);
  const on = isControlled ? checked : internal;
  const toggle = () => {
    if (disabled) return;
    if (!isControlled) setInternal(!on);
    onChange && onChange(!on);
  };
  const track = {
    position: 'relative',
    width: 'var(--switch-width)',
    height: 'var(--switch-height)',
    borderRadius: 'var(--radius-full)',
    background: on ? 'var(--control-checked-bg)' : 'var(--neutral-300)',
    transition: 'background var(--duration-base) var(--ease-standard)',
    flex: 'none'
  };
  const thumb = {
    position: 'absolute',
    top: 2,
    left: on ? 'calc(var(--switch-width) - var(--switch-height) + 2px)' : 2,
    width: 'calc(var(--switch-height) - 4px)',
    height: 'calc(var(--switch-height) - 4px)',
    borderRadius: '50%',
    background: 'var(--neutral-0)',
    boxShadow: 'var(--shadow-sm)',
    transition: 'left var(--duration-base) var(--ease-standard)'
  };
  const root = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 'var(--space-3)',
    minHeight: 'var(--target-comfortable)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    ...style
  };
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: switchId,
    style: root
  }, /*#__PURE__*/React.createElement("button", _extends({
    id: switchId,
    type: "button",
    role: "switch",
    "aria-checked": on,
    disabled: disabled,
    onClick: toggle,
    style: {
      ...track,
      border: 'none',
      padding: 0,
      cursor: 'inherit'
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: thumb
  })), label ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-body)'
    }
  }, label) : null);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Switch.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Alert — inline contextual message banner across the semantic
 * intents. Soft tinted surface, accent left rule, optional title
 * and dismiss action.
 */
function Alert({
  intent = 'brand',
  title,
  icon = null,
  onDismiss,
  style = {},
  children,
  ...rest
}) {
  const map = {
    brand: ['var(--brand-subtle)', 'var(--brand)', 'var(--brand-subtle-fg)'],
    success: ['var(--success-subtle)', 'var(--success)', 'var(--success-subtle-fg)'],
    warning: ['var(--warning-subtle)', 'var(--warning)', 'var(--warning-subtle-fg)'],
    danger: ['var(--danger-subtle)', 'var(--danger)', 'var(--danger-subtle-fg)'],
    neutral: ['var(--surface-card)', 'var(--neutral-400)', 'var(--text-body)']
  };
  const [bg, accent, fg] = map[intent] || map.brand;
  const root = {
    display: 'flex',
    gap: 'var(--space-3)',
    padding: 'var(--space-4)',
    background: bg,
    borderRadius: 'var(--radius-md)',
    borderLeft: `3px solid ${accent}`,
    color: fg,
    ...style
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status",
    style: root
  }, rest), icon ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: 'inline-flex',
      color: accent,
      flex: 'none',
      marginTop: 1
    }
  }, icon) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, title ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 'var(--weight-semibold)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-heading)',
      marginBottom: children ? 'var(--space-1)' : 0
    }
  }, title) : null, children ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--leading-normal)'
    }
  }, children) : null), onDismiss ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Dismiss",
    onClick: onDismiss,
    style: {
      flex: 'none',
      width: 'var(--target-min)',
      height: 'var(--target-min)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: 'none',
      background: 'transparent',
      color: 'var(--text-muted)',
      cursor: 'pointer',
      borderRadius: 'var(--radius-sm)',
      fontSize: 'var(--text-base)',
      lineHeight: 1
    }
  }, "\xD7") : null);
}
Object.assign(__ds_scope, { Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/Console.jsx
try { (() => {
/* Console — a representative product surface (Account & Workspace settings)
   that composes the TezPi primitives. Cosmetic recreation, not production. */
const DS = window.TezPiDesignSystem_05acc0;
const {
  Button,
  Input,
  Card,
  Badge,
  Switch,
  Alert
} = DS;
function Icon({
  d,
  size = 18
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.75",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, d);
}
const icons = {
  grid: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "3",
    width: "7",
    height: "7"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "3",
    width: "7",
    height: "7"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "14",
    width: "7",
    height: "7"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "14",
    width: "7",
    height: "7"
  })),
  user: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "8",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"
  })),
  bell: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10.3 21a1.94 1.94 0 0 0 3.4 0"
  })),
  shield: /*#__PURE__*/React.createElement("path", {
    d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
  }),
  cog: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
  })),
  search: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.3-4.3"
  })),
  check: /*#__PURE__*/React.createElement("path", {
    d: "M20 6 9 17l-5-5"
  })
};
const nav = [['Overview', 'grid'], ['Profile', 'user'], ['Notifications', 'bell'], ['Security', 'shield'], ['Preferences', 'cog']];
function Sidebar({
  active,
  setActive
}) {
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 240,
      flex: 'none',
      background: 'var(--surface-base)',
      borderRight: '1px solid var(--border-subtle)',
      padding: 'var(--space-5)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 'var(--radius-md)',
      background: 'var(--brand)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontWeight: 800,
      fontFamily: 'var(--font-mono)',
      boxShadow: 'var(--shadow-sm)'
    }
  }, "T"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em'
    }
  }, "TezPi")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-1)'
    }
  }, nav.map(([label, ic]) => {
    const on = active === label;
    return /*#__PURE__*/React.createElement("button", {
      key: label,
      onClick: () => setActive(label),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-3)',
        minHeight: 'var(--target-comfortable)',
        padding: '0 var(--space-3)',
        border: 'none',
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        fontFamily: 'var(--font-sans)',
        fontSize: 'var(--text-sm)',
        fontWeight: on ? 600 : 500,
        color: on ? 'var(--brand-subtle-fg)' : 'var(--text-muted)',
        background: on ? 'var(--brand-subtle)' : 'transparent',
        textAlign: 'left'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      d: icons[ic]
    }), " ", label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      padding: 'var(--space-3)',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-card)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: '50%',
      background: 'var(--primary-200)',
      color: 'var(--primary-800)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 700,
      fontSize: 13
    }
  }, "AR"), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-sm)',
      fontWeight: 600,
      color: 'var(--text-heading)'
    }
  }, "Avery Rao"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, "Pro plan"))));
}
function Topbar({
  onToggleTheme,
  dark
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      height: 64,
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-4)',
      padding: '0 var(--space-8)',
      borderBottom: '1px solid var(--border-subtle)',
      background: 'var(--surface-base)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      maxWidth: 420
    }
  }, /*#__PURE__*/React.createElement(Input, {
    prefix: /*#__PURE__*/React.createElement(Icon, {
      d: icons.search,
      size: 16
    }),
    placeholder: "Search settings\u2026",
    "aria-label": "Search"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(Switch, {
    checked: dark,
    onChange: onToggleTheme,
    label: "Dark"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm"
  }, "Docs"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm"
  }, "Invite")));
}
function ProfilePanel({
  onSave,
  saved
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)',
      maxWidth: 720
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--text-h3)',
      margin: 0
    }
  }, "Profile"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)',
      margin: 'var(--space-2) 0 0'
    }
  }, "Manage how you appear across your workspace.")), saved ? /*#__PURE__*/React.createElement(Alert, {
    intent: "success",
    title: "Profile saved",
    icon: /*#__PURE__*/React.createElement(Icon, {
      d: icons.check,
      size: 16
    })
  }, "Your changes are live across the workspace.") : null, /*#__PURE__*/React.createElement(Card, {
    elevation: "sm"
  }, /*#__PURE__*/React.createElement(Card.Title, null, "Personal details"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--space-4)',
      marginTop: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Full name",
    defaultValue: "Avery Rao"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Pronouns",
    defaultValue: "they/them"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Email",
    type: "email",
    defaultValue: "avery@tezpi.dev",
    helperText: "Used for sign-in and receipts."
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Role",
    defaultValue: "Design System Architect"
  })), /*#__PURE__*/React.createElement(Card.Footer, null, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: onSave
  }, "Save changes"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost"
  }, "Cancel"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    intent: "success",
    dot: true
  }, "Verified")))), /*#__PURE__*/React.createElement(Card, {
    elevation: "sm"
  }, /*#__PURE__*/React.createElement(Card.Title, null, "Notifications"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      marginTop: 'var(--space-4)'
    }
  }, [['Product updates', true], ['Weekly digest', true], ['Mentions & comments', false]].map(([l, d]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 'var(--space-2) 0',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-body)'
    }
  }, l), /*#__PURE__*/React.createElement(Switch, {
    defaultChecked: d
  }))))), /*#__PURE__*/React.createElement(Card, {
    elevation: "sm"
  }, /*#__PURE__*/React.createElement(Card.Title, null, "Danger zone"), /*#__PURE__*/React.createElement(Card.Body, null, "Permanently delete this workspace and all of its data."), /*#__PURE__*/React.createElement(Card.Footer, null, /*#__PURE__*/React.createElement(Button, {
    variant: "danger"
  }, "Delete workspace"))));
}
function OverviewPanel() {
  const stats = [['Designs shipped', '24', 'success', '+12%'], ['Active projects', '3', 'brand', 'this week'], ['Open reviews', '5', 'warning', 'awaiting you']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)',
      maxWidth: 860
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--text-h3)',
      margin: 0
    }
  }, "Overview"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--text-muted)',
      margin: 'var(--space-2) 0 0'
    }
  }, "A quick pulse on your workspace.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--space-4)'
    }
  }, stats.map(([label, val, intent, note]) => /*#__PURE__*/React.createElement(Card, {
    key: label,
    elevation: "sm"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-h2)',
      fontWeight: 700,
      color: 'var(--text-heading)',
      lineHeight: 1.1,
      margin: 'var(--space-2) 0'
    }
  }, val), /*#__PURE__*/React.createElement(Badge, {
    intent: intent
  }, note)))), /*#__PURE__*/React.createElement(Alert, {
    intent: "brand",
    title: "Welcome back"
  }, "Press \u2318K anywhere to jump between projects."));
}
function Console() {
  const [active, setActive] = React.useState('Profile');
  const [dark, setDark] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);
  const onSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      height: '100vh',
      background: 'var(--surface-page)',
      color: 'var(--text-body)'
    }
  }, /*#__PURE__*/React.createElement(Sidebar, {
    active: active,
    setActive: setActive
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(Topbar, {
    onToggleTheme: setDark,
    dark: dark
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: 'var(--space-8)'
    }
  }, active === 'Overview' ? /*#__PURE__*/React.createElement(OverviewPanel, null) : /*#__PURE__*/React.createElement(ProfilePanel, {
    onSave: onSave,
    saved: saved
  }))));
}
window.Console = Console;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/Console.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Alert = __ds_scope.Alert;

})();
