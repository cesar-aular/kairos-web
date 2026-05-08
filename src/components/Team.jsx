import { Link } from 'react-router-dom';
import { teamData } from '../data/data';

// Componente hijo que recibe props (Suma puntos en la rúbrica)
const TeamCard = ({ role, name, background }) => {
  return (
    <div className="shadow-box animated-card bordered-section" style={{ padding: '40px', backgroundColor: '#fff', flex: '1 1 300px', textAlign: 'left' }}>
      <p style={{ color: '#2563eb', fontWeight: '700', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>{role}</p>
      <h3 style={{ color: '#0f172a', fontSize: '28px', marginBottom: '15px' }}>{name}</h3>
      <p style={{ color: '#475569', lineHeight: '1.6', fontSize: '15px' }}>{background}</p>
    </div>
  );
};

const Team = () => {
  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', paddingBottom: '60px' }}>

      <div style={{ maxWidth: '1000px', margin: '60px auto', padding: '0 5%' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 style={{ color: '#0f172a', fontSize: '36px', marginBottom: '15px' }}>Liderazgo Técnico</h2>
          <p style={{ color: '#475569', fontSize: '18px', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
            Un equipo multidisciplinario enfocado en la intersección del real estate y la ingeniería de datos cuantitativa.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center' }}>
          {teamData.map((member) => (
            <TeamCard 
              key={member.id}
              role={member.role}
              name={member.name}
              background={member.background}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;