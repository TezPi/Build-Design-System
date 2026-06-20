import React from 'react';

/**
 * Card — elevated surface container. Composes header / body / footer
 * via children. Uses the layered shadow system; optional interactive
 * hover lift for clickable cards.
 */
export function Card({
  as: Tag = 'div',
  interactive = false,
  padded = true,
  elevation = 'sm',
  style = {},
  children,
  ...rest
}) {
  const shadowMap = { none: 'none', sm: 'var(--shadow-sm)', md: 'var(--shadow-md)', lg: 'var(--shadow-lg)' };
  const base = {
    background: 'var(--card-bg)',
    border: '1px solid var(--card-border)',
    borderRadius: 'var(--card-radius)',
    boxShadow: shadowMap[elevation] ?? shadowMap.sm,
    padding: padded ? 'var(--card-padding)' : 0,
    transition: 'box-shadow var(--duration-base) var(--ease-standard), transform var(--duration-base) var(--ease-standard)',
    cursor: interactive ? 'pointer' : 'default',
    ...style,
  };
  const hoverIn = (e) => { if (interactive) { e.currentTarget.style.boxShadow = 'var(--card-shadow-hover)'; e.currentTarget.style.transform = 'translateY(-2px)'; } };
  const hoverOut = (e) => { if (interactive) { e.currentTarget.style.boxShadow = shadowMap[elevation] ?? shadowMap.sm; e.currentTarget.style.transform = 'none'; } };
  return (
    <Tag style={base} onMouseEnter={hoverIn} onMouseLeave={hoverOut} {...rest}>
      {children}
    </Tag>
  );
}

/** Card.Title — heading slot. */
Card.Title = function CardTitle({ style = {}, children, ...rest }) {
  return <h3 style={{ fontSize: 'var(--text-h5)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-heading)', lineHeight: 'var(--leading-snug)', letterSpacing: 'var(--tracking-tight)', ...style }} {...rest}>{children}</h3>;
};

/** Card.Body — muted supporting copy slot. */
Card.Body = function CardBody({ style = {}, children, ...rest }) {
  return <p style={{ marginTop: 'var(--space-2)', fontSize: 'var(--text-base)', color: 'var(--text-muted)', lineHeight: 'var(--leading-normal)', ...style }} {...rest}>{children}</p>;
};

/** Card.Footer — action row slot. */
Card.Footer = function CardFooter({ style = {}, children, ...rest }) {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginTop: 'var(--space-6)', ...style }} {...rest}>{children}</div>;
};
