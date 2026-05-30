import React from 'react';
import { Link, Outlet } from 'react-router';
import { users } from '../data/users';

export default function User() {
  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Users Directory</h1>
      <p>Select a user to view their complete profile and dynamic details.</p>
      
      <div className="user-grid">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <img src={user.avatar} alt={user.name} />
            <h3>{user.name}</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>{user.role}</p>
            <Link to={`/users/${user.id}`} className="btn">View Details</Link>
          </div>
        ))}
      </div>
      <hr style={{ margin: '40px 0', border: '0', borderTop: '1px solid #ccc' }} />
      
      {/* Nested Route உள்ளே வரும் விவரங்களை காட்ட Outlet முக்கியம் */}
      <Outlet />
    </div>
  );
}