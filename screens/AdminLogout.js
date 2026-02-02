import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function AdminLogout({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>

      {/* ===== HEADER ===== */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
  <Ionicons name="arrow-back" size={22} color="#333" />
</TouchableOpacity>

        <Text style={styles.headerTitle}>Admin Profile</Text>
        <View style={{ width: 22 }} />
      </View>

      {/* ===== PROFILE CARD ===== */}
      <View style={styles.profileCard}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=12" }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Admin User</Text>
        <Text style={styles.email}>admin@gmail.com</Text>
        <Text style={styles.role}>System Administrator</Text>
      </View>

      {/* ===== SETTINGS ===== */}
      <View style={styles.settingsCard}>
        <SettingRow icon="person-outline" text="Edit Profile" />
        <SettingRow icon="lock-closed-outline" text="Change Password" />
        <SettingRow icon="notifications-outline" text="Notifications" />
        <SettingRow icon="help-circle-outline" text="Help & Support" />
      </View>

      {/* ===== LOGOUT BUTTON ===== */}
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => navigation.replace("Login")} // UI only
      >
        <Ionicons name="log-out-outline" size={20} color="#fff" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

/* ===== SMALL COMPONENT ===== */

const SettingRow = ({ icon, text }) => (
  <View style={styles.settingRow}>
    <Ionicons name={icon} size={20} color="#555" />
    <Text style={styles.settingText}>{text}</Text>
    <Ionicons name="chevron-forward" size={18} color="#aaa" />
  </View>
);

/* ===== STYLES ===== */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFE6DB",
    padding: 18,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#222",
  },

  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingVertical: 22,
    alignItems: "center",
    marginTop: 25,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
  },

  email: {
    fontSize: 13,
    color: "#777",
    marginTop: 4,
  },

  role: {
    fontSize: 12,
    color: "#A17F6A",
    marginTop: 6,
  },

  settingsCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginTop: 25,
    paddingHorizontal: 14,
  },

  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f1f1",
  },

  settingText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    color: "#444",
  },

  logoutBtn: {
    flexDirection: "row",
    backgroundColor: "#C0392B",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 8,
  },
});
