
import { cn } from "@/lib/utils";

export function BanupcisLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      className={cn("h-16 w-16", className)}
    >
      <defs>
        <path
          id="circlePath"
          d="M 100, 100
             m -75, 0
             a 75,75 0 1,1 150,0
             a 75,75 0 1,1 -150,0"
          fill="none"
        />
      </defs>

      {/* Outer green circle */}
      <circle cx="100" cy="100" r="98" fill="#006A4E" />

      {/* Inner decorative borders */}
      <circle cx="100" cy="100" r="90" fill="none" stroke="white" strokeWidth="1" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="white" strokeWidth="2" strokeDasharray="2" />
      <circle cx="100" cy="100" r="78" fill="none" stroke="white" strokeWidth="1" />
      
      {/* Center circle */}
       <circle cx="100" cy="100" r="65" fill="#F42A41"/>
       <circle cx="100" cy="100" r="60" fill="none" stroke="white" strokeWidth="2" strokeDasharray="2" />

      {/* Water Lily */}
      <g transform="translate(100, 100) scale(0.6)">
        <path d="M 0,-30 L 10,-10 L 20,-20 L 15,0 L 25,15 L 10,10 L 0,25 L -10,10 L -25,15 L -15,0 L -20,-20 L -10,-10 Z" fill="#FFFFFF"/>
        <path d="M 0,-20 L 8,-5 L 15,-10 L 10,5 L 20,20 L 5,10 L 0,20 L -5,10 L -20,20 L -10,5 L -15,-10 L -8,-5 Z" fill="#FFFFFF" opacity="0.8"/>
      </g>
      
      {/* Text on path */}
      <text
        fill="white"
        fontSize="14"
        fontWeight="bold"
        letterSpacing="1"
      >
        <textPath href="#circlePath" startOffset="50%" textAnchor="middle">
          ★★ BANUPCIS ★★ LOCAL GOVERNMENT OF THE PEOPLE'S REPUBLIC OF BANGLADESH
        </textPath>
      </text>
    </svg>
  );
}
