import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import {createBrowserRouter,RouterProvider} from "react-router-dom";
import Home from './pages/home';
import Student from './pages/student';
import Company from './pages/company';
import Admin from './pages/admin';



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
        element : <Admin/>,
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
