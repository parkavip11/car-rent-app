import { createContext, useContext, useState, useEffect } from 'react';

const BookingContext = createContext();

export const useBookings = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        // Load bookings from localStorage
        const storedBookings = localStorage.getItem('crs_bookings');
        if (storedBookings) {
            setBookings(JSON.parse(storedBookings));
        }
    }, []);

    const addBooking = (newBooking) => {
        const updatedBookings = [...bookings, { ...newBooking, id: Date.now() }];
        setBookings(updatedBookings);
        localStorage.setItem('crs_bookings', JSON.stringify(updatedBookings));
        return updatedBookings;
    };

    const getBookingsByUser = (userId) => {
        return bookings.filter(b => b.userId === userId);
    };

    const getAllBookings = () => {
        return bookings;
    };

    const deleteBooking = (id) => {
        const updatedBookings = bookings.filter(b => b.id !== id);
        setBookings(updatedBookings);
        localStorage.setItem('crs_bookings', JSON.stringify(updatedBookings));
    };


    return (
        <BookingContext.Provider value={{ bookings, addBooking, getBookingsByUser, getAllBookings, deleteBooking }}>
            {children}
        </BookingContext.Provider>
    );
};
