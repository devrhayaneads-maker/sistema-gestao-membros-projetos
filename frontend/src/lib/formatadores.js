// Funções de formatação de textos exibidos na interface.

// '2026-09-01' -> '01/09/2026'. Devolve texto vazio quando não há data.
export function formatarData(data) {
  if (!data) {
    return '';
  }
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano}`;
}

// 'Ana Beatriz Lima' -> 'AL' (primeira letra do primeiro e do último nome).
export function iniciais(nome) {
  const partes = nome.trim().split(/\s+/);
  const primeira = partes[0][0] ?? '';
  const ultima = partes.length > 1 ? partes.at(-1)[0] : '';
  return (primeira + ultima).toUpperCase();
}

// plural(1, 'projeto', 'projetos') -> '1 projeto'; plural(3, ...) -> '3 projetos'
export function plural(quantidade, singular, variosItens) {
  return `${quantidade} ${quantidade === 1 ? singular : variosItens}`;
}
