import { useState } from 'react';
import { useCars } from '../context/CarContext.jsx';
import { useBookings } from '../context/BookingContext';
import { Container, Tab, Tabs, Table, Button, Form, Modal, Row, Col, Card } from 'react-bootstrap';
import { FaPlus, FaEdit, FaTrash, FaCar, FaList } from 'react-icons/fa';

const AdminDashboard = () => {
    const { cars, addCar, updateCar, deleteCar } = useCars();
    const { getAllBookings, deleteBooking } = useBookings();
    const allBookings = getAllBookings();

    const [showModal, setShowModal] = useState(false);
    const [editingCar, setEditingCar] = useState(null);
    const [formData, setFormData] = useState({
        make: '', model: '', year: '', pricePerDay: '', image: '', type: ''
    });

    const handleShow = (car = null) => {
        if (car) {
            setEditingCar(car);
            setFormData(car);
        } else {
            setEditingCar(null);
            setFormData({ make: '', model: '', year: '', pricePerDay: '', image: '', type: 'Sedan' });
        }
        setShowModal(true);
    };

    const handleClose = () => setShowModal(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const carData = { ...formData, year: Number(formData.year), pricePerDay: Number(formData.pricePerDay) };

        if (editingCar) {
            updateCar(editingCar.id, carData);
        } else {
            addCar({ ...carData, available: true });
        }
        handleClose();
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this car?')) {
            deleteCar(id);
        }
    };

    return (
        <Container className="py-5">
            <h2 className="mb-4 fw-bold text-primary">Admin Dashboard</h2>
            <Tabs defaultActiveKey="cars" className="mb-4 border-bottom-0" variant="pills">
                <Tab eventKey="cars" title={<><FaCar className="me-2" />Manage Cars</>}>
                    <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
                        <div className="bg-light p-4 d-flex justify-content-between align-items-center">
                            <h4 className="fw-bold mb-0">Vehicle Fleet</h4>
                            <Button variant="primary" onClick={() => handleShow()} className="rounded-pill px-4 fw-bold shadow-sm d-flex align-items-center gap-2">
                                <FaPlus /> Add New Car
                            </Button>
                        </div>
                        <Table responsive hover className="mb-0 align-middle">
                            <thead className="bg-white border-bottom table-light">
                                <tr>
                                    <th className="py-3 px-4">ID</th>
                                    <th className="py-3 px-4">Image</th>
                                    <th className="py-3 px-4">Make & Model</th>
                                    <th className="py-3 px-4">Type</th>
                                    <th className="py-3 px-4">Price/Day</th>
                                    <th className="py-3 px-4 text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cars.map(car => (
                                    <tr key={car.id}>
                                        <td className="px-4 text-muted">#{car.id}</td>
                                        <td className="px-4">
                                            <img src={car.image} alt={car.model} width="50" height="35" className="rounded object-fit-cover" />
                                        </td>
                                        <td className="px-4 fw-medium">{car.make} {car.model} ({car.year})</td>
                                        <td className="px-4"><span className="badge bg-light text-dark border">{car.type}</span></td>
                                        <td className="px-4 fw-bold text-success">${car.pricePerDay}</td>
                                        <td className="px-4 text-end">
                                            <Button variant="link" size="sm" onClick={() => handleShow(car)} className="text-secondary"><FaEdit /></Button>
                                            <Button variant="link" size="sm" onClick={() => handleDelete(car.id)} className="text-danger"><FaTrash /></Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </Card>
                </Tab>
                <Tab eventKey="bookings" title={<><FaList className="me-2" />All Reservations</>}>
                    <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
                        <div className="bg-light p-4">
                            <h4 className="fw-bold mb-0">Booking Management</h4>
                        </div>
                        <Table responsive hover className="mb-0 align-middle">
                            <thead className="bg-white border-bottom table-light">
                                <tr>
                                    <th className="py-3 px-4">Booking ID</th>
                                    <th className="py-3 px-4">User ID</th>
                                    <th className="py-3 px-4">Car Model</th>
                                    <th className="py-3 px-4">Dates</th>
                                    <th className="py-3 px-4">Total</th>
                                    <th className="py-3 px-4 text-end">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {allBookings.map(b => (
                                    <tr key={b.id}>
                                        <td className="px-4 text-muted">#{b.id}</td>
                                        <td className="px-4 text-muted">User #{b.userId}</td>
                                        <td className="px-4 fw-medium">{b.carModel}</td>
                                        <td className="px-4 small">
                                            <div className="d-flex align-items-center">
                                                {b.startDate} <span className="mx-2 text-muted">to</span> {b.endDate}
                                            </div>
                                        </td>
                                        <td className="px-4 fw-bold text-success">${b.total}</td>
                                        <td className="px-4 text-end">
                                            <Button variant="outline-danger" size="sm" onClick={() => deleteBooking(b.id)} className="rounded-pill"><FaTrash /></Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </Card>
                </Tab>
            </Tabs>

            {/* Add/Edit Car Modal */}
            <Modal show={showModal} onHide={handleClose} centered size="lg">
                <Modal.Header closeButton className="border-0">
                    <Modal.Title className="fw-bold">{editingCar ? 'Edit Vehicle' : 'Add New Vehicle'}</Modal.Title>
                </Modal.Header>
                <Modal.Body className="p-4">
                    <Form onSubmit={handleSubmit}>
                        <Row className="g-3">
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-medium">Make</Form.Label>
                                    <Form.Control type="text" name="make" value={formData.make} onChange={handleChange} required className="bg-light border-0 py-2" />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="fw-medium">Model</Form.Label>
                                    <Form.Control type="text" name="model" value={formData.model} onChange={handleChange} required className="bg-light border-0 py-2" />
                                </Form.Group>
                            </Col>
                            <Col md={4}>
                                <Form.Group>
                                    <Form.Label className="fw-medium">Year</Form.Label>
                                    <Form.Control type="number" name="year" value={formData.year} onChange={handleChange} required className="bg-light border-0 py-2" />
                                </Form.Group>
                            </Col>
                            <Col md={4}>
                                <Form.Group>
                                    <Form.Label className="fw-medium">Price Per Day</Form.Label>
                                    <Form.Control type="number" name="pricePerDay" value={formData.pricePerDay} onChange={handleChange} required className="bg-light border-0 py-2" />
                                </Form.Group>
                            </Col>
                            <Col md={4}>
                                <Form.Group>
                                    <Form.Label className="fw-medium">Type</Form.Label>
                                    <Form.Select name="type" value={formData.type} onChange={handleChange} className="bg-light border-0 py-2">
                                        <option value="Sedan">Sedan</option>
                                        <option value="SUV">SUV</option>
                                        <option value="Coupe">Coupe</option>
                                        <option value="Luxury">Luxury</option>
                                        <option value="Electric">Electric</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                            <Col md={12}>
                                <Form.Group>
                                    <Form.Label className="fw-medium">Image URL</Form.Label>
                                    <Form.Control type="text" name="image" value={formData.image} onChange={handleChange} required className="bg-light border-0 py-2" />
                                </Form.Group>
                            </Col>
                            <Col md={12} className="text-end mt-4">
                                <Button variant="secondary" onClick={handleClose} className="me-2 rounded-pill px-4">Cancel</Button>
                                <Button variant="primary" type="submit" className="rounded-pill px-4 fw-bold">{editingCar ? 'Update Vehicle' : 'Add Vehicle'}</Button>
                            </Col>
                        </Row>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default AdminDashboard;
