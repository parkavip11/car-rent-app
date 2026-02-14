import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useBookings } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';
import { FaCreditCard, FaLock, FaUser, FaCalendarCheck } from 'react-icons/fa';

const PaymentPage = () => {
    const { state } = useLocation();
    const { addBooking } = useBookings();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [paymentDetails, setPaymentDetails] = useState({
        cardName: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    if (!state) return <Container className="py-5 text-center"><h2>No booking details found.</h2></Container>;

    const { car, startDate, endDate, total } = state;

    const handleChange = (e) => {
        setPaymentDetails({ ...paymentDetails, [e.target.name]: e.target.value });
    };

    const handlePayment = (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate payment processing
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);

            // Save booking
            const newBooking = {
                userId: user.id,
                carId: car.id,
                startDate,
                endDate,
                total,
                status: 'Confirmed',
                carModel: `${car.make} ${car.model}`,
                bookingDate: new Date().toISOString()
            };
            addBooking(newBooking);

            // Redirect after delay
            setTimeout(() => {
                navigate('/bookings');
            }, 2000);
        }, 2000);
    };

    return (
        <Container className="py-5">
            <h2 className="mb-4 text-center fw-bold text-primary">Secure Payment</h2>

            {success ? (
                <Alert variant="success" className="text-center rounded-4 shadow-sm py-5">
                    <FaCheckCircle className="display-1 text-success mb-3" />
                    <h3 className="fw-bold text-success mb-2">Payment Successful!</h3>
                    <p className="lead">Your booking has been confirmed. Redirecting...</p>
                </Alert>
            ) : (
                <Row className="g-5 justify-content-center">
                    <Col md={5}>
                        <Card className="shadow-lg border-0 h-100 rounded-4 overflow-hidden">
                            <div className="bg-light p-4 border-bottom">
                                <h4 className="fw-bold mb-0 text-dark">Booking Summary</h4>
                            </div>
                            <Card.Body className="p-4 d-flex flex-column">
                                <div className="mb-4">
                                    <h5 className="fw-bold text-primary mb-1">{car.make} {car.model}</h5>
                                    <p className="text-muted small mb-0">{car.year} Model</p>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-muted">Dates</span>
                                    <span className="fw-medium text-end">{startDate} <br /> to {endDate}</span>
                                </div>
                                <hr className="my-3" />
                                <div className="d-flex justify-content-between align-items-center mt-auto">
                                    <span className="h5 fw-bold mb-0">Total</span>
                                    <span className="h4 fw-bold text-primary mb-0">${total}</span>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={7}>
                        <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
                            <div className="bg-white p-4 border-bottom d-flex justify-content-between align-items-center">
                                <h4 className="fw-bold mb-0 text-dark">Payment Details</h4>
                                <FaLock className="text-success h5 mb-0" title="Secure Payment" />
                            </div>
                            <Card.Body className="p-4">
                                <Form onSubmit={handlePayment}>
                                    <Form.Group className="mb-4">
                                        <Form.Label className="fw-medium text-muted small text-uppercase">Cardholder Name</Form.Label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0"><FaUser className="text-muted" /></span>
                                            <Form.Control
                                                type="text"
                                                name="cardName"
                                                placeholder="John Doe"
                                                value={paymentDetails.cardName}
                                                onChange={handleChange}
                                                required
                                                className="border-start-0 py-2 bg-light"
                                            />
                                        </div>
                                    </Form.Group>

                                    <Form.Group className="mb-4">
                                        <Form.Label className="fw-medium text-muted small text-uppercase">Card Number</Form.Label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0"><FaCreditCard className="text-muted" /></span>
                                            <Form.Control
                                                type="text"
                                                name="cardNumber"
                                                placeholder="0000 0000 0000 0000"
                                                value={paymentDetails.cardNumber}
                                                onChange={handleChange}
                                                required
                                                maxLength="16"
                                                className="border-start-0 py-2 bg-light"
                                            />
                                        </div>
                                    </Form.Group>

                                    <Row>
                                        <Col md={6}>
                                            <Form.Group className="mb-4">
                                                <Form.Label className="fw-medium text-muted small text-uppercase">Expiry Date</Form.Label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-light border-end-0"><FaCalendarCheck className="text-muted" /></span>
                                                    <Form.Control
                                                        type="text"
                                                        name="expiry"
                                                        placeholder="MM/YY"
                                                        value={paymentDetails.expiry}
                                                        onChange={handleChange}
                                                        required
                                                        maxLength="5"
                                                        className="border-start-0 py-2 bg-light"
                                                    />
                                                </div>
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group className="mb-4">
                                                <Form.Label className="fw-medium text-muted small text-uppercase">CVV</Form.Label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-light border-end-0"><FaLock className="text-muted" /></span>
                                                    <Form.Control
                                                        type="password"
                                                        name="cvv"
                                                        placeholder="123"
                                                        value={paymentDetails.cvv}
                                                        onChange={handleChange}
                                                        required
                                                        maxLength="3"
                                                        className="border-start-0 py-2 bg-light"
                                                    />
                                                </div>
                                            </Form.Group>
                                        </Col>
                                    </Row>

                                    <Button
                                        variant="primary"
                                        size="lg"
                                        type="submit"
                                        className="w-100 rounded-pill py-3 fw-bold mt-2 shadow-sm"
                                        disabled={loading}
                                    >
                                        {loading ? 'Processing...' : `Pay $${total}`}
                                    </Button>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            )}
        </Container>
    );
};

import { FaCheckCircle } from 'react-icons/fa'; // Added missing import
export default PaymentPage;
