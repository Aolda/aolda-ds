import type { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const Home = ({ size, ...props }: IconProps) => (
  <svg
    {...(size ? { width: size, height: size } : {})}
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      fill="currentColor"
      d="M6 19h3.692v-5.077a.78.78 0 0 1 .233-.575.78.78 0 0 1 .575-.233h3q.343 0 .576.233a.78.78 0 0 1 .232.575V19H18v-8.692a.6.6 0 0 0-.067-.28.7.7 0 0 0-.183-.22L12.366 5.75A.54.54 0 0 0 12 5.616a.54.54 0 0 0-.365.134L6.25 9.808a.8.8 0 0 0-.183.22.56.56 0 0 0-.067.28zm-1 0v-8.692a1.6 1.6 0 0 1 .646-1.292l5.385-4.078a1.55 1.55 0 0 1 .966-.323q.543 0 .972.323l5.385 4.077q.303.222.474.566a1.6 1.6 0 0 1 .172.727V19a.96.96 0 0 1-.299.701A.96.96 0 0 1 18 20h-3.884a.78.78 0 0 1-.576-.232.78.78 0 0 1-.232-.576v-5.076h-2.616v5.076q0 .344-.232.576a.78.78 0 0 1-.575.232H6a.96.96 0 0 1-.701-.299A.96.96 0 0 1 5 19"
    />
  </svg>
);

export default Home;
