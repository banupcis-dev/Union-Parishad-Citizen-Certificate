
import { cn } from "@/lib/utils";

export function BanupcisLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      className={cn("h-20 w-20", className)}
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

      {/* Center Text */}
      <text
        x="100"
        y="100"
        textAnchor="middle"
        dominantBaseline="central"
        fill="white"
        fontSize="24"
        fontWeight="bold"
        letterSpacing="2"
      >
        BANUPCIS
      </text>
      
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
