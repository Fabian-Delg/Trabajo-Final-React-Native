import { Tabs } from "expo-router";
import { IconHome, IconInsumos, IconProduct, IconProduccion, IconUsuarios } from "../../components/utils/icons";
import UserMenu from "../../components/utils/UserMenu"

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: true,
                headerRight: () => <UserMenu />,
                headerTintColor: "#492C27",
                headerTitleStyle: {
                    fontWeight: "700"
                },
                headerStyle: {
                    backgroundColor: "#FFFFFF"
                }
            }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Inicio",
                    tabBarIcon: () => (
                        <IconHome />
                    )
                }}
            />
            <Tabs.Screen
                name="insumos"
                options={{
                    title: "Insumos",
                    tabBarIcon: () => (
                        <IconInsumos />
                    )
                }}
            />
            <Tabs.Screen
                name="productos"
                options={{
                    title: "Productos",
                    tabBarIcon: () => (
                        <IconProduct />
                    )
                }}
            />
            <Tabs.Screen
                name="produccion"
                options={{
                    title: "Producción",
                    tabBarIcon: () => (
                        <IconProduccion />
                    )
                }}
            />
            <Tabs.Screen
                name="usuarios"
                options={{
                    title: "Usuarios",
                    tabBarIcon: () => (
                        <IconUsuarios />
                    )
                }}
            />
        </Tabs>
    )
}
