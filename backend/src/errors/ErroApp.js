export class ErroApp extends Error {
  constructor(status, codigo, mensagem, campos) {
    super(mensagem);
    this.name = 'ErroApp';
    this.status = status;
    this.codigo = codigo;
    // Objeto opcional no formato { nomeDoCampo: 'mensagem' }.
    this.campos = campos;
  }

  static validacao(mensagem, campos) {
    return new ErroApp(400, 'DADOS_INVALIDOS', mensagem, campos);
  }

  static naoEncontrado(mensagem) {
    return new ErroApp(404, 'NAO_ENCONTRADO', mensagem);
  }

  static conflito(mensagem, campos) {
    return new ErroApp(409, 'CONFLITO', mensagem, campos);
  }

  static bancoIndisponivel(mensagem) {
    return new ErroApp(503, 'BANCO_INDISPONIVEL', mensagem);
  }
}
