import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import * as ImagePicker from "expo-image-picker";

import { auth, db } from "./firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export default function ProfileScreen() {
  const user = auth.currentUser;

  const [loading, setLoading] = useState(true); // loader show while fetching data
  const [userData, setUserData] = useState({   // whole profile data store in single object
    fullName: "",
    phone: "",
    email: "",
    gender: "",
    image: null,
  });

  // 🔥 FETCH USER DATA
  const fetchUserData = async () => {
    try {
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();

        setUserData({
          fullName: data.full_name || data.first_name || "",
          phone: data.contact_number || "",
          email: data.email || user.email,
          gender: data.gender || "",
          image: data.image || null,
        });
      }
      setLoading(false);
    } catch (error) {
      console.log("Fetch error:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  // 📸 IMAGE PICKER
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setUserData({ ...userData, image: uri });

      await updateDoc(doc(db, "users", user.uid), {
        image: uri,
      });
    }
  };

  // 💾 SAVE PROFILE
  const saveChanges = async () => {
    try {
      await updateDoc(doc(db, "users", user.uid), {
        full_name: userData.fullName,
        contact_number: userData.phone,
        gender: userData.gender,
      });

      alert("Profile updated ✅");
    } catch (error) {
      console.log("Update error:", error);
      alert("Update failed ❌");
    }
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#6A5850" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.headerBox}>
        <Text style={styles.header}>Patient Profile</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>

          {/* Profile Image */}
          <View style={styles.profileWrapper}>
            <Image
              source={
                userData.image
                  ? { uri: userData.image }
                  : require("../assets/profile-placeholder.png")
              }
              style={styles.profileImage}
            />
            <TouchableOpacity style={styles.cameraBtn} onPress={pickImage}>
              <Ionicons name="camera-outline" size={18} color="#fff" />
            </TouchableOpacity>
          </View>

          <Text style={styles.profileName}>{userData.fullName}</Text>

          {/* Personal Info */}
          <Text style={styles.sectionTitle}>Personal Information</Text>

          <View style={styles.inputBox}>
            <Ionicons name="person-outline" size={18} color="#6A5850" />
            <TextInput
              style={styles.input}
              value={userData.fullName}
              placeholder="Full Name"
              onChangeText={(text) =>
                setUserData({ ...userData, fullName: text })
              }
            />
          </View>

          {/* 🔽 GENDER DROPDOWN */}
          <View style={styles.inputBox}>
            <Ionicons name="male-female-outline" size={18} color="#6A5850" />
            <Picker
              selectedValue={userData.gender}
              style={styles.picker}
              onValueChange={(value) =>
                setUserData({ ...userData, gender: value })
              }
            >
              <Picker.Item label="Select Gender" value="" />
              <Picker.Item label="Male" value="Male" />
              <Picker.Item label="Female" value="Female" />
              <Picker.Item label="Other" value="Other" />
            </Picker>
          </View>

          {/* Contact Info */}
          <Text style={styles.sectionTitle}>Contact Details</Text>

          <View style={styles.inputBox}>
            <Ionicons name="mail-outline" size={18} color="#6A5850" />
            <TextInput
              style={styles.input}
              value={userData.email}
              editable={false}
            />
          </View>

          <View style={styles.inputBox}>
            <Ionicons name="call-outline" size={18} color="#6A5850" />
            <TextInput
              style={styles.input}
              value={userData.phone}
              placeholder="Phone Number"
              keyboardType="phone-pad"
              onChangeText={(text) =>
                setUserData({ ...userData, phone: text })
              }
            />
          </View>

          {/* Save */}
          <TouchableOpacity style={styles.saveBtn} onPress={saveChanges}>
            <Text style={styles.saveText}>Save Changes</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },

  loader: { flex: 1, justifyContent: "center", alignItems: "center" },

  headerBox: {
    backgroundColor: "#FFD9CC",
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#F4CFC2",
  },

  header: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    color: "#5A4A44",
  },

  container: { padding: 20, paddingBottom: 50 },

  profileWrapper: { alignSelf: "center", position: "relative" },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 70,
    backgroundColor: "#eee",
  },

  cameraBtn: {
    position: "absolute",
    bottom: 3,
    right: 3,
    backgroundColor: "#6A5850",
    width: 30,
    height: 30,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  profileName: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    marginVertical: 20,
    color: "#3B2F2A",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#5A4A44",
    marginTop: 15,
    marginBottom: 10,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF7F4",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#F4CFC2",
  },

  input: { marginLeft: 10, fontSize: 15, flex: 1 },

  picker: { flex: 1, marginLeft: 10 },

  saveBtn: {
    marginTop: 25,
    backgroundColor: "#6A5850",
    paddingVertical: 15,
    borderRadius: 15,
  },

  saveText: {
    textAlign: "center",
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
