import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useCars } from '../context/CarContext.jsx';
import { FaShieldAlt, FaCarSide, FaClock, FaCheckCircle } from 'react-icons/fa';

const Home = () => {
    const { cars } = useCars();
    const featuredCars = cars.slice(0, 3); // Get first 3 cars

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section text-center text-white d-flex align-items-center justify-content-center" style={{ minHeight: '80vh', background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1485291571150-772bcfc10da5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80) no-repeat center center/cover' }}>
                <Container>
                    <h1 className="display-3 fw-bold mb-4">Drive Your Dreams Today</h1>
                    <p className="lead mb-5 fs-4">Experience the thrill of the open road with our premium fleet of vehicles.<br />Best prices, best service, guaranteed.</p>
                    <div className="d-flex justify-content-center gap-3">
                        <Link to="/cars" className="btn btn-primary btn-lg rounded-pill px-5 py-3 fw-bold">Browse Cars</Link>
                        <Link to="/register" className="btn btn-outline-light btn-lg rounded-pill px-5 py-3 fw-bold">Sign Up Now</Link>
                    </div>
                </Container>
            </section>

            {/* Features Section */}
            <section className="py-5 bg-white">
                <Container className="py-5">
                    <Row className="text-center g-4">
                        <Col md={4}>
                            <div className="p-4 rounded-4 bg-light h-100 shadow-sm transition-hover">
                                <FaCarSide size={50} className="text-primary mb-3" />
                                <h3 className="h4 fw-bold">Wide Selection</h3>
                                <p className="text-muted">Choose from a variety of premium vehicles to suit your style and needs.</p>
                            </div>
                        </Col>
                        <Col md={4}>
                            <div className="p-4 rounded-4 bg-light h-100 shadow-sm transition-hover">
                                <FaShieldAlt size={50} className="text-primary mb-3" />
                                <h3 className="h4 fw-bold">Secure Booking</h3>
                                <p className="text-muted">Our simplified booking process ensures your data is safe and your reservation is confirmed instantly.</p>
                            </div>
                        </Col>
                        <Col md={4}>
                            <div className="p-4 rounded-4 bg-light h-100 shadow-sm transition-hover">
                                <FaClock size={50} className="text-primary mb-3" />
                                <h3 className="h4 fw-bold">Support</h3>
                                <p className="text-muted">We offer round-the-clock support to assist you with any queries or emergencies on the road.</p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Featured Cars */}
            <section className="py-5 bg-light">
                <Container>
                    <div className="text-center mb-5">
                        <h2 className="display-5 fw-bold text-dark">Featured Vehicles</h2>
                        <p className="lead text-muted">Top selections from our fleet</p>
                    </div>
                    <Row className="g-4">
                        {featuredCars.map(car => (
                            <Col key={car.id} md={4}>
                                <Card className="h-100 border-0 shadow-sm overflow-hidden hover-card">
                                    <div className="position-relative">
                                        <Card.Img variant="top" src={car.image} alt={car.model} style={{ height: '250px', objectFit: 'cover' }} />
                                        <div className="position-absolute top-0 end-0 m-3 bg-white px-3 py-1 rounded-pill shadow-sm fw-bold text-primary">
                                            ${car.pricePerDay}/day
                                        </div>
                                    </div>
                                    <Card.Body className="p-4">
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <Card.Title className="h5 fw-bold mb-0">{car.make} {car.model}</Card.Title>
                                            <span className="badge bg-light text-dark border">{car.type}</span>
                                        </div>
                                        <div className="d-flex align-items-center text-muted small mb-3">
                                            <FaCarSide className="me-2" /> {car.year} Model
                                            <span className="mx-2">•</span>
                                            <FaCheckCircle className="me-2 text-success" /> Available
                                        </div>
                                        <Link to={`/cars/${car.id}`} className="btn btn-primary w-100 rounded-pill fw-medium">View Details</Link>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                    <div className="text-center mt-5">
                        <Link to="/cars" className="btn btn-outline-primary rounded-pill px-5">View All Cars</Link>
                    </div>
                </Container>
            </section>
        </div>
    );
};

export default Home;
