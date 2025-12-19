import React from 'react';

const About = () => {
  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#333', marginBottom: '20px' }}>About Us</h1>
        <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
          Connecting students with opportunities and companies with talent through innovative internship solutions.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '40px' }}>
        <div style={{ padding: '30px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ color: '#007bff', marginBottom: '15px' }}>Our Mission</h3>
          <p style={{ color: '#555', lineHeight: '1.6' }}>
            To bridge the gap between academic learning and professional experience by providing a comprehensive platform 
            that connects students with meaningful internship opportunities.
          </p>
        </div>

        <div style={{ padding: '30px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ color: '#28a745', marginBottom: '15px' }}>Our Vision</h3>
          <p style={{ color: '#555', lineHeight: '1.6' }}>
            To become the leading platform for internship management, empowering the next generation of professionals 
            while helping companies discover and nurture emerging talent.
          </p>
        </div>

        <div style={{ padding: '30px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ color: '#dc3545', marginBottom: '15px' }}>Our Values</h3>
          <p style={{ color: '#555', lineHeight: '1.6' }}>
            Innovation, integrity, and inclusivity drive everything we do. We believe in creating equal opportunities 
            for all students regardless of their background or experience level.
          </p>
        </div>
      </div>

      <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }}>What We Offer</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          <div>
            <h4 style={{ color: '#007bff', marginBottom: '10px' }}>For Students</h4>
            <ul style={{ color: '#555', lineHeight: '1.8' }}>
              <li>Access to diverse internship opportunities</li>
              <li>Profile management and application tracking</li>
              <li>Career guidance and resources</li>
              <li>Skill development programs</li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: '#28a745', marginBottom: '10px' }}>For Companies</h4>
            <ul style={{ color: '#555', lineHeight: '1.8' }}>
              <li>Streamlined recruitment process</li>
              <li>Access to qualified candidates</li>
              <li>Internship program management</li>
              <li>Analytics and reporting tools</li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: '#dc3545', marginBottom: '10px' }}>For Administrators</h4>
            <ul style={{ color: '#555', lineHeight: '1.8' }}>
              <li>Comprehensive platform oversight</li>
              <li>User management capabilities</li>
              <li>Performance monitoring</li>
              <li>System configuration tools</li>
            </ul>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '40px', padding: '30px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
        <h3 style={{ color: '#333', marginBottom: '15px' }}>Get Started Today</h3>
        <p style={{ color: '#666', marginBottom: '20px' }}>
          Join thousands of students and companies who trust our platform for their internship needs.
        </p>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => window.location.href = '/signup'} style={{ 
            padding: '12px 24px', 
            backgroundColor: '#007bff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: 'pointer',
            fontSize: '16px'
          }}>
            Student Registration
          </button>
          <button onClick={() => window.location.href = '/signup'} style={{ 
            padding: '12px 24px', 
            backgroundColor: '#28a745', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: 'pointer',
            fontSize: '16px'
          }}>
            Company Registration
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;