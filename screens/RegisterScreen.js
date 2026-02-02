// 🔥 Firebase imports
import {
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
} from "firebase/auth";
import { auth, db } from "./firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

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
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Ionicons } from "@expo/vector-icons";

export default function RegisterScreen({ navigation }) {
  const [fullName, setFullName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [countryCode, setCountryCode] = useState("+92");
  const [contact, setContact] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔐 Strong password validation
  const validatePassword = (pwd) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(pwd);
  };

  const isFormValid =
    fullName.trim() &&
    firstName.trim() &&
    email.trim() &&
    validatePassword(password) &&
    contact.length >= 10;

  const onRegister = async () => {
    if (!isFormValid) {
      Alert.alert("Invalid Form", "Please fill all fields correctly.");
      return;
    }

    try {
      setLoading(true);

      // 1️⃣ Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const user = userCredential.user;

      // 2️⃣ Update Auth Profile
      await updateProfile(user, {
        displayName: fullName.trim(),
      });

      // 3️⃣ Store user in Firestore (PERMANENT)
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        full_name: fullName.trim(),
        first_name: firstName.trim(),
        email: email.trim().toLowerCase(),
        contact_number: countryCode + contact,
        role: "patient",
        emailVerified: user.emailVerified,
        createdAt: serverTimestamp(),
      });

      // 4️⃣ Email Verification
      await sendEmailVerification(user);

      Alert.alert(
        "Registration Successful",
        "Please verify your email before login.",
        [{ text: "Go to Login", onPress: () => navigation.replace("Login") }]
      );
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        Alert.alert("Error", "This email is already registered.");
      } else if (error.code === "auth/weak-password") {
        Alert.alert("Error", "Password is too weak.");
      } else {
        Alert.alert("Error", error.message);
      }
    } finally {
      setLoading(false);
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
        >
          <Text style={styles.title}>Create Your Account</Text>
          <Text style={styles.subtitle}>Join SkinConnect Today!</Text>

          {/* Full Name */}
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter full name"
            style={styles.input}
          />

          {/* First Name */}
          <Text style={styles.label}>First Name</Text>
          <TextInput
            value={firstName}
            onChangeText={setFirstName}
            placeholder="Enter first name"
            style={styles.input}
          />

          {/* Email */}
          <Text style={styles.label}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="example@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />

          {/* Password */}
          <Text style={styles.label}>Password</Text>
          <Text style={styles.passwordHint}>
            Must include uppercase, lowercase, number & special character
          </Text>

          <View style={styles.passwordBox}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter strong password"
              secureTextEntry={!showPassword}
              style={[styles.input, { flex: 1, marginTop: 0 }]}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? "eye-off" : "eye"}
                size={22}
                color="#4e4440"
              />
            </TouchableOpacity>
          </View>

          {/* Contact */}
          <Text style={styles.label}>Contact Number</Text>
          <View style={styles.contactRow}>
            <View style={styles.countryBox}>
              <Picker
                selectedValue={countryCode}
                onValueChange={setCountryCode}
                style={styles.picker}
              >
                <Picker.Item label="🇵🇰 +92" value="+92" />
                <Picker.Item label="🇮🇳 +91" value="+91" />
                <Picker.Item label="🇺🇸 +1" value="+1" />
                <Picker.Item label="🇨🇦 +1" value="+1" />
              </Picker>
            </View>

            <TextInput
              value={contact}
              onChangeText={setContact}
              placeholder="3001234567"
              keyboardType="phone-pad"
              maxLength={11}
              style={[styles.input, { flex: 1, marginTop: 0 }]}
            />
          </View>

          {/* Register Button */}
          <TouchableOpacity
            style={[
              styles.registerBtn,
              { opacity: isFormValid ? 1 : 0.6 },
            ]}
            onPress={onRegister}
            disabled={!isFormValid || loading}
          >
            <Text style={styles.registerText}>
              {loading ? "Please wait..." : "Register"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("Login")}>
            <Text style={styles.link}>Already have an account? Login</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// 🎨 Styles (UNCHANGED)
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f3f0f2" },
  container: { padding: 22 },

  title: { fontSize: 26, fontWeight: "700", color: "#262233", marginTop: 12 },
  subtitle: { color: "#7b6f6a", marginTop: 6, marginBottom: 16 },

  label: { color: "#4e4440", marginTop: 12 },

  passwordHint: {
    fontSize: 12,
    color: "#6b5e5a",
    marginTop: 4,
  },

  input: {
    backgroundColor: "#f1dbd4",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    color: "#2b2324",
    marginTop: 6,
  },

  passwordBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1dbd4",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginTop: 6,
  },

  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  countryBox: {
    backgroundColor: "#f1dbd4",
    borderRadius: 10,
    marginRight: 8,
  },

  picker: {
    height: 48,
    width: 120,
    color: "#2b2324",
  },

  registerBtn: {
    backgroundColor: "#cdb49f",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 24,
    alignItems: "center",
  },

  registerText: { color: "#3b2f2a", fontWeight: "700" },

  link: {
    color: "#4a9ea8",
    fontWeight: "500",
    textAlign: "center",
    marginTop: 14,
  },
});
