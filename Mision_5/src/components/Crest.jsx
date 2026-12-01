export default function Crest({ className = 'h-12 w-12' }) {
  return (
    <svg className={className} viewBox="0 0 100 112" role="img" aria-label="Escudo de Los Chavales FC">
      <path d="M8 8h84v51c0 21-18 36-42 47C26 95 8 80 8 59V8Z" fill="#102A43" stroke="#C9A44C" strokeWidth="3" />
      <path d="M15 15h70v43c0 16-14 29-35 39-21-10-35-23-35-39V15Z" fill="none" stroke="#fff" strokeWidth="2" />
      <path d="M20 20h60v25H20z" fill="#fff" />
      <text x="50" y="39" textAnchor="middle" fill="#102A43" fontFamily="Arial,sans-serif" fontSize="15" fontWeight="900" letterSpacing="1">CH</text>
      <path d="M50 52 68 61v14c-4 5-11 9-18 13-7-4-14-8-18-13V61l18-9Z" fill="#173F5F" stroke="#C9A44C" strokeWidth="2" />
      <path d="M50 57v27M36 67h28" stroke="#fff" strokeWidth="2" opacity=".9" />
      <circle cx="50" cy="66" r="5" fill="#C9A44C" />
      <path d="m22 13 6 6M78 13l-6 6" stroke="#C9A44C" strokeWidth="2" />
    </svg>
  )
}
