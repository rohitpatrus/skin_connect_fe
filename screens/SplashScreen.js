import React, { useEffect, useRef, useState } from "react";
import {
  View,
  StyleSheet,
  Animated,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { LinearGradient } from 'expo-linear-gradient'; // Expo linear gradient

const { width } = Dimensions.get("window");

export default function SplashScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current; // for logo
  const scaleAnim = useRef(new Animated.Value(1)).current; // for logo pulse
  const buttonAnim = useRef(new Animated.Value(50)).current; // slide button up
  const [typedText, setTypedText] = useState("");

  const appName = "Skin Connect...";

  // Typing effect for app name
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setTypedText(appName.slice(0, index + 1));
      index++;
      if (index === appName.length) clearInterval(timer);
    }, 200); // letter by letter speed
  }, []);

  // Logo fade-in + pulse animation
  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 1.05, // subtle pulse
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      ),
    ]).start();

    // Slide button up after 2s
    setTimeout(() => {
      Animated.timing(buttonAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }).start();
    }, 2000);
  }, []);

  const handleGetStarted = () => {
    navigation.replace("Login");
  };

  return (
    <LinearGradient
      colors={["#f8e7df", "#f9e1d4"]} // soft peach gradient matching original theme
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {/* Logo */}
      <Animated.View
        style={[
          styles.logoContainer,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <Image
          source={require("../assets/Logo.png")}
          style={styles.logo}
          resizeMode="cover"
        />
        <Text style={styles.appName}>{typedText}</Text>
      </Animated.View>

      {/* Get Started Button */}
      <Animated.View
        style={[
          styles.buttonContainer,
          { transform: [{ translateY: buttonAnim }] },
        ]}
      >
        <TouchableOpacity style={styles.button} onPress={handleGetStarted}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: {
    alignItems: "center",
  },
  logo: {
    width: 100,       // smaller
    height: 100,      // smaller
    borderRadius: 50, // circular
    marginBottom: 15,
  },
  appName: {
    fontSize: 30,              // slightly bigger
    fontWeight: "800",          // bolder
    color: "#fff",              // white color
    letterSpacing: 1.5,         // a bit more spacing
    textShadowColor: "rgba(0,0,0,0.2)", // subtle shadow
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
},
  buttonContainer: {
    position: "absolute",
    bottom: 80,
  },
  button: {
    backgroundColor: "#ff7f50",
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 35,
    shadowColor: "#ff7f50",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
