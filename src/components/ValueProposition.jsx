import dashboardImg from '../assets/dashboard-ui.png';

const ValueProposition = ({ headline, subheadline }) => {
  return (
    <div 
      className="bordered-section shadow-box"
      style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', padding: '40px', backgroundColor: '#f8fafc', margin: '40px 0' }}
    >
      <div style={{ flex: '1 1 300px', paddingRight: '20px', marginBottom: '20px' }}>
        <h2 style={{ color: '#0f172a', marginBottom: '15px' }}>{headline}</h2>
        <p style={{ color: '#475569', lineHeight: '1.6' }}>{subheadline}</p>
      </div>
      <div style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center' }}>
        {/* Placeholder: Change src to an image from your assets folder later */}
        <img 
          src={dashboardImg} 
          alt="Kairos Dashboard" 
          style={{ width: '100%', maxWidth: '400px', borderRadius: '8px' }} 
          className="shadow-box" 
        />
      </div>
    </div>
  );
};

export default ValueProposition;