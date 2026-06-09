import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Account from './pages/Account';

export default function App() {
  return (
    <BrowserRouter>
      <div style={phoneShell}>
        <div style={phoneScreen}>
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/account" element={<Account />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

const phoneShell = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: '#f0f0f0',
};

const phoneScreen = {
  width: '390px',
  height: '780px',
  background: '#fff',
  borderRadius: '40px',
  boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
  overflow: 'hidden',
  position: 'relative',
};