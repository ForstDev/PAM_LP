import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { strokeWidth?: number };

// Lucide no trae cebolla ni fresa; se dibujan con el mismo trazo (24x24,
// línea redondeada) para que convivan con el resto de íconos.
function Base({ children, strokeWidth = 2, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

export function Onion(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M7 3.5c2 3 3.6 6 4.4 9.5" />
      <path d="M12 3v10" />
      <path d="M17 3.5c-2 3-3.6 6-4.4 9.5" />
      <path d="M12 13c-4 0-7 2.2-7 5.2 0 2 2.2 3.3 7 3.3s7-1.3 7-3.3c0-3-3-5.2-7-5.2z" />
    </Base>
  );
}

export function Strawberry(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 7.5C9 5.7 4 6.5 4 10.8c0 4.5 5 9.2 8 10.7 3-1.5 8-6.2 8-10.7 0-4.3-5-5.1-8-3.3z" />
      <path d="M12 7.5c0-2.5.8-4 2-5" />
      <path d="M8 5.5c1.3-.6 2.7-.2 4 2 1.3-2.2 2.7-2.6 4-2" />
      <path d="M8.5 11.5h.01M15.5 11.5h.01M12 13.5h.01M10 16.5h.01M14 16.5h.01" />
    </Base>
  );
}
