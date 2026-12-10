import { StyleSheet, Text } from "react-native";

// Texto rojo que se muestra debajo de un campo con error
export default function ErrorCampo({ mensaje, style }) {
    if (!mensaje) return null;
    return <Text style={[errorStyles.texto, style]}>{mensaje}</Text>;
}

// Estilo que se le suma al campo (input o dropdown) cuando tiene error
export const errorStyles = StyleSheet.create({
    input: {
        borderColor: "#D32F2F",
        backgroundColor: "#FDECEC"
    },
    texto: {
        color: "#D32F2F",
        fontSize: 12,
        fontWeight: "600",
        marginTop: 4
    }
});
