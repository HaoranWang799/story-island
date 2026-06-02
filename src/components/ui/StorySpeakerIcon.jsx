/** StoryPal 朗读设备图标 */
export default function StorySpeakerIcon({ size = 24, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="5" y="4" width="14" height="18" rx="4" />
      <circle cx="12" cy="10" r="3" />
      <path d="M9 17h6" />
      <path d="M10 20h4" />
    </svg>
  )
}
