const Company = () => {
  return (
    <main className="main-content">
      <div style={{textAlign: 'center', padding: '100px 20px'}}>
        <h1>Company Dashboard</h1>
        <p>Manage your internship postings and find talented students.</p>
        <div style={{marginTop: '30px'}}>
          <button className="btn-signup" onClick={() => console.log('Post Internship clicked')} style={{marginRight: '10px'}}>Post Internship</button>
          <button className="btn-login" onClick={() => console.log('View Applications clicked')}>View Applications</button>
        </div>
      </div>
    </main>
  );
};
export default Company;    