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
            <NavLink to="about">About Us</NavLink>
          </div>
          <div className="nav-buttons">
            <NavLink to="login">
              <button className="btn-login">Login</button>
            </NavLink>
            <NavLink to="signup">
              <button className="btn-signup">Sign Up</button>
            </NavLink>
          </div>
        </div>
      </nav>
      <Outlet />
    </div>
  );
}

export default App;

