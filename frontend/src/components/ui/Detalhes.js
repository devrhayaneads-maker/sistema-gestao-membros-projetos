import estilos from './Detalhes.module.css';

// Lista de informações de um registro. "itens" é uma lista de { termo, valor }.
export default function Detalhes({ itens }) {
  return (
    <dl className={estilos.detalhes}>
      {itens.map(({ termo, valor }) => (
        <div key={termo}>
          <dt className={estilos.termo}>{termo}</dt>
          <dd>{valor}</dd>
        </div>
      ))}
    </dl>
  );
}
