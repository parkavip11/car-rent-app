import { useState } from 'react';
import { Container, Row, Col, Card, Form, InputGroup, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCars } from '../context/CarContext.jsx';
import { FaSearch, FaFilter } from 'react-icons/fa';

const CarList = () => {
    const { cars } = useCars();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');

    const filteredCars = cars.filter(car => {
        const matchesSearch = car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
            car.model.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === 'All' || car.type === filterType;
        return matchesSearch && matchesType;
    });

    const categories = ['All', ...new Set(cars.map(car => car.type))];

    return (
        <Container className="py-5">
            <h2 className="display-4 mb-4 text-center fw-bold">Explore Our Fleet</h2>

            <div className="bg-white p-4 rounded-4 shadow-sm mb-5">
                <Row className="g-3 align-items-end">
                    <Col md={6}>
                        <Form.Label className="fw-medium">Search Vehicle</Form.Label>
                        <InputGroup>
                            <InputGroup.Text className="bg-light border-0"><FaSearch className="text-muted" /></InputGroup.Text>
                            <Form.Control
                                type="text"
                                placeholder="e.g. Toyota Camry"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="border-0 bg-light py-2"
                            />
                        </InputGroup>
                    </Col>
                    <Col md={4}>
                        <Form.Label className="fw-medium">Filter by Type</Form.Label>
                        <Form.Select
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            className="border-0 bg-light py-2"
                        >
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </Form.Select>
                    </Col>
                    <Col md={2} className="text-end">
                        <Button variant="primary" className="w-100 py-2 rounded-pill fw-medium"><FaFilter className="me-2" />Filter</Button>
                    </Col>
                </Row>
            </div>

            <Row className="g-4">
                {filteredCars.length > 0 ? (
                    filteredCars.map(car => (
                        <Col key={car.id} md={4} lg={3}>
                            <Card className="h-100 border-0 shadow-sm hover-card">
                                <div className="position-relative overflow-hidden rounded-top">
                                    <Card.Img variant="top" src={car.image} alt={car.model} style={{ height: '200px', objectFit: 'cover' }} className="transition-zoom" />
                                    <div className="position-absolute bottom-0 start-0 m-3 bg-white px-2 py-1 rounded small fw-bold shadow-sm">
                                        {car.type}
                                    </div>
                                </div>
                                <Card.Body>
                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                        <div>
                                            <Card.Title className="h6 fw-bold mb-0">{car.make} {car.model}</Card.Title>
                                            <small className="text-muted">{car.year}</small>
                                        </div>
                                        <div className="text-end">
                                            <div className="fw-bold text-primary">${car.pricePerDay}</div>
                                            <small className="text-muted">/day</small>
                                        </div>
                                    </div>
                                    <Link to={`/cars/${car.id}`} className="btn btn-outline-primary w-100 btn-sm rounded-pill mt-3">Book Now</Link>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))
                ) : (
                    <div className="text-center py-5">
                        <p className="lead text-muted">No cars found matching your criteria.</p>
                    </div>
                )}
            </Row>
        </Container>
    );
};

export default CarList;
