import { createContext, useState, useEffect } from "react";
import { loginAPI, registerAPI } from "../services/authServices";

export const AuthContext = createContext();

const AuthProvider = ({ children }) =>{
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem("user");
        return stored ? JSON.parse(stored) : null;
    });
    const [loading, setLoading] = useState(false);

    // Login function
    const login = async (formData) =>{
        setLoading(true);
        try {
            const data = await loginAPI(formData);
            if(data.token){
                localStorage.setItem("user", JSON.stringify(data));
                setUser(data);
                return { success: true };
            }
            return { success: false, message: data.message };
        } catch (error) {
            return { success: false, message: error.message };
        } finally {
            setLoading(false);
        }
    };


    // Register function
    const register = async (formData) =>{
        setLoading(true);
        try {
            const data = await registerAPI(formData);
            if(data.token){
                localStorage.setItem("user", JSON.stringify(data));
                setUser(data);
                return { success: true };
            }
            return { success: false, message: data.message };
        } catch (error) {
            return { success: false, message: error.message };
        } finally {
            setLoading(false);
        }
    };


    // Logout function
    const logout = () =>{
        setLoading(true);
        localStorage.removeItem("user");
        setUser(null);
        setLoading(false);
    };

    // Update User Info (locally)
    const updateUser = (newData) => {
        const updated = { ...user, ...newData };
        localStorage.setItem("user", JSON.stringify(updated));
        setUser(updated);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, updateUser, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;