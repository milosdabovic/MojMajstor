import { Link } from 'react-router-dom';
import './MasterCard.css'; 

const MasterCard = ({ master }) => {
  const specialtiesString = master.specialties ? master.specialties.join(', ') : '';
  const displayRating = master.averageRating ? master.averageRating.toFixed(1) : 'Nema ocjena';

  
  return (
    <div className="master-card">
      <img src={master.profilePictureUrl} alt={`${master.firstName} ${master.lastName}`} className="profile-img" />
      <div className="card-info">
        <h3>{master.firstName} {master.lastName}</h3>
        <p><strong>Specijalnost:</strong> {specialtiesString}</p>
        <p><strong>Lokacija:</strong> {master.city}</p>
        <p><strong>Ocjena:</strong> {displayRating}</p>
        <Link to={`/master/${master._id}`} className="view-profile-btn">
          Pogledaj profil
        </Link>
      </div>
    </div>
  );
};

export default MasterCard;