
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [isSession, setSession] = useState(null);
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Recuperar sesión al iniciar
    useEffect(() => {
        const sessionActiveStorage = async () => {
            try {
                const token = await AsyncStorage.getItem("@session");
                const userStorage = await AsyncStorage.getItem("@user");

                if (token) {
                    axios.defaults.headers.common["Authorization"] =
                        "Bearer " + token;

                    setSession(token);

                    if (userStorage) {
                        setUser(JSON.parse(userStorage));
                    }
                }
            } catch (error) {
                console.error("Error recuperando sesión:", error);
            } finally {
                setIsLoading(false);
            }
        };

        sessionActiveStorage();
    }, []);

    // Guardar o eliminar sesión
    const setIsSession = async (token, userData = null) => {
        try {
            if (token) {
                await AsyncStorage.setItem("@session", token);

                if (userData) {
                    await AsyncStorage.setItem(
                        "@user",
                        JSON.stringify(userData)
                    );
                }

                axios.defaults.headers.common["Authorization"] =
                    "Bearer " + token;

                setSession(token);
                setUser(userData);

            } else {
                await AsyncStorage.multiRemove(["@session", "@user"]);

                delete axios.defaults.headers.common["Authorization"];

                setSession(null);
                setUser(null);
            }
        } catch (error) {
            console.error("Error guardando sesión:", error);
        }
    };

    return (
        <AuthContext.Provider
            value={{ isSession, setIsSession, isLoading, user }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// Creamos el contacto
export const AuthSession = () => useContext(AuthContext);