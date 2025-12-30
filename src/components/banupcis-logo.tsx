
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
        <path
          id="bottomCirclePath"
          d="M 25,100
             a 75,75 0 1,0 150,0"
            fill="none"
        />
      </defs>

      {/* Outer Circle Border */}
      <circle cx="100" cy="100" r="98" fill="none" stroke="#006A4E" strokeWidth="4" />
      <circle cx="100" cy="100" r="90" fill="none" stroke="#F42A41" strokeWidth="2" />


      {/* Center Water Lily */}
      <g transform="translate(100, 100) scale(0.6)">
        {/* Red Circle */}
        <circle cx="0" cy="0" r="35" fill="#F42A41"/>

        {/* Water Lily Petals (White) */}
        <path d="M 0,-30 L 10,-10 L 20,-20 L 15,0 L 25,15 L 10,10 L 0,25 L -10,10 L -25,15 L -15,0 L -20,-20 L -10,-10 Z" fill="#FFFFFF"/>
        <path d="M 0,-20 L 8,-5 L 15,-10 L 10,5 L 20,20 L 5,10 L 0,20 L -5,10 L -20,20 L -10,5 L -15,-10 L -8,-5 Z" fill="#FFFFFF" opacity="0.8"/>
        
        {/* Water Lily Center (Green) */}
        <circle cx="0" cy="5" r="8" fill="#006A4E"/>
      </g>

      {/* Text on path */}
      <text
        fill="#006A4E"
        fontSize="18"
        fontWeight="bold"
        letterSpacing="2"
      >
        <textPath href="#circlePath" startOffset="50%" textAnchor="middle">
          BANUPCIS ★★ LOCAL GOVERNMENT OF THE PEOPLE'S REPUBLIC OF BANGLADESH ★★
        </textPath>
      </text>
    </svg>
  );
}

