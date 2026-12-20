// Situações possíveis de membros e projetos, com o texto exibido e o "tom" (cor) da etiqueta.

export const STATUS_MEMBRO = {
  ativo: { rotulo: 'Ativo', tom: 'positivo' },
  inativo: { rotulo: 'Inativo', tom: 'neutro' },
};

export const STATUS_PROJETO = {
  planejado: { rotulo: 'Planejado', tom: 'neutro' },
  em_andamento: { rotulo: 'Em andamento', tom: 'informativo' },
  concluido: { rotulo: 'Concluído', tom: 'positivo' },
  cancelado: { rotulo: 'Cancelado', tom: 'negativo' },
};

// Projetos nestes status ainda dependem do trabalho do responsável.
export const STATUS_PROJETO_ABERTO = ['planejado', 'em_andamento'];

// Transforma um dos objetos acima em uma lista de opções para um <select>.
export function paraOpcoes(status) {
  return Object.entries(status).map(([valor, { rotulo }]) => ({ valor, rotulo }));
}
