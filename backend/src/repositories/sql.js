// Pequenos auxiliares para montar consultas com filtros opcionais.

// Junta as condições em uma cláusula WHERE (ou devolve vazio quando não há filtros).
export function where(condicoes) {
  return condicoes.length > 0 ? `WHERE ${condicoes.join(' AND ')}` : '';
}

// Prepara um texto para busca parcial com LIKE.
// Os curingas % e _ digitados pelo usuário são tratados como caracteres comuns.
export function contem(texto) {
  return `%${texto.replace(/[\\%_]/g, '\\$&')}%`;
}
