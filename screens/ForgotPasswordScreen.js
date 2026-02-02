import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "./firebase"; // ⚠️ path check below

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState("");

  const handleReset = async () => {
    if (!email) {
      Alert.alert("Error", "Please enter your registered email");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert(
        "Success",
        "Password reset link sent to your email",
        [{ text: "OK", onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View style={styles.container}>
          <Text style={styles.title}>Forgot Password</Text>
          <Text style={styles.subtitle}>
            Enter your registered email address
          </Text>

          <TextInput
            placeholder="your.email@example.com"
            placeholderTextColor="#bfaea6"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TouchableOpacity style={styles.button} onPress={handleReset}>
            <Text style={styles.buttonText}>Send Reset Link</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.back}>Back to Login</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f3f0f2" },
  container: { flex: 1, justifyContent: "center", padding: 22 },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#262233",
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    color: "#7b6f6a",
    marginVertical: 12,
  },

  input: {
    backgroundColor: "#f1dbd4",
    padding: 14,
    borderRadius: 10,
    color: "#2b2324",
    marginBottom: 18,
  },

  button: {
    backgroundColor: "#cdb49f",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    fontWeight: "700",
    color: "#3b2f2a",
  },

  back: {
    marginTop: 20,
    textAlign: "center",
    color: "#4a9ea8",
    fontWeight: "500",
  },
});
