import estilos from './Detalhes.module.css';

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
