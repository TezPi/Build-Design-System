import * as React from 'react';

/**
 * The primary interactive control. Hug-contents sizing, five interaction
 * states, four intents, three sizes. Every size keeps a ≥24px target.
 *
 * @startingPoint section="Core" subtitle="Primary / secondary / ghost / danger button" viewport="700x160"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual intent. @default "primary" */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** Size. md & lg meet the 44px comfortable target. @default "md" */
  size?: 'sm' | 'md' | 'lg';
  /** Disabled — lowers opacity, sets not-allowed cursor. */
  disabled?: boolean;
  /** Icon node rendered before the label (10–12px gap). */
  iconLeft?: React.ReactNode;
  /** Icon node rendered after the label. */
  iconRight?: React.ReactNode;
  /** Stretch to fill the container width. @default false */
  fullWidth?: boolean;
  children?: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
