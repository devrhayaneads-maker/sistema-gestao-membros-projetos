export function where(condicoes) {
  return condicoes.length > 0 ? `WHERE ${condicoes.join(' AND ')}` : '';
}

// Os curingas % e _ digitados pelo usuário são tratados como caracteres comuns.
export function contem(texto) {
  return `%${texto.replace(/[\\%_]/g, '\\$&')}%`;
}
