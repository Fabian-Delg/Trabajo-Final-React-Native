import axios from "axios";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
    FlatList,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";

import DeleteModal from "../../components/utils/DeleteModal"
import { mensajeApi, numero, repetido, soloDecimales, soloEnteros, texto, validar } from "../../components/utils/validations";
import ErrorCampo, { errorStyles } from "../../components/utils/ErrorCampo";
import MensajeOk, { useMensajeOk } from "../../components/utils/MensajeOk";
import CardProduct from "./components/cardProduct";

export default function ProductsModule() {
    const urlApi = process.env.EXPO_PUBLIC_URL_API;

    const [deleteModal, setDeleteModal] = useState(false);
    const [idDelete, setIdDelete] = useState(null);

    const [dataList, setDataList] = useState([]);
    const [isVisible, setIsVisible] = useState(false);
    const [idEdit, setIdEdit] = useState(null);
    const [errors, setErrors] = useState({});
    const [errorApi, setErrorApi] = useState("");
    const limpiar = (campo) => setErrors((e) => ({ ...e, [campo]: null }));
    const [deleteError, setDeleteError] = useState("");
    const [mensajeOk, mostrarOk] = useMensajeOk();

    const [Name, setName] = useState("");
    const [Price, setPrice] = useState("");
    const [Quantity, setQuantity] = useState("");

    const FunctionsDataList = async () => {
        try {
            const response = await axios.get(urlApi + "/productos");
            setDataList(response.data);
        } catch (error) {
            console.log("ERROR AL LISTAR PRODUCTOS:", error.response?.data || error);
        }
    };

    useFocusEffect(
        useCallback(() => {
            FunctionsDataList();
        }, [])
    );

    const FunctionDelete = (id) => {
        setIdDelete(id);
        setDeleteError("");
        setDeleteModal(true);
    };

    const confirmDelete = async () => {
        try {
            await axios.delete(urlApi + "/productos/" + idDelete);

            setDeleteModal(false);
            setIdDelete(null);
            mostrarOk("Producto eliminado correctamente");

            FunctionsDataList();
        } catch (error) {
            setDeleteError(mensajeApi(error));
        }
    };
    const clearForm = () => {
        setIdEdit(null);
        setErrors({});
        setErrorApi("");
        setName("");
        setPrice("");
        setQuantity("");
    };

    const datosValidos = () =>
        validar({
            nombre:
                texto(Name, "El nombre", { min: 3, max: 100 }) ||
                repetido(dataList, "nombre", Name, idEdit, "Ya existe un producto con ese nombre"),
            precio: numero(Price, "El precio", { min: 0.01, max: 10000000, entero: false }),
            cantidad: numero(Quantity, "La cantidad", { min: 0, max: 1000000 })
        }, setErrors);

    const saveDataProduct = async () => {
        if (!datosValidos()) return;
        setErrorApi("");
        try {
            await axios.post(urlApi + "/productos", {
                nombre: Name.trim(),
                precio: Number(Price),
                cantidad_disponible: Number(Quantity)
            });

            FunctionsDataList();
            setIsVisible(false);
            clearForm();
            mostrarOk("Producto guardado correctamente");
        } catch (error) {
            setErrorApi(mensajeApi(error));
        }
    };

    const FunctionEdit = (id, name, price, quantity) => {
        setIdEdit(id);
        setName(name);
        setPrice(String(price));
        setQuantity(String(quantity));
        setIsVisible(true);
    };

    const updateDataProduct = async () => {
        if (!datosValidos()) return;
        setErrorApi("");
        try {
            await axios.put(urlApi + "/productos/" + idEdit, {
                nombre: Name.trim(),
                precio: Number(Price),
                cantidad_disponible: Number(Quantity)
            });

            FunctionsDataList();
            setIsVisible(false);
            clearForm();
            mostrarOk("Producto actualizado correctamente");
        } catch (error) {
            setErrorApi(mensajeApi(error));
        }
    };

    const FunctionNew = () => {
        clearForm();
        setIsVisible(true);
    };

    return (
        <View style={styles.container}>
            <MensajeOk mensaje={mensajeOk} />
            <Pressable
                onPress={FunctionNew}
                style={({ pressed }) => [
                    styles.btnOpenModal,
                    pressed && styles.pressed
                ]}
            >
                <Text style={styles.plus}>+</Text>
                <Text style={styles.textBtnOpenModal}>Nuevo</Text>
            </Pressable>

            <FlatList
                data={dataList}
                keyExtractor={(item) => String(item.id)}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <CardProduct
                        id={item.id}
                        name={item.nombre}
                        price={item.precio}
                        quantity={item.cantidad_disponible}
                        FunctionDelete={FunctionDelete}
                        FunctionEdit={FunctionEdit}
                    />
                )}
            />

            {/* Modal */}
            <Modal
                visible={isVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={() => {
                    setIsVisible(false);
                    clearForm();
                }}
            >
                <View style={styles.modalBackground}>
                    <View style={styles.modalContainer}>
                        <View style={styles.headerModal}>
                            <Text style={styles.TextheaderModal}>
                                {idEdit ? "Editar Producto" : "Nuevo Producto"}
                            </Text>

                            <Pressable
                                onPress={() => {
                                    setIsVisible(false);
                                    clearForm();
                                }}
                                style={styles.btnCloseModal}
                            >
                                <Text style={styles.textBtnCloseModal}>×</Text>
                            </Pressable>
                        </View>

                        <ScrollView contentContainerStyle={styles.bodyModal}>
                            <Text style={styles.label}>Nombre</Text>
                            <TextInput
                                style={[styles.textInputs, errors.nombre && errorStyles.input]}
                                value={Name}
                                onChangeText={(t) => { setName(t); limpiar("nombre"); }}
                                maxLength={100}
                                placeholder="Nombre del producto"
                                placeholderTextColor="#C49BB0"
                            />

                            <ErrorCampo mensaje={errors.nombre} />

                            <Text style={styles.label}>Precio</Text>
                            <TextInput
                                style={[styles.textInputs, errors.precio && errorStyles.input]}
                                value={Price}
                                onChangeText={(t) => { setPrice(soloDecimales(t)); limpiar("precio"); }}
                                maxLength={11}
                                placeholder="Precio del producto"
                                placeholderTextColor="#C49BB0"
                                keyboardType="numeric"
                            />

                            <ErrorCampo mensaje={errors.precio} />

                            <Text style={styles.label}>Cantidad disponible</Text>
                            <TextInput
                                style={[styles.textInputs, errors.cantidad && errorStyles.input]}
                                value={Quantity}
                                onChangeText={(t) => { setQuantity(soloEnteros(t)); limpiar("cantidad"); }}
                                maxLength={7}
                                placeholder="Cantidad disponible"
                                placeholderTextColor="#C49BB0"
                                keyboardType="numeric"
                            />

                            <ErrorCampo mensaje={errors.cantidad} />

                            <ErrorCampo mensaje={errorApi} style={{ marginTop: 12, fontSize: 13 }} />

                            <Pressable
                                onPress={idEdit ? updateDataProduct : saveDataProduct}
                                style={({ pressed }) => [
                                    styles.btnSaveData,
                                    pressed && styles.pressed
                                ]}
                            >
                                <Text style={styles.TextSaveModal}>
                                    {idEdit ? "ACTUALIZAR DATOS" : "GUARDAR DATOS"}
                                </Text>
                            </Pressable>
                        </ScrollView>
                    </View>
                </View>
            </Modal>

            <DeleteModal
                visible={deleteModal}
                onCancel={() => setDeleteModal(false)}
                onConfirm={confirmDelete}
                error={deleteError}
                title="¿Eliminar producto?"
                message="¿Estás seguro de que deseas eliminar este producto?"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF"
    },
    listContent: {
        padding: 16,
        paddingBottom: 90
    },
    btnOpenModal: {
        backgroundColor: "#6B3D2E",
        position: "absolute",
        bottom: 18,
        right: 20,
        zIndex: 2,
        flexDirection: "row",
        paddingHorizontal: 22,
        borderRadius: 16,
        height: 50,
        justifyContent: "center",
        alignItems: "center",
        gap: 6,
        shadowColor: "#754638",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5
    },
    plus: {
        color: "#FFFFFF",
        fontSize: 22,
        fontWeight: "600",
        lineHeight: 24
    },
    textBtnOpenModal: {
        fontSize: 16,
        fontWeight: "700",
        color: "#FFFFFF"
    },
    modalBackground: {
        flex: 1,
        backgroundColor: "rgba(73, 44, 39, 0.4)",
        justifyContent: "center",
        padding: 18
    },
    modalContainer: {
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        overflow: "hidden",
        maxHeight: "90%",
        borderWidth: 1,
        borderColor: "#F1E5DF",
        elevation: 8
    },
    headerModal: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 16,
        paddingHorizontal: 20,
        backgroundColor: "#F8E9E1",
        borderBottomWidth: 1,
        borderBottomColor: "#F1E5DF",
        alignItems: "center"
    },
    TextheaderModal: {
        fontSize: 20,
        fontWeight: "800",
        color: "#492C27"
    },
    btnCloseModal: {
        width: 34,
        height: 34,
        borderRadius: 10,
        backgroundColor: "#F1E5DF",
        justifyContent: "center",
        alignItems: "center"
    },
    textBtnCloseModal: {
        fontSize: 22,
        fontWeight: "700",
        color: "#754638",
        lineHeight: 24
    },
    bodyModal: {
        padding: 20
    },
    label: {
        fontSize: 14,
        fontWeight: "700",
        color: "#492C27",
        marginTop: 12,
        marginBottom: 6
    },
    textInputs: {
        borderWidth: 1,
        borderColor: "#F1E5DF",
        backgroundColor: "#F8E9E1",
        height: 46,
        borderRadius: 12,
        paddingHorizontal: 14,
        fontSize: 15,
        color: "#492C27"
    },
    pickerWrapper: {
        borderWidth: 1,
        borderColor: "#F1E5DF",
        backgroundColor: "#F8E9E1",
        borderRadius: 12,
        overflow: "hidden",
        justifyContent: "center"
    },
    picker: {
        height: 48,
        color: "#492C27"
    },
    btnSaveData: {
        marginTop: 26,
        backgroundColor: "#754638",
        justifyContent: "center",
        height: 48,
        alignItems: "center",
        borderRadius: 14,
        shadowColor: "#754638",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 3
    },
    TextSaveModal: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "800",
        letterSpacing: 0.5
    },
    pressed: {
        opacity: 0.65
    }
});