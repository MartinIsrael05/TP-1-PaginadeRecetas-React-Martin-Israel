import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h2>Recetas Caseras</h2>
          <p>Ideas simples para cocinar rico todos los dias.</p>
        </div>

        <div className="footer-block">
          <h3>Secciones</h3>
          <ul className="footer-links">
            <li><Link href="/">Inicio</Link></li>
            <li><Link href="/#recetas">Recetas</Link></li>
          </ul>
        </div>

        <div className="footer-block">
          <h3>Contacto</h3>
          <ul className="footer-links">
            <li><span>recetas@example.com</span></li>
            <li><span>Buenos Aires, Argentina</span></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>Desarrollado por Martín Israel - 2026</p>
        </div>
      </div>
    </footer>
  );
}
