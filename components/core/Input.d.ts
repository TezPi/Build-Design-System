import * as React from 'react';

/**
 * Single-line text field with label, helper/error text, optional
 * leading/trailing adornments, and an invalid state.
 *
 * @startingPoint section="Core" subtitle="Labeled text field with helper & error states" viewport="700x140"
 */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  /** Field label rendered above the control. */
  label?: string;
  /** Native input type. @default "text" */
  type?: string;
  /** Marks the field invalid (red border, errorText shown). */
  invalid?: boolean;
  /** Helper text shown below when valid. */
  helperText?: string;
  /** Error text shown below when invalid. */
  errorText?: string;
  /** Node placed inside, before the field (icon, currency, etc). */
  prefix?: React.ReactNode;
  /** Node placed inside, after the field. */
  suffix?: React.ReactNode;
  disabled?: boolean;
}

export function Input(props: InputProps): JSX.Element;
