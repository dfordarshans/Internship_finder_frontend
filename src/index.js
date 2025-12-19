import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/global.css';
import './styles/components.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import {createBrowserRouter,RouterProvider} from "react-router-dom";
import Home from './pages/home';
import Student from './pages/student';
import Company from './pages/company';
import Admin from './pages/admin';
import Login from './pages/login';
import Signup from './pages/signup';
import About from './pages/about';
import PostInternship from './pages/postinternship';
import Applications from './pages/applications';
import ManageUsers from './pages/manageusers';
import Reports from './pages/reports';
import MyApplications from './pages/myapplications';
import ProtectedRoute from './components/ProtectedRoute';


const a = createBrowserRouter([
  {
    path:"/",
    element : <App/>,
    children : [
      {
        path : "home",
        element: <Home/>,
      },
      {
        path : "student",
        element : <Student/>, 
      },
      {
        path : "company",
        element : <Company/>,
      },
      {
        path: "admin",
        element : <ProtectedRoute requiredRole="admin"><Admin/></ProtectedRoute>,
      },
      {
        path: "login",
        element: <Login/>,
      },
      {
        path: "signup",
        element: <Signup/>,
      },
      {
        path: "about",
        element: <About/>,
      },
      {
        path: "postinternship",
        element: <ProtectedRoute><PostInternship/></ProtectedRoute>,
      },
      {
        path: "applications",
        element: <ProtectedRoute><Applications/></ProtectedRoute>,
      },
      {
        path: "manageusers",
        element: <ProtectedRoute requiredRole="admin"><ManageUsers/></ProtectedRoute>,
      },
      {
        path: "reports",
        element: <ProtectedRoute requiredRole="admin"><Reports/></ProtectedRoute>,
      },
      {
        path: "myapplications",
        element: <ProtectedRoute><MyApplications/></ProtectedRoute>,
      },
      
    ],
 },
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={a}/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
