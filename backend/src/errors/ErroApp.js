// Erro previsto pela aplicação. Carrega o status HTTP e os detalhes que serão
// devolvidos ao cliente pelo middleware de tratamento de erros.
export class ErroApp extends Error {
  constructor(status, codigo, mensagem, campos) {
    super(mensagem);
    this.name = 'ErroApp';
    this.status = status;
    this.codigo = codigo;
    // Objeto opcional no formato { nomeDoCampo: 'mensagem' }.
    this.campos = campos;
  }

  // 400: os dados enviados são inválidos.
  static validacao(mensagem, campos) {
    return new ErroApp(400, 'DADOS_INVALIDOS', mensagem, campos);
  }

  // 404: o registro ou a rota não existe.
  static naoEncontrado(mensagem) {
    return new ErroApp(404, 'NAO_ENCONTRADO', mensagem);
  }

  // 409: os dados são válidos, mas conflitam com uma regra de negócio ou com o estado atual.
  static conflito(mensagem, campos) {
    return new ErroApp(409, 'CONFLITO', mensagem, campos);
  }

  // 503: a API está no ar, mas não consegue usar o banco de dados.
  static bancoIndisponivel(mensagem) {
    return new ErroApp(503, 'BANCO_INDISPONIVEL', mensagem);
  }
}
