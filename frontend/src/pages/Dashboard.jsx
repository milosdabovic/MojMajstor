import { useState, useEffect } from 'react';
import axios from 'axios';
import MasterCard from '../components/MasterCard';
import { useNavigate } from 'react-router-dom'; 
import './Dashboard.css';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [specialty, setSpecialty] = useState('');
  const [masters, setMasters] = useState([]);
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');
  const [profilePicture, setProfilePicture] = useState(null)

  const navigate = useNavigate(); // Inicijalizacija useNavigate()

  useEffect(() => {
    // uziamnje podataka o korisniku iz lokalnog storage-a
    const storedUser = JSON.parse(localStorage.getItem('user'));
    setUser(storedUser);
    setLoading(false);

    // Ako je korisnik majstor, uzimamo njegov trenutni opis
    if (storedUser && storedUser.role === 'master') {
      const fetchMasterProfile = async () => {
        const token = localStorage.getItem('token');
        try {
          const res = await axios.get('http://localhost:5000/api/profile', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          setDescription(res.data.description || '');
        } catch (error) {
          console.error("Greska pri uzimanju profila:", error);
        }
      };
      fetchMasterProfile();
    }
    if (storedUser && storedUser.role === 'master') {
      const fetchMasterProfile = async () => {
        const token = localStorage.getItem('token');
        try {
          const res = await axios.get('http://localhost:5000/api/profile', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          setDescription(res.data.description || '');
          // Azuriranje korisnickih podataka u local storage sa novom slikom
          const updatedUser = { ...storedUser, profilePictureUrl: res.data.profilePictureUrl };
          localStorage.setItem('user', JSON.stringify(updatedUser));
          setUser(updatedUser);
        } catch (error) {
          console.error("Greska pri uzimanju profila:", error);
        }
      };
      fetchMasterProfile();
    }
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(`http://localhost:5000/api/masters/search?specialty=${specialty}`);
      setMasters(res.data);
    } catch (err) {
      console.error("Greska pri pretrazi:", err);
    }
  };

  const handleDescriptionSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.put('http://localhost:5000/api/profile/update',
        { description },
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
      setMessage('Opis uspješno ažuriran!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Greska pri azuriranju opisa.');
    }
  };
  // Funkcija za upload slike
  const handlePhotoUpload = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!profilePicture) {
      setMessage('Odaberite sliku za upload.');
      return;
    }
   
    const formData = new FormData();
    formData.append('profilePicture', profilePicture);

    try {
      const res = await axios.post('http://localhost:5000/api/profile/upload-photo', formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      setMessage('Slika profila uspjesno azurirana!');
      // Azuriranje slike u local storage
      const updatedUser = { ...user, profilePictureUrl: res.data.profilePictureUrl };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Greska pri uploadu slike.');
      console.error(err);
    }
  };
  // Funkcija za odjavu korisnika
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/'); // Preusmjeravamo korisnika na pocetnu stranicu
  };

  if (loading) {
    return <div>Učitavanje...</div>;
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Dobrodošli, {user.firstName}!</h1>
        <button onClick={handleLogout} className="logout-btn">Odjava</button>
      </header>

      {user.role === 'client' ? (
        <div className="client-dashboard">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Pretraži majstore (npr. Električar)"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
            />
            <button type="submit">Pretraga</button>
          </form>
          <div className="masters-list">
            {masters.length > 0 ? (
              masters.map(master => (
                <MasterCard key={master._id} master={master} />
              ))
            ) : (
              <p>Nema pronađenih majstora.</p>
            )}
          </div>
        </div>
      ) : (
        <div className="master-dashboard">
          <h2>Moj profil</h2>
          {message && <p className="success-message">{message}</p>}
          <div className="profile-photo-section">
            <img src={user.profilePictureUrl || 'https://via.placeholder.com/150'} alt="Profilna slika" className="profile-preview-img" />
            <form onSubmit={handlePhotoUpload} className="photo-upload-form">
              <input type="file" onChange={(e) => setProfilePicture(e.target.files[0])} />
              <button type="submit">Uploduj sliku</button>
            </form>
          </div>
          <form onSubmit={handleDescriptionSubmit} className="description-form">
            <div className="form-group">
              <label>Moj opis:</label>
              <textarea
                placeholder="Napiši nešto o sebi i svojim uslugama..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="5"
              ></textarea>
            </div>
            <button type="submit">Ažuriraj opis</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Dashboard;