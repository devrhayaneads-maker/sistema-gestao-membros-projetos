import Link from 'next/link';
import Etiqueta from '@/components/ui/Etiqueta';
import Pessoa from '@/components/ui/Pessoa';
import Tabela from '@/components/ui/Tabela';
import { formatarData } from '@/lib/formatadores';

const COLUNA_RESPONSAVEL = {
  titulo: 'Responsável',
  celula: (projeto) => <Pessoa membro={projeto.responsavel} />,
};

const COLUNAS = [
  {
    titulo: 'Projeto',
    celula: (projeto) => (
      <Link href={`/projetos/${projeto.id}`} className="link-titulo">
        {projeto.nome}
      </Link>
    ),
  },
  COLUNA_RESPONSAVEL,
  { titulo: 'Status', celula: (projeto) => <Etiqueta status={projeto.status} /> },
  { titulo: 'Início', celula: (projeto) => formatarData(projeto.data_inicio) },
  { titulo: 'Término', celula: (projeto) => formatarData(projeto.data_termino) || 'Não definido' },
];

// Tabela de projetos. Na página de um membro a coluna "Responsável" é dispensável,
// pois todos os projetos listados são dele.
export default function ListaProjetos({ projetos, semResponsavel = false }) {
  const colunas = semResponsavel
    ? COLUNAS.filter((coluna) => coluna !== COLUNA_RESPONSAVEL)
    : COLUNAS;

  return <Tabela legenda="Projetos cadastrados" colunas={colunas} linhas={projetos} />;
}
