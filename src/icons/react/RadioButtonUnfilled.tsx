import type { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const RadioButtonUnfilled = ({ size, ...props }: IconProps) => (
  <svg
    {...(size ? { width: size, height: size } : {})}
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <path fill="currentColor" d="M12 4.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15M3 12a9 9 0 1 1 18 0 9 9 0 0 1-18 0" />
  </svg>
);

export default RadioButtonUnfilled;
