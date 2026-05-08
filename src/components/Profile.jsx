import { Link } from 'react-router-dom';
import { developerData } from '../data/data'; // Ensure this path points to your data file
import profileImg from '../assets/profile-pic.png';

// El componente que recibe los datos como props
const DeveloperCard = ({ name, career, city, github }) => {
  return (
    <div className="shadow-box bordered-section animated-card" style={{ padding: '40px', maxWidth: '450px', margin: '60px auto', textAlign: 'center', backgroundColor: '#fff' }}>
      <img 
        src={profileImg}
        alt="Perfil Desarrollador" 
        style={{ borderRadius: '50%', marginBottom: '25px', width: '150px', height: '150px', objectFit: 'cover' }} 
        className="shadow-box" 
      />
      <h2 style={{ color: '#0f172a', marginBottom: '10px' }}>{name}</h2>
      <h4 style={{ color: '#2563eb', marginBottom: '15px' }}>{career}</h4>
      <p style={{ color: '#475569', marginBottom: '20px' }}><strong>📍 Ciudad:</strong> {city}</p>
      
      <a href={github} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', padding: '10px 20px', backgroundColor: '#0f172a', color: '#fff', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold' }}>
        Ver GitHub
      </a>
    </div>
  );
};

const Profile = () => {
  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <nav className="shadow-topbar" style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 5%', alignItems: 'center', backgroundColor: '#fff' }}>
        <h1 style={{ color: '#2563eb', margin: 0 }}>Kairos</h1>
        <Link to="/" style={{ textDecoration: 'none', color: '#0f172a', fontWeight: '600' }}>Volver al Inicio</Link>
      </nav>
      
      <div style={{ padding: '0 5%' }}>
        <DeveloperCard {...developerData} />
      </div>
    </div>
  );
};

export default Profile;