import Link from 'next/link';

const base =
  'inline-flex items-center justify-center gap-2 rounded-btn font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

const variants = {
  primary: 'bg-accent text-navy-900 hover:bg-accent-hover',
  secondary: 'bg-navy-900 text-white hover:bg-navy-700',
  ghost:
    'bg-transparent text-steel-600 border border-steel-300 hover:border-navy-900 hover:text-navy-900',
};

const sizes = {
  md: 'px-5 py-3 text-sm',
  lg: 'px-6 py-3.5 text-base',
};

export default function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}