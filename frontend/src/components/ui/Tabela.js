import estilos from './Tabela.module.css';

// Tabela genérica, usada nas listagens de membros e de projetos.
//   legenda: descrição da tabela para leitores de tela
//   colunas: lista de { titulo, celula }, em que "celula" recebe a linha e devolve o conteúdo
//   linhas: lista de registros (cada um com "id")
// Em telas pequenas cada linha vira um bloco, com o título da coluna ao lado do valor.
export default function Tabela({ legenda, colunas, linhas }) {
  return (
    <div className={estilos.moldura}>
      <table className={estilos.tabela}>
        <caption className="visualmente-oculto">{legenda}</caption>
        <thead>
          <tr>
            {colunas.map((coluna) => (
              <th key={coluna.titulo} scope="col">
                {coluna.titulo}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {linhas.map((linha) => (
            <tr key={linha.id}>
              {colunas.map((coluna) => (
                <td key={coluna.titulo} data-rotulo={coluna.titulo}>
                  {coluna.celula(linha)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
