import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#0f172a', color: '#f8fafc', padding: '60px 5% 40px', borderTop: '4px solid #2563eb' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', maxWidth: '1200px', margin: '0 auto', gap: '30px' }}>

        <div style={{ flex: '1 1 300px' }}>
          <h2 style={{ color: '#f8fafc', margin: '0 0 15px 0', fontSize: '28px', fontWeight: '700' }}>Kairos</h2>
          <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: '1.6', maxWidth: '300px' }}>
            El sistema operativo definitivo para la gestión de espacios comerciales y optimización de yield inmobiliario.
          </p>
          <p style={{ color: '#64748b', fontSize: '13px', marginTop: '30px' }}>
            © 2026 Kairos Enterprise Solutions. Todos los derechos reservados.
          </p>
        </div>

        <div style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h4 style={{ color: '#f8fafc', margin: '0 0 10px 0', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>Recursos</h4>

          <a href="https://github.com/cesar-aular/kairos-web" target="_blank" rel="noopener noreferrer" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '15px', transition: 'color 0.2s' }}>
            Documentación (GitHub)
          </a>
          <Link to="/perfil" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '15px' }}>
            Perfil del Desarrollador
          </Link>
          <Link to="/analitica" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '15px' }}>
            Servicios Analíticos
          </Link>
        </div>

        <div style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h4 style={{ color: '#f8fafc', margin: '0 0 10px 0', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>Conecta</h4>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '15px' }}>
            LinkedIn
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '15px' }}>
            X (Twitter)
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;