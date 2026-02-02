import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Linking,
  StatusBar,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function AboutAppScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      {/* HEADER */}
      <View style={styles.headerBox}>
        <View style={styles.headerContent}>
          {/* Icon placeholder */}
          <View style={styles.iconPlaceholder}>
            <Ionicons name="information-circle-outline" size={28} color="#fff" />
          </View>
          <Text style={styles.header}>About Skin Connect</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* SUBTITLE */}
        <View style={styles.subtitleContainer}>
          <Text style={styles.subtitle}>
            Your trusted partner for comprehensive skin health analysis and care.
          </Text>
        </View>

        {/* APPLICATION DETAILS CARD */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Application Details</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Version</Text>
            <Text style={styles.value}>1.2.0</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Build Number</Text>
            <Text style={styles.value}>20240729.1</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Last Updated</Text>
            <Text style={styles.value}>July 29, 2024</Text>
          </View>
        </View>

        {/* DEVELOPER INFO CARD */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Developer</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Company</Text>
            <Text style={styles.value}>Skin Connect Labs</Text>
          </View>

          {/* Website */}
          <TouchableOpacity
            style={styles.row}
            onPress={() => Linking.openURL("https://www.skinconnect.com")}
          >
            <Text style={styles.label}>Website</Text>
            <Text style={[styles.value, styles.link]}>
              www.skinconnect.com  ›
            </Text>
          </TouchableOpacity>

          {/* Email */}
          <TouchableOpacity
            style={styles.row}
            onPress={() => Linking.openURL("mailto:support@skinconnect.com")}
          >
            <Text style={[styles.label]}>Email</Text>
            <Text style={[styles.value, styles.link]}>
              support@skinconnect.com  ›
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },

  headerBox: {
    backgroundColor: "#FFD9CC",
    paddingVertical: 18,
    paddingHorizontal: 20,
  },

  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  iconPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FF7F50",
    justifyContent: "center",
    alignItems: "center",
  },

  header: {
    fontSize: 18,
    fontWeight: "700",
    color: "#5A4A44",
  },

  container: {
    padding: 20,
    paddingBottom: 60,
  },

  subtitleContainer: {
    alignItems: "center",
    marginBottom: 25,
  },

  subtitle: {
    textAlign: "center",
    fontSize: 14,
    color: "#6A5850",
    width: "85%",
  },

  card: {
    backgroundColor: "#FFE9E1",
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#5A4A44",
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },

  label: {
    fontSize: 14,
    color: "#6A5850",
    fontWeight: "500",
  },

  value: {
    fontSize: 14,
    color: "#3b2f2a",
    fontWeight: "600",
  },

  link: {
    color: "#007AFF",
    textDecorationLine: "underline",
  },
});
