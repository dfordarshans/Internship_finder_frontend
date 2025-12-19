import React from 'react';

const Reports = () => {
  return (
    <main className="main-content">
      <div style={{padding: '40px 20px', maxWidth: '1200px', margin: '0 auto'}}>
        <h1 style={{textAlign: 'center', marginBottom: '30px'}}>Platform Reports</h1>
        
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px'}}>
          <div style={{backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', textAlign: 'center'}}>
            <h3 style={{color: '#007bff', margin: '0 0 10px 0'}}>Total Users</h3>
            <p style={{fontSize: '2rem', fontWeight: 'bold', margin: '10px 0', color: '#333'}}>1,247</p>
            <p style={{color: '#28a745', margin: 0}}>↑ 12% from last month</p>
          </div>
          
          <div style={{backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', textAlign: 'center'}}>
            <h3 style={{color: '#28a745', margin: '0 0 10px 0'}}>Active Internships</h3>
            <p style={{fontSize: '2rem', fontWeight: 'bold', margin: '10px 0', color: '#333'}}>523</p>
            <p style={{color: '#28a745', margin: 0}}>↑ 8% from last month</p>
          </div>
          
          <div style={{backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', textAlign: 'center'}}>
            <h3 style={{color: '#dc3545', margin: '0 0 10px 0'}}>Applications</h3>
            <p style={{fontSize: '2rem', fontWeight: 'bold', margin: '10px 0', color: '#333'}}>3,456</p>
            <p style={{color: '#28a745', margin: 0}}>↑ 25% from last month</p>
          </div>
          
          <div style={{backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', textAlign: 'center'}}>
            <h3 style={{color: '#ffc107', margin: '0 0 10px 0'}}>Success Rate</h3>
            <p style={{fontSize: '2rem', fontWeight: 'bold', margin: '10px 0', color: '#333'}}>78%</p>
            <p style={{color: '#28a745', margin: 0}}>↑ 5% from last month</p>
          </div>
        </div>

        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px'}}>
          <div style={{backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)'}}>
            <h3 style={{marginBottom: '20px', color: '#333'}}>Top Departments</h3>
            <div style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <span>Software Development</span>
                <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                  <div style={{width: '100px', height: '8px', backgroundColor: '#e9ecef', borderRadius: '4px'}}>
                    <div style={{width: '85%', height: '100%', backgroundColor: '#007bff', borderRadius: '4px'}}></div>
                  </div>
                  <span style={{fontSize: '14px', color: '#666'}}>85%</span>
                </div>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <span>Marketing</span>
                <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                  <div style={{width: '100px', height: '8px', backgroundColor: '#e9ecef', borderRadius: '4px'}}>
                    <div style={{width: '70%', height: '100%', backgroundColor: '#28a745', borderRadius: '4px'}}></div>
                  </div>
                  <span style={{fontSize: '14px', color: '#666'}}>70%</span>
                </div>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <span>Design</span>
                <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                  <div style={{width: '100px', height: '8px', backgroundColor: '#e9ecef', borderRadius: '4px'}}>
                    <div style={{width: '60%', height: '100%', backgroundColor: '#dc3545', borderRadius: '4px'}}></div>
                  </div>
                  <span style={{fontSize: '14px', color: '#666'}}>60%</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)'}}>
            <h3 style={{marginBottom: '20px', color: '#333'}}>Recent Activity</h3>
            <div style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
              <div style={{padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px'}}>
                <p style={{margin: '0 0 5px 0', fontWeight: 'bold', fontSize: '14px'}}>New Company Registration</p>
                <p style={{margin: 0, fontSize: '12px', color: '#666'}}>TechStart Inc. joined the platform</p>
              </div>
              <div style={{padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px'}}>
                <p style={{margin: '0 0 5px 0', fontWeight: 'bold', fontSize: '14px'}}>Internship Posted</p>
                <p style={{margin: 0, fontSize: '12px', color: '#666'}}>Frontend Developer position by WebCorp</p>
              </div>
              <div style={{padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px'}}>
                <p style={{margin: '0 0 5px 0', fontWeight: 'bold', fontSize: '14px'}}>Student Placement</p>
                <p style={{margin: 0, fontSize: '12px', color: '#666'}}>Rahul S. got selected at DataTech</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Reports;