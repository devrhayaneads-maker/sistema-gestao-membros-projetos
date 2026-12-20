-- Estrutura do banco de dados: Sistema de Gestão de Membros e Projetos (Proton)
--
-- Relacionamento: um membro pode ser responsável por vários projetos (1:N).
-- Cada projeto guarda o seu responsável em "responsavel_id", que é obrigatório
-- e referencia a tabela de membros por chave estrangeira.

CREATE TABLE IF NOT EXISTS membros (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nome          VARCHAR(120) NOT NULL,
  email         VARCHAR(160) NOT NULL,
  cargo         VARCHAR(80)  NOT NULL,
  status        ENUM('ativo', 'inativo') NOT NULL DEFAULT 'ativo',
  criado_em     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uk_membros_email (email)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS projetos (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nome           VARCHAR(120) NOT NULL,
  descricao      TEXT         NOT NULL,
  status         ENUM('planejado', 'em_andamento', 'concluido', 'cancelado') NOT NULL DEFAULT 'planejado',
  data_inicio    DATE NOT NULL,
  data_termino   DATE NULL,
  responsavel_id INT UNSIGNED NOT NULL,
  criado_em      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  KEY idx_projetos_responsavel (responsavel_id),

  -- ON DELETE RESTRICT: o banco impede excluir um membro que ainda é responsável por projetos.
  CONSTRAINT fk_projetos_responsavel
    FOREIGN KEY (responsavel_id) REFERENCES membros (id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,

  CONSTRAINT ck_projetos_datas
    CHECK (data_termino IS NULL OR data_termino >= data_inicio)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;
