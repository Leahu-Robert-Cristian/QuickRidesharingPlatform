import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import apiClient from '../api/axiosConfig';
import useRideStore from '../store/rideStore';
import './SideMenu.css';
import { jwtDecode } from 'jwt-decode';

const profilePicUrl = "https://t4.ftcdn.net/jpg/00/64/67/63/360_F_64676383_LdbmhiNM6Ypzb3FM4PPuFP9rHe7ri8Ju.jpg";

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

function SideMenu() {
  const { token, user, logout } = useAuthStore();
  const setRide = useRideStore((state) => state.setRide); 
  const  navigate = useNavigate();
  const location = useLocation();

  let userRole = "PASSENGER";
  if (user?.role) {
    userRole = user.role;
  } else if (token) {
    try {
      const decoded = jwtDecode(token);
      if (decoded.role) userRole = decoded.role;
    } catch (e) {
      console.error("Eroare decodare token:", e);
    }
  }

  const [startLocation, setStartLocation] = useState('');
  const [endLocation, setEndLocation] = useState('');
  const [rideStatus, setRideStatus] = useState(null);
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  const [isDriverOnline, setIsDriverOnline] = useState(false);
  const [estimatedPrice, setEstimatedPrice] = useState(null);
  const [distanceKm, setDistanceKm] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  useEffect(() => {
    if (!startLocation || !endLocation) {
      setEstimatedPrice(null);
      setDistanceKm(null);
      return;
    }

    const timer = setTimeout(() => {
      calculateRouteAndPrice();
    }, 1000);

    return () => clearTimeout(timer);
  }, [startLocation, endLocation]);


    useEffect(() => {
    let intervalId;

    if (userRole === 'DRIVER' && isDriverOnline) {
      console.log("Searching for a ride...");

      intervalId = setInterval(async () => {
        try {
          const response = await apiClient.get('/rides/available');

          if (response.status === 200 && response.data && response.data.length > 0) {
            const ride = response.data[0]; 
            console.log("Ride found!", ride);

            clearInterval(intervalId);

            const accept = window.confirm(
                `🎉 Cursă disponibilă!\n\n` +
                `📍 De la: ${ride.startLocation}\n` +
                `🏁 La: ${ride.endLocation}\n` +
                `💰 Preț: ${ride.price} RON\n\n` +
                `O accepți?`
            );

            if (accept) {
              try {
                  await apiClient.post(`/rides/${ride.id}/accept`);
                  navigate('/app/driver-dashboard', { state: { rideId: ride.id } });
              } catch (acceptErr) {
                  console.error("Eroare la acceptarea cursei:", acceptErr);
                  alert("Cursa a fost luată de altcineva sau a apărut o eroare.");
              }
            } else {
               setIsDriverOnline(false); 
            }
          }
        } catch (err) {
          console.error("Eroare la căutarea curselor:", err);
        }
      }, 3000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isDriverOnline, userRole, navigate]);


  const calculateRouteAndPrice = () => {
    if (!window.google || !window.google.maps) return;

    setIsCalculating(true);
    setRideStatus("Se calculează oferta...");

    const directionsService = new window.google.maps.DirectionsService();
    directionsService.route(
      {
        origin: startLocation,
        destination: endLocation,
        travelMode: window.google.maps.TravelMode.DRIVING,
      },
      async (result, status) => {
        if (status === window.google.maps.DirectionsStatus.OK) {
          const meters = result.routes[0].legs[0].distance.value;
          const km = meters / 1000;
          setDistanceKm(km);

          setRide({
            start: startLocation,
            end: endLocation,
            status: 'PREVIEW'
          });

          try {
            const response = await apiClient.get(`/rides/calculate?distance=${km}`);
            setEstimatedPrice(response.data);
            setRideStatus(null);
          } catch (err) {
            console.error("Eroare calcul preț:", err);
            setRideStatus("Nu s-a putut estima prețul.");
          }
        } else {
          setEstimatedPrice(null);
          setRideStatus("Adresă invalidă sau traseu imposibil.");
        }
        setIsCalculating(false);
      }
    );
  };

  const handleRideRequest = async (e) => {
    e.preventDefault();
    if (!distanceKm) return;

    setRideStatus('Se trimite comanda...');
    
    try {
      const response = await apiClient.post('/rides/request', {
        startLocation: startLocation,
        endLocation: endLocation,
        distance: distanceKm
      });
      
      setRideStatus(`Cursă solicitată cu succes!`);
      
      setRide({
        start: startLocation,
        end: endLocation,
        status: 'REQUESTED'
      });
      
      setStartLocation('');
      setEndLocation('');
      setEstimatedPrice(null);
      
    } catch (err) {
      console.error('Eroare:', err);
      setRideStatus(`Eroare: ${err.response?.data?.error || err.message}`);
    }
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocația nu este suportată de browserul tău.");
      return;
    }
    setIsLoadingLocation(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        
        fetch(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_MAPS_API_KEY}`)
          .then(response => response.json())
          .then(data => {
            if (data.results && data.results.length > 0) {
              const exactAddress = data.results.find(res => 
                res.types.includes("street_address") || res.types.includes("route")
              );
              
              const addressToUse = exactAddress ? exactAddress.formatted_address : data.results[0].formatted_address;
              
              setStartLocation(addressToUse);
            } else {
              alert("Nu s-a putut găsi adresa.");
            }
            setIsLoadingLocation(false);
          })
          .catch(error => {
            console.error("Eroare Geocoding:", error);
            setIsLoadingLocation(false);
          });
      },
      (error) => {
        console.error("Eroare Geolocație:", error);
        alert("Nu s-a putut obține locația. Asigură-te că ai GPS-ul pornit și ai dat permisiunea.");
        setIsLoadingLocation(false);
      },
      {
        enableHighAccuracy: true, 
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

    const handleToggleOnline = async () => {
    try {
        const response = await apiClient.post('/driver/toggle-status');
        setIsDriverOnline(response.data); 
    } catch (err) {
        console.error("Eroare la schimbare status:", err);
        setIsDriverOnline(!isDriverOnline);
    }
  };

  return (
    <div className="sidemenu-container">
      <div className="profile-section">
        <img src={profilePicUrl} alt="Profil" className="profile-pic" />
        <h3 className="profile-name">{user?.email || 'Utilizator'}</h3>
        <span style={{ fontSize: '0.8rem', color: '#888', textTransform: 'uppercase', marginTop: '5px', display: 'block' }}>
          {userRole === 'DRIVER' ? 'Sofer' : ''}
        </span>
      </div>
      
      <nav className="nav-section">
        <NavLink to="/app/find-ride" className="nav-link">
           {userRole === 'DRIVER' ? 'Panou șofer' : 'Caută o cursă'}
        </NavLink>
        <NavLink to="/app/account" className="nav-link">Contul meu</NavLink>
        <NavLink to="/app/rides" className="nav-link">
            {userRole === 'DRIVER' ? 'Curse efectuate' : 'Istoric curse'}
        </NavLink>
        <NavLink to="/app/help" className="nav-link">Ajutor</NavLink>
      </nav>

      {location.pathname === '/app/find-ride' && (
        <>
          {userRole === 'PASSENGER' && (
            <form onSubmit={handleRideRequest} className="ride-form-sidemenu">
              <h4>Solicită o cursă</h4>
              
              <div className="form-group">
                <label>Plecare:</label>
                <div style={{ display: 'flex', gap: '5px' }}>
                  <input type="text" placeholder="Adresa de plecare" value={startLocation} onChange={(e) => setStartLocation(e.target.value)} required style={{ flexGrow: 1 }} />
                  <button type="button" onClick={handleUseCurrentLocation} style={{ padding: '0 10px', backgroundColor: '#444', color: 'white', border: '1px solid #555', borderRadius: '4px' }}>📍</button>
                </div>
              </div>
              
              <div className="form-group">
                <label>Destinație:</label>
                <input type="text" placeholder="Adresa de destinație" value={endLocation} onChange={(e) => setEndLocation(e.target.value)} required />
              </div>

              {/*Estimare pret*/}
              {estimatedPrice !== null && (
                <div style={{ 
                    backgroundColor: '#2ecc71', 
                    color: 'white', 
                    padding: '10px', 
                    borderRadius: '5px', 
                    marginBottom: '10px',
                    textAlign: 'center',
                    fontWeight: 'bold',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                }}>
                    <div style={{ fontSize: '0.9em', opacity: 0.9 }}>Preț Estimat</div>
                    <div style={{ fontSize: '1.4em' }}>{estimatedPrice} RON</div>
                    <div style={{ fontSize: '0.8em', fontWeight: 'normal' }}>Dist: {distanceKm.toFixed(1)} km</div>
                </div>
              )}
              
              <button 
                type="submit" 
                className="submit-button-sidemenu"
                disabled={!estimatedPrice || isCalculating}
                style={{ opacity: (!estimatedPrice || isCalculating) ? 0.6 : 1 }}
              >
                {isCalculating ? 'Se calculează...' : 'Solicită acum'}
              </button>
              
              {rideStatus && <p className="status-message-sidemenu">{rideStatus}</p>}
            </form>
          )}

          {userRole === 'DRIVER' && (
             <div className="ride-form-sidemenu">
             <h4>Status Disponibilitate</h4>
             <div className="driver-status-card">
                 <div className="status-display">
                     <div className={`status-dot ${isDriverOnline ? 'online' : 'offline'}`}></div>
                     <span className="status-label">{isDriverOnline ? 'ONLINE' : 'OFFLINE'}</span>
                 </div>
                 <p className="status-description">
                     {isDriverOnline ? 'Ești activ.' : 'Ești inactiv.'}
                 </p>
                 <button onClick={handleToggleOnline} className={`driver-toggle-btn ${isDriverOnline ? 'go-offline' : 'go-online'}`}>
                     {isDriverOnline ? <>🔴OFFLINE</> : <>🟢ONLINE</>}
                 </button>
             </div>
         </div>
          )}
        </>
      )}
      
      <div className="sidemenu-footer"></div>
    </div>
  );
}

export default SideMenu;