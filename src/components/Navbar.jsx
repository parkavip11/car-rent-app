import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Navbar, Container, Nav, Dropdown } from 'react-bootstrap';
import { FaUserCircle } from 'react-icons/fa';

const Navigation = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <Navbar bg="white" expand="lg" className="shadow-sm py-3 sticky-top">
            <Container>
                <Navbar.Brand as={Link} to="/" className="fw-bold text-primary">
                    CarRentPro
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-center">
                        <Nav.Link as={Link} to="/" className="mx-2">Home</Nav.Link>
                        <Nav.Link as={Link} to="/cars" className="mx-2">Cars</Nav.Link>

                        {user ? (
                            <Dropdown align="end">
                                <Dropdown.Toggle variant="light" id="dropdown-basic" className="d-flex align-items-center border-0 bg-transparent">
                                    <FaUserCircle size={24} className="me-2 text-primary" />
                                    <span className="fw-medium">{user.name}</span>
                                </Dropdown.Toggle>

                                <Dropdown.Menu className="shadow border-0 mt-2">
                                    {user.role === 'admin' ? (
                                        <Dropdown.Item as={Link} to="/admin/dashboard">Admin Dashboard</Dropdown.Item>
                                    ) : (
                                        <Dropdown.Item as={Link} to="/bookings">My Bookings</Dropdown.Item>
                                    )}
                                    <Dropdown.Divider />
                                    <Dropdown.Item onClick={handleLogout} className="text-danger">Logout</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        ) : (
                            <div className="ms-2 d-flex gap-2">
                                <Link to="/login" className="btn btn-outline-primary px-4 rounded-pill">Login</Link>
                                <Link to="/register" className="btn btn-primary px-4 rounded-pill text-white">Register</Link>
                            </div>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Navigation;
