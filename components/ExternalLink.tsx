/**
 * A link that opens in a new tab and says so to screen-reader users, so
 * nobody is surprised by a context change (WCAG 3.2.5 advisory, G201).
 */
export default function ExternalLink({
  href,
  className,
  onClick,
  children,
}: {
  href: string;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  children: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
