import logoUrl from '../assets/logo.png';

/**
 * Logo di Haedus: immagine originale in docs/assets/logo-originale.png.
 * Non va ridisegnato: se cambia il logo, si sostituisce il file.
 */
export function Logo({ size = 22 }: { size?: number }) {
  return <img className="brand__logo" src={logoUrl} width={size} height={size} alt="" aria-hidden="true" />;
}
