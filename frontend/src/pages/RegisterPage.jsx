import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/axiosConfig';
import './RegisterPage.css';

function RegisterPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('PASSENGER');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const fullName = `${firstName} ${lastName}`;

    try {
      await apiClient.post('/auth/register', {
        name: fullName, 
        email: email,
        password: password,
        role: role,
      });

      alert('Cont creat cu succes!');
      navigate('/login');
    } catch (err) {
      console.error(err);
      setError('Eroare la înregistrare. Verifică datele introduse.');
    }
  };

  const handleGoToLogin = () => {
    navigate('/login');
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Creează Cont</h2>
        
        <form onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label>Prenume:</label>
            <input 
              type="text" 
              value={firstName} 
              onChange={(e) => setFirstName(e.target.value)} 
              placeholder="Ex: Alexandru"
              required 
            />
          </div>

          <div className="form-group">
            <label>Nume:</label>
            <input 
              type="text" 
              value={lastName} 
              onChange={(e) => setLastName(e.target.value)} 
              placeholder="Ex: Moldovan"
              required 
            />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="Adresa de email"
              required 
            />
          </div>

          <div className="form-group">
            <label>Parolă:</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="Parola (min. 6 caractere)"
              required 
            />
          </div>

          <div className="form-group">
            <label>Tip cont:</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="PASSENGER">Pasager</option>
                <option value="DRIVER">Șofer</option>
            </select>
          </div>

          <button type="submit" className="register-button">Înregistrează-te</button>
          
          {error && <div className="error-message">{error}</div>}
        </form>

        <div className="login-link">
          Ai deja cont? <span onClick={handleGoToLogin}>Autentifică-te aici</span>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;