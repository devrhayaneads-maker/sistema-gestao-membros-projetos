import { paraOpcoes } from '@/lib/constantes';
import estilos from './BarraFiltros.module.css';
import Campo from './Campo';

// Filtros das listagens: busca por texto e seleção de status.
// "filtros" é o objeto devolvido pelo hook useLista; "status" é STATUS_MEMBRO ou STATUS_PROJETO.
export default function BarraFiltros({ filtros, rotuloBusca, status }) {
  return (
    <form className={estilos.barra} role="search" onSubmit={(evento) => evento.preventDefault()}>
      <Campo
        rotulo={rotuloBusca}
        type="search"
        value={filtros.busca}
        onChange={(evento) => filtros.alterarBusca(evento.target.value)}
      />

      <Campo
        rotulo="Status"
        como="select"
        value={filtros.status}
        onChange={(evento) => filtros.alterarStatus(evento.target.value)}
      >
        <option value="">Todos</option>
        {paraOpcoes(status).map(({ valor, rotulo }) => (
          <option key={valor} value={valor}>
            {rotulo}
          </option>
        ))}
      </Campo>
    </form>
  );
}
