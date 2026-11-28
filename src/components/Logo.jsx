export default function Logo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="pilefy-logo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5B54F5" />
          <stop offset="1" stopColor="#3F37C9" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#pilefy-logo)" />
      <rect x="23" y="12" width="26" height="32" rx="4" fill="#fff" opacity=".4" />
      <rect x="17" y="18" width="26" height="33" rx="4" fill="#fff" />
      <rect x="22" y="26" width="16" height="3" rx="1.5" fill="#4F46E5" />
      <rect x="22" y="32" width="16" height="3" rx="1.5" fill="#4F46E5" />
      <rect x="22" y="38" width="10" height="3" rx="1.5" fill="#4F46E5" />
    </svg>
  )
}
