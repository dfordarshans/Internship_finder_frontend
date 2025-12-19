const Admin = () => {
  return (
    <main className="main-content">
      <div style={{textAlign: 'center', padding: '100px 20px'}}>
        <h1>Admin Dashboard</h1>
        <p>Manage users, companies, and oversee platform operations.</p>
        <div style={{marginTop: '30px', display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap'}}>
          <button className="btn-signup" onClick={() => window.location.href = '/manageusers'} style={{padding: '12px 24px', minWidth: '150px'}}>Manage Users</button>
          <button className="btn-login" onClick={() => window.location.href = '/reports'} style={{padding: '12px 24px', minWidth: '150px'}}>View Reports</button>
        </div>
      </div>
    </main>
  );
};
export default Admin;    