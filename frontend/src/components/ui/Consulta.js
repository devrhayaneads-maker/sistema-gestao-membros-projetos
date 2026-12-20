import Aviso from './Aviso';
import Botao from './Botao';
import Carregando from './Carregando';
import estilos from './Consulta.module.css';
import EstadoVazio from './EstadoVazio';

// Exibe o estado de uma consulta à API (objeto devolvido pelo hook useConsulta):
// carregando, erro ou os dados. Os dados são entregues à função passada como filho:
//   <Consulta consulta={consulta}>{(membros) => <ListaMembros membros={membros} />}</Consulta>
// "voltar" ({ href, rotulo }) é o link oferecido quando o registro não existe.
export default function Consulta({ consulta, voltar, children }) {
  const { dados, erro, carregando, recarregar } = consulta;

  // 404: o registro não existe. 400: o identificador na URL é inválido.
  if (erro?.status === 404 || erro?.status === 400) {
    return (
      <EstadoVazio
        titulo={erro.status === 404 ? erro.message : 'Página não encontrada.'}
        descricao="O registro pode ter sido excluído ou o endereço está incorreto."
      >
        {voltar && <Botao href={voltar.href}>{voltar.rotulo}</Botao>}
      </EstadoVazio>
    );
  }

  if (erro) {
    return (
      <Aviso mensagem={erro.message}>
        <Botao onClick={recarregar}>Tentar novamente</Botao>
      </Aviso>
    );
  }

  if (dados === null) {
    return <Carregando />;
  }

  // Ao trocar os filtros, os dados anteriores continuam visíveis (esmaecidos) até a resposta.
  return (
    <div className={`pilha ${carregando ? estilos.atualizando : ''}`} aria-busy={carregando}>
      {children(dados)}
    </div>
  );
}
