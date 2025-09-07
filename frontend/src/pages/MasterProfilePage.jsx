import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './MasterProfilePage.css'; 

const MasterProfilePage = () => {
  const { id } = useParams();
  const [master, setMaster] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState('');
  const [message, setMessage] = useState('');
  const [userRole, setUserRole] = useState('');

  useEffect(() => {
    const fetchMaster = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/masters/${id}`);
        setMaster(res.data);
      } catch (err) {
        console.error("Greška pri uyimanju majstora:", err);
      } finally {
        setLoading(false);
      }
    };

    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      setUserRole(storedUser.role);
    }
   
    fetchMaster();
  }, [id]);

  const handleRatingSubmit = async (e) => {
    e.preventDefault();
    if (rating < 1 || rating > 5) {
      setMessage('Unesite ocjenu između 1 i 5.');
      return;
    }
    const token = localStorage.getItem('token');
    try {
      await axios.post(`http://localhost:5000/api/masters/${id}/rate`,
        { rating: parseInt(rating) },
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
      setMessage('Ocjena uspješno sačuvana!');
      setRating('');
      // Ponovo uzimanje podataak o majstoru da bi se slika uspjesno azurirala
      const res = await axios.get(`http://localhost:5000/api/masters/${id}`);
      setMaster(res.data);
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Greška pri ocjenjivanju.');
    }
  };

  if (loading) {
    return <div>Učitavanje profila...</div>;
  }

  if (!master) {
    return <div>Majstor nije pronađen.</div>;
  }

  return (
    <div className="master-profile-page">
      <div className="profile-header">
        <img src={master.profilePictureUrl || 'https://via.placeholder.com/150'} alt={`${master.firstName} ${master.lastName}`} className="profile-img-large" />
        <h1>{master.firstName} {master.lastName}</h1>
      </div>
      <div className="profile-details">
        <p><strong>Email:</strong> {master.email}</p>
        <p><strong>Broj telefona:</strong> {master.phoneNumber}</p>
        <p><strong>Lokacija:</strong> {master.city}</p>
        <p><strong>Specijalnost:</strong> {master.specialties.join(', ')}</p>
        <p><strong>Prosječna ocjena:</strong> {master.averageRating ? master.averageRating.toFixed(1) : 'Nema ocjena'}</p>
      </div>
      <div className="profile-description">
        <h3>Opis</h3>
        <p>{master.description || 'Majstor još uvijek nije dodao opis.'}</p>
      </div>

      {userRole === 'client' && (
        <div className="rating-section">
          <h3>Ocjeni majstora</h3>
          {message && <p className="message">{message}</p>}
          <form onSubmit={handleRatingSubmit}>
            <div className="form-group">
              <label>Ocjena (1-5):</label>
              <input
                type="number"
                min="1"
                max="5"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                required
              />
            </div>
            <button type="submit">Pošalji ocjenu</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default MasterProfilePage;