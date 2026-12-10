import { Stack } from "expo-router";
import { AuthProvider, AuthSession } from "../context/AuthProvider";

export default function Layout() {
    return (
        <AuthProvider>
            <NavigateUser />
        </AuthProvider>
    )
}

export function NavigateUser() {

    const { isSession, isLoading } = AuthSession();

    return (
        <Stack>
            <Stack.Protected guard={!isLoading && !!isSession}>
                <Stack.Screen
                    name="(tabs)"
                    options={{ headerShown: false }}
                />
            </Stack.Protected>

            <Stack.Protected guard={!isLoading && !isSession}>
                <Stack.Screen
                    name="login"
                    options={{ headerShown: false }}
                />
            </Stack.Protected>
        </Stack>
    );
}
