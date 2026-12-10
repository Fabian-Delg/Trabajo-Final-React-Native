
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function CardUser({
    id,
    name,
    email,
    role,
    isCurrentUser,
    FunctionDelete,
    FunctionEdit
}) {
    const deleteId = () => {
        FunctionDelete(id);
    };

    const editUser = () => {
        FunctionEdit(id, name, email, role);
    };

    return (
        <View style={styles.card}>

            {/* Imagen */}
            <View style={styles.imgUserContainer}>
                <Image
                    style={styles.imgUser}
                    source={{
                        uri: "https://cdn-icons-png.flaticon.com/512/3607/3607444.png"
                    }}
                />
            </View>

            {/* Información */}
            <View style={styles.contenido}>

                {/* Nombre */}
                <Text style={styles.name} numberOfLines={2}>
                    {name}
                </Text>

                {!!isCurrentUser && (
                    <Text style={{ color: "#397A49", fontWeight: "bold" }}>
                        Cuenta actual
                    </Text>
                )}

                {/* Correo */}
                <View style={styles.infoContainer}>
                    <Text style={styles.infoLabel}>
                        Correo:
                    </Text>

                    <Text style={styles.email} numberOfLines={2}>
                        {email}
                    </Text>
                </View>

                {/* Rol */}
                <View style={styles.roleContainer}>
                    <Text style={styles.roleLabel}>
                        Rol
                    </Text>

                    <View style={styles.roleBadge}>
                        <Text style={styles.role}>
                            {role}
                        </Text>
                    </View>
                </View>

                {/* Botones */}
                <View style={styles.botones}>

                    <Pressable
                        onPress={editUser}
                        style={({ pressed }) => [
                            styles.btnEdit,
                            pressed && styles.pressed
                        ]}
                    >
                        <Text style={styles.textEdit}>
                            Editar
                        </Text>
                    </Pressable>

                    {!isCurrentUser && (
                        <Pressable
                            onPress={deleteId}
                            style={({ pressed }) => [
                                styles.btnDelete,
                                pressed && styles.pressed
                            ]}
                        >
                            <Text style={styles.textDelete}>
                                Eliminar
                            </Text>
                        </Pressable>
                    )}

                </View>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({

    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 16,
        marginBottom: 16,
        flexDirection: "row",
        alignItems: "center",
        gap: 14,

        borderWidth: 1,
        borderColor: "#F1E5DF",

        shadowColor: "#754638",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 3
    },

    imgUserContainer: {
        width: 75,
        height: 75,
        borderRadius: 18,
        backgroundColor: "#F8E9E1",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden"
    },

    imgUser: {
        width: 65,
        height: 65,
        resizeMode: "contain"
    },

    contenido: {
        flex: 1,
        gap: 8
    },

    name: {
        fontSize: 16,
        fontWeight: "800",
        color: "#492C27",
        flex: 1
    },

    infoContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        flexWrap: "wrap"
    },

    infoLabel: {
        fontSize: 12,
        color: "#96796D",
        fontWeight: "600"
    },

    email: {
        fontSize: 12,
        color: "#4A1830",
        flex: 1
    },

    roleContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },

    roleLabel: {
        fontSize: 12,
        color: "#96796D",
        fontWeight: "600"
    },

    roleBadge: {
        backgroundColor: "#E8F5EA",
        paddingHorizontal: 9,
        paddingVertical: 5,
        borderRadius: 20
    },

    role: {
        fontSize: 11,
        fontWeight: "700",
        color: "#397A49"
    },

    botones: {
        flexDirection: "row",
        gap: 8,
        marginTop: 5
    },

    btnEdit: {
        flex: 1,
        backgroundColor: "#754638",
        paddingVertical: 10,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },

    textEdit: {
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "700"
    },

    btnDelete: {
        flex: 1,
        backgroundColor: "#FCEBED",
        paddingVertical: 10,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },

    textDelete: {
        color: "#B74750",
        fontSize: 12,
        fontWeight: "700"
    },

    pressed: {
        opacity: 0.65,
        transform: [{ scale: 0.97 }]
    }

});
