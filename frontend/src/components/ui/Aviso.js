import estilos from './Aviso.module.css';

// Mensagem de erro em destaque. "children" recebe ações opcionais, como "Tentar novamente".
export default function Aviso({ mensagem, children }) {
  return (
    <div className={estilos.aviso} role="alert">
      <p>{mensagem}</p>
      {children}
    </div>
  );
}
