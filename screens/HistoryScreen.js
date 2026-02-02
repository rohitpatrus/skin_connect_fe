// HistoryScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";

export default function HistoryScreen({ navigation }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch history (dummy for now)
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const dummyData = [
          { id: 1, date: "2026-01-25", disease: "Eczema", accuracy: "92%" },
          { id: 2, date: "2026-01-27", disease: "Psoriasis", accuracy: "89%" },
          { id: 3, date: "2026-01-30", disease: "Acne", accuracy: "95%" },
        ];
        setHistory(dummyData);
      } catch (error) {
        console.log("Error fetching history", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* ===== BACK BUTTON + HEADER ===== */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.header}>Patient History</Text>

          {/* Empty placeholder for alignment */}
          <View style={{ width: 44 }} />
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#3b2f2a" style={{ marginTop: 50 }} />
        ) : history.length === 0 ? (
          <Text style={styles.noHistoryText}>No scan history available.</Text>
        ) : (
          history.map((item) => (
            <View key={item.id} style={styles.card}>
              <MaterialCommunityIcons name="scan-helper" size={28} color="#8c6a5d" />
              <View style={styles.cardContent}>
                <Text style={styles.diseaseText}>{item.disease}</Text>
                <Text style={styles.dateText}>Date: {item.date}</Text>
                <Text style={styles.accuracyText}>AI Accuracy: {item.accuracy}</Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff4ee" },
  scrollContainer: { padding: 20, paddingTop: 20, paddingBottom: 40 },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    justifyContent: "space-between",
  },

  backButton: {
    backgroundColor: "#8c6a5d",
    padding: 10,
    borderRadius: 12,
    elevation: 3, // shadow android
    shadowColor: "#000", // shadow ios
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  header: {
    fontSize: 18,
    fontWeight: "600",
    color: "#3b2f2a",
    textAlign: "center",
    flex: 1,
  },

  noHistoryText: {
    textAlign: "center",
    marginTop: 50,
    color: "#6a5850",
    fontSize: 16,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#f3d9cc",
    padding: 15,
    borderRadius: 16,
    marginBottom: 15,
    alignItems: "center",
  },

  cardContent: { marginLeft: 15 },
  diseaseText: { fontSize: 16, fontWeight: "700", color: "#3b2f2a" },
  dateText: { fontSize: 14, color: "#6a5850", marginTop: 2 },
  accuracyText: { fontSize: 14, color: "#6a5850", marginTop: 2 },
});
