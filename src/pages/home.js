const Home = () => {
  return (
    <main className="main-content">
      <div style={{textAlign: 'center', padding: '100px 20px'}}>
        <h1>Home Page</h1>
        <p>Welcome to Internship Finder. Discover amazing internship opportunities.</p>
        <div style={{marginTop: '30px', display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap'}}>
          <button className="btn-signup" onClick={() => window.location.href = '/student'} style={{padding: '12px 24px', minWidth: '150px'}}>Find Internships</button>
          <button className="btn-login" onClick={() => window.location.href = '/company'} style={{padding: '12px 24px', minWidth: '150px'}}>Browse Companies</button>
        </div>
        
        <div style={{marginTop: '50px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', maxWidth: '800px', margin: '50px auto 0'}}>
          <div style={{textAlign: 'center', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px'}}>
            <h3 style={{color: '#007bff', margin: '0 0 10px 0'}}>500+</h3>
            <p style={{margin: 0, color: '#666'}}>Active Internships</p>
          </div>
          <div style={{textAlign: 'center', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px'}}>
            <h3 style={{color: '#28a745', margin: '0 0 10px 0'}}>200+</h3>
            <p style={{margin: 0, color: '#666'}}>Partner Companies</p>
          </div>
          <div style={{textAlign: 'center', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px'}}>
            <h3 style={{color: '#dc3545', margin: '0 0 10px 0'}}>10,000+</h3>
            <p style={{margin: 0, color: '#666'}}>Students Placed</p>
          </div>
        </div>
        
        <div style={{marginTop: '50px', padding: '30px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', maxWidth: '600px', margin: '50px auto 0'}}>
          <h3 style={{textAlign: 'center', color: '#333', marginBottom: '20px'}}>How It Works</h3>
          <div style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
              <span style={{backgroundColor: '#007bff', color: 'white', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold'}}>1</span>
              <p style={{margin: 0, color: '#555'}}>Create your profile and upload resume</p>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
              <span style={{backgroundColor: '#28a745', color: 'white', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold'}}>2</span>
              <p style={{margin: 0, color: '#555'}}>Browse and apply to relevant internships</p>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
              <span style={{backgroundColor: '#dc3545', color: 'white', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold'}}>3</span>
              <p style={{margin: 0, color: '#555'}}>Get selected and start your career journey</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
export default Home;    