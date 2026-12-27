// The transparent frames use the portraits' 1122 × 1402 coordinate system.
export function Glasses() {
  return (
    <svg className="shades" viewBox="0 0 1122 1402" aria-hidden="true">
      <defs>
        <linearGradient id="smoke" x2=".14" y2="1">
          <stop stopColor="#080613" />
          <stop offset=".48" stopColor="#131023" />
          <stop offset="1" stopColor="#252239" stopOpacity=".94" />
        </linearGradient>
        <linearGradient id="acetate" x2="0" y2="1">
          <stop stopColor="#4a465c" />
          <stop offset=".14" stopColor="#090916" />
          <stop offset="1" stopColor="#06060c" />
        </linearGradient>
        <linearGradient id="reflection" x1="0" x2="1" y2=".25">
          <stop stopColor="currentColor" stopOpacity=".55" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-30%" width="140%" height="180%">
          <feDropShadow dx="1" dy="6" stdDeviation="4" floodColor="#090415" floodOpacity=".55" />
        </filter>
      </defs>
      <g filter="url(#shadow)" stroke="none">
        <path fill="#090819" d="M398 226Q384 216 360 218L356 235Q354 265 371 272L387 243L401 245Z"/>
        <path fill="url(#reflection)" d="M363 224L382 225L362 256Q358 240 363 224"/>
        <path fill="url(#acetate)" d="M375 228Q397 219 426 220L426 238Q403 225 377 241ZM511 231L614 233Q648 232 661 256L650 252Q637 242 614 245L508 253Z"/>
        <path fill="url(#acetate)" d="M393 221Q441 212 524 228L523 249L511 254Q499 296 448 291Q411 289 406 256L399 240L393 237Z"/>
        <path fill="url(#smoke)" d="M409 229Q443 222 496 233Q507 237 501 255Q493 284 452 284Q415 284 413 255Z"/>
        <path fill="url(#reflection)" d="M411 230Q447 225 490 233L429 247L415 267Z"/>
        <path fill="none" stroke="currentColor" strokeOpacity=".62" strokeWidth="2" d="M399 221Q441 213 517 228M531 233L622 234"/>
        <path stroke="#d9dae3" strokeWidth="3" d="M511 238L517 238M531 241L538 241"/>
      </g>
    </svg>
  )
}
