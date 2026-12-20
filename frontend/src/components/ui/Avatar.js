import { iniciais } from '@/lib/formatadores';
import estilos from './Avatar.module.css';

const TONS = ['lilas', 'roxo', 'claro', 'escuro'];

// A cor sai do próprio nome, então cada membro aparece sempre com a mesma.
function tomDoNome(nome) {
  let soma = 0;
  for (const letra of nome) {
    soma += letra.codePointAt(0);
  }
  return TONS[soma % TONS.length];
}

export default function Avatar({ nome, grande = false }) {
  const classes = `${estilos.avatar} ${estilos[tomDoNome(nome)]} ${grande ? estilos.grande : ''}`;

  return (
    <span className={classes} aria-hidden="true">
      {iniciais(nome)}
    </span>
  );
}
