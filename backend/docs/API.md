# Documentação da API

URL base em desenvolvimento: `http://localhost:3333/api`

Todas as requisições e respostas usam JSON. Datas trafegam como texto no formato `AAAA-MM-DD`.

## Endpoints

### Membros

| Método | Rota                    | Descrição                                          | Sucesso |
| ------ | ----------------------- | -------------------------------------------------- | ------- |
| GET    | `/membros`              | Lista os membros. Filtros: `?status=` e `?busca=`  | 200     |
| GET    | `/membros/:id`          | Detalhes de um membro                              | 200     |
| GET    | `/membros/:id/projetos` | Projetos pelos quais o membro é responsável        | 200     |
| POST   | `/membros`              | Cadastra um membro                                 | 201     |
| PUT    | `/membros/:id`          | Altera um membro                                   | 200     |
| DELETE | `/membros/:id`          | Exclui um membro                                   | 204     |

Corpo do `POST` e do `PUT`:

```json
{
  "nome": "Ana Beatriz Lima",
  "email": "ana.lima@proton.example",
  "cargo": "Presidente",
  "status": "ativo"
}
```

Resposta (um membro):

```json
{
  "id": 1,
  "nome": "Ana Beatriz Lima",
  "email": "ana.lima@proton.example",
  "cargo": "Presidente",
  "status": "ativo",
  "total_projetos": 0
}
```

- `status`: `ativo` ou `inativo`.
- `busca` procura no nome, no e-mail e no cargo.

### Projetos

| Método | Rota            | Descrição                                          | Sucesso |
| ------ | --------------- | -------------------------------------------------- | ------- |
| GET    | `/projetos`     | Lista os projetos. Filtros: `?status=` e `?busca=` | 200     |
| GET    | `/projetos/:id` | Detalhes de um projeto, com o responsável          | 200     |
| POST   | `/projetos`     | Cadastra um projeto                                | 201     |
| PUT    | `/projetos/:id` | Altera um projeto                                  | 200     |
| DELETE | `/projetos/:id` | Exclui um projeto                                  | 204     |

Corpo do `POST` e do `PUT`:

```json
{
  "nome": "Portal institucional",
  "descricao": "Novo site da Proton.",
  "status": "em_andamento",
  "data_inicio": "2026-09-01",
  "data_termino": null,
  "responsavel_id": 3
}
```

Resposta (um projeto):

```json
{
  "id": 1,
  "nome": "Portal institucional",
  "descricao": "Novo site da Proton.",
  "status": "em_andamento",
  "data_inicio": "2026-09-01",
  "data_termino": null,
  "responsavel_id": 3,
  "responsavel": {
    "id": 3,
    "nome": "Marina Alves Rocha",
    "email": "marina.rocha@proton.example",
    "cargo": "Desenvolvedora Front-end",
    "status": "ativo"
  }
}
```

- `status`: `planejado`, `em_andamento`, `concluido` ou `cancelado`.
- `data_termino` é opcional, exceto para projetos concluídos.
- `busca` procura no nome, na descrição e no nome do responsável.

### Verificação

| Método | Rota      | Descrição                                           |
| ------ | --------- | --------------------------------------------------- |
| GET    | `/health` | Confirma que a API está no ar e acessa o banco      |

## Regras de negócio

1. Todo projeto tem um membro responsável, que precisa existir.
2. Projetos planejados ou em andamento precisam de um responsável ativo.
3. Um membro não pode ser inativado enquanto for responsável por projetos planejados ou em andamento.
4. Um membro não pode ser excluído enquanto for responsável por algum projeto.
5. Dois membros não podem ter o mesmo e-mail.
6. A data de término não pode ser anterior à data de início.
7. Projetos concluídos precisam ter data de término.
8. Um projeto em andamento não pode ter data de início no futuro.
9. A data de término de um projeto concluído não pode estar no futuro.

## Erros

Toda resposta de erro tem o mesmo formato:

```json
{
  "erro": {
    "codigo": "DADOS_INVALIDOS",
    "mensagem": "Dados inválidos. Verifique os campos informados.",
    "campos": {
      "email": "Informe um e-mail válido."
    }
  }
}
```

`campos` aparece somente quando o erro está ligado a campos específicos.

| Status | Código               | Quando acontece                                                      |
| ------ | -------------------- | -------------------------------------------------------------------- |
| 400    | `DADOS_INVALIDOS`    | Campo obrigatório ausente, valor inválido ou JSON malformado         |
| 404    | `NAO_ENCONTRADO`     | Registro ou rota inexistente                                         |
| 409    | `CONFLITO`           | Dados válidos, mas que violam uma regra de negócio (regras 2 a 5)    |
| 413    | `CORPO_MUITO_GRANDE` | Corpo da requisição maior que o limite de 20 KB                      |
| 500    | `ERRO_INTERNO`       | Erro inesperado no servidor                                          |
| 503    | `BANCO_INDISPONIVEL` | A API não conseguiu acessar o banco de dados                         |
