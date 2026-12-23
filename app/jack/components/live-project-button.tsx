type LiveProjectButtonProps = {
  href?: string;
  className?: string;
};

export function LiveProjectButton({ href, className = "" }: LiveProjectButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        Live Project
      </a>
    );
  }

  return (
    <button type="button" className={classes}>
      Live Project
    </button>
  );
}
