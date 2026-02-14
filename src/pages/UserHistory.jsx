import { useBookings } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { Container, Table, Badge, Card, Alert } from 'react-bootstrap';
import { FaCalendarAlt, FaCarSide, FaHistory } from 'react-icons/fa';

const UserHistory = () => {
    const { user } = useAuth();
    const { getBookingsByUser } = useBookings();
    const bookings = getBookingsByUser(user?.id);

    if (!user) return <Alert variant="warning" className="m-5 text-center">Please log in to view booking history.</Alert>;

    return (
        <Container className="py-5">
            <h2 className="mb-4 d-flex align-items-center fw-bold text-primary"><FaHistory className="me-2" /> Booking History</h2>

            {bookings.length === 0 ? (
                <Alert variant="info" className="text-center py-5 rounded-4 shadow-sm">
                    <FaCarSide className="display-4 text-info mb-3 opacity-50" />
                    <h4 className="fw-bold text-info">No bookings found.</h4>
                    <p className="lead mb-0">You haven't rented any cars yet.</p>
                </Alert>
            ) : (
                <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
                    <Table responsive hover className="mb-0 text-center align-middle">
                        <thead className="bg-light text-uppercase small fw-bold text-muted">
                            <tr>
                                <th className="py-3 border-0 rounded-start-4">Booking ID</th>
                                <th className="py-3 border-0">Car</th>
                                <th className="py-3 border-0">Dates</th>
                                <th className="py-3 border-0">Total</th>
                                <th className="py-3 border-0 rounded-end-4">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map(booking => (
                                <tr key={booking.id} className="border-bottom">
                                    <td className="fw-medium text-muted small">#{booking.id}</td>
                                    <td className="fw-bold">{booking.carModel}</td>
                                    <td className="text-muted small">
                                        <div className="d-flex justify-content-center align-items-center">
                                            <span>{booking.startDate}</span>
                                            <span className="mx-2 text-primary">→</span>
                                            <span>{booking.endDate}</span>
                                        </div>
                                    </td>
                                    <td className="fw-bold text-success">${booking.total}</td>
                                    <td>
                                        <Badge bg={booking.status === 'Confirmed' ? 'success' : 'warning'} pill className="px-3 py-2 shadow-sm">
                                            {booking.status}
                                        </Badge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Card>
            )}
        </Container>
    );
};

export default UserHistory;
