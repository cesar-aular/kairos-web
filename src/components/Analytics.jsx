import { Link } from 'react-router-dom';
import { analyticsData } from '../data/data';

const Analytics = () => {
  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', paddingBottom: '60px' }}>

      <div style={{ maxWidth: '1000px', margin: '60px auto', padding: '0 5%' }}>
        <h2 style={{ color: '#0f172a', fontSize: '36px', marginBottom: '15px' }}>Inteligencia Operacional</h2>
        <p style={{ color: '#475569', fontSize: '18px', marginBottom: '50px', lineHeight: '1.6' }}>
          Modelos predictivos y analítica avanzada para maximizar el yield de tus metros cuadrados.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {analyticsData.map((item) => (
            <div key={item.id} className="shadow-box animated-card bordered-section" style={{ display: 'flex', flexWrap: 'wrap', backgroundColor: '#fff', overflow: 'hidden' }}>
              <div style={{ backgroundColor: '#0f172a', color: '#fff', padding: '40px', flex: '1 1 200px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                <span style={{ fontSize: '32px', fontWeight: '700', color: '#2563eb' }}>{item.metric}</span>
                <span style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '10px', color: '#94a3b8' }}>Impacto Proyectado</span>
              </div>
              <div style={{ padding: '40px', flex: '2 1 400px' }}>
                <h3 style={{ color: '#0f172a', marginBottom: '15px', fontSize: '24px' }}>{item.service}</h3>
                <p style={{ color: '#475569', lineHeight: '1.6' }}>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;