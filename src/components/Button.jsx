import './Button.css';

// varijante: "glavno" (puno zlatno), "sporedno" (zlatni okvir), "tamno" (puno tamno),
// "svetlo-na-tamnom" (svetlo zlatni okvir na tamnoj pozadini)
export default function Button({ href, children, variant = 'glavno', size, full = false, className = '', ...rest }) {
  const spoljni = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={`dugme dugme--${variant}${size ? ` dugme--${size}` : ''}${full ? ' dugme--puna-sirina' : ''} ${className}`}
      {...(spoljni ? { target: '_blank', rel: 'noopener' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
