// Controllers: recebem a requisição já validada, chamam o service e montam a resposta HTTP.
import * as membrosService from '../services/membros.service.js';

export async function listar(req, res) {
  const membros = await membrosService.listar(req.validado.query);
  res.json(membros);
}

export async function buscar(req, res) {
  const membro = await membrosService.buscarPorId(req.validado.params.id);
  res.json(membro);
}

export async function listarProjetos(req, res) {
  const projetos = await membrosService.listarProjetos(req.validado.params.id);
  res.json(projetos);
}

export async function criar(req, res) {
  const membro = await membrosService.criar(req.validado.body);
  res.status(201).json(membro);
}

export async function atualizar(req, res) {
  const membro = await membrosService.atualizar(req.validado.params.id, req.validado.body);
  res.json(membro);
}

export async function remover(req, res) {
  await membrosService.remover(req.validado.params.id);
  res.status(204).end();
}
