import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { Ionicons } from "@expo/vector-icons";

import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

export default function DoctorsScreen({ navigation }) {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const ref = collection(db, "User", "Doctor_id", "doctors");
      const snapshot = await getDocs(ref);

      const list = snapshot.docs.map((doc, index) => {
        const data = doc.data();
        const gender = detectGender(data.doctor_name);

        // Random portrait number 1–99
        const imgNum = ((index + 7) % 99) + 1;

        const image =
          gender === "female"
            ? `https://randomuser.me/api/portraits/women/${imgNum}.jpg`
            : `https://randomuser.me/api/portraits/men/${imgNum}.jpg`;

        return {
          id: doc.id,
          ...data,
          image,
        };
      });

      setDoctors(list);
    } catch (error) {
      console.log("Fetch error:", error);
    }
  };

  // 🔥 Detect gender based on first name
  const detectGender = (name) => {
    const femaleNames = [
      "Ayesha","Sadia","Sabeika","Shaheen","Farina",
      "Tayyaba","Syeda","Najia","Tania","Zara","Sheeza",
      "Sumera","Mahwish","Samina","Maria","Faryal","Humaira",
      "Sadaf","Shaiqa"
    ];
    const firstName = name.split(" ")[1]; // Dr. Name -> get Name
    if (femaleNames.includes(firstName)) return "female";
    return "male";
  };

  const mapDoctors = doctors.filter(
    (doc) => doc.lat !== undefined && doc.lng !== undefined
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Nearby Doctors</Text>

      <ScrollView contentContainerStyle={{ paddingBottom: 180 }}>
        {/* 🔥 MAP */}
        <View style={styles.mapCard}>
          <Text style={styles.sectionTitle}>Doctor Locations</Text>
          <View style={{ borderRadius: 15, overflow: "hidden" }}>
            <MapView
              style={styles.map}
              initialRegion={{
                latitude: mapDoctors[0]?.lat || 24.8607,
                longitude: mapDoctors[0]?.lng || 67.0011,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
            >
              {mapDoctors.map((doc) => (
                <Marker
                  key={doc.id}
                  coordinate={{
                    latitude: Number(doc.lat),
                    longitude: Number(doc.lng),
                  }}
                  title={doc.doctor_name || "No Name"}
                  description={doc.specialization || ""}
                  onCalloutPress={() =>
                    navigation.navigate("DoctorDetail", { doctor: doc })
                  }
                />
              ))}
            </MapView>
          </View>
        </View>

        {/* 🔥 DOCTORS LIST */}
        {doctors.map((doc) => (
          <View key={doc.id} style={styles.doctorCard}>
            <Image source={{ uri: doc.image }} style={styles.docImage} />

            <View style={{ flex: 1 }}>
              <Text style={styles.docName}>{doc.doctor_name}</Text>
              <Text style={styles.specialty}>{doc.specialization}</Text>
              <Text style={styles.stars}>
                {"⭐".repeat(Number(doc.rating) || 0)}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.selectBtn}
              onPress={() =>
                navigation.navigate("DoctorDetail", { doctor: doc })
              }
            >
              <Text style={styles.selectText}>Select</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {/* 🔥 BOTTOM NAV */}
      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => navigation.navigate("Home")}>
          <Ionicons name="home-outline" size={24} color="#777" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("History")}>
          <Ionicons name="time-outline" size={24} color="#777" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="medkit" size={26} color="#c47d59" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
          <Ionicons name="settings-outline" size={24} color="#777" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { fontSize: 20, textAlign: "center", paddingVertical: 15, fontWeight: "600" },
  mapCard: { backgroundColor: "#fff", margin: 15, borderRadius: 15, padding: 10, elevation: 4 },
  map: { width: "100%", height: 200 },
  sectionTitle: { fontSize: 16, fontWeight: "600", marginBottom: 10 },
  doctorCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 12,
    borderRadius: 15,
    elevation: 3,
  },
  docImage: { width: 55, height: 55, borderRadius: 40, marginRight: 10 },
  docName: { fontSize: 16, fontWeight: "700" },
  specialty: { fontSize: 13, color: "#777" },
  stars: { marginTop: 4, color: "#f5b300" },
  selectBtn: { borderWidth: 1, borderColor: "#c47d59", paddingVertical: 6, paddingHorizontal: 14, borderRadius: 10 },
  selectText: { color: "#c47d59", fontWeight: "600" },
  bottomNav: {
    position: "absolute",
    bottom: 25,
    left: 0,
    right: 0,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#ffffffee",
    marginHorizontal: 20,
    borderRadius: 20,
    elevation: 10,
  },
});


