import type { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const LoadingSpinner = ({ size, ...props }: IconProps) => (
  <svg
    {...(size ? { width: size, height: size } : {})}
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M12 6V3m0 18v-2m7-7h2M3 12h3m11.657-5.657.707-.707M5.636 18.364 7.05 16.95m9.9 0 1.414 1.414M5.636 5.636l2.121 2.121"
    />
  </svg>
);

export default LoadingSpinner;
