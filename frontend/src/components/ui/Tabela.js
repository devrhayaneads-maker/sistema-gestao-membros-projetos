import estilos from './Tabela.module.css';

// colunas: lista de { titulo, celula }; "celula" recebe a linha e devolve o conteúdo exibido.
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
