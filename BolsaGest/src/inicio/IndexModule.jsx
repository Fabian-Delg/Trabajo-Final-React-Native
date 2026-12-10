import { useRouter } from "expo-router";
import {Image,Pressable,ScrollView,StyleSheet,Text,View} from "react-native";

export default function IndexModule() {
    const router = useRouter();

    const quickAccess = [
        {
            title: "Insumos",
            subtitle: "Materia prima en stock",
            icon: "🧪",
            route: "/insumos",
            bg: "#FFE9FD",
            accent: "#FF0089"
        },
        {
            title: "Productos",
            subtitle: "Bolsas terminadas",
            icon: "📦",
            route: "/productos",
            bg: "#F4E4DA",
            accent: "#A85F43"
        },
        {
            title: "Producción",
            subtitle: "Registros de fabricación",
            icon: "🏭",
            route: "/produccion",
            bg: "#E6F4EA",
            accent: "#2E7D32"
        },
        {
            title: "Usuarios",
            subtitle: "Control de cuentas",
            icon: "👤",
            route: "/usuarios",
            bg: "#E8EAF6",
            accent: "#3F51B5"
        }
    ];

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contentContainer}
        >
            {/* Tarjeta principal de bienvenida */}
            <View style={styles.heroCard}>
                <View style={styles.stickerWrapper}>
                    <Image
                        source={{
                            uri: "https://i.pinimg.com/1200x/04/a9/b0/04a9b081ec6a835d271c2722375ee905.jpg"
                        }}
                        style={styles.sticker}
                        resizeMode="contain"
                    />
                </View>

                <View style={styles.badge}>
                    <Text style={styles.badgeText}>✨ PANEL PRINCIPAL</Text>
                </View>

                <Text style={styles.title}>
                    ¡Bienvenido a <Text style={styles.brand}>BolsaGest</Text>!
                </Text>

                <Text style={styles.subtitle}>
                    Controla tus insumos, productos, producción y usuarios de forma rápida, ordenada y sencilla desde un solo lugar.
                </Text>

                <Pressable
                    onPress={() => router.push("/productos")}
                    style={({ pressed }) => [
                        styles.primaryButton,
                        pressed && styles.pressed
                    ]}
                >
                    <Text style={styles.primaryButtonText}>
                        Explorar Productos →
                    </Text>
                </Pressable>
            </View>

            {/* Sección de accesos directos */}
            <Text style={styles.sectionTitle}>Accesos rápidos</Text>

            <View style={styles.grid}>
                {quickAccess.map((item, index) => (
                    <Pressable
                        key={index}
                        onPress={() => router.push(item.route)}
                        style={({ pressed }) => [
                            styles.moduleCard,
                            pressed && styles.pressed
                        ]}
                    >
                        <View
                            style={[
                                styles.iconCircle,
                                { backgroundColor: item.bg }
                            ]}
                        >
                            <Text style={styles.iconEmoji}>{item.icon}</Text>
                        </View>

                        <Text style={styles.moduleTitle}>{item.title}</Text>
                        <Text style={styles.moduleSubtitle}>
                            {item.subtitle}
                        </Text>

                        <Text
                            style={[
                                styles.moduleLink,
                                { color: item.accent }
                            ]}
                        >
                            Abrir módulo →
                        </Text>
                    </Pressable>
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FBF6F2"
    },
    contentContainer: {
        padding: 20,
        paddingBottom: 40,
        maxWidth: 900,
        width: "100%",
        alignSelf: "center"
    },
    heroCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 28,
        paddingVertical: 30,
        paddingHorizontal: 24,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#F0E2DB",
        shadowColor: "#6B3D2E",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
        marginBottom: 28
    },
    stickerWrapper: {
        width: 180,
        height: 170,
        backgroundColor: "#FFF8F0",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
        overflow: "hidden"
    },
    sticker: {
        width: 200,
        height: 200
    },
    badge: {
        backgroundColor: "#F7EAE3",
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
        marginBottom: 12
    },
    badgeText: {
        color: "#A85F43",
        fontSize: 12,
        fontWeight: "800",
        letterSpacing: 1
    },
    title: {
        fontSize: 28,
        fontWeight: "800",
        color: "#4A3026",
        textAlign: "center",
        marginBottom: 10
    },
    brand: {
        color: "#D97724"
    },
    subtitle: {
        fontSize: 15,
        color: "#8B756C",
        textAlign: "center",
        lineHeight: 22,
        maxWidth: 520,
        marginBottom: 22
    },
    primaryButton: {
        backgroundColor: "#A85F43",
        paddingVertical: 14,
        paddingHorizontal: 28,
        borderRadius: 16,
        shadowColor: "#6B3D2E",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.18,
        shadowRadius: 6,
        elevation: 3
    },
    primaryButtonText: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "700"
    },
    sectionTitle: {
        fontSize: 19,
        fontWeight: "800",
        color: "#4A3026",
        marginBottom: 14
    },
    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 14
    },
    moduleCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 18,
        minWidth: 160,
        flex: 1,
        borderWidth: 1,
        borderColor: "#F0E2DB",
        shadowColor: "#6B3D2E",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 2
    },
    iconCircle: {
        width: 48,
        height: 48,
        borderRadius: 14,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 12
    },
    iconEmoji: {
        fontSize: 22
    },
    moduleTitle: {
        fontSize: 17,
        fontWeight: "700",
        color: "#3D2922",
        marginBottom: 4
    },
    moduleSubtitle: {
        fontSize: 13,
        color: "#8B756C",
        marginBottom: 12
    },
    moduleLink: {
        fontSize: 13,
        fontWeight: "700"
    },
    pressed: {
        opacity: 0.78,
        transform: [{ scale: 0.99 }]
    }
});