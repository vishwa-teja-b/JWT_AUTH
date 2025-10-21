import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';

const RegisterPage = () => {


    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();



    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try{
            await api.post('/public/auth/register', {username, email, password});
            setSuccess('Registration successful ! Redirecting to login...');
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        }catch(err){
            setError('Registration failed');
            console.error('Registration failed:', err);
        }
    };


    return (
        <Container>
            <Card>
                <Card.Body>
                    <h2>Register</h2>
                    {error && <Alert variant="danger">{error}</Alert>}
                    {success && <Alert variant="success">{success}</Alert>}

                    <Form onSubmit={handleRegister}>
                        <Form.Group>
                            <Form.Label>Username</Form.Label>
                            <Form.Control
                                type="text"
                                value={username}
                                required
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group>
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="text"
                                value={email}
                                required
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group>
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type="password"
                                value={password}
                                required
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </Form.Group>

                        <Button type='submit'>
                            Register
                        </Button>
                    </Form>
                    <div>
                        Already have an account? <Link to="/login">Login</Link>
                    </div>

                </Card.Body>
            </Card>
        </Container>
    );
};

export default RegisterPage;