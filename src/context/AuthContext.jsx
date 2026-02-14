import { createContext, useContext, useState, useEffect } from 'react';
import mockUsers from '../data/users.json';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Load users from localStorage or fallback to mock data
    const storedUsers = JSON.parse(localStorage.getItem('crs_users'));
    if (storedUsers) {
      setUsers(storedUsers);
    } else {
      setUsers(mockUsers);
      localStorage.setItem('crs_users', JSON.stringify(mockUsers));
    }

    // Check for active session
    const activeUser = JSON.parse(localStorage.getItem('crs_active_user'));
    if (activeUser) {
      setUser(activeUser);
    }
  }, []);

  const login = (email, password) => {
    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('crs_active_user', JSON.stringify(foundUser));
      return { success: true };
    }
    return { success: false, message: 'Invalid email or password' };
  };

  const register = (name, email, password) => {
    if (users.some(u => u.email === email)) {
      return { success: false, message: 'User already exists' };
    }
    const newUser = { id: Date.now(), name, email, password, role: 'user' };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('crs_users', JSON.stringify(updatedUsers));
    
    // Auto login
    setUser(newUser);
    localStorage.setItem('crs_active_user', JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('crs_active_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
