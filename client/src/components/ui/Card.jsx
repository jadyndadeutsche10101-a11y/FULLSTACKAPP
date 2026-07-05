/**
 * Flexible content surface for dashboard panels and repeated records.
 */
export default function Card({ children, className = '', interactive = false, ...props }) {
  return (
    <section
      className={[
        'rounded-lg border border-white/80 bg-white/90 p-5 shadow-[0_16px_45px_rgba(15,23,42,0.07)] backdrop-blur-xl',
        'supports-[backdrop-filter]:bg-white/75',
        interactive ? 'transition duration-200 hover:-translate-y-1 hover:border-blue-100 hover:shadow-premium' : '',
        className
      ].join(' ')}
      {...props}
    >
      {children}
    </section>
  );
}
