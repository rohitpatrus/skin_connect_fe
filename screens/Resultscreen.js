import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";

export default function ResultScreen({ route, navigation }) {
  // Navigation se report nikaalein (Safe handling)
  const { report = {} } = route.params || {};

  const downloadReport = async () => {
    try {
      const htmlContent = `
        <html>
          <head>
            <title>Skin Analysis Report</title>
            <style>
              body { font-family: Arial; padding: 20px; }
              h1 { color: #3b7a57; text-align: center; }
              h2 { color: #6a5850; margin-top: 20px; }
              p { font-size: 14px; line-height: 1.4; }
            </style>
          </head>
          <body>
            <h1>Skin Analysis Report</h1>
            <h2>Disease:</h2><p>${report.disease || 'N/A'}</p>
            <h2>Confidence:</h2><p>${report.confidence || 'N/A'}</p>
            <h2>Description:</h2><p>${report.description || 'N/A'}</p>
            <h2>Symptoms:</h2><p>${report.symptoms || 'N/A'}</p>
            <h2>Causes:</h2><p>${report.causes || 'N/A'}</p>
            <h2>Treatment:</h2><p>${report.treatment || 'N/A'}</p>
            <p><i>*AI generated report. Consult a doctor for medical advice.</i></p>
          </body>
        </html>
      `;

      const { uri } = await Print.printToFileAsync({ html: htmlContent });
      await Sharing.shareAsync(uri, { mimeType: "application/pdf", dialogTitle: "Share your report" });
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Report download failed");
    }
  };

  const renderCard = (title, value) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      {/* Small letters check: report.disease, report.confidence, etc. */}
      <Text style={styles.cardValue}>{value || "No data available"}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Skin Analysis Result</Text>

        {/* FLASK KEYS: disease, confidence, description, symptoms, causes, treatment */}
        {renderCard("Disease", report.disease)}
        {renderCard("Confidence", report.confidence)}
        {renderCard("Description", report.description)}
        {renderCard("Symptoms", report.symptoms)}
        {renderCard("Causes", report.causes)}
        {renderCard("Treatment", report.treatment)}

        <Text style={styles.disclaimer}>
          *AI generated report. Consult a doctor for medical advice.
        </Text>

        <View style={styles.btnContainer}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={20} color="#fff" />
            <Text style={styles.btnText}> Back</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.downloadBtn} onPress={downloadReport}>
            <Ionicons name="download-outline" size={20} color="#fff" />
            <Text style={styles.btnText}> Download</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fef7f0" },
  container: { padding: 20, paddingBottom: 50 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center", color: "#3b7a57" },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: { fontSize: 16, fontWeight: "700", color: "#6a5850", marginBottom: 5 },
  cardValue: { fontSize: 15, color: "#333" },
  disclaimer: { fontSize: 12, color: "#777", marginTop: 20, fontStyle: "italic", textAlign: "center" },
  btnContainer: { flexDirection: "row", justifyContent: "space-around", marginTop: 30 },
  backBtn: { flexDirection: "row", backgroundColor: "#6a5850", padding: 12, borderRadius: 10, alignItems: "center" },
  downloadBtn: { flexDirection: "row", backgroundColor: "#3b7a57", padding: 12, borderRadius: 10, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "600" },
});