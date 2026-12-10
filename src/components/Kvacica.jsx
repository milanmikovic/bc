// Zlatna kvačica ispred stavki u listama
export default function Kvacica({ velicina = 22 }) {
  return (
    <svg width={velicina} height={velicina} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}
