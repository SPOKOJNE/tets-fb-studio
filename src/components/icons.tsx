import type { SVGProps } from "react";
import { BrainCircuit } from 'lucide-react';


export function ChatBuilderLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
      <path d="M17.5 10.5l-3.5 2-3.5-2"></path>
      <path d="M10.5 15.5l3.5 2 3.5-2"></path>
    </svg>
  );
}

export function BrandLogo(props: SVGProps<SVGSVGElement>) {
    return <BrainCircuit {...props} />;
}
