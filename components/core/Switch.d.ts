import * as React from 'react';

/**
 * Binary on/off toggle with an accessible role="switch". Controlled
 * via checked/onChange or uncontrolled via defaultChecked.
 *
 * @startingPoint section="Core" subtitle="On/off toggle with optional label" viewport="700x110"
 */
export interface SwitchProps {
  /** Controlled on state. */
  checked?: boolean;
  /** Initial state when uncontrolled. @default false */
  defaultChecked?: boolean;
  /** Disables interaction. */
  disabled?: boolean;
  /** Optional trailing label. */
  label?: string;
  id?: string;
  /** Fires with the next boolean value. */
  onChange?: (next: boolean) => void;
}

export function Switch(props: SwitchProps): JSX.Element;
