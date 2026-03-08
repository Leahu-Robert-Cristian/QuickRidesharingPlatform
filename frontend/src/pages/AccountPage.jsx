import React, { useState, useEffect } from 'react';
import useAuthStore from '../store/authStore';
import apiClient from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';
import './AccountPage.css';

const profilePicUrl = "https://t4.ftcdn.net/jpg/00/64/67/63/360_F_64676383_LdbmhiNM6Ypzb3FM4PPuFP9rHe7ri8Ju.jpg";

function AccountPage() {
  const { user, logout, updateUser } = useAuthStore();
  const navigate = useNavigate();
  
  const [isOnline, setIsOnline] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');

  const userRole = user?.role || "PASSENGER"; 

  useEffect(() => {
    if (user?.name) setEditName(user.name);
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleDriverStatus = async () => {
    setLoadingStatus(true);
    setTimeout(() => {
      setIsOnline(!isOnline);
      setLoadingStatus(false);
    }, 500);
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelClick = () => {
    setIsEditing(false);
    setEditName(user?.name || '');
  };

  const handleSaveClick = async () => {
    try {
      await apiClient.put('/users/profile', {
        name: editName
      });

      updateUser({ name: editName });

      setIsEditing(false);
      alert("Profil actualizat cu succes!");

    } catch (err) {
      console.error("Eroare la actualizare:", err);
      alert("Nu s-a putut actualiza profilul.");
    }
  };

  return (
    <div className="account-page-container">
      <div className="account-card">
        <div className="profile-header">
          <img src={profilePicUrl} alt="Profil" className="account-profile-pic" />
          
          {isEditing ? (
            <input 
              type="text" 
              className="edit-name-input-header"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              autoFocus
            />
          ) : (
            <h2>{user?.name || 'Utilizator'}</h2>
          )}
          
        </div>

        <div className="account-details">
          <h3>Informații Personale</h3>
          <div className="info-row">
            <span className="label">Nume:</span>
            <span className="value">
               {isEditing ? (
                 <input 
                   type="text" 
                   className="edit-name-input-row"
                   value={editName}
                   onChange={(e) => setEditName(e.target.value)}
                 />
               ) : (
                 user?.name || '-'
               )}
            </span>
          </div>
          <div className="info-row">
            <span className="label">Email:</span>
            <span className="value">{user?.email}</span>
          </div>
        </div>

        <div className="account-actions">
          {isEditing ? (
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="save-btn" onClick={handleSaveClick}>Salvează</button>
              <button className="cancel-btn" onClick={handleCancelClick}>Anulează</button>
            </div>
          ) : (
            <button className="edit-profile-btn" onClick={handleEditClick}>Editează Profilul</button>
          )}
          
          <button className="logout-btn" onClick={handleLogout}>Deconectare</button>
        </div>
      </div>
    </div>
  );
}

export default AccountPage;