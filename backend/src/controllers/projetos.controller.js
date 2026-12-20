// Controllers: recebem a requisição já validada, chamam o service e montam a resposta HTTP.
import * as projetosService from '../services/projetos.service.js';

export async function listar(req, res) {
  const projetos = await projetosService.listar(req.validado.query);
  res.json(projetos);
}

export async function buscar(req, res) {
  const projeto = await projetosService.buscarPorId(req.validado.params.id);
  res.json(projeto);
}

export async function criar(req, res) {
  const projeto = await projetosService.criar(req.validado.body);
  res.status(201).json(projeto);
}

export async function atualizar(req, res) {
  const projeto = await projetosService.atualizar(req.validado.params.id, req.validado.body);
  res.json(projeto);
}

export async function remover(req, res) {
  await projetosService.remover(req.validado.params.id);
  res.status(204).end();
}
