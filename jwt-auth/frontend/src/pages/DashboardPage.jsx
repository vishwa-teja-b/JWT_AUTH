import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Container, Card, Button, Alert, ListGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get('/public/users/get-users');
        setUsers(response.data);
      } catch (err) {
        setError('You do not have permission to view this data. This page is for ADMIN users only.');
        console.error(err);
      }
    };
    fetchUsers();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    navigate('/login');
  };

  return (
    <Container className="mt-5">
      <Card>
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="mb-0">Dashboard</h2>
            <Button variant="outline-primary" onClick={handleLogout}>
              Log Out
            </Button>
          </div>
          <p>Welcome to the protected dashboard!</p>
          <hr />
          <h4>Users List (Admin View)</h4>
          {error ? (
            <Alert variant="warning">{error}</Alert>
          ) : (
            <ListGroup>
              {users.map(user => (
                <ListGroup.Item key={user.id}>{user.username} - {user.email}</ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default DashboardPage;