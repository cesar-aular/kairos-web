import { Link } from 'react-router-dom';
import { featuresData } from '../data/data'; 
import ValueProposition from './ValueProposition';

const Home = () => {
  return (
    <div style={{ backgroundColor: '#fff', minHeight: '100vh', paddingBottom: '40px' }}>
      {/* Barra superior */}
      <nav className="shadow-topbar" style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 5%', alignItems: 'center', backgroundColor: '#fff' }}>
        <h1 style={{ color: '#2563eb', margin: 0, fontWeight: '700' }}>Kairos</h1>
        <Link to="/perfil" style={{ textDecoration: 'none', color: '#0f172a', fontWeight: '600' }}>Perfil Desarrollador</Link>
      </nav>

      <main style={{ padding: '0 5%', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Componente de Propuesta de Valor (Ángulo B2B Inmobiliario) */}
        <ValueProposition
          headline="El sistema operativo para tus espacios comerciales."
          subheadline="Kairos unifica la gestión de locatarios, contratos de arrendamiento y operaciones diarias en un panel de control rápido, seguro y escalable."
        />

        <h2 style={{ textAlign: 'center', margin: '60px 0 40px', color: '#0f172a', fontSize: '32px' }}>Soluciones Operativas</h2>

        {/* Distribución flex para las cards mapeadas */}
        <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {featuresData.map((feature) => (
            <div key={feature.id} className="shadow-box animated-card bordered-section" style={{ padding: '30px', width: '320px', backgroundColor: '#fff', textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>{feature.icon}</div>
              <h3 style={{ marginBottom: '15px', color: '#0f172a' }}>{feature.title}</h3>
              <p style={{ color: '#475569', lineHeight: '1.6' }}>{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Nuevo Grid de Métricas (UI Enhancement) */}
        <div className="metrics-container shadow-box">
          <div className="metrics-grid">
            <div className="metric-item">
              <div className="metric-number">99.9%</div>
              <div className="metric-label">Uptime Garantizado</div>
            </div>
            <div className="metric-item">
              <div className="metric-number">150+</div>
              <div className="metric-label">Locales Sincronizados</div>
            </div>
            <div className="metric-item">
              <div className="metric-number">24/7</div>
              <div className="metric-label">Monitoreo Activo</div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default Home;