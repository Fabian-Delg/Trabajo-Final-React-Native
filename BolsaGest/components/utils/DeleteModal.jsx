import {
    Modal,
    Pressable,
    Text,
    View,
    StyleSheet
} from "react-native";
import ErrorCampo from "./ErrorCampo";

export default function DeleteModal({
    visible,
    onCancel,
    onConfirm,
    error = "",
    title = "¿Eliminar elemento?",
    message = "¿Estás seguro de que deseas eliminar este elemento? Esta acción no se puede deshacer."
}) {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onCancel}
        >
            <View style={styles.background}>
                <View style={styles.container}>
                    <Text style={styles.title}>{title}</Text>

                    <Text style={styles.message}>
                        {message}
                    </Text>

                    <ErrorCampo mensaje={error} style={{ marginTop: -12, marginBottom: 16, fontSize: 13 }} />

                    <View style={styles.buttons}>
                        <Pressable
                            style={styles.cancel}
                            onPress={onCancel}
                        >
                            <Text style={styles.cancelText}>
                                Cancelar
                            </Text>
                        </Pressable>

                        <Pressable
                            style={styles.delete}
                            onPress={onConfirm}
                        >
                            <Text style={styles.deleteText}>
                                Eliminar
                            </Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
        padding: 20
    },
    container: {
        width: "100%",
        maxWidth: 380,
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 24
    },
    title: {
        fontSize: 20,
        fontWeight: "800",
        color: "#492C27",
        marginBottom: 12
    },
    message: {
        fontSize: 15,
        color: "#795D55",
        lineHeight: 22,
        marginBottom: 25
    },
    buttons: {
        flexDirection: "row",
        justifyContent: "flex-end",
        gap: 10
    },
    cancel: {
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 10,
        backgroundColor: "#F8E9E1"
    },
    cancelText: {
        color: "#754638",
        fontWeight: "700"
    },
    delete: {
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 10,
        backgroundColor: "#B83232"
    },
    deleteText: {
        color: "#FFFFFF",
        fontWeight: "700"
    }
});
