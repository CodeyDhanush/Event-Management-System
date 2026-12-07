import React, { useState } from 'react';
import { AuthContext } from './useAuth';

const readStoredUser = () => {
    try {
        const storedUser = localStorage.getItem('user');
        return storedUser ? JSON.parse(storedUser) : null;
    } catch {
        localStorage.removeItem('user');
        return null;
    }
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(readStoredUser);
    const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('isAdmin') === 'true');

    const loginUser = (userData) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        setIsAdmin(false);
        localStorage.removeItem('isAdmin');
    };

    const loginAdmin = () => {
        const adminUser = { name: 'Admin', role: 'admin' };
        setIsAdmin(true);
        localStorage.setItem('isAdmin', 'true');
        setUser(adminUser);
        localStorage.setItem('user', JSON.stringify(adminUser));
    };

    const logout = () => {
        setUser(null);
        setIsAdmin(false);
        localStorage.removeItem('user');
        localStorage.removeItem('isAdmin');
    };

    return (
        <AuthContext.Provider value={{ user, isAdmin, loginUser, loginAdmin, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
