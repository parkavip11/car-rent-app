import { createContext, useContext, useState, useEffect } from 'react';
import mockCars from '../data/cars.json';

const CarContext = createContext();

export const useCars = () => useContext(CarContext);

export const CarProvider = ({ children }) => {
    const [cars, setCars] = useState([]);

    useEffect(() => {
        // Load cars from localStorage or mock data
        const storedCars = localStorage.getItem('crs_cars_v3');
        if (storedCars) {
            setCars(JSON.parse(storedCars));
        } else {
            setCars(mockCars);
            localStorage.setItem('crs_cars_v3', JSON.stringify(mockCars));
        }
    }, []);

    const addCar = (newCar) => {
        const updatedCars = [...cars, { ...newCar, id: Date.now() }];
        setCars(updatedCars);
        localStorage.setItem('crs_cars_v3', JSON.stringify(updatedCars));
    };

    const updateCar = (id, updatedCar) => {
        const updatedCars = cars.map(car => (car.id === id ? { ...car, ...updatedCar } : car));
        setCars(updatedCars);
        localStorage.setItem('crs_cars_v3', JSON.stringify(updatedCars));
    };

    const deleteCar = (id) => {
        const updatedCars = cars.filter(car => car.id !== id);
        setCars(updatedCars);
        localStorage.setItem('crs_cars_v3', JSON.stringify(updatedCars));
    };

    const getCarById = (id) => {
        return cars.find(car => car.id === parseInt(id));
    };

    return (
        <CarContext.Provider value={{ cars, addCar, updateCar, deleteCar, getCarById }}>
            {children}
        </CarContext.Provider>
    );
};
