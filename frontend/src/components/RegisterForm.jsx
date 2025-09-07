import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    birthYear: '',
    role: 'client',
    phoneNumber: '',
    city: '',
    specialties: '',
  });

  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { firstName, lastName, email, password, birthYear, role, phoneNumber, city, specialties } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', formData);
     
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data));

      navigate('/dashboard');

    } catch (err) {
      setError(err.response.data.msg || 'Greška pri registraciji.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Registracija</h2>
      {error && <p className="error">{error}</p>}

      <div className="form-group">
        <label>Ime:</label>
        <input type="text" name="firstName" value={firstName} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Prezime:</label>
        <input type="text" name="lastName" value={lastName} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Email:</label>
        <input type="email" name="email" value={email} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Lozinka:</label>
        <input type="password" name="password" value={password} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Godina rođenja:</label>
        <input type="number" name="birthYear" value={birthYear} onChange={handleChange} required />
      </div>

      <div className="form-group">
        <label>Vrsta korisnika:</label>
        <select name="role" value={role} onChange={handleChange}>
          <option value="client">Klijent</option>
          <option value="master">Majstor</option>
        </select>
      </div>

      {role === 'master' && (
        <>
          <div className="form-group">
            <label>Broj telefona:</label>
            <input type="text" name="phoneNumber" value={phoneNumber} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Grad:</label>
            <input type="text" name="city" value={city} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Specijalnost:</label>
            <select name="specialties" value={specialties} onChange={handleChange}>
              <option value="">Odaberi</option>
              <option value="elektricar">Električar</option>
              <option value="moler">Moler</option>
              <option value="vodoinstalater">Vodoinstalater</option>
              <option value="bravar">Bravar</option>
              <option value="automehanicar">Automehaničar</option>
            </select>
          </div>
        </>
      )}

      <button type="submit">Registruj se</button>
    </form>
  );
};

export default RegisterForm;