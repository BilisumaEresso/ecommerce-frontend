/**
 * Consistent page width, padding, and optional header block for all views.
 */
export default function PageLayout({
  title,
  description,
  eyebrow,
  children,
  actions,
  className = "",
  maxWidthClass = "max-w-7xl",
}) {
  const hasHeader = Boolean(title || description || eyebrow || actions);

  return (
    <div
      className={`${maxWidthClass} mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 ${className}`}
    >
      {hasHeader && (
        <header className="mb-8 md:mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            {eyebrow ? (
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                {title}
              </h1>
            ) : null}
            {description ? (
              <p className="text-slate-600 mt-2 max-w-2xl text-base leading-relaxed">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? (
            <div className="flex flex-wrap gap-2 shrink-0">{actions}</div>
          ) : null}
        </header>
      )}
      {children}
    </div>
  );
}
