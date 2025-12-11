const Admin = () => {
  return (
    <main className="main-content">
      <div style={{textAlign: 'center', padding: '100px 20px'}}>
        <h1>Admin Dashboard</h1>
        <p>Manage users, companies, and oversee platform operations.</p>
        <div style={{marginTop: '30px'}}>
          <button className="btn-signup" onClick={() => console.log('Manage Users clicked')} style={{marginRight: '10px'}}>Manage Users</button>
          <button className="btn-login" onClick={() => console.log('View Reports clicked')}>View Reports</button>
        </div>
      </div>
    </main>
  );
};
export default Admin;    