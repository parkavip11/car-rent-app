import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CarProvider } from './context/CarContext';
import { BookingProvider } from './context/BookingContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CarList from './pages/CarList';
import CarDetails from './pages/CarDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import BookingPage from './pages/BookingPage';
import PaymentPage from './pages/PaymentPage';
import UserHistory from './pages/UserHistory';
import AdminDashboard from './pages/AdminDashboard';
import 'bootstrap/dist/css/bootstrap.min.css';

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

const AdminRoute = ({ children }) => {
  const { user } = useAuth();
  return user && user.role === 'admin' ? children : <Navigate to="/" />;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <CarProvider>
          <BookingProvider>
            <div className="d-flex flex-column min-vh-100 bg-light">
              <Navbar />
              <main className="flex-grow-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/cars" element={<CarList />} />
                  <Route path="/cars/:id" element={<CarDetails />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />

                  {/* Protected User Routes */}
                  <Route path="/booking/:carId" element={
                    <PrivateRoute>
                      <BookingPage />
                    </PrivateRoute>
                  } />
                  <Route path="/payment" element={
                    <PrivateRoute>
                      <PaymentPage />
                    </PrivateRoute>
                  } />
                  <Route path="/bookings" element={
                    <PrivateRoute>
                      <UserHistory />
                    </PrivateRoute>
                  } />

                  {/* Protected Admin Routes */}
                  <Route path="/admin/dashboard" element={
                    <AdminRoute>
                      <AdminDashboard />
                    </AdminRoute>
                  } />
                </Routes>
              </main>
              <footer className="footer mt-auto py-4 bg-white text-center text-muted border-top border-light">
                <div className="container">
                  <span className="fw-medium">© 2026 CarRentPro. All rights reserved.</span>
                  <br />
                  <small className="opacity-75">Designed for the future of mobility.</small>
                </div>
              </footer>
            </div>
          </BookingProvider>
        </CarProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
