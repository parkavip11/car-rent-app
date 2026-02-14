import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Alert, Card, InputGroup } from 'react-bootstrap';
import { FaUser, FaLock, FaEnvelope } from 'react-icons/fa';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const res = login(email, password);
        if (res.success) {
            navigate('/');
        } else {
            setError(res.message);
        }
    };

    return (
        <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
            <Row className="w-100 justify-content-center">
                <Col md={8} lg={5}>
                    <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
                        <div className="bg-primary text-white p-4 text-center">
                            <h2 className="fw-bold mb-0">Welcome Back</h2>
                            <p className="mb-0 opacity-75">Sign in to your account</p>
                        </div>
                        <Card.Body className="p-4 p-md-5">
                            {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-4">
                                    <Form.Label className="d-flex align-items-center mb-2 fw-medium text-muted"><FaEnvelope className="me-2 text-primary" /> Email Address</Form.Label>
                                    <Form.Control
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="py-3 border-light bg-light rounded-3 shadow-sm"
                                        placeholder="Enter your email"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label className="d-flex align-items-center mb-2 fw-medium text-muted"><FaLock className="me-2 text-primary" /> Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="py-3 border-light bg-light rounded-3 shadow-sm"
                                        placeholder="Enter your password"
                                    />
                                </Form.Group>

                                <Button variant="primary" type="submit" size="lg" className="w-100 rounded-pill py-3 fw-bold shadow-sm hover-elevate">Login</Button>

                                <div className="text-center mt-4">
                                    <p className="small text-muted mb-0">Don't have an account? <Link to="/register" className="fw-bold text-primary text-decoration-none">Register here</Link></p>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Login;
