import React, { useState } from 'react';

const ManageUsers = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Rahul Sharma", type: "Student", email: "rahul@email.com", status: "Active", joined: "2024-01-10" },
    { id: 2, name: "TechCorp Solutions", type: "Company", email: "hr@techcorp.com", status: "Active", joined: "2024-01-05" },
    { id: 3, name: "Priya Patel", type: "Student", email: "priya@email.com", status: "Active", joined: "2024-01-08" },
    { id: 4, name: "Creative Agency Ltd", type: "Company", email: "contact@creative.com", status: "Pending", joined: "2024-01-12" },
    { id: 5, name: "Amit Kumar", type: "Student", email: "amit@email.com", status: "Inactive", joined: "2024-01-03" }
  ]);

  const handleDelete = (userId, userName) => {
    if (window.confirm(`Are you sure you want to delete ${userName}?`)) {
      setUsers(users.filter(user => user.id !== userId));
      alert(`${userName} has been deleted successfully!`);
    }
  };

  return (
    <main className="main-content">
      <div style={{padding: '40px 20px', maxWidth: '1200px', margin: '0 auto'}}>
        <h1 style={{textAlign: 'center', marginBottom: '30px'}}>Manage Users</h1>
        
        <div style={{overflowX: 'auto'}}>
          <table style={{width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.1)'}}>
            <thead>
              <tr style={{backgroundColor: '#f8f9fa'}}>
                <th style={{padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Name</th>
                <th style={{padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Type</th>
                <th style={{padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Email</th>
                <th style={{padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Status</th>
                <th style={{padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Joined</th>
                <th style={{padding: '15px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} style={{borderBottom: '1px solid #eee'}}>
                  <td style={{padding: '15px'}}>{user.name}</td>
                  <td style={{padding: '15px'}}>
                    <span style={{
                      backgroundColor: user.type === 'Student' ? '#007bff' : '#28a745',
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px'
                    }}>
                      {user.type}
                    </span>
                  </td>
                  <td style={{padding: '15px'}}>{user.email}</td>
                  <td style={{padding: '15px'}}>
                    <span style={{
                      backgroundColor: user.status === 'Active' ? '#28a745' : user.status === 'Pending' ? '#ffc107' : '#dc3545',
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px'
                    }}>
                      {user.status}
                    </span>
                  </td>
                  <td style={{padding: '15px'}}>{user.joined}</td>
                  <td style={{padding: '15px'}}>
                    <div style={{display: 'flex', gap: '5px'}}>
                      <button onClick={() => alert(`Viewing ${user.name}'s details`)} style={{
                        padding: '5px 10px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}>
                        View
                      </button>
                      <button onClick={() => alert(`Editing ${user.name}'s profile`)} style={{
                        padding: '5px 10px',
                        backgroundColor: '#ffc107',
                        color: 'white',
                        border: 'none',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(user.id, user.name)} style={{
                        padding: '5px 10px',
                        backgroundColor: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
};

export default ManageUsers;