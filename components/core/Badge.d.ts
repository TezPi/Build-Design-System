import * as React from 'react';

/**
 * Compact status or category label. Soft or solid tone across the
 * semantic intents; pill-shaped, with an optional leading dot.
 *
 * @startingPoint section="Core" subtitle="Status & category labels (soft / solid)" viewport="700x120"
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Semantic color intent. @default "neutral" */
  intent?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger';
  /** Fill style. @default "soft" */
  tone?: 'soft' | 'solid';
  /** Show a leading status dot. */
  dot?: boolean;
  children?: React.ReactNode;
}

export function Badge(props: BadgeProps): JSX.Element;
