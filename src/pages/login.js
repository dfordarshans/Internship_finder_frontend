import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../config/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address');
      return;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, {
        email,
        password
      });

      if (response.data.success) {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userRole', response.data.user.role);
        localStorage.setItem('userEmail', response.data.user.email);
        localStorage.setItem('token', response.data.token);

        // Redirect based on role
        if (response.data.user.role === 'admin') {
          navigate('/admin');
        } else if (response.data.user.role === 'company') {
          navigate('/company');
        } else {
          navigate('/student');
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      alert(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <main className="main-content">
      <div style={{textAlign: 'center', padding: '100px 20px', maxWidth: '400px', margin: '0 auto'}}>
        <h1>Login</h1>
        <div style={{marginTop: '30px', width: '100%', maxWidth: '300px', margin: '30px auto 0'}}>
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
          <button className="btn-signup" onClick={handleLogin} style={{width: '100%', marginTop: '20px', padding: '12px', minHeight: '44px'}}>
            Login
          </button>
          <p style={{marginTop: '15px', color: '#666'}}>
            Don't have an account? <span onClick={() => window.location.href = '/signup'} style={{color: '#007bff', cursor: 'pointer', textDecoration: 'underline'}}>Sign up here</span>
          </p>
          <div style={{marginTop: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '4px', fontSize: '12px', color: '#666'}}>
            <p style={{margin: '5px 0'}}><strong>Demo Accounts:</strong></p>
            <p style={{margin: '2px 0'}}>Admin: admin@demo.com</p>
            <p style={{margin: '2px 0'}}>Company: company@demo.com</p>
            <p style={{margin: '2px 0'}}>Student: student@demo.com</p>
            <p style={{margin: '2px 0'}}>Password: any</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Login;