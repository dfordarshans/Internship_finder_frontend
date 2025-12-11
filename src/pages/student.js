const Student = () => {
  return (
    <main className="main-content">
      <div style={{textAlign: 'center', padding: '100px 20px'}}>
        <h1>Student Dashboard</h1>
        <p>Welcome to the student portal. Find and apply for internships.</p>
        <div style={{marginTop: '30px'}}>
          <button className="btn-signup" onClick={() => console.log('Browse Internships clicked')} style={{marginRight: '10px'}}>Browse Internships</button>
          <button className="btn-login" onClick={() => console.log('My Applications clicked')}>My Applications</button>
        </div>
      </div>
    </main>
  );
};
export default Student;    