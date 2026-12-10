
import { useState } from "react";
import {
    View,
    Text,
    Pressable,
    Modal,
    StyleSheet
} from "react-native";
import { AuthSession } from "../../context/AuthProvider";

export default function UserMenu() {

    const [visible, setVisible] = useState(false);

    const { user, setIsSession } = AuthSession();

    const logout = async () => {
        setVisible(false);
        await setIsSession(null);
    };

    const username = user?.nombre || user?.email || "Usuario";

    return (
        <>
            {/* Botón superior */}
            <Pressable
                style={styles.userButton}
                onPress={() => setVisible(true)}
            >
                <Text style={styles.userIcon}>👤</Text>
            </Pressable>

            {/* Ventana del usuario */}
            <Modal
                visible={visible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setVisible(false)}
            >
                <Pressable
                    style={styles.overlay}
                    onPress={() => setVisible(false)}
                >
                    <Pressable
                        style={styles.modal}
                        onPress={(event) => event.stopPropagation()}
                    >
                        <View style={styles.avatar}>
                            <Text style={styles.avatarIcon}>👤</Text>
                        </View>

                        <Text style={styles.username}>
                            {username}
                        </Text>

                        <Pressable
                            style={styles.logoutButton}
                            onPress={logout}
                        >
                            <Text style={styles.logoutText}>
                                Cerrar sesión
                            </Text>
                        </Pressable>

                    </Pressable>
                </Pressable>
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({

    userButton: {
        width: 42,
        height: 42,
        borderRadius: 25,
        backgroundColor: "#F8E9E1",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 15
    },

    userIcon: {
        fontSize: 23
    },

    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.3)",
        justifyContent: "flex-start",
        alignItems: "flex-end",
        paddingTop: 65,
        paddingRight: 12
    },

    modal: {
        width: 220,
        backgroundColor: "#FFFFFF",
        borderRadius: 15,
        padding: 20,
        alignItems: "center",
        elevation: 8
    },

    avatar: {
        width: 65,
        height: 65,
        borderRadius: 40,
        backgroundColor: "#F8E9E1",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 12
    },

    avatarIcon: {
        fontSize: 35
    },

    username: {
        fontSize: 16,
        fontWeight: "700",
        color: "#492C27",
        marginBottom: 20
    },

    logoutButton: {
        backgroundColor: "#754638",
        width: "100%",
        padding: 12,
        borderRadius: 10,
        alignItems: "center"
    },

    logoutText: {
        color: "#FFFFFF",
        fontWeight: "700",
        fontSize: 14
    }
});
