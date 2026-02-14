import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        const res = register(formData.name, formData.email, formData.password);
        if (res.success) {
            navigate('/');
        } else {
            setError(res.message);
        }
    };

    return (
        <Container className="py-5 d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
            <Row className="w-100 justify-content-center">
                <Col md={8} lg={6}>
                    <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
                        <div className="bg-primary text-center p-4 text-white">
                            <h2 className="mb-0 fw-bold">Create Account</h2>
                            <p className="mb-0 opacity-75">Start your journey today</p>
                        </div>
                        <Card.Body className="p-4 p-md-5">
                            {error && <Alert variant="danger" dismissible onClose={() => setError('')} className="mb-4 text-center rounded-3">{error}</Alert>}
                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-4">
                                    <Form.Label className="d-flex align-items-center mb-2 fw-medium text-muted"><FaUser className="me-2 text-primary" /> Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="name"
                                        placeholder="Enter your full name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="py-3 border-light bg-light rounded-3 shadow-sm"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label className="d-flex align-items-center mb-2 fw-medium text-muted"><FaEnvelope className="me-2 text-primary" /> Email Address</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="py-3 border-light bg-light rounded-3 shadow-sm"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label className="d-flex align-items-center mb-2 fw-medium text-muted"><FaLock className="me-2 text-primary" /> Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        name="password"
                                        placeholder="Create a password"
                                        required
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="py-3 border-light bg-light rounded-3 shadow-sm"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label className="d-flex align-items-center mb-2 fw-medium text-muted"><FaLock className="me-2 text-primary" /> Confirm Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        name="confirmPassword"
                                        placeholder="Re-enter password"
                                        required
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        className="py-3 border-light bg-light rounded-3 shadow-sm"
                                    />
                                </Form.Group>

                                <Button variant="primary" type="submit" size="lg" className="w-100 rounded-pill py-3 fw-bold mt-2 shadow-sm hover-elevate">Register</Button>

                                <div className="text-center mt-4">
                                    <p className="small text-muted mb-0">Already have an account? <Link to="/login" className="fw-bold text-primary text-decoration-none">Login here</Link></p>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Register;
