import Botao from '@/components/ui/Botao';
import EstadoVazio from '@/components/ui/EstadoVazio';

export const metadata = { title: 'Página não encontrada' };

// Exibida quando o endereço acessado não corresponde a nenhuma página.
export default function PaginaNaoEncontrada() {
  return (
    <EstadoVazio
      titulo="Página não encontrada"
      descricao="O endereço acessado não existe. Confira o link ou volte para o início."
    >
      <Botao href="/" variante="primario">
        Ir para o início
      </Botao>
    </EstadoVazio>
  );
}
