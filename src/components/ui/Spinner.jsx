export default function Spinner({ size = 20, color = 'white' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="animate-spin"
      aria-hidden="true"
    >
      <circle
        cx="12" cy="12" r="10"
        stroke={color === 'white' ? 'rgba(255,255,255,0.3)' : 'rgba(100,100,100,0.2)'}
        strokeWidth="3"
      />
      <path
        d="M12 2a10 10 0 0 1 10 10"
        stroke={color === 'white' ? 'white' : '#7C3AED'}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}
