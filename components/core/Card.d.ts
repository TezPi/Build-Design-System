import * as React from 'react';

/**
 * Elevated surface container using the layered shadow system. Compose
 * with Card.Title, Card.Body, and Card.Footer slots.
 *
 * @startingPoint section="Core" subtitle="Elevated surface with title / body / footer slots" viewport="700x240"
 */
export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  /** Element/tag to render as. @default "div" */
  as?: React.ElementType;
  /** Adds hover lift + pointer cursor for clickable cards. */
  interactive?: boolean;
  /** Apply default padding. @default true */
  padded?: boolean;
  /** Resting elevation depth. @default "sm" */
  elevation?: 'none' | 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
}

export function Card(props: CardProps): JSX.Element;
export namespace Card {
  function Title(props: React.HTMLAttributes<HTMLHeadingElement>): JSX.Element;
  function Body(props: React.HTMLAttributes<HTMLParagraphElement>): JSX.Element;
  function Footer(props: React.HTMLAttributes<HTMLDivElement>): JSX.Element;
}
