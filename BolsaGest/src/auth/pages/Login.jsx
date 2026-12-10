import axios from "axios";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { AuthSession } from "../../../context/AuthProvider";
import { correo, mensajeApi, validar } from "../../../components/utils/validations";
import ErrorCampo, { errorStyles } from "../../../components/utils/ErrorCampo";

export default function LoginUserModule() {

    const [username, setUserName] = useState("")
    const [passwordName, setPasswordName] = useState("")

    const [errors, setErrors] = useState({})
    const [errorApi, setErrorApi] = useState("")
    const anchoCampo = { width: "100%", maxWidth: 400 }

    const urlApi = process.env.EXPO_PUBLIC_URL_API;

    const { setIsSession } = AuthSession()

    const accesUser = async () => {
        setErrorApi("")
        if (!validar({
            email: correo(username),
            password: passwordName ? null : "La contraseña es obligatoria"
        }, setErrors)) return

        try {
            const response = await axios.post(urlApi + "/usuarios/login", { email: username.trim().toLowerCase(), password: passwordName })
            if (response.data.token) {
                await setIsSession(
                    response.data.token,
                    response.data.usuario
                );
            }
        } catch (error) {
            setErrorApi(mensajeApi(error))
        }
    }


    return (
        <View style={styles.container}>
            <Text style={styles.label}>Correo</Text>
            <TextInput
                style={[styles.inputs, errors.email && errorStyles.input]}
                value={username}
                onChangeText={(t) => { setUserName(t); setErrors((e) => ({ ...e, email: null })) }}
                maxLength={100}
                placeholder="Correo electrónico"
                placeholderTextColor="#C49BB0"
                keyboardType="email-address"
                autoCapitalize="none"
            />
            <ErrorCampo mensaje={errors.email} style={anchoCampo} />
            <Text style={styles.label}>Contraseña</Text>
            <TextInput
                style={[styles.inputs, errors.password && errorStyles.input]}
                value={passwordName}
                onChangeText={(t) => { setPasswordName(t); setErrors((e) => ({ ...e, password: null })) }}
                maxLength={50}
                placeholder="Contraseña"
                placeholderTextColor="#C49BB0"
                secureTextEntry={true}
                autoCapitalize="none"
            />
            <ErrorCampo mensaje={errors.password} style={anchoCampo} />
            <ErrorCampo mensaje={errorApi} style={{ ...anchoCampo, marginTop: 10, fontSize: 13 }} />

            <Pressable
                onPress={accesUser}
                style={styles.btn}>
                <Text style={styles.btnText}>ACCEDER</Text>
            </Pressable>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 20,
        gap: 8
    },

    label: {
        fontSize: 15,
        fontWeight: '700',
        color: '#492C27',
        width: '100%',
        maxWidth: 400,
        marginTop: 6
    },

    inputs: {
        borderWidth: 1,
        borderColor: '#F1E5DF',
        backgroundColor: '#F8E9E1',
        height: 44,
        width: '100%',
        maxWidth: 400,
        borderRadius: 12,
        paddingLeft: 14,
        fontSize: 15,
        color: '#492C27'
    },

    btn: {
        backgroundColor: '#754638',
        marginTop: 20,
        width: '100%',
        maxWidth: 400,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        height: 46,
        shadowColor: '#754638',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 4
    },

    btnText: {
        color: '#FFFFFF',
        fontWeight: '800',
        fontSize: 15,
        letterSpacing: 0.5
    }
})