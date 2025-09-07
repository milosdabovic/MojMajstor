import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); // Resetuj grešku

    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
     
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data));

      navigate('/dashboard');

    } catch (err) {
      setError(err.response.data.msg || 'Greška pri prijavi.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Prijava</h2>
      {error && <p className="error">{error}</p>}
      <div className="form-group">
        <label>Email:</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <div className="form-group">
        <label>Lozinka:</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </div>
      <button type="submit">Prijavi se</button>
    </form>
  );
};

export default LoginForm;