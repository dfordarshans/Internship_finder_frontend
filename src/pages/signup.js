import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../config/api';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address');
      return;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/auth/register`, {
        name,
        email,
        password,
        role: 'student' // Default role, can be changed later
      });

      if (response.data.success) {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userRole', response.data.user.role);
        localStorage.setItem('userEmail', response.data.user.email);
        localStorage.setItem('token', response.data.token);
        navigate('/home');
      }
    } catch (error) {
      console.error('Signup error:', error);
      alert(error.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <main className="main-content">
      <div style={{textAlign: 'center', padding: '100px 20px', maxWidth: '400px', margin: '0 auto'}}>
        <h1>Sign Up</h1>
        <div style={{marginTop: '30px', width: '100%', maxWidth: '300px', margin: '30px auto 0'}}>
          <input 
            type="text" 
            placeholder="Full Name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #333'}}
          />
          <input 
            type="email" 
            placeholder="Email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #333'}}
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #333'}}
          />
          <button className="btn-signup" onClick={handleRegister} style={{width: '100%', marginTop: '20px', padding: '12px', minHeight: '44px'}}>
            Sign Up
          </button>
          <p style={{marginTop: '15px', color: '#666'}}>
            Already have an account? <span onClick={() => window.location.href = '/login'} style={{color: '#007bff', cursor: 'pointer', textDecoration: 'underline'}}>Login here</span>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Signup;