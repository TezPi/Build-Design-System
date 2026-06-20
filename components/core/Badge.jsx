import React from 'react';

/**
 * Badge — compact status / category label. Two visual tones (soft fill
 * and solid) across the semantic color intents. Pill-shaped by default.
 */
export function Badge({
  intent = 'neutral',
  tone = 'soft',
  dot = false,
  style = {},
  children,
  ...rest
}) {
  const map = {
    neutral: { soft: ['var(--neutral-100)', 'var(--neutral-700)'], solid: ['var(--neutral-800)', 'var(--neutral-0)'] },
    brand:   { soft: ['var(--brand-subtle)', 'var(--brand-subtle-fg)'], solid: ['var(--brand)', 'var(--text-on-brand)'] },
    success: { soft: ['var(--success-subtle)', 'var(--success-subtle-fg)'], solid: ['var(--success)', 'var(--neutral-0)'] },
    warning: { soft: ['var(--warning-subtle)', 'var(--warning-subtle-fg)'], solid: ['var(--warning)', 'var(--neutral-900)'] },
    danger:  { soft: ['var(--danger-subtle)', 'var(--danger-subtle-fg)'], solid: ['var(--danger)', 'var(--neutral-0)'] },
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
    ...style,
  };
  return (
    <span style={base} {...rest}>
      {dot ? <span aria-hidden="true" style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor' }} /> : null}
      {children}
    </span>
  );
}
