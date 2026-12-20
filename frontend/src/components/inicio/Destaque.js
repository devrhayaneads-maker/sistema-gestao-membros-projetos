import Circuito from '@/components/layout/Circuito';
import estilos from './Destaque.module.css';

// Painel de abertura da página inicial, no degradê institucional da marca.
// "children" recebe os botões de ação.
export default function Destaque({ titulo, descricao, children }) {
  return (
    <section className={estilos.destaque}>
      <Circuito className={estilos.circuito} />

      <div className={estilos.texto}>
        <h1 className={estilos.titulo}>{titulo}</h1>
        <p className={estilos.descricao}>{descricao}</p>
      </div>

      <div className={estilos.acoes}>{children}</div>
    </section>
  );
}
