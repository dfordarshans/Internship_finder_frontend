import React, { useState } from 'react';

const MyApplications = () => {
  const [applications, setApplications] = useState([
    {
      id: 1,
      internshipTitle: "Frontend Developer Intern",
      company: "TechCorp Solutions",
      appliedDate: "2024-01-15",
      status: "Under Review",
      stipend: 15000,
      location: "Bangalore, India"
    },
    {
      id: 2,
      internshipTitle: "UI/UX Design Intern",
      company: "Design Studio Pro",
      appliedDate: "2024-01-12",
      status: "Interview Scheduled",
      stipend: 10000,
      location: "Delhi, India"
    },
    {
      id: 3,
      internshipTitle: "Data Science Intern",
      company: "DataTech Analytics",
      appliedDate: "2024-01-10",
      status: "Selected",
      stipend: 20000,
      location: "Hyderabad, India"
    },
    {
      id: 4,
      internshipTitle: "Digital Marketing Intern",
      company: "Creative Agency Ltd",
      appliedDate: "2024-01-08",
      status: "Rejected",
      stipend: 12000,
      location: "Mumbai, India"
    }
  ]);

  const handleWithdraw = (appId, internshipTitle) => {
    if (window.confirm(`Are you sure you want to withdraw your application for ${internshipTitle}?`)) {
      setApplications(applications.filter(app => app.id !== appId));
      alert('Application withdrawn successfully!');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Under Review': return '#ffc107';
      case 'Interview Scheduled': return '#007bff';
      case 'Selected': return '#28a745';
      case 'Rejected': return '#dc3545';
      default: return '#6c757d';
    }
  };

  return (
    <main className="main-content">
      <div style={{padding: '40px 20px', maxWidth: '1200px', margin: '0 auto'}}>
        <h1 style={{textAlign: 'center', marginBottom: '30px'}}>My Applications</h1>
        
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px'}}>
          {applications.map(app => (
            <div key={app.id} style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '20px',
              backgroundColor: '#fff',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{margin: '0 0 10px 0', color: '#333'}}>{app.internshipTitle}</h3>
              <p style={{margin: '5px 0', color: '#007bff', fontWeight: 'bold'}}>{app.company}</p>
              <div style={{margin: '10px 0', fontSize: '14px', color: '#666'}}>
                <p style={{margin: '5px 0'}}>📍 {app.location}</p>
                <p style={{margin: '5px 0'}}>💰 ₹{app.stipend}/month</p>
                <p style={{margin: '5px 0'}}>📅 Applied: {app.appliedDate}</p>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px'}}>
                <span style={{
                  backgroundColor: getStatusColor(app.status),
                  color: 'white',
                  padding: '6px 12px',
                  borderRadius: '4px',
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}>
                  {app.status}
                </span>
                <div style={{display: 'flex', gap: '10px'}}>
                  <button onClick={() => alert(`Viewing details for ${app.internshipTitle}`)} style={{
                    padding: '8px 16px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}>
                    View Details
                  </button>
                  {app.status === 'Under Review' && (
                    <button onClick={() => handleWithdraw(app.id, app.internshipTitle)} style={{
                      padding: '8px 16px',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}>
                      Withdraw
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default MyApplications;