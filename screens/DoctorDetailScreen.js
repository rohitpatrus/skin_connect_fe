import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Linking,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient"; // expo install expo-linear-gradient

export default function DoctorDetailScreen({ route }) {
  const { doctor } = route.params;
  const navigation = useNavigation();

  const callDoctor = () => {
    if (doctor.contact) {
      Linking.openURL(`tel:${doctor.contact.trim()}`);
    }
  };

  const emailDoctor = () => {
    if (doctor.email) {
      Linking.openURL(`mailto:${doctor.email}`);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      {/* 🔹 Header with Gradient & Back Button */}
      <LinearGradient
        colors={["#ffe6d5", "#fff8f0"]}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Doctor Detail</Text>
      </LinearGradient>

      {/* 🔹 Portrait */}
      <View style={styles.portraitContainer}>
        <Image source={{ uri: doctor.image }} style={styles.portrait} />
      </View>

      {/* 🔹 Basic Info */}
      <View style={styles.infoCard}>
        <Text style={styles.name}>{doctor.doctor_name}</Text>
        <Text style={styles.specialty}>{doctor.specialization}</Text>
        <Text style={styles.hospital}>{doctor.hospital_or_clinic_name_address}</Text>
        <Text style={styles.timing}>🕒 {doctor.timing}</Text>
      </View>

      {/* 🔹 Contact Info */}
      <View style={styles.contactCard}>
        <TouchableOpacity style={styles.contactBtn} onPress={callDoctor}>
          <Text style={styles.contactText}>📞 {doctor.contact}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactBtn} onPress={emailDoctor}>
          <Text style={styles.contactText}>✉️ {doctor.email}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  /* 🔹 Header */
header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
    paddingHorizontal: 15,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,

    marginTop: 20, // ✅ Header ko thoda neeche shift kiya
},
backBtn: {
    padding: 5,
    marginRight: 15,
    backgroundColor: "#c47d59",
    borderRadius: 50,

    marginTop: 1, // ✅ Back button ko bhi thoda neeche shift kiya
},

  backText: { fontSize: 26, color: "#fff", fontWeight: "700" },
  headerTitle: { fontSize: 22, fontWeight: "700", color: "#3a3a3a" },

  portraitContainer: { alignItems: "center", marginVertical: 20 },
  portrait: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: "#c47d59",
  },
  infoCard: {
    backgroundColor: "#fff8f0",
    padding: 20,
    borderRadius: 15,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    marginHorizontal: 15,
    marginBottom: 20,
  },
  name: { fontSize: 22, fontWeight: "700", marginBottom: 5, color: "#3a3a3a" },
  specialty: { fontSize: 16, color: "#555", marginBottom: 5 },
  hospital: { fontSize: 14, color: "#777", marginBottom: 5 },
  timing: { fontSize: 14, color: "#c47d59", fontWeight: "600" },
  contactCard: { marginTop: 10, marginHorizontal: 15 },
  contactBtn: {
    backgroundColor: "#f0f0f0",
    padding: 12,
    borderRadius: 12,
    marginVertical: 5,
    flexDirection: "row",
    alignItems: "center",
  },
  contactText: { color: "#333", fontSize: 14, marginLeft: 5 },
});
