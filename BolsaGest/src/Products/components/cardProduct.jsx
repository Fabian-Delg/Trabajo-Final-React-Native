
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CardProduct({
    id,
    name,
    price,
    quantity,
    FunctionDelete,
    FunctionEdit
}) {
    const deleteId = () => {
        FunctionDelete(id);
    };

    const editProduct = () => {
        FunctionEdit(id, name, price, quantity);
    };

    return (
        <View style={styles.card}>

            {/* Imagen */}
            <View style={styles.imgProduct}>
                <Text style={styles.textImage}>📦</Text>
            </View>

            {/* Información */}
            <View style={styles.contenido}>

                <View style={styles.header}>
                    <Text style={styles.name} numberOfLines={2}>
                        {name}
                    </Text>
                </View>

                <Text style={styles.price}>
                    ${price}
                </Text>

                <View style={styles.quantityContainer}>
                    <Text style={styles.quantityLabel}>
                        Disponible
                    </Text>

                    <View style={styles.quantityBadge}>
                        <Text style={styles.quantity}>
                            {quantity} unidades
                        </Text>
                    </View>
                </View>

                {/* Botones */}
                <View style={styles.botones}>
                    <Pressable
                        onPress={editProduct}
                        style={({ pressed }) => [
                            styles.btnEdit,
                            pressed && styles.pressed
                        ]}
                    >
                        <Text style={styles.textEdit}>
                            Editar
                        </Text>
                    </Pressable>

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
        shadowOffset: {width: 0,height: 4},
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 3
    },

    imgProduct: {
        width: 75,
        height: 75,
        borderRadius: 18,
        backgroundColor: "#F8E9E1",
        justifyContent: "center",
        alignItems: "center"
    },

    textImage: {
        fontSize: 32
    },

    contenido: {
        flex: 1,
        gap: 8
    },

    header: {
        flexDirection: "row",
        alignItems: "center"
    },

    name: {
        fontSize: 16,
        fontWeight: "800",
        color: "#492C27",
        flex: 1
    },

    price: {
        fontSize: 20,
        fontWeight: "800",
        color: "#9A5261"
    },

    quantityContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5
    },

    quantityLabel: {
        fontSize: 12,
        color: "#96796D",
        fontWeight: "600"
    },

    quantityBadge: {
        backgroundColor: "#E8F5EA",
        paddingHorizontal: 9,
        paddingVertical: 5,
        borderRadius: 20
    },

    quantity: {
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
