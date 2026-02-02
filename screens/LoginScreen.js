// Firebase imports
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";

import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import patientIcon from "../assets/patient.png";
import adminIcon from "../assets/admin.png";

export default function LoginScreen({ navigation }) {
  const [role, setRole] = useState("Patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const onSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Login Error", "Please enter both email and password.");
      return;
    }

    // ================= ADMIN LOGIN =================
    if (role === "Admin") {
      const adminEmail = "admin@gmail.com";
      const adminPassword = "Admin@123";

      if (email === adminEmail && password === adminPassword) {
        Alert.alert("Success", "Welcome back Admin!");
        navigation.replace("AdminHome");
        return;
      } else {
        Alert.alert("Login Error", "Invalid Admin credentials.");
        return;
      }
    }

    // ================= PATIENT LOGIN =================
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      Alert.alert(
        "Success",
        `Welcome back ${user.displayName || user.email}`
      );

      navigation.replace("Home");
    } catch (error) {
      const code = error.code;

      if (code === "auth/user-not-found") {
        Alert.alert("Login Error", "No user found with this email.");
      } else if (code === "auth/wrong-password") {
        Alert.alert("Login Error", "Incorrect password.");
      } else if (code === "auth/invalid-email") {
        Alert.alert("Login Error", "Invalid email address.");
      } else {
        Alert.alert("Login Error", error.message);
      }
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.welcome}>Welcome Back!</Text>
          <Text style={styles.title}>Login to Your Account</Text>
          <Text style={styles.subtitle}>
            Please choose your role to proceed.
          </Text>

          {/* Role Buttons */}
          <View style={styles.roleRow}>
            <TouchableOpacity
              style={[
                styles.roleButton,
                role === "Patient" && styles.roleSelected,
              ]}
              onPress={() => setRole("Patient")}
            >
              <Image source={patientIcon} style={styles.roleIcon} />
              <Text
                style={[
                  styles.roleText,
                  role === "Patient" && styles.roleTextSelected,
                ]}
              >
                Patient
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.roleButton,
                role === "Admin" && styles.roleSelected,
              ]}
              onPress={() => setRole("Admin")}
            >
              <Image source={adminIcon} style={styles.roleIcon} />
              <Text
                style={[
                  styles.roleText,
                  role === "Admin" && styles.roleTextSelected,
                ]}
              >
                Admin
              </Text>
            </TouchableOpacity>
          </View>

          {/* Login Fields */}
          <Text style={styles.sectionTitle}>Login Details</Text>
          <Text style={styles.small}>
            Enter your credentials to continue.
          </Text>

          <Text style={styles.fieldLabel}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="your.email@example.com"
            placeholderTextColor="#bfaea6"
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.fieldLabel}>Password</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor="#bfaea6"
              style={[styles.input, { flex: 1 }]}
              secureTextEntry={!showPassword}
            />

            {/* 👁 Eye Icon */}
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.showHideButton}
            >
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={22}
                color="#4a9ea8"
              />
            </TouchableOpacity>
          </View>

          {/* Links */}
          <View style={styles.rowLinks}>
            <TouchableOpacity
              onPress={() => navigation.navigate("ForgotPassword")}
            >
              <Text style={styles.link}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate("Register")}>
              <Text style={styles.link}>Register?</Text>
            </TouchableOpacity>
          </View>

          {/* Sign In Button */}
          <TouchableOpacity style={styles.signIn} onPress={onSignIn}>
            <Text style={styles.signInText}>Sign In</Text>
          </TouchableOpacity>

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f3f0f2" },
  container: { padding: 22, paddingBottom: 40, flexGrow: 1 },

  welcome: { textAlign: "center", color: "#333", marginTop: 10, fontSize: 14 },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginTop: 12,
    color: "#262233",
    textAlign: "center",
  },
  subtitle: {
    color: "#7b6f6a",
    marginTop: 6,
    marginBottom: 16,
    textAlign: "center",
  },

  roleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },
  roleButton: {
    flex: 0.48,
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e7dfda",
  },
  roleSelected: { backgroundColor: "#ead3c7", borderColor: "#e0c2b3" },
  roleIcon: { width: 50, height: 50, marginBottom: 10, resizeMode: "contain" },
  roleText: { color: "#b89f95" },
  roleTextSelected: { color: "#6a5850", fontWeight: "600" },

  sectionTitle: {
    marginTop: 22,
    fontSize: 18,
    fontWeight: "600",
    color: "#2d2326",
  },
  small: { color: "#8b7f79", marginTop: 6, marginBottom: 10 },
  fieldLabel: { marginTop: 12, color: "#4e4440" },

  input: {
    marginTop: 6,
    backgroundColor: "#f1dbd4",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    color: "#2b2324",
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  showHideButton: {
    position: "absolute",
    right: 15,
  },

  rowLinks: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  link: { color: "#4a9ea8", fontWeight: "500" },

  signIn: {
    marginTop: 18,
    backgroundColor: "#cdb49f",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  signInText: { color: "#3b2f2a", fontWeight: "700" },
});
