import React from 'react';

const Applications = () => {
  const applications = [
    {
      id: 1,
      studentName: "Rahul Sharma",
      internshipTitle: "Frontend Developer Intern",
      appliedDate: "2024-01-15",
      status: "Under Review",
      email: "rahul.sharma@email.com",
      phone: "+91 9876543210"
    },
    {
      id: 2,
      studentName: "Priya Patel",
      internshipTitle: "Digital Marketing Intern",
      appliedDate: "2024-01-14",
      status: "Shortlisted",
      email: "priya.patel@email.com",
      phone: "+91 9876543211"
    },
    {
      id: 3,
      studentName: "Amit Kumar",
      internshipTitle: "Data Science Intern",
      appliedDate: "2024-01-13",
      status: "Interview Scheduled",
      email: "amit.kumar@email.com",
      phone: "+91 9876543212"
    },
    {
      id: 4,
      studentName: "Sneha Singh",
      internshipTitle: "UI/UX Design Intern",
      appliedDate: "2024-01-12",
      status: "Selected",
      email: "sneha.singh@email.com",
      phone: "+91 9876543213"
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Under Review': return '#ffc107';
      case 'Shortlisted': return '#17a2b8';
      case 'Interview Scheduled': return '#007bff';
      case 'Selected': return '#28a745';
      default: return '#6c757d';
    }
  };

  return (
    <main className="main-content">
      <div style={{padding: '40px 20px', maxWidth: '1200px', margin: '0 auto'}}>
        <h1 style={{textAlign: 'center', marginBottom: '30px'}}>Internship Applications</h1>
        
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px'}}>
          {applications.map(app => (
            <div key={app.id} style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '20px',
              backgroundColor: '#fff',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{margin: '0 0 10px 0', color: '#333'}}>{app.studentName}</h3>
              <p style={{margin: '5px 0', color: '#007bff', fontWeight: 'bold'}}>{app.internshipTitle}</p>
              <div style={{margin: '10px 0', fontSize: '14px', color: '#666'}}>
                <p style={{margin: '5px 0'}}>📧 {app.email}</p>
                <p style={{margin: '5px 0'}}>📱 {app.phone}</p>
                <p style={{margin: '5px 0'}}>📅 Applied: {app.appliedDate}</p>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px'}}>
                <span style={{
                  backgroundColor: getStatusColor(app.status),
                  color: 'white',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  {app.status}
                </span>
                <div style={{display: 'flex', gap: '10px'}}>
                  <button onClick={() => alert(`Viewing ${app.studentName}'s profile`)} style={{
                    padding: '6px 12px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}>
                    View Profile
                  </button>
                  <button onClick={() => alert(`Contacting ${app.studentName}`)} style={{
                    padding: '6px 12px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}>
                    Contact
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Applications;