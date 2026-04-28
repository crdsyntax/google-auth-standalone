import React, { useState } from 'react';

interface GoogleButtonProps {
  backendUrl: string; // Ej: http://localhost:3000
}

const GoogleButton: React.FC<GoogleButtonProps> = ({ backendUrl }) => {
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    // Redirección simple al backend
    window.location.href = `${backendUrl}/auth/google?platform=web`;
  };

  return (
    <button
      onClick={handleLogin}
      disabled={loading}
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px 16px',
        borderRadius: '8px',
        border: '1px solid #ddd',
        backgroundColor: '#fff',
        cursor: 'pointer',
        fontWeight: 'bold'
      }}
    >
      <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" width="18" style={{marginRight: '10px'}} />
      {loading ? 'Cargando...' : 'Continuar con Google'}
    </button>
  );
};

export default GoogleButton;
