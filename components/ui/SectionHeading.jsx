export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignCls} ${className}`}>
      {eyebrow && (
        <p className="font-mono text-xs uppercase tracking-widest text-accent mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-steel-600">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base md:text-lg text-steel-500 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}