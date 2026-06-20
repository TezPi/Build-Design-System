import React from 'react';

/**
 * Button — the primary interactive control.
 * Anatomy & states follow the TezPi button spec:
 *  - Hug-contents sizing, icon↔label gap of 10–12px
 *  - 5 states: default, hover (brighter), pressed (darker, no shadow),
 *    disabled (lowered opacity + not-allowed), focus (ring)
 *  - All sizes keep a ≥24px target; md/lg meet the 44px comfortable size
 */
export function Button({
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
      '--_shadow': 'var(--shadow-sm)',
    },
    secondary: {
      '--_bg': 'var(--button-secondary-bg)',
      '--_bg-hover': 'var(--button-secondary-bg-hover)',
      '--_bg-pressed': 'var(--surface-card)',
      '--_fg': 'var(--button-secondary-fg)',
      '--_border': 'var(--button-secondary-border)',
      '--_shadow': 'var(--shadow-sm)',
    },
    ghost: {
      '--_bg': 'transparent',
      '--_bg-hover': 'var(--button-ghost-bg-hover)',
      '--_bg-pressed': 'var(--surface-card)',
      '--_fg': 'var(--button-ghost-fg)',
      '--_border': 'transparent',
      '--_shadow': 'none',
    },
    danger: {
      '--_bg': 'var(--button-danger-bg)',
      '--_bg-hover': 'var(--button-danger-bg-hover)',
      '--_bg-pressed': 'var(--button-danger-bg-pressed)',
      '--_fg': 'var(--button-danger-fg)',
      '--_border': 'transparent',
      '--_shadow': 'var(--shadow-sm)',
    },
  };

  const sizes = {
    sm: {
      padding: 'var(--button-sm-padding-y) var(--button-sm-padding-x)',
      minHeight: 'var(--control-height-sm)',
      fontSize: 'var(--text-sm)',
      gap: 'var(--space-2)',
    },
    md: {
      padding: 'var(--button-padding-y) var(--button-padding-x)',
      minHeight: 'var(--button-min-height)',
      fontSize: 'var(--button-font-size)',
      gap: 'var(--button-gap)',
    },
    lg: {
      padding: 'var(--button-cta-padding-y) var(--button-cta-padding-x)',
      minHeight: 'var(--control-height-lg)',
      fontSize: 'var(--button-cta-font-size)',
      gap: 'var(--button-cta-gap)',
    },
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
    ...style,
  };

  const onEnter = (e) => { if (!disabled) e.currentTarget.style.background = 'var(--_bg-hover)'; };
  const onLeave = (e) => { if (!disabled) { e.currentTarget.style.background = 'var(--_bg)'; e.currentTarget.style.boxShadow = 'var(--_shadow)'; } };
  const onDown  = (e) => { if (!disabled) { e.currentTarget.style.background = 'var(--_bg-pressed)'; e.currentTarget.style.boxShadow = 'none'; } };
  const onUp    = (e) => { if (!disabled) { e.currentTarget.style.background = 'var(--_bg-hover)'; e.currentTarget.style.boxShadow = 'var(--_shadow)'; } };

  return (
    <button
      type={type}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      style={base}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onMouseDown={onDown}
      onMouseUp={onUp}
      {...rest}
    >
      {iconLeft ? <span aria-hidden="true" style={{ display: 'inline-flex' }}>{iconLeft}</span> : null}
      {children}
      {iconRight ? <span aria-hidden="true" style={{ display: 'inline-flex' }}>{iconRight}</span> : null}
    </button>
  );
}
