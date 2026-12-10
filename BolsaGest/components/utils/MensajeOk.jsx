import { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

// Hook: const [mensajeOk, mostrarOk] = useMensajeOk();
// mostrarOk("Guardado") muestra el mensaje y lo oculta solo a los 3 segundos
export function useMensajeOk(segundos = 3) {
    const [mensajeOk, setMensajeOk] = useState("");
    const timer = useRef(null);

    const mostrarOk = (mensaje) => {
        clearTimeout(timer.current);
        setMensajeOk(mensaje);
        timer.current = setTimeout(() => setMensajeOk(""), segundos * 1000);
    };

    // Si la pantalla se cierra, se cancela el temporizador
    useEffect(() => () => clearTimeout(timer.current), []);

    return [mensajeOk, mostrarOk];
}

// Cinta verde flotante en la parte de arriba de la pantalla
export default function MensajeOk({ mensaje }) {
    if (!mensaje) return null;
    return (
        <View style={styles.caja} pointerEvents="none">
            <Text style={styles.texto}>✓ {mensaje}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    caja: {
        position: "absolute",
        top: 12,
        left: 16,
        right: 16,
        zIndex: 10,
        backgroundColor: "#E8F5EA",
        borderWidth: 1,
        borderColor: "#397A49",
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 16,
        elevation: 6
    },
    texto: {
        color: "#397A49",
        fontSize: 14,
        fontWeight: "700"
    }
});
