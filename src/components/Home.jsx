import { Link } from 'react-router-dom';
import { featuresData } from '../data/data'; // Ensure this path points to your data file
import ValueProposition from './ValueProposition';

const Home = () => {
  return (
    <div style={{ backgroundColor: '#fff', minHeight: '100vh' }}>
      {/* Barra superior */}
      <nav className="shadow-topbar" style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 5%', alignItems: 'center', backgroundColor: '#fff' }}>
        <h1 style={{ color: '#2563eb', margin: 0 }}>Kairos</h1>
        <Link to="/perfil" style={{ textDecoration: 'none', color: '#0f172a', fontWeight: '600' }}>Perfil Desarrollador</Link>
      </nav>

      <main style={{ padding: '0 5%', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Componente que recibe props */}
        <ValueProposition
          headline="Automatización que devuelve tu tiempo."
          subheadline="Sincroniza tus agendas comerciales y automatiza la gestión de clientes en un solo panel de control limpio y rápido."
        />

        <h2 style={{ textAlign: 'center', margin: '60px 0 30px', color: '#0f172a' }}>Nuestras Soluciones</h2>

        {/* Distribución flex para las cards mapeadas */}
        <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', justifyContent: 'center', paddingBottom: '60px' }}>
          {featuresData.map((feature) => (
            <div key={feature.id} className="shadow-box animated-card bordered-section" style={{ padding: '30px', width: '320px', backgroundColor: '#fff', textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>{feature.icon}</div>
              <h3 style={{ marginBottom: '15px', color: '#0f172a' }}>{feature.title}</h3>
              <p style={{ color: '#475569', lineHeight: '1.5' }}>{feature.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;