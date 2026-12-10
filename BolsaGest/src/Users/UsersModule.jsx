
import axios from "axios";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { AuthSession } from "../../context/AuthProvider";
import DeleteModal from "../../components/utils/DeleteModal"
import { mensajeApi, clave, correo, repetido, seleccion, texto, validar } from "../../components/utils/validations";
import ErrorCampo, { errorStyles } from "../../components/utils/ErrorCampo";
import MensajeOk, { useMensajeOk } from "../../components/utils/MensajeOk";
import CardUser from "./components/cardUser";

export default function UsersModule() {

    const urlApi = process.env.EXPO_PUBLIC_URL_API;

    const { isSession, user } = AuthSession();
    const currentUser = user;

    const [deleteModal, setDeleteModal] = useState(false);
    const [idDelete, setIdDelete] = useState(null);

    const [dataList, setDataList] = useState([]);
    const [rolesList, setRolesList] = useState([]);

    const [isVisible, setIsVisible] = useState(false);
    const [idEdit, setIdEdit] = useState(null);
    const [errors, setErrors] = useState({});
    const [errorApi, setErrorApi] = useState("");
    const limpiar = (campo) => setErrors((e) => ({ ...e, [campo]: null }));
    const [deleteError, setDeleteError] = useState("");
    const [mensajeOk, mostrarOk] = useMensajeOk();

    const [Name, setName] = useState("");
    const [Email, setEmail] = useState("");
    const [Password, setPassword] = useState("");
    const [Role, setRole] = useState("");

    const [showRoles, setShowRoles] = useState(false);

    // Listar usuarios y obtener roles existentes
    const FunctionsDataList = async () => {
        try {
            const response = await axios.get(urlApi + "/usuarios");

            setDataList(response.data);

            const roles = [
                ...new Set(
                    response.data
                        .map((user) => user.rol)
                        .filter(Boolean)
                )
            ];

            setRolesList(roles);

        } catch (error) {
            console.log("ERROR AL LISTAR USUARIOS:", error.response?.data || error);
        }
    };

    useFocusEffect(
        useCallback(() => {
            FunctionsDataList();
        }, [])
    );

    // Eliminar usuario
    const FunctionDelete = (id) => {
        setIdDelete(id);
        setDeleteError("");
        setDeleteModal(true);
    };

    const confirmDelete = async () => {

        // Evitar eliminar al usuario que inició sesión
        if (String(idDelete) === String(currentUser?.id)) {
            setDeleteError("No puedes eliminar tu propio usuario mientras tienes la sesión iniciada");
            return;
        }

        try {
            await axios.delete(urlApi + "/usuarios/" + idDelete);

            setDeleteModal(false);
            setIdDelete(null);
            mostrarOk("Usuario eliminado correctamente");

            FunctionsDataList();

        } catch (error) {
            setDeleteError(mensajeApi(error));
        }
    };

    // Limpiar formulario
    const clearForm = () => {
        setIdEdit(null);
        setErrors({});
        setErrorApi("");
        setName("");
        setEmail("");
        setPassword("");
        setRole("");
        setShowRoles(false);
    };

    // Crear usuario
    const datosValidos = () =>
        validar({
            nombre: texto(Name, "El nombre", { min: 3, max: 100, soloLetras: true }),
            email:
                correo(Email) ||
                repetido(dataList, "email", Email, idEdit, "Ya existe un usuario con ese correo"),
            password: idEdit ? null : clave(Password),
            rol: seleccion(Role, "un rol")
        }, setErrors);

    const saveDataUser = async () => {
        if (!datosValidos()) return;
        setErrorApi("");
        try {
            await axios.post(urlApi + "/usuarios/registro", {
                nombre: Name.trim(),
                email: Email.trim().toLowerCase(),
                password: Password,
                rol: Role
            });

            FunctionsDataList();
            setIsVisible(false);
            clearForm();
            mostrarOk("Usuario guardado correctamente");

        } catch (error) {
            setErrorApi(mensajeApi(error));
        }
    };

    // Cargar datos para editar
    const FunctionEdit = (id, name, email, role) => {
        setIdEdit(id);
        setName(name);
        setEmail(email);
        setPassword("");
        setRole(role);
        setShowRoles(false);
        setIsVisible(true);
    };

    // Actualizar usuario
    const updateDataUser = async () => {
        if (!datosValidos()) return;
        setErrorApi("");
        try {
            await axios.put(urlApi + "/usuarios/" + idEdit, {
                nombre: Name.trim(),
                email: Email.trim().toLowerCase(),
                rol: Role
            });

            FunctionsDataList();
            setIsVisible(false);
            clearForm();
            mostrarOk("Usuario actualizado correctamente");

        } catch (error) {
            setErrorApi(mensajeApi(error));
        }
    };

    // Nuevo usuario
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
                    <CardUser
                        id={item.id}
                        name={item.nombre}
                        email={item.email}
                        role={item.rol}
                        isCurrentUser={String(item.id) === String(currentUser?.id)}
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
                                {idEdit ? "Editar Usuario" : "Nuevo Usuario"}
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
                                placeholder="Nombre del usuario"
                                placeholderTextColor="#96796D"
                            />

                            <ErrorCampo mensaje={errors.nombre} />

                            <Text style={styles.label}>Correo</Text>
                            <TextInput
                                style={[styles.textInputs, errors.email && errorStyles.input]}
                                value={Email}
                                onChangeText={(t) => { setEmail(t); limpiar("email"); }}
                                maxLength={100}
                                placeholder="Correo electrónico"
                                placeholderTextColor="#96796D"
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />

                            <ErrorCampo mensaje={errors.email} />

                            {!idEdit && (
                                <>
                                    <Text style={styles.label}>Contraseña</Text>
                                    <TextInput
                                        style={[styles.textInputs, errors.password && errorStyles.input]}
                                        value={Password}
                                        onChangeText={(t) => { setPassword(t); limpiar("password"); }}
                                        maxLength={50}
                                        placeholder="Contraseña"
                                        placeholderTextColor="#96796D"
                                        secureTextEntry={true}
                                        autoCapitalize="none"
                                    />

                                    <ErrorCampo mensaje={errors.password} />
                                </>
                            )}

                            {/* Selector de roles */}
                            <Text style={styles.label}>Rol</Text>

                            <Pressable
                                style={[styles.dropdownButton, errors.rol && errorStyles.input]}
                                onPress={() => setShowRoles(!showRoles)}
                            >
                                <Text style={styles.dropdownText}>
                                    {Role || "Seleccionar rol"}
                                </Text>

                                <Text style={styles.dropdownArrow}>
                                    {showRoles ? "▲" : "▼"}
                                </Text>
                            </Pressable>

                            <ErrorCampo mensaje={errors.rol} />

                            {showRoles && (
                                <View style={styles.dropdownOptions}>
                                    {rolesList.map((item) => (
                                        <Pressable
                                            key={item}
                                            style={styles.dropdownOption}
                                            onPress={() => {
                                                setRole(item);
                                                limpiar("rol");
                                                setShowRoles(false);
                                            }}
                                        >
                                            <Text style={styles.dropdownOptionText}>
                                                {item}
                                            </Text>
                                        </Pressable>
                                    ))}
                                </View>
                            )}

                            <ErrorCampo mensaje={errorApi} style={{ marginTop: 12, fontSize: 13 }} />

                            <Pressable
                                onPress={idEdit ? updateDataUser : saveDataUser}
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
                title="¿Eliminar usuario?"
                message="¿Estás seguro de que deseas eliminar este usuario?"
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
