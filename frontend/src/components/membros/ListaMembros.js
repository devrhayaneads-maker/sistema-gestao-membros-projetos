import Etiqueta from '@/components/ui/Etiqueta';
import Pessoa from '@/components/ui/Pessoa';
import Tabela from '@/components/ui/Tabela';
import { plural } from '@/lib/formatadores';

const COLUNAS = [
  { titulo: 'Membro', celula: (membro) => <Pessoa membro={membro} detalhe={membro.email} /> },
  { titulo: 'Cargo', celula: (membro) => membro.cargo },
  { titulo: 'Status', celula: (membro) => <Etiqueta status={membro.status} /> },
  {
    titulo: 'Responsável por',
    celula: (membro) => plural(membro.total_projetos, 'projeto', 'projetos'),
  },
];

// Tabela de membros. O nome de cada membro leva à página de detalhes.
export default function ListaMembros({ membros }) {
  return <Tabela legenda="Membros cadastrados" colunas={COLUNAS} linhas={membros} />;
}
