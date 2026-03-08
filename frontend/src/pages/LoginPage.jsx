import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import apiClient from '../api/axiosConfig';
import './LoginPage.css';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await apiClient.post('/auth/login', {
        email: email,
        password: password,
      });

      const token = response.data.token;
      
      if (token) {
        login(token); 
        navigate('/app'); 
      } else {
        setError('Eroare: Token invalid primit de la server.');
      }

    } catch (err) {
      console.error('Eroare la login:', err);
      if (err.response && err.response.status === 403) {
        setError('Email sau parolă incorectă.');
      } else {
        setError('A apărut o eroare de conexiune. Încearcă din nou.');
      }
    }
  };

  const handleGoToRegister = () => {
    navigate('/register');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Autentificare</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ex: utilizator@email.com"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Parolă</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Parola ta"
              required
            />
          </div>
          
          <button type="submit" className="login-button">Intră în cont</button>
          
          {error && <div className="error-message">{error}</div>}
        </form>

        <div className="register-link">
          Nu ai un cont? 
          <button onClick={handleGoToRegister}>Înregistrează-te aici</button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;