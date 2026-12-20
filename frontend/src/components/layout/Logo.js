// Símbolo da marca: um próton, a partícula de carga positiva.
export default function Logo({ tamanho = 32 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="var(--carga)" />
      <path
        d="M16 9v14M9 16h14"
        stroke="var(--tinta)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
