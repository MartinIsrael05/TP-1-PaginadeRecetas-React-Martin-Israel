import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container navbar">
        <Link href="/" className="logo">
          Recetas Caseras
        </Link>

        <nav className="nav-links" aria-label="Navegacion principal">
          <Link href="/">Inicio</Link>
          <Link href="/#recetas">Recetas</Link>
        </nav>
      </div>
    </header>
  );
}
