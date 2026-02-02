import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Switch,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

// 🔥 Firebase
import { signOut } from "firebase/auth";
import { auth } from "./firebase"; 
// ⚠️ agar firebase.js root me hai to: "../firebase"

export default function SettingsScreen({ navigation }) {
  const [notifications, setNotifications] = useState(true);

  // ================= LOGOUT =================
  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            try {
              await signOut(auth);

              // 🔒 Clear navigation stack
              navigation.reset({
                index: 0,
                routes: [{ name: "Login" }],
              });

            } catch (error) {
              Alert.alert("Error", error.message);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.header}>Settings</Text>

      <View style={styles.container}>

        {/* === ACCOUNT === */}
        <Text style={styles.sectionTitle}>Account</Text>

        <View style={styles.card}>

          {/* Profile */}
          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate("Profile")}
          >
            <View style={styles.rowLeft}>
              <Ionicons name="person-outline" size={20} color="#6A5850" />
              <Text style={styles.rowText}>Profile</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#6A5850" />
          </TouchableOpacity>

          {/* Notifications */}
          <View style={[styles.row, styles.lastRow]}>
            <View style={styles.rowLeft}>
              <Ionicons
                name="notifications-outline"
                size={20}
                color="#6A5850"
              />
              <Text style={styles.rowText}>Notifications</Text>
            </View>

            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: "#CFCFCF", true: "#FFCEBF" }}
              thumbColor={notifications ? "#6A5850" : "#AFAFAF"}
            />
          </View>
        </View>

        {/* === APP PREFERENCES === */}
        <Text style={styles.sectionTitle}>App Preferences</Text>

        <View style={styles.card}>
          <TouchableOpacity
            style={[styles.row, styles.lastRow]}
            onPress={() => navigation.navigate("AboutApp")}
          >
            <View style={styles.rowLeft}>
              <Ionicons
                name="information-circle-outline"
                size={20}
                color="#6A5850"
              />
              <Text style={styles.rowText}>About App</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#6A5850" />
          </TouchableOpacity>
        </View>

        {/* === LOGOUT === */}
        <Text style={styles.sectionTitle}>Session</Text>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFD9CC",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 15,
    color: "#5A4A44",
  },

  container: {
    flex: 1,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#5A4A44",
    marginTop: 20,
    marginBottom: 8,
  },

  card: {
    backgroundColor: "#FFE9E1",
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F4CFC2",
  },

  lastRow: {
    borderBottomWidth: 0,
  },

  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  rowText: {
    fontSize: 15,
    color: "#6A5850",
    fontWeight: "500",
  },

  logoutBtn: {
    backgroundColor: "#D9534F",
    paddingVertical: 16,
    borderRadius: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    marginTop: 10,
  },

  logoutText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
});
