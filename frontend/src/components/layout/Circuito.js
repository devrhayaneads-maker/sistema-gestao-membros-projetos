// Trilhas de circuito: elemento decorativo previsto no estilo visual da marca.
export default function Circuito({ className }) {
  return (
    <svg className={className} viewBox="0 0 216 104" fill="none" aria-hidden="true">
      <path d="M0 84h48l22-22h58" />
      <path d="M0 50h26l20-20h66l16-16h44" />
      <path d="M92 104V86l18-18h62" />
      <circle cx="134" cy="62" r="5" />
      <circle cx="178" cy="14" r="5" />
      <circle cx="178" cy="68" r="5" />
    </svg>
  );
}
