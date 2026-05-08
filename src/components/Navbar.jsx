import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="shadow-topbar" style={{ display: 'flex', gap: '20px', padding: '20px 5%', alignItems: 'center', backgroundColor: '#fff', flexWrap: 'wrap' }}>
      <h1 style={{ color: '#2563eb', margin: 0, fontWeight: '700', marginRight: 'auto' }}>Kairos</h1>
      <Link to="/" style={{ textDecoration: 'none', color: '#475569', fontWeight: '600' }}>Inicio</Link>
      <Link to="/analitica" style={{ textDecoration: 'none', color: '#475569', fontWeight: '600' }}>Analítica</Link>
      <Link to="/equipo" style={{ textDecoration: 'none', color: '#475569', fontWeight: '600' }}>Equipo</Link>
      <Link to="/perfil" style={{ textDecoration: 'none', color: '#0f172a', fontWeight: '600' }}>Perfil Desarrollador</Link>
    </nav>
  );
};

export default Navbar;