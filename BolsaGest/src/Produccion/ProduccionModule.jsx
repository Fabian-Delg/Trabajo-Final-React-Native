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
import { mensajeApi, fecha, numero, seleccion, soloEnteros, validar } from "../../components/utils/validations";
import ErrorCampo, { errorStyles } from "../../components/utils/ErrorCampo";
import MensajeOk, { useMensajeOk } from "../../components/utils/MensajeOk";
import CardProduccion from "./components/cardProduccion";

export default function ProduccionModule() {
    const urlApi = process.env.EXPO_PUBLIC_URL_API;

    const [deleteModal, setDeleteModal] = useState(false);
    const [idDelete, setIdDelete] = useState(null);

    const [dataList, setDataList] = useState([]);
    const [productsList, setProductsList] = useState([]);
    const [insumosList, setInsumosList] = useState([]);

    const [isVisible, setIsVisible] = useState(false);
    const [idEdit, setIdEdit] = useState(null);
    const [errors, setErrors] = useState({});
    const [errorApi, setErrorApi] = useState("");
    const limpiar = (campo) => setErrors((e) => ({ ...e, [campo]: null }));
    const [deleteError, setDeleteError] = useState("");
    const [mensajeOk, mostrarOk] = useMensajeOk();

    const [Product, setProduct] = useState("");
    // Varios insumos: [{ id, qty }]
    const [Selected, setSelected] = useState([]);
    const [Quantity, setQuantity] = useState("");
    const [ProdDate, setProdDate] = useState("");

    const [showProducts, setShowProducts] = useState(false);
    const [showInsumos, setShowInsumos] = useState(false);

    const FunctionsDataList = async () => {
        try {
            const response = await axios.get(urlApi + "/produccion");
            setDataList(response.data);
        } catch (error) {
            console.log("ERROR AL LISTAR PRODUCCION:", error.response?.data || error);
        }
    };

    const FunctionsProductsList = async () => {
        try {
            const response = await axios.get(urlApi + "/productos");
            setProductsList(response.data);
        } catch (error) {
            console.log("ERROR AL LISTAR PRODUCTOS:", error.response?.data || error);
        }
    };

    const FunctionsInsumosList = async () => {
        try {
            const response = await axios.get(urlApi + "/insumos");
            setInsumosList(response.data);
        } catch (error) {
            console.log("ERROR AL LISTAR INSUMOS:", error.response?.data || error);
        }
    };

    useFocusEffect(
        useCallback(() => {
            FunctionsDataList();
            FunctionsProductsList();
            FunctionsInsumosList();
        }, [])
    );

    const FunctionDelete = (id) => {
        setIdDelete(id);
        setDeleteError("");
        setDeleteModal(true);
    };

    const confirmDelete = async () => {
        try {
            await axios.delete(urlApi + "/produccion/" + idDelete);

            setDeleteModal(false);
            setIdDelete(null);
            mostrarOk("Producción eliminada correctamente");

            FunctionsDataList();
        } catch (error) {
            setDeleteError(mensajeApi(error));
        }
    };

    const clearForm = () => {
        setIdEdit(null);
        setErrors({});
        setErrorApi("");
        setProduct("");
        setSelected([]);
        setQuantity("");
        setProdDate("");
        setShowProducts(false);
        setShowInsumos(false);
    };

    const datosValidos = () => {
        const reglas = {
            producto: seleccion(Product, "un producto"),
            insumos: Selected.length === 0 ? "Debes agregar al menos un insumo" : null,
            cantidad: numero(Quantity, "La cantidad producida", { min: 1, max: 100000 }),
            fecha: fecha(ProdDate, "La fecha", { maxDiasAtras: 365 })
        };
        Selected.forEach((sel) => {
            const ins = insumosList.find((i) => i.id === sel.id);
            reglas["insumo_" + sel.id] =
                numero(sel.qty, "La cantidad", { min: 1, max: 1000000 }) ||
                (!idEdit && ins && Number(sel.qty) > ins.cantidad_disponible
                    ? `Solo hay ${ins.cantidad_disponible} ${ins.unidad_medida} disponibles`
                    : null);
        });
        return validar(reglas, setErrors);
    };

    const datosApi = () => ({
        id_producto: Product,
        insumos: Selected.map((sel) => ({ id_insumo: sel.id, cantidad_usada: Number(sel.qty) })),
        cantidad_producida: Number(Quantity),
        fecha: ProdDate
    });

    const saveDataProduccion = async () => {
        if (!datosValidos()) return;
        setErrorApi("");
        try {
            await axios.post(urlApi + "/produccion", datosApi());

            // Al producir cambia el stock de insumos y productos
            FunctionsDataList();
            FunctionsProductsList();
            FunctionsInsumosList();
            setIsVisible(false);
            clearForm();
            mostrarOk("Producción registrada correctamente");
        } catch (error) {
            setErrorApi(mensajeApi(error));
        }
    };

    const FunctionEdit = (id, product, insumos, quantity, date) => {
        setIdEdit(id);
        setProduct(product);
        setSelected(insumos.map((i) => ({ id: i.id_insumo, qty: String(i.cantidad_usada) })));
        setQuantity(String(quantity));
        setProdDate(String(date).slice(0, 10));
        setShowProducts(false);
        setShowInsumos(false);
        setIsVisible(true);
    };

    const updateDataProduccion = async () => {
        if (!datosValidos()) return;
        setErrorApi("");
        try {
            await axios.put(urlApi + "/produccion/" + idEdit, datosApi());

            FunctionsDataList();
            setIsVisible(false);
            clearForm();
            mostrarOk("Producción actualizada correctamente");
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
                    <CardProduccion
                        id={item.id}
                        idProduct={item.id_producto}
                        insumos={(item.insumos || []).map((i) => ({
                            ...i,
                            nombre: insumosList.find((x) => x.id === i.id_insumo)?.nombre
                        }))}
                        product={productsList.find((p) => p.id === item.id_producto)?.nombre}
                        quantity={item.cantidad_producida}
                        date={item.fecha}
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
                                {idEdit ? "Editar Producción" : "Nueva Producción"}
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
                            <Text style={styles.label}>Producto</Text>
                            <Pressable
                                style={[styles.dropdownButton, errors.producto && errorStyles.input]}
                                onPress={() => {
                                    setShowProducts(!showProducts);
                                    setShowInsumos(false);
                                }}
                            >
                                <Text style={styles.dropdownText}>
                                    {productsList.find(
                                        (item) => item.id === Product
                                    )?.nombre || "Seleccionar producto"}
                                </Text>

                                <Text style={styles.dropdownArrow}>
                                    {showProducts ? "▲" : "▼"}
                                </Text>
                            </Pressable>

                            <ErrorCampo mensaje={errors.producto} />

                            {showProducts && (
                                <ScrollView
                                    style={styles.dropdownOptions}
                                    nestedScrollEnabled={true}
                                >
                                    {productsList.map((item) => (
                                        <Pressable
                                            key={item.id}
                                            style={styles.dropdownOption}
                                            onPress={() => {
                                                setProduct(item.id);
                                                limpiar("producto");
                                                setShowProducts(false);
                                            }}
                                        >
                                            <Text style={styles.dropdownOptionText}>
                                                {item.nombre}
                                            </Text>
                                        </Pressable>
                                    ))}
                                </ScrollView>
                            )}

                            <Text style={styles.label}>Insumos</Text>
                            <Pressable
                                style={[styles.dropdownButton, errors.insumos && errorStyles.input]}
                                onPress={() => {
                                    setShowInsumos(!showInsumos);
                                    setShowProducts(false);
                                }}
                            >
                                <Text style={styles.dropdownText}>
                                    {Selected.length > 0
                                        ? `${Selected.length} seleccionado(s) · agregar otro`
                                        : "Seleccionar insumos"}
                                </Text>

                                <Text style={styles.dropdownArrow}>
                                    {showInsumos ? "▲" : "▼"}
                                </Text>
                            </Pressable>

                            <ErrorCampo mensaje={errors.insumos} />

                            {showInsumos && (
                                <ScrollView
                                    style={styles.dropdownOptions}
                                    nestedScrollEnabled={true}
                                >
                                    {insumosList
                                        .filter((item) => !Selected.some((sel) => sel.id === item.id))
                                        .map((item) => (
                                            <Pressable
                                                key={item.id}
                                                style={styles.dropdownOption}
                                                onPress={() => {
                                                    setSelected([...Selected, { id: item.id, qty: "" }]);
                                                    limpiar("insumos");
                                                    setShowInsumos(false);
                                                }}
                                            >
                                                <Text style={styles.dropdownOptionText}>
                                                    {item.nombre} ({item.cantidad_disponible} {item.unidad_medida})
                                                </Text>
                                            </Pressable>
                                        ))}
                                </ScrollView>
                            )}

                            {/* Insumos elegidos con su cantidad */}
                            {Selected.map((sel) => {
                                const ins = insumosList.find((i) => i.id === sel.id);
                                return (
                                    <View key={sel.id}>
                                    <View style={styles.insumoRow}>
                                        <Text style={styles.insumoName} numberOfLines={1}>
                                            {ins ? `${ins.nombre} (${ins.unidad_medida})` : "Insumo no encontrado"}
                                        </Text>

                                        <TextInput
                                            style={[styles.qtyInput, errors["insumo_" + sel.id] && errorStyles.input]}
                                            value={sel.qty}
                                            onChangeText={(t) => {
                                                limpiar("insumo_" + sel.id);
                                                setSelected(
                                                    Selected.map((s) =>
                                                        s.id === sel.id ? { ...s, qty: soloEnteros(t) } : s
                                                    )
                                                );
                                            }}
                                            placeholder="Cant."
                                            placeholderTextColor="#C49BB0"
                                            keyboardType="numeric"
                                            maxLength={7}
                                        />

                                        <Pressable
                                            onPress={() => setSelected(Selected.filter((s) => s.id !== sel.id))}
                                            style={styles.btnRemove}
                                        >
                                            <Text style={styles.btnRemoveText}>×</Text>
                                        </Pressable>
                                    </View>
                                    <ErrorCampo mensaje={errors["insumo_" + sel.id]} />
                                    </View>
                                );
                            })}

                            <Text style={styles.label}>Cantidad producida</Text>
                            <TextInput
                                style={[styles.textInputs, errors.cantidad && errorStyles.input]}
                                value={Quantity}
                                onChangeText={(t) => { setQuantity(soloEnteros(t)); limpiar("cantidad"); }}
                                maxLength={6}
                                placeholder="Cantidad producida"
                                placeholderTextColor="#C49BB0"
                                keyboardType="numeric"
                            />

                            <ErrorCampo mensaje={errors.cantidad} />

                            <Text style={styles.label}>Fecha</Text>
                            <TextInput
                                style={[styles.textInputs, errors.fecha && errorStyles.input]}
                                value={ProdDate}
                                onChangeText={(t) => { setProdDate(t.replace(/[^0-9-]/g, "")); limpiar("fecha"); }}
                                maxLength={10}
                                placeholder="AAAA-MM-DD"
                                placeholderTextColor="#C49BB0"
                            />

                            <ErrorCampo mensaje={errors.fecha} />

                            <ErrorCampo mensaje={errorApi} style={{ marginTop: 12, fontSize: 13 }} />

                            <Pressable
                                onPress={idEdit ? updateDataProduccion : saveDataProduccion}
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
                title="¿Eliminar Producción?"
                message="¿Estás seguro de que deseas eliminar esta producción?"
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
    insumoRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginTop: 8
    },
    insumoName: {
        flex: 1,
        color: "#492C27",
        fontSize: 14,
        fontWeight: "600"
    },
    qtyInput: {
        width: 90,
        height: 40,
        borderWidth: 1,
        borderColor: "#F1E5DF",
        backgroundColor: "#F8E9E1",
        borderRadius: 10,
        paddingHorizontal: 10,
        color: "#492C27"
    },
    btnRemove: {
        width: 34,
        height: 34,
        borderRadius: 10,
        backgroundColor: "#FCEBED",
        justifyContent: "center",
        alignItems: "center"
    },
    btnRemoveText: {
        color: "#B74750",
        fontSize: 20,
        fontWeight: "700",
        lineHeight: 22
    },
    dropdownButton: {
        borderWidth: 1,
        borderColor: "#F1E5DF",
        borderRadius: 12,
        height: 46,
        paddingHorizontal: 14,
        justifyContent: "space-between",
        alignItems: "center",
        flexDirection: "row",
        backgroundColor: "#F8E9E1"
    },
    dropdownText: {
        color: "#492C27",
        fontSize: 15
    },
    dropdownArrow: {
        color: "#754638",
        fontSize: 13,
        fontWeight: "700"
    },
    dropdownOptions: {
        maxHeight: 150,
        marginTop: 6,
        borderWidth: 1,
        borderColor: "#F1E5DF",
        borderRadius: 12,
        backgroundColor: "#FFFFFF"
    },
    dropdownOption: {
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderBottomWidth: 1,
        borderBottomColor: "#F1E5DF"
    },
    dropdownOptionText: {
        color: "#492C27",
        fontSize: 15
    },
    btnAvailable: {
        height: 46,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 12,
        marginTop: 4
    },
    TextAvailable: {
        fontSize: 14,
        fontWeight: "800",
        letterSpacing: 0.5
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