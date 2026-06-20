import React from 'react';

/**
 * Input — single-line text field wired to input component tokens.
 * Supports label, helper/error text, optional leading/trailing adornment,
 * and an invalid state. Height meets the 44px-comfortable target by default.
 */
export function Input({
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
  const describedBy = (invalid && errorText) ? `${inputId}-err` : (helperText ? `${inputId}-help` : undefined);
  const [focused, setFocused] = React.useState(false);

  const borderColor = invalid
    ? 'var(--input-invalid-border)'
    : focused
      ? 'var(--input-border-focus)'
      : 'var(--input-border)';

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
    ...style,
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
    lineHeight: 'var(--leading-normal)',
  };

  const adorn = { display: 'inline-flex', color: 'var(--text-muted)', flex: 'none' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1-5, 6px)' }}>
      {label ? (
        <label htmlFor={inputId} style={{
          fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-medium)',
          color: 'var(--text-body)', marginBottom: 'var(--space-1)',
        }}>{label}</label>
      ) : null}
      <div style={wrap}>
        {prefix ? <span style={adorn} aria-hidden="true">{prefix}</span> : null}
        <input
          id={inputId}
          type={type}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          style={field}
          onFocus={(e) => { setFocused(true); rest.onFocus && rest.onFocus(e); }}
          onBlur={(e) => { setFocused(false); rest.onBlur && rest.onBlur(e); }}
          {...rest}
        />
        {suffix ? <span style={adorn} aria-hidden="true">{suffix}</span> : null}
      </div>
      {invalid && errorText ? (
        <span id={`${inputId}-err`} style={{ fontSize: 'var(--text-xs)', color: 'var(--danger)' }}>{errorText}</span>
      ) : helperText ? (
        <span id={`${inputId}-help`} style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{helperText}</span>
      ) : null}
    </div>
  );
}
