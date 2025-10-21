import React, {useState} from 'react';
import {useNavigate, Link} from 'react-router-dom';
import api from '../services/api';
import {Container, Form, Button, Alert, Card} from 'react-bootstrap';

const LoginPage = () =>{
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();


    const handleLogin = async(e) => {
        e.preventDefault();
        setError("");
        try{
            const response = await api.post('/public/auth/login', {username, password});
            localStorage.setItem('access_token', response.data.accessToken);
            localStorage.setItem('refresh_token', response.data.refreshToken);
            navigate('/dashboard');
        
        }catch(err){
            setError("Invalid username or password");
            console.error("Login failed:", err);
        }
    };

    return (
        <Container className='d-flex align-items-center justify-content-center' style={{minHeight:'100vh'}}>
            <Card style={{width : '30rem'}}>
                <Card.Body>
                    <h2 className='text-center mb-4'>Log In</h2>
                    {error && <Alert variant='danger'>{error}</Alert>}
                    <Form onSubmit={handleLogin}>
                        <Form.Group className='mb-3' id='username'>
                            <Form.Label>Username</Form.Label>
                            <Form.Control
                                type='text'
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className='mb-3' id='password'>
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type='password'
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </Form.Group>

                        <Button className='w-100 mt-3' type='submit'>
                            Log In
                        </Button>
                    </Form>

                    <div className='w-100 text-center mt-3'>
                        Need an account? <Link to="/register">Register</Link>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    )
}

export default LoginPage;
