import type { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const More = ({ size, ...props }: IconProps) => (
  <svg
    {...(size ? { width: size, height: size } : {})}
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <path stroke="currentColor" strokeLinecap="round" strokeWidth="3" d="M7.305 11.995v.01m4.7-.01v.01m4.7-.01v.01" />
  </svg>
);

export default More;
