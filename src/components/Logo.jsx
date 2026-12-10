import { AKADEMIJA_COMPACT, AKADEMIJA_PATHS, BC_PATHS } from './logoPaths.js';
import './Logo.css';

// variant "mali": za zaglavlje i podnožje (veća slova reči AKADEMIJA, čitljiva u malom)
// variant "veliki": originalne proporcije iz Illustratora
export default function Logo({ variant = 'mali', className = '' }) {
  const mali = variant === 'mali';
  return (
    <svg
      className={`logo ${className}`}
      viewBox={mali ? '-5 -1 297 163' : '0 0 286.86 153.41'}
      role="img"
      aria-label="BC Akademija"
      fill="currentColor"
    >
      {BC_PATHS.map((d) => <path key={d.slice(0, 12)} d={d} />)}
      {mali
        ? AKADEMIJA_COMPACT.map(({ d, t }) => <path key={d.slice(0, 12)} d={d} transform={t} />)
        : AKADEMIJA_PATHS.map((d) => <path key={d.slice(0, 12)} d={d} />)}
    </svg>
  );
}
