import React from 'react';
import { useParams, useNavigate } from 'react-router';
import { users } from '../data/users';

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find((u) => u.id === parseInt(id));

  if (!user) {
    return (
      <div style={{ textAlign: 'center', padding: '20px', color: 'red' }}>
        <h3>User Not Found!</h3>
        <button className="btn" onClick={() => navigate('/users')}>Back to Users</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '30px', border: '2px solid #007bff', borderRadius: '8px', maxWidth: '500px', margin: '20px auto', textAlign: 'center' }}>
      <h2>User Profile Details</h2>
      <img src={user.avatar} alt={user.name} style={{ borderRadius: '50%', width: '100px', height: '100px' }} />
      <h1>{user.name}</h1>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>
      <p><strong>Bio:</strong> {user.bio}</p>
      <button className="btn btn-secondary" onClick={() => navigate('/users')}>← Back</button>
    </div>
  );
}