import React from 'react';

/**
 * Alert — inline contextual message banner across the semantic
 * intents. Soft tinted surface, accent left rule, optional title
 * and dismiss action.
 */
export function Alert({
  intent = 'brand',
  title,
  icon = null,
  onDismiss,
  style = {},
  children,
  ...rest
}) {
  const map = {
    brand:   ['var(--brand-subtle)', 'var(--brand)', 'var(--brand-subtle-fg)'],
    success: ['var(--success-subtle)', 'var(--success)', 'var(--success-subtle-fg)'],
    warning: ['var(--warning-subtle)', 'var(--warning)', 'var(--warning-subtle-fg)'],
    danger:  ['var(--danger-subtle)', 'var(--danger)', 'var(--danger-subtle-fg)'],
    neutral: ['var(--surface-card)', 'var(--neutral-400)', 'var(--text-body)'],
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
    ...style,
  };
  return (
    <div role="status" style={root} {...rest}>
      {icon ? <span aria-hidden="true" style={{ display: 'inline-flex', color: accent, flex: 'none', marginTop: 1 }}>{icon}</span> : null}
      <div style={{ flex: 1, minWidth: 0 }}>
        {title ? <div style={{ fontWeight: 'var(--weight-semibold)', fontSize: 'var(--text-sm)', color: 'var(--text-heading)', marginBottom: children ? 'var(--space-1)' : 0 }}>{title}</div> : null}
        {children ? <div style={{ fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-normal)' }}>{children}</div> : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onDismiss}
          style={{ flex: 'none', width: 'var(--target-min)', height: 'var(--target-min)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: 'none', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer', borderRadius: 'var(--radius-sm)', fontSize: 'var(--text-base)', lineHeight: 1 }}
        >×</button>
      ) : null}
    </div>
  );
}
