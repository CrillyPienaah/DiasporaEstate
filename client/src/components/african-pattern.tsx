export default function AfricanPattern() {
  return (
    <svg
      className="w-full h-full"
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="african-pattern"
          x="0"
          y="0"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          {/* Adinkra-inspired symbols */}
          <g fill="currentColor" opacity="0.1">
            {/* Sankofa pattern - return and get it */}
            <path d="M20 5 L30 15 L20 25 L15 20 L20 15 L25 20 L20 25 L10 15 Z" />
            
            {/* Gye Nyame pattern - except God */}
            <circle cx="20" cy="20" r="3" />
            <path d="M20 8 L20 32 M8 20 L32 20" stroke="currentColor" strokeWidth="1" />
            
            {/* Dwennimmen pattern - ram's horns (humility) */}
            <path d="M5 35 Q10 30 15 35 Q20 30 25 35 Q30 30 35 35" stroke="currentColor" strokeWidth="1" fill="none" />
          </g>
        </pattern>
      </defs>
      
      <rect
        x="0"
        y="0"
        width="100%"
        height="100%"
        fill="url(#african-pattern)"
        className="text-green-600"
      />
      
      {/* Additional decorative elements */}
      <g opacity="0.05" className="text-yellow-600">
        <circle cx="100" cy="100" r="50" fill="currentColor" />
        <circle cx="300" cy="300" r="40" fill="currentColor" />
        <circle cx="350" cy="50" r="30" fill="currentColor" />
        <circle cx="50" cy="350" r="35" fill="currentColor" />
      </g>
    </svg>
  );
}