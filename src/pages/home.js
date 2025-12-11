const Home = () => {
  return (
    <main className="main-content">
      <div style={{textAlign: 'center', padding: '100px 20px'}}>
        <h1>Home Page</h1>
        <p>Welcome to Internship Finder. Discover amazing internship opportunities.</p>
        <div style={{marginTop: '30px'}}>
          <button className="btn-signup" onClick={() => console.log('Find Internships clicked')} style={{marginRight: '10px'}}>Find Internships</button>
          <button className="btn-login" onClick={() => console.log('Browse Companies clicked')}>Browse Companies</button>
        </div>
        
        <div style={{marginTop: '50px'}}>
          <h2>Top Companies</h2>
          <ul style={{listStyle: 'none', padding: 0, marginTop: '20px'}}>
            <li style={{padding: '10px', border: '1px solid #ddd', margin: '5px 0'}}>Google</li>
            <li style={{padding: '10px', border: '1px solid #ddd', margin: '5px 0'}}>Microsoft</li>
            <li style={{padding: '10px', border: '1px solid #ddd', margin: '5px 0'}}>Amazon</li>
            <li style={{padding: '10px', border: '1px solid #ddd', margin: '5px 0'}}>Meta</li>
            <li style={{padding: '10px', border: '1px solid #ddd', margin: '5px 0'}}>Apple</li>
          </ul>
        </div>
      </div>
    </main>
  );
};
export default Home;    