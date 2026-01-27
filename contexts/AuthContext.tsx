
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (identifier: string, password: string) => Promise<boolean>;
  register: (user: User, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = async (identifier: string, password: string): Promise<boolean> => {
        const users = JSON.parse(localStorage.getItem('users') || '{}');
        const userCredentials = users[identifier]; 

        if (userCredentials && userCredentials.password === password) {
            const loggedInUser = { name: userCredentials.name, email: userCredentials.email, mobile: userCredentials.mobile };
            setUser(loggedInUser);
            localStorage.setItem('currentUser', JSON.stringify(loggedInUser));
            return true;
        }
        return false;
    };
    
    const register = async (newUser: User, password: string): Promise<boolean> => {
        const users = JSON.parse(localStorage.getItem('users') || '{}');
        
        if (users[newUser.email] || users[newUser.mobile]) {
            console.error("User with this email or mobile already exists.");
            return false;
        }

        const userData = { ...newUser, password };
        users[newUser.email] = userData;
        users[newUser.mobile] = userData;
        localStorage.setItem('users', JSON.stringify(users));

        const loggedInUser = { name: newUser.name, email: newUser.email, mobile: newUser.mobile };
        setUser(loggedInUser);
        localStorage.setItem('currentUser', JSON.stringify(loggedInUser));
        return true;
    };
    
    const logout = () => {
        setUser(null);
        localStorage.removeItem('currentUser');
    };

    const value = {
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
