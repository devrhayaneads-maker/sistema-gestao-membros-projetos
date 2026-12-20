import { STATUS_MEMBRO, STATUS_PROJETO } from '@/lib/constantes';
import estilos from './Etiqueta.module.css';

const STATUS = { ...STATUS_MEMBRO, ...STATUS_PROJETO };

export default function Etiqueta({ status }) {
  const { rotulo, tom } = STATUS[status] ?? { rotulo: status, tom: 'neutro' };

  return <span className={`${estilos.etiqueta} ${estilos[tom]}`}>{rotulo}</span>;
}
