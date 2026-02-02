import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import SplashScreen from "./screens/SplashScreen";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import HomeScreen from "./screens/HomeScreen";
import DoctorsScreen from "./screens/DoctorsScreen";
import SettingsScreen from "./screens/SettingsScreen";
import ProfileScreen from "./screens/ProfileScreen";
import AboutAppScreen from "./screens/AboutAppScreen";
import ResultScreen from "./screens/Resultscreen"; // file name can stay same
import AdminHomeScreen from "./screens/AdminHome";
import AdminLogoutScreen from "./screens/AdminLogout";
import ForgotPasswordScreen from "./screens/ForgotPasswordScreen";
import DoctorDetailScreen from "./screens/DoctorDetailScreen";
import HistoryScreen from "./screens/HistoryScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        {/* SPLASH / AUTH */}
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />

        {/* MAIN */}
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Doctors" component={DoctorsScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="AboutApp" component={AboutAppScreen} />
        <Stack.Screen name="AdminHome" component={AdminHomeScreen} />
        <Stack.Screen name="AdminLogout" component={AdminLogoutScreen}/>
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen}/>
        <Stack.Screen name="DoctorDetail" component={DoctorDetailScreen}/>
        <Stack.Screen name="History" component={HistoryScreen} />
        
     





        {/* RESULT */}
        <Stack.Screen name="ResultScreen" component={ResultScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}