import type { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const Search = ({ size, ...props }: IconProps) => (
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
      strokeWidth="1.5"
      d="m20 20-5.333-5.333M4 10.222a6.223 6.223 0 1 0 12.446 0 6.223 6.223 0 0 0-12.446 0"
    />
  </svg>
);

export default Search;
