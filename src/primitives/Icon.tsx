import * as React from 'react';

import {
  Home,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Search as SearchIcon,
  Check,
  MinusBox,
  More,
  LoadingSpinner,
  CheckBoxFiiled,
  CheckBoxUnfiiled,
} from '../icons';

const registry = {
  home: Home,
  'chevron-right': ChevronRight,
  'chevron-left': ChevronLeft,
  'chevron-down': ChevronDown,
  search: SearchIcon,
  check: Check,
  'checkbox-filled': CheckBoxFiiled,
  'checkbox-unfilled': CheckBoxUnfiiled,
  'minus-box': MinusBox,
  more: More,
  'loading-spinner': LoadingSpinner,
} as const;

export type IconName = keyof typeof registry;

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
  decorative?: boolean;
}

export function Icon({ name, size = 24, decorative = true, className, ...rest }: IconProps) {
  const Component = registry[name];

  return (
    <Component
      width={size}
      height={size}
      aria-hidden={decorative ? 'true' : undefined}
      focusable="false"
      className={`block ${className || ''}`}
      style={{ display: 'block' }}
      {...rest}
    />
  );
}
