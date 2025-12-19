import React, { useState } from 'react';
import { internshipsData } from '../data/internships';

const Student = () => {
  const [filteredInternships, setFilteredInternships] = useState(internshipsData);
  const [filterDepartment, setFilterDepartment] = useState('');
  const [filterWorkMode, setFilterWorkMode] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const handleFilter = () => {
    let filtered = internshipsData;
    
    if (filterDepartment) {
      filtered = filtered.filter(internship => internship.department === filterDepartment);
    }
    
    if (filterWorkMode) {
      filtered = filtered.filter(internship => internship.workMode === filterWorkMode);
    }
    
    setFilteredInternships(filtered);
    setShowFilters(false);
  };

  const clearFilters = () => {
    setFilteredInternships(internshipsData);
    setFilterDepartment('');
    setFilterWorkMode('');
    setShowFilters(false);
  };

  return (
    <main className="main-content">
      <div style={{padding: '40px 20px', maxWidth: '1200px', margin: '0 auto'}}>
        <div style={{textAlign: 'center', marginBottom: '40px'}}>
          <h1>Student Dashboard</h1>
          <p>Welcome to the student portal. Find and apply for internships.</p>
          <div style={{marginTop: '30px', display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap'}}>
            <button className="btn-signup" onClick={() => setShowFilters(!showFilters)} style={{padding: '12px 24px', minWidth: '150px'}}>Filter Internships</button>
            <button className="btn-login" onClick={() => window.location.href = '/myapplications'} style={{padding: '12px 24px', minWidth: '150px'}}>My Applications</button>
          </div>
          
          {showFilters && (
            <div style={{marginTop: '20px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', maxWidth: '600px', margin: '20px auto'}}>
              <h3 style={{marginBottom: '15px', textAlign: 'center'}}>Filter Internships</h3>
              <div style={{display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center'}}>
                <select value={filterDepartment} onChange={(e) => setFilterDepartment(e.target.value)} style={{padding: '8px', border: '1px solid #ddd', borderRadius: '4px'}}>
                  <option value="">All Departments</option>
                  <option value="Software Development">Software Development</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Design">Design</option>
                  <option value="Finance">Finance</option>
                  <option value="Human Resources">Human Resources</option>
                </select>
                <select value={filterWorkMode} onChange={(e) => setFilterWorkMode(e.target.value)} style={{padding: '8px', border: '1px solid #ddd', borderRadius: '4px'}}>
                  <option value="">All Work Modes</option>
                  <option value="Remote">Remote</option>
                  <option value="On-site">On-site</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
                <button onClick={handleFilter} style={{padding: '8px 16px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'}}>Apply Filter</button>
                <button onClick={clearFilters} style={{padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'}}>Clear</button>
              </div>
            </div>
          )}
        </div>
        
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px'}}>
          {filteredInternships.map(internship => (
            <div key={internship.id} style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '20px',
              backgroundColor: '#fff',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{margin: '0 0 10px 0', color: '#333'}}>{internship.title}</h3>
              <p style={{margin: '5px 0', color: '#007bff', fontWeight: 'bold'}}>{internship.company}</p>
              <div style={{margin: '10px 0', fontSize: '14px', color: '#666'}}>
                <span style={{marginRight: '15px'}}>📍 {internship.location}</span>
                <span style={{marginRight: '15px'}}>💼 {internship.workMode}</span>
                <span>⏰ {internship.duration}</span>
              </div>
              <p style={{margin: '10px 0', fontSize: '14px', color: '#555'}}>{internship.description}</p>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px'}}>
                <span style={{color: '#28a745', fontWeight: 'bold'}}>₹{internship.stipend}/month</span>
                <button onClick={() => {
                  const isLoggedIn = localStorage.getItem('isAuthenticated');
                  if (isLoggedIn) {
                    alert(`Applied to ${internship.title} at ${internship.company}!`);
                  } else {
                    window.location.href = '/login';
                  }
                }} style={{
                  padding: '8px 16px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}>Apply Now</button>
              </div>
              <p style={{margin: '10px 0 0 0', fontSize: '12px', color: '#999'}}>Posted {internship.posted}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};
export default Student;    