import { NavLink, Outlet } from 'react-router-dom';
import './App.css';

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <strong>Internship Finder</strong>
          </div>
          <div className="nav-menu">
            <NavLink to="home">Home</NavLink>
            <NavLink to="student">Student</NavLink>
            <NavLink to="company">Company</NavLink>
            <NavLink to="admin">Admin</NavLink>
          </div>
          <div className="nav-buttons">
            <button className="btn-login" onClick={() => console.log('Login clicked')}>Login</button>
            <button className="btn-signup" onClick={() => console.log('Sign Up clicked')}>Sign Up</button>
          </div>
        </div>
      </nav>
      <Outlet />
    </div>
  );
}

export default App;

