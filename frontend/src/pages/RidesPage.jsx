import React, { useEffect, useState } from 'react';
import apiClient from '../api/axiosConfig';
import './RidesPage.css';

function RidesPage() {
  const [rides, setRides] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await apiClient.get('/rides/history');
        setRides(response.data);
      } catch (err) {
        console.error("Eroare la încărcarea istoricului:", err);
        setError("Nu s-a putut încărca istoricul curselor.");
      }
    };
    fetchHistory();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('ro-RO', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="rides-page-container">
      <h2>Istoricul Curselor Mele</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th style={{ padding: '15px' }}>De la</th>
              <th style={{ padding: '15px' }}>Până la</th>
              <th style={{ padding: '15px' }}>Data</th> 
              <th style={{ padding: '15px' }}>Status</th>
              <th style={{ padding: '15px' }}>Preț</th>
            </tr>
          </thead>
          <tbody>
            {rides.map((ride) => (
              <tr key={ride.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '15px', color: '#555' }}>{ride.startLocation}</td>
                <td style={{ padding: '15px', color: '#555' }}>{ride.endLocation}</td>
                <td style={{ padding: '15px', color: '#555' }}>{formatDate(ride.createdAt)}</td> 
                <td style={{ padding: '15px' }}>
                  <span style={{
                    padding: '6px 12px',
                    borderRadius: '20px',
                    backgroundColor: ride.status === 'COMPLETED' ? '#d4edda' :
                                     ride.status === 'CANCELLED' ? '#f8d7da' :
                                     ride.status === 'IN_PROGRESS' ? '#cce5ff' : '#fff3cd',
                    color: ride.status === 'COMPLETED' ? '#155724' :
                           ride.status === 'CANCELLED' ? '#721c24' :
                           ride.status === 'IN_PROGRESS' ? '#004085' : '#856404',
                    fontWeight: 'bold',
                    fontSize: '0.85em',
                    border: '1px solid transparent'
                  }}>
                    {ride.status}
                  </span>
                </td>
                <td style={{ padding: '15px', fontWeight: 'bold', color: '#2c3e50' }}>
                  {ride.price ? `${ride.price} RON` : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {rides.length === 0 && !error && (
        <div style={{ textAlign: 'center', marginTop: '40px', color: '#888' }}>
          <p>Nu ai efectuat nicio cursă încă.</p>
        </div>
      )}
    </div>
  );
}

export default RidesPage;