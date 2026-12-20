import estilos from './Aviso.module.css';

export default function Aviso({ mensagem, children }) {
  return (
    <div className={estilos.aviso} role="alert">
      <p>{mensagem}</p>
      {children}
    </div>
  );
}
