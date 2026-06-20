import * as React from 'react';

/**
 * Inline contextual message banner across the semantic intents.
 * Soft tinted surface with an accent rule, optional title, icon,
 * and dismiss button.
 *
 * @startingPoint section="Feedback" subtitle="Inline contextual message banner" viewport="700x140"
 */
export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Semantic intent. @default "brand" */
  intent?: 'brand' | 'success' | 'warning' | 'danger' | 'neutral';
  /** Bold leading title line. */
  title?: string;
  /** Leading icon node. */
  icon?: React.ReactNode;
  /** When provided, renders a dismiss (×) button that calls this. */
  onDismiss?: () => void;
  children?: React.ReactNode;
}

export function Alert(props: AlertProps): JSX.Element;
