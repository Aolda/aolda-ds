import type { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const ChevronLeft = ({ size, ...props }: IconProps) => (
  <svg
    {...(size ? { width: size, height: size } : {})}
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      fill="currentColor"
      d="m15.548 6.58-1.061-1.06-5.779 5.777a.996.996 0 0 0 0 1.413l5.779 5.78 1.06-1.06-5.424-5.425z"
    />
  </svg>
);

export default ChevronLeft;
