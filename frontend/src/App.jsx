import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Dashboard from './pages/Dashboard';
import MasterProfilePage from './pages/MasterProfilePage';
import ProtectedRoute from './ProtectedRoute'; 

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<HomePage />} />
       
        {}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/master/:id" element={<MasterProfilePage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
