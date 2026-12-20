// Trilhas de circuito: elemento decorativo previsto no estilo visual da marca.
export default function Circuito({ className }) {
  return (
    <svg className={className} viewBox="0 0 320 150" fill="none" aria-hidden="true">
      <path d="M0 122h62l24-24h76" />
      <path d="M0 78h34l28-28h92l20-20h74" />
      <path d="M112 150v-22l22-22h104" />
      <path d="M320 64h-44l-18 18h-38" />
      <path d="M320 128h-36l-14-14" />
      <path d="M196 0v14l-18 18" />
      <circle cx="162" cy="98" r="5" />
      <circle cx="248" cy="30" r="5" />
      <circle cx="238" cy="106" r="5" />
      <circle cx="220" cy="82" r="5" />
      <circle cx="270" cy="114" r="4" />
      <circle cx="178" cy="32" r="4" />
    </svg>
  );
}
