// Ponto único de comunicação com a API (backend).
const URL_DA_API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333/api';

// Erro de uma chamada à API. "status" é o código HTTP (0 quando não houve resposta)
// e "campos" traz as mensagens por campo enviadas pelo backend, quando existem.
export class ErroApi extends Error {
  constructor(mensagem, { status = 0, campos } = {}) {
    super(mensagem);
    this.name = 'ErroApi';
    this.status = status;
    this.campos = campos;
  }
}

// Monta a URL completa, incluindo apenas os parâmetros de consulta que têm valor.
function montarUrl(caminho, parametros = {}) {
  const consulta = new URLSearchParams();
  for (const [nome, valor] of Object.entries(parametros)) {
    if (valor) {
      consulta.set(nome, valor);
    }
  }
  const texto = consulta.toString();
  return `${URL_DA_API}${caminho}${texto ? `?${texto}` : ''}`;
}

// Faz uma requisição à API e devolve os dados da resposta.
// Em caso de falha, lança um ErroApi com uma mensagem pronta para ser exibida.
export async function requisitar(caminho, { metodo = 'GET', corpo, parametros } = {}) {
  let resposta;

  try {
    resposta = await fetch(montarUrl(caminho, parametros), {
      method: metodo,
      headers: corpo ? { 'Content-Type': 'application/json' } : undefined,
      body: corpo ? JSON.stringify(corpo) : undefined,
    });
  } catch {
    // O fetch só falha assim quando não consegue chegar ao servidor.
    throw new ErroApi(
      'Não foi possível conectar ao servidor. Verifique sua conexão e se a API está em execução.',
    );
  }

  // 204: operação concluída sem conteúdo (exclusões).
  if (resposta.status === 204) {
    return null;
  }

  const dados = await resposta.json().catch(() => null);

  if (!resposta.ok) {
    throw new ErroApi(dados?.erro?.mensagem ?? 'Ocorreu um erro inesperado. Tente novamente.', {
      status: resposta.status,
      campos: dados?.erro?.campos,
    });
  }

  return dados;
}
