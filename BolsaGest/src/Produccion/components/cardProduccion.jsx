
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CardProduccion({
    id,
    idProduct,
    insumos = [],
    product,
    quantity,
    date,
    FunctionDelete,
    FunctionEdit
}) {
    const deleteId = () => {
        FunctionDelete(id);
    };

    const editProduccion = () => {
        FunctionEdit(id, idProduct, insumos, quantity, date);
    };

    return (
        <View style={styles.card}>

            {/* Imagen */}
            <View style={styles.imgProduct}>
                <Text style={styles.textImage}>🏭</Text>
            </View>

            {/* Información */}
            <View style={styles.contenido}>

                {/* Producto */}
                <Text style={styles.name} numberOfLines={2}>
                    {product || "No encontrado"}
                </Text>

                {/* Insumos */}
                <View style={styles.infoContainer}>
                    <Text style={styles.infoLabel}>
                        Insumos:
                    </Text>

                    <View style={{ flex: 1 }}>
                        {insumos.length === 0 && (
                            <Text style={styles.infoValue}>No encontrado</Text>
                        )}
                        {insumos.map((i) => (
                            <Text key={i.id_insumo} style={styles.infoValue} numberOfLines={2}>
                                {i.nombre || "No encontrado"} ({i.cantidad_usada})
                            </Text>
                        ))}
                    </View>
                </View>

                {/* Cantidad */}
                <View style={styles.quantityContainer}>
                    <Text style={styles.quantityLabel}>
                        Cantidad
                    </Text>

                    <View style={styles.quantityBadge}>
                        <Text style={styles.quantity}>
                            {quantity} unidades
                        </Text>
                    </View>
                </View>

                {/* Fecha */}
                <View style={styles.dateContainer}>
                    <Text style={styles.dateLabel}>
                        Fecha:
                    </Text>

                    <Text style={styles.dateValue}>
                        {String(date).slice(0, 10)}
                    </Text>
                </View>

                {/* Botones */}
                <View style={styles.botones}>
                    <Pressable
                        onPress={editProduccion}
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
        shadowOffset: { width: 0, height: 4 },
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

    name: {
        fontSize: 16,
        fontWeight: "800",
        color: "#492C27",
        flex: 1
    },

    infoContainer: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 5
    },

    infoLabel: {
        fontSize: 12,
        color: "#96796D",
        fontWeight: "600"
    },

    infoValue: {
        fontSize: 13,
        color: "#4A1830",
        flex: 1
    },

    quantityContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8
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

    dateContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5
    },

    dateLabel: {
        fontSize: 12,
        color: "#96796D",
        fontWeight: "600"
    },

    dateValue: {
        fontSize: 12,
        color: "#492C27",
        fontWeight: "600"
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
