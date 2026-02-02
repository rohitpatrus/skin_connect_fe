import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import axios from "axios";

const { width } = Dimensions.get("window");

const API_URL = "http://192.168.0.102:5000/predict";

const months = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec"
];

export default function HomeScreen({ navigation }) {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  const pickImageOption = () => {
    Alert.alert("Select Image", "Choose an option", [
      { text: "Camera", onPress: openCamera },
      { text: "Gallery", onPress: openGallery },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  const openCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission Required", "Camera access needed");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      quality: 1,
      allowsEditing: true,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const openGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      quality: 1,
      allowsEditing: true,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const uploadImage = async () => {
    if (!image) {
      Alert.alert("No Image", "Please select image first");
      return;
    }

    const formData = new FormData();
    formData.append("image", {
      uri: image,
      name: "skin.jpg",
      type: "image/jpeg",
    });

    try {
      setLoading(true);
      const response = await axios.post(API_URL, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 30000,
      });

      navigation.navigate("ResultScreen", { report: response.data });
    } catch (error) {
      Alert.alert("Connection Error", "Unable to connect with server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>

        {/* HOME TITLE */}
        <Text style={styles.header}>Home</Text>

        {/* WELCOME */}
        <View style={styles.welcomeBox}>
          <Text style={styles.welcomeText}>Welcome Back 👋</Text>
          <Text style={styles.welcomeSub}>
            Upload a skin image to get AI-based disease analysis
          </Text>
        </View>

        {/* UPLOAD */}
        <Text style={styles.title}>Upload Skin Image</Text>

        <TouchableOpacity style={styles.uploadBox} onPress={pickImageOption}>
          {image ? (
            <Image source={{ uri: image }} style={styles.previewImage} />
          ) : (
            <View style={styles.placeholderContent}>
              <Ionicons name="camera-outline" size={50} color="#b89f95" />
              <Text style={styles.uploadText}>Capture or Select Skin Photo</Text>
              <Text style={styles.subText}>Clear image improves AI diagnosis</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.uploadBtn} onPress={uploadImage}>
          {loading ? (
            <ActivityIndicator color="#3b2f2a" />
          ) : (
            <View style={styles.btnContent}>
              <Ionicons name="cloud-upload-outline" size={22} color="#6a5850" />
              <Text style={styles.btnText}> Tap to Analyze</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* 🗓️ MEDICAL CALENDAR */}
        <View style={styles.calendarSection}>
          <Text style={styles.sectionTitle}>Medical Calendar</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {months.map((month, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.monthCard,
                  selectedMonth === index && styles.activeMonth,
                ]}
                onPress={() => setSelectedMonth(index)}
              >
                <Text
                  style={[
                    styles.monthText,
                    selectedMonth === index && styles.activeMonthText,
                  ]}
                >
                  {month}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Upcoming Reminder */}
          <View style={styles.reminderCard}>
            <MaterialCommunityIcons name="calendar-heart" size={28} color="#8c6a5d" />
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.reminderTitle}>Upcoming Check</Text>
              <Text style={styles.reminderSub}>
                Skin follow-up recommended this month
              </Text>
            </View>
          </View>
        </View>

      </ScrollView>

      {/* BOTTOM TAB */}
      <View style={styles.bottomTab}>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="home" size={24} color="#b89f95" />
          <Text style={[styles.tabText, { color: "#b89f95" }]}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate("History")}>
          <Ionicons name="time-outline" size={24} color="#a1a1a1" />
          <Text style={styles.tabText}>History</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate("Doctors")}>
          <Ionicons name="location-outline" size={24} color="#a1a1a1" />
          <Text style={styles.tabText}>Doctors</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate("Settings")}>
          <Ionicons name="settings-outline" size={24} color="#a1a1a1" />
          <Text style={styles.tabText}>Settings</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff4ee" },
  scrollContainer: { padding: 20, paddingTop: 40, paddingBottom: 140 },

  header: { textAlign: "center", fontSize: 18, fontWeight: "600", marginBottom: 15 },

  welcomeBox: {
    backgroundColor: "#f3d9cc",
    padding: 18,
    borderRadius: 16,
    marginBottom: 25,
  },

  welcomeText: { fontSize: 20, fontWeight: "700" },
  welcomeSub: { fontSize: 14, marginTop: 6 },

  title: { fontSize: 22, fontWeight: "700", marginBottom: 20 },

  uploadBox: {
    backgroundColor: "rgba(243,217,204,0.6)",
    borderRadius: 20,
    height: 250,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderStyle: "dashed",
  },

  previewImage: { width: "100%", height: "100%" },

  placeholderContent: { alignItems: "center" },
  uploadText: { fontSize: 16, marginTop: 12, fontWeight: "600" },
  subText: { fontSize: 13, marginTop: 8 },

  uploadBtn: {
    backgroundColor: "#d5bfb0",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  btnContent: { flexDirection: "row", alignItems: "center" },
  btnText: { fontWeight: "700", fontSize: 16 },

  calendarSection: { marginTop: 35 },

  sectionTitle: { fontSize: 18, fontWeight: "700", marginBottom: 12 },

  monthCard: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 14,
    backgroundColor: "#f3d9cc",
    marginRight: 10,
  },

  activeMonth: { backgroundColor: "#6a5850" },
  monthText: { fontWeight: "600" },
  activeMonthText: { color: "#fff" },

  reminderCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginTop: 20,
    elevation: 2,
  },

  reminderTitle: { fontSize: 16, fontWeight: "700" },
  reminderSub: { fontSize: 13, marginTop: 4 },

  bottomTab: {
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  height: 80,
  flexDirection: "row",
  justifyContent: "space-around",
  alignItems: "center",
  backgroundColor: "#fff",
  paddingBottom: 12,

  // 🔥 REMOVE HARD BORDER
  borderTopWidth: 0,

  // ✨ Soft shadow (Android)
  elevation: 10,

  // ✨ Soft shadow (iOS)
  shadowColor: "#000",
  shadowOffset: { width: 0, height: -3 },
  shadowOpacity: 0.08,
  shadowRadius: 6,
},


  tabItem: { alignItems: "center", width: width / 4 },
  tabText: { fontSize: 12, marginTop: 4 },
});
