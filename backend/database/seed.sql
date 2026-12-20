-- Dados iniciais (fictícios) para demonstração do sistema.
-- Execute somente com as tabelas vazias: npm run db:seed

INSERT INTO membros (id, nome, email, cargo, status) VALUES
  (1, 'Ana Beatriz Lima',      'ana.lima@proton.example',      'Presidente',               'ativo'),
  (2, 'Caio Henrique Souza',   'caio.souza@proton.example',    'Diretor de Projetos',      'ativo'),
  (3, 'Marina Alves Rocha',    'marina.rocha@proton.example',  'Desenvolvedora Front-end', 'ativo'),
  (4, 'Lucas Ferreira Prado',  'lucas.prado@proton.example',   'Desenvolvedor Back-end',   'ativo'),
  (5, 'Júlia Nogueira Castro', 'julia.castro@proton.example',  'Designer de Interfaces',   'ativo'),
  (6, 'Rafael Teixeira Moura', 'rafael.moura@proton.example',  'Analista de Marketing',    'inativo');

INSERT INTO projetos (nome, descricao, status, data_inicio, data_termino, responsavel_id) VALUES
  ('Portal institucional',
   'Novo site da Proton, com apresentação dos serviços, portfólio de projetos e formulário de contato.',
   'em_andamento', '2026-09-01', NULL, 3),
  ('Sistema de gestão interna',
   'Aplicação para organizar os membros da Proton e os projetos pelos quais cada um é responsável.',
   'em_andamento', '2026-11-03', NULL, 4),
  ('Capacitação de trainees',
   'Trilha de formação dos novos membros em HTML, CSS, JavaScript, React, Node.js e MySQL.',
   'concluido', '2026-08-04', '2026-10-31', 2),
  ('Identidade visual 2027',
   'Atualização da marca, das cores e dos materiais de divulgação para o próximo ano.',
   'planejado', '2027-01-12', NULL, 5),
  ('Campanha de captação de clientes',
   'Ações em redes sociais e eventos da universidade para atrair novos clientes.',
   'concluido', '2026-03-02', '2026-06-27', 6),
  ('Aplicativo de eventos',
   'Aplicativo para inscrição e controle de presença em eventos, interrompido por falta de equipe.',
   'cancelado', '2026-05-11', '2026-07-18', 2);
