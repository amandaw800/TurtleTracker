import { useAuth } from "@/context/authContext";
import { styles } from "@/stylesheets/login.styles";
import { colors } from "@/theme/theme";
import { ComponentRef, useRef, useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginPage() {
    const { signIn } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);

    const canSubmit = email.trim() !== "" && password !== "";

    function submit() {
        if (canSubmit) {
            signIn(email);
        }
    }

    return (
        <SafeAreaView style={styles.screen}>
            <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === "ios" ? "padding" : undefined}>
                <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                    <View style={styles.brand}>
                        <Text style={styles.title}>Turtle Tracker</Text>
                    </View>

                    <View style={styles.form}>
                        <View style={styles.field}>
                            <Text style={styles.label}>Email</Text>
                            <TextInput
                                style={styles.input}
                                value={email}
                                onChangeText={setEmail}
                                placeholder="you@example.com"
                                placeholderTextColor={colors.textFaint}
                                autoCapitalize="none"
                                autoComplete="email"
                                keyboardType="email-address"
                                returnKeyType="next"
                                onSubmitEditing={() => passwordRef.current?.focus()}
                            />
                        </View>

                        <View style={styles.field}>
                            <Text style={styles.label}>Password</Text>
                            <TextInput
                                ref={passwordRef}
                                style={styles.input}
                                value={password}
                                onChangeText={setPassword}
                                placeholder="Password"
                                placeholderTextColor={colors.textFaint}
                                secureTextEntry
                                autoComplete="password"
                                returnKeyType="go"
                                onSubmitEditing={submit}
                            />
                        </View>

                        <Pressable
                            style={({ pressed }) => [
                                styles.button,
                                !canSubmit && styles.buttonDisabled,
                                pressed && canSubmit && styles.buttonPressed,
                            ]}
                            onPress={submit}
                            disabled={!canSubmit}
                        >
                            <Text style={[styles.buttonText, !canSubmit && styles.buttonTextDisabled]}>Sign in</Text>
                        </Pressable>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
