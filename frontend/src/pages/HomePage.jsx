// frontend/src/pages/HomePage.jsx
import { useState } from 'react';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';
import './HomePage.css'; // Kreiraćemo ovaj fajl kasnije

const HomePage = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="homepage-container">
      <div className="form-container">
        <h1>Moj Majstor!</h1>
        <div className="toggle-buttons">
          <button onClick={() => setIsLogin(true)} className={isLogin ? 'active' : ''}>Prijava</button>
          <button onClick={() => setIsLogin(false)} className={!isLogin ? 'active' : ''}>Registracija</button>
        </div>
        {isLogin ? <LoginForm /> : <RegisterForm />}
      </div>
    </div>
  );
};

export default HomePage;