import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCars } from '../context/CarContext';
import { useAuth } from '../context/AuthContext';
import { Container, Row, Col, Button, Image, ListGroup } from 'react-bootstrap';
import { FaCar, FaGasPump, FaCogs, FaMoneyBillWave, FaArrowLeft } from 'react-icons/fa';

const CarDetails = () => {
    const { id } = useParams();
    const { getCarById } = useCars();
    const { user } = useAuth();
    const navigate = useNavigate();
    const car = getCarById(Number(id)); // Ensuring ID is parsed

    if (!car) {
        return <div className="text-center py-5">
            <h2>Car not found</h2>
            <Link to="/cars" className="btn btn-primary mt-3">Back to List</Link>
        </div>;
    }

    const handleBooking = () => {
        if (!user) {
            navigate('/login');
        } else {
            navigate(`/booking/${car.id}`);
        }
    };

    return (
        <Container className="py-5">
            <Link to="/cars" className="text-decoration-none text-muted mb-4 d-inline-block"><FaArrowLeft /> Back to Cars</Link>
            <Row className="gy-4">
                <Col md={7}>
                    <div className="bg-white p-3 rounded-4 shadow-sm h-100">
                        <Image src={car.image} fluid rounded className="w-100 h-100 object-fit-cover" />
                    </div>
                </Col>
                <Col md={5}>
                    <div className="bg-white p-4 rounded-4 shadow-sm h-100 d-flex flex-column justify-content-center">
                        <h1 className="fw-bold mb-2 text-primary">{car.make} {car.model}</h1>
                        <h4 className="text-muted mb-4">{car.year} Model</h4>

                        <div className="d-flex align-items-center mb-4">
                            <span className="display-4 fw-bold text-dark">${car.pricePerDay}</span>
                            <span className="text-muted ms-2 mt-2 h5">/ day</span>
                        </div>

                        <ListGroup variant="flush" className="mb-4">
                            <ListGroup.Item className="bg-transparent border-0 d-flex align-items-center ps-0">
                                <FaCar className="text-primary me-3 fs-4" />
                                <span className="lead">{car.type}</span>
                            </ListGroup.Item>
                            <ListGroup.Item className="bg-transparent border-0 d-flex align-items-center ps-0">
                                <FaCogs className="text-primary me-3 fs-4" />
                                <span className="lead">Automatic Transmission</span>
                            </ListGroup.Item>
                            <ListGroup.Item className="bg-transparent border-0 d-flex align-items-center ps-0">
                                <FaGasPump className="text-primary me-3 fs-4" />
                                <span className="lead">Petrol / Hybrid</span>
                            </ListGroup.Item>
                        </ListGroup>

                        <Button
                            variant="primary"
                            size="lg"
                            className="w-100 rounded-pill py-3 fw-bold mt-auto shadow-sm"
                            onClick={handleBooking}
                        >
                            {user ? 'Proceed to Booking' : 'Login to Book'}
                        </Button>
                        <p className="text-center text-muted small mt-3 mb-0">
                            Available for immediate pickup
                        </p>
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default CarDetails;
