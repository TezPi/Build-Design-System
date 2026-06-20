import React from 'react';

/**
 * Switch — binary on/off toggle. Track + thumb meet the 44px
 * comfortable hit area via padding around a 40×24 visual track.
 * Controlled (checked + onChange) or uncontrolled (defaultChecked).
 */
export function Switch({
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
    flex: 'none',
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
    transition: 'left var(--duration-base) var(--ease-standard)',
  };
  const root = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 'var(--space-3)',
    minHeight: 'var(--target-comfortable)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    ...style,
  };

  return (
    <label htmlFor={switchId} style={root}>
      <button
        id={switchId}
        type="button"
        role="switch"
        aria-checked={on}
        disabled={disabled}
        onClick={toggle}
        style={{ ...track, border: 'none', padding: 0, cursor: 'inherit' }}
        {...rest}
      >
        <span style={thumb} />
      </button>
      {label ? <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-body)' }}>{label}</span> : null}
    </label>
  );
}
