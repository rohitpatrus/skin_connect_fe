import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function AdminHome({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>

      {/* ===== HEADER ===== */}
      <View style={styles.header}>
        <View>
          <Text style={styles.system}>System</Text>
          <Text style={styles.subtitle}>Admin Dashboard</Text>
        </View>
        <Ionicons name="notifications-outline" size={22} color="#333" />
      </View>

      {/* ===== STATISTICS ===== */}
      <Text style={styles.sectionTitle}>Statistics</Text>

      <View style={styles.cardRow}>
        <View style={styles.statCard}>
          <Text style={styles.cardLabel}>Last Week Patients</Text>
          <Text style={styles.cardValue}>70</Text>
          <Text style={styles.up}>↑ 48%</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.cardLabel}>This Week Patients</Text>
          <Text style={styles.cardValue}>37</Text>
          <Text style={styles.down}>↓ 8%</Text>
        </View>
      </View>

      {/* ===== DONUT CHART (UI ONLY) ===== */}
      <View style={styles.chartBox}>
        <View style={styles.fakeDonut} />
        <View style={styles.legend}>
          <LegendDot color="#6FCF97" text="Patients" />
          <LegendDot color="#F2C94C" text="Reports Generated" />
          <LegendDot color="#EB5757" text="Active Users" />
        </View>
      </View>

      {/* ===== QUICK ACTIONS ===== */}
      <View style={styles.actions}>
        <Action icon="people-outline" text="Patients" />
        <Action icon="document-text-outline" text="Reports" />
        <Action icon="analytics-outline" text="Analytics" />
      </View>

      {/* ===== BOTTOM TAB ===== */}
      <View style={styles.bottomTab} pointerEvents="box-none">

        <TouchableOpacity>
          <Ionicons name="home" size={24} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons name="people-outline" size={24} color="#999" />
        </TouchableOpacity>

        {/* ✅ SETTINGS → LOGOUT */}
        <TouchableOpacity onPress={() => navigation.navigate("AdminLogout")}>
          <Ionicons name="settings-outline" size={24} color="#999" />
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

/* ===== SMALL COMPONENTS ===== */

const LegendDot = ({ color, text }) => (
  <View style={styles.legendRow}>
    <View style={[styles.dot, { backgroundColor: color }]} />
    <Text style={styles.legendText}>{text}</Text>
  </View>
);

const Action = ({ icon, text }) => (
  <TouchableOpacity style={styles.actionCard}>
    <Ionicons name={icon} size={22} color="#444" />
    <Text style={styles.actionText}>{text}</Text>
  </TouchableOpacity>
);

/* ===== STYLES ===== */

const styles = StyleSheet.create({
  container: {
  flex: 1,
  backgroundColor: "#FFE6DB",
  padding: 18,
  paddingBottom: 70, // ✅ IMPORTANT (bottom tab ke liye space)
  },


  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  system: {
    fontSize: 18,
    fontWeight: "600",
    color: "#222",
  },

  subtitle: {
    fontSize: 12,
    color: "#777",
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginVertical: 18,
  },

  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  statCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
  },

  cardLabel: {
    fontSize: 12,
    color: "#888",
  },

  cardValue: {
    fontSize: 26,
    fontWeight: "700",
    marginVertical: 6,
  },

  up: { color: "#27AE60", fontWeight: "600" },
  down: { color: "#EB5757", fontWeight: "600" },

  chartBox: {
    marginTop: 22,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
  },

  fakeDonut: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 18,
    borderColor: "#6FCF97",
    marginBottom: 15,
  },

  legend: {
    width: "100%",
  },

  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },

  legendText: {
    fontSize: 13,
    color: "#555",
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 22,
  },

  actionCard: {
    width: "30%",
    backgroundColor: "#fff",
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
  },

  actionText: {
    marginTop: 6,
    fontSize: 12,
    color: "#555",
  },

  bottomTab: {
  position: "absolute",
  bottom: 32,          // 🔼 thoda upar
  left: 18,
  right: 18,
  flexDirection: "row",
  justifyContent: "space-around",
  backgroundColor: "#fff",   // ✨ floating effect
  paddingVertical: 14,
  borderRadius: 20,
  elevation: 6,              // Android shadow
  shadowColor: "#000",       // iOS shadow
  shadowOpacity: 0.1,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
},

});
