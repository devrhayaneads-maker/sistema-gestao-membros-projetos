import estilos from './EstadoVazio.module.css';
import Icone from './Icone';

export default function EstadoVazio({ icone = 'busca', titulo, descricao, children }) {
  return (
    <div className={estilos.vazio}>
      <span className={estilos.icone}>
        <Icone nome={icone} tamanho={26} />
      </span>
      <h2 className={estilos.titulo}>{titulo}</h2>
      {descricao && <p className={estilos.descricao}>{descricao}</p>}
      {children && <div className={estilos.acoes}>{children}</div>}
    </div>
  );
}
