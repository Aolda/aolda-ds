import type { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const Check = ({ size, ...props }: IconProps) => (
  <svg
    {...(size ? { width: size, height: size } : {})}
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      fill="currentColor"
      d="m9.55 15.15 8.475-8.475q.3-.3.7-.3t.7.3.3.713a.97.97 0 0 1-.3.712l-9.175 9.2q-.3.3-.7.3a.96.96 0 0 1-.7-.3L4.55 13a.93.93 0 0 1-.288-.712q.013-.412.313-.713.301-.3.713-.3t.712.3z"
    />
  </svg>
);

export default Check;
