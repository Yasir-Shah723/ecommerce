export default function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-block px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.2em] bg-bronze/15 text-bronze dark:bg-bronze/25 ${className}`}
    >
      {children}
    </span>
  )
}
