import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCars } from '../context/CarContext';
import { useAuth } from '../context/AuthContext';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { FaCalendarAlt, FaClock } from 'react-icons/fa';

const BookingPage = () => {
    const { carId } = useParams();
    const { getCarById } = useCars();
    const { user } = useAuth();
    const car = getCarById(Number(carId));
    const navigate = useNavigate();

    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [total, setTotal] = useState(0);

    useEffect(() => {
        if (startDate && endDate && car) {
            const start = new Date(startDate);
            const end = new Date(endDate);
            const diffTime = Math.abs(end - start);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            if (diffDays > 0) {
                setTotal(diffDays * car.pricePerDay);
            } else {
                setTotal(0);
            }
        }
    }, [startDate, endDate, car]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!startDate || !endDate) {
            alert("Please select dates");
            return;
        }
        // Redirect to payment with booking data
        navigate('/payment', { state: { car, startDate, endDate, total } });
    };

    if (!car) return <div>Loading...</div>;

    return (
        <Container className="py-5">
            <h2 className="mb-4 text-center fw-bold text-primary">Secure Your Ride</h2>
            <Row className="justify-content-center">
                <Col md={8} lg={6}>
                    <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
                        <div className="bg-primary text-white p-4 text-center">
                            <h3 className="mb-0 fw-bold">{car.make} {car.model}</h3>
                            <p className="mb-0 opacity-75">{car.year} Model</p>
                        </div>
                        <Card.Body className="p-5">
                            <Form onSubmit={handleSubmit}>
                                <Row className="gy-4">
                                    <Col md={6}>
                                        <Form.Group>
                                            <Form.Label className="d-flex align-items-center mb-2 fw-medium text-muted"><FaCalendarAlt className="me-2 text-primary" /> Start Date</Form.Label>
                                            <Form.Control
                                                type="date"
                                                required
                                                value={startDate}
                                                onChange={(e) => setStartDate(e.target.value)}
                                                className="py-3 border-light bg-light rounded-3"
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group>
                                            <Form.Label className="d-flex align-items-center mb-2 fw-medium text-muted"><FaCalendarAlt className="me-2 text-primary" /> End Date</Form.Label>
                                            <Form.Control
                                                type="date"
                                                required
                                                value={endDate}
                                                onChange={(e) => setEndDate(e.target.value)}
                                                className="py-3 border-light bg-light rounded-3"
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                {total > 0 && (
                                    <Alert variant="info" className="mt-4 mb-0 text-center fw-bold rounded-3">
                                        Total Price: <span className="d-block display-6 text-primary mt-1">${total}</span>
                                    </Alert>
                                )}

                                <div className="d-grid mt-5">
                                    <Button variant="primary" size="lg" type="submit" className="py-3 fw-bold rounded-pill shadow-sm hover-elevate">
                                        Proceed to Payment
                                    </Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default BookingPage;
