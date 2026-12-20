import estilos from './EstadoVazio.module.css';

// Painel exibido quando não há dados para mostrar.
// "children" recebe a ação sugerida, como o botão de cadastro.
export default function EstadoVazio({ titulo, descricao, children }) {
  return (
    <div className={estilos.vazio}>
      <h2 className={estilos.titulo}>{titulo}</h2>
      {descricao && <p className={estilos.descricao}>{descricao}</p>}
      {children && <div className={estilos.acoes}>{children}</div>}
    </div>
  );
}
