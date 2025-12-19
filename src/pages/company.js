const Company = () => {
  return (
    <main className="main-content">
      <div style={{textAlign: 'center', padding: '100px 20px'}}>
        <h1>Company Dashboard</h1>
        <p>Manage your internship postings and find talented students.</p>
        <div style={{marginTop: '30px', display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap'}}>
          <button className="btn-signup" onClick={() => window.location.href = '/postinternship'} style={{padding: '12px 24px', minWidth: '150px'}}>Post Internship</button>
          <button className="btn-login" onClick={() => window.location.href = '/applications'} style={{padding: '12px 24px', minWidth: '150px'}}>View Applications</button>
        </div>
      </div>
    </main>
  );
};
export default Company;    