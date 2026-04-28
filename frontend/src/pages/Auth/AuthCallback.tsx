import React, { useEffect } from 'react';
import { useHistory, useLocation } from 'react-router-dom';

const AuthCallback: React.FC = () => {
  const history = useHistory();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('access_token');

    if (token) {
      localStorage.setItem('access_token', token);
      console.log("Autenticación exitosa. Token guardado.");
      history.replace('/dashboard'); // Redirigir al área privada
    } else {
      history.replace('/login');
    }
  }, [location, history]);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <h2>Verificando cuenta...</h2>
    </div>
  );
};

export default AuthCallback;
