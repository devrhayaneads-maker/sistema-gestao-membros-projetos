import Image from 'next/image';
import logo from '@/assets/logo-proton.png';

// O arquivo do logo tem fundo transparente e cores escuras:
// deve ser usado sempre sobre uma superfície clara.
export default function Logo({ className }) {
  return (
    <Image
      src={logo}
      alt="Próton"
      width={194}
      height={60}
      loading="eager"
      className={className}
    />
  );
}
