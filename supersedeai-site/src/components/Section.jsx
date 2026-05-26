export function Section({ id, eyebrow, title, children, dark = false, className = '' }) {
  return (
    <section
      id={id}
      className={[
        'px-6 py-20 sm:px-8 lg:px-10',
        dark ? 'bg-tile text-white' : 'bg-white text-ink',
        className,
      ].join(' ')}
    >
      <div className="mx-auto max-w-6xl">
        {eyebrow ? (
          <p className={dark ? 'text-sm text-neutral-300' : 'text-sm text-neutral-500'}>{eyebrow}</p>
        ) : null}
        {title ? (
          <h2 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
            {title}
          </h2>
        ) : null}
        <div className={title ? 'mt-10' : ''}>{children}</div>
      </div>
    </section>
  );
}
