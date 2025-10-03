import type { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const ChevronRight = ({ size, ...props }: IconProps) => (
  <svg
    {...(size ? { width: size, height: size } : {})}
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      fill="currentColor"
      d="m8.452 17.42 1.061 1.06 5.779-5.777a.996.996 0 0 0 0-1.413L9.513 5.51l-1.06 1.06 5.424 5.425z"
    />
  </svg>
);

export default ChevronRight;
