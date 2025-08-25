import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const getAuthData = () => {
        const data = localStorage.getItem('authUser') || sessionStorage.getItem('authUser');
        return data ? JSON.parse(data) : null;
    };

    const logout = () => {
        localStorage.removeItem('authUser');
        localStorage.removeItem('jwt_token');
        localStorage.removeItem('session_id');
        localStorage.removeItem('user_id');
        
        sessionStorage.removeItem('authUser');
        sessionStorage.removeItem('jwt_token');
        sessionStorage.removeItem('session_id');
        sessionStorage.removeItem('user_id');
        
        setUser(null);
    };

    const login = (authData) => {
        setUser(authData);
    };

    const isAuthenticated = () => {
        return !!user;
    };

    useEffect(() => {
        const authData = getAuthData();
        if (authData) {
            setUser(authData);
        }
        setLoading(false);
    }, []);

    const value = {
        user,
        login,
        logout,
        isAuthenticated,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
