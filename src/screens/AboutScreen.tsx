import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MainLayout from "../layouts/MainLayout";

const AboutScreen: React.FC = () => {
  const router = useRouter();
  const [easterEggCount, setEasterEggCount] = useState(0);

  const handleNamePress = () => {
    const newCount = easterEggCount + 1;
    setEasterEggCount(newCount);

    if (newCount === 1) {
      Alert.alert("Easter Egg!", "You found the secret! 🎉");
    } else if (newCount === 5) {
      Alert.alert("Wow!", "You really like clicking my name! 😄");
    } else if (newCount === 10) {
      Alert.alert("Achievement Unlocked!", "Master Clicker! 🏆");
    }
  };

  const getCurrentDate = () => {
    return new Date().toLocaleDateString();
  };

  return (
    <MainLayout>
      <View style={styles.content}>
        <Text style={styles.appName}>My Amazing ToDo App</Text>

        <TouchableOpacity onPress={handleNamePress} style={styles.nameButton}>
          <Text style={styles.developerName}>
            Created by: Rhailyn Jane Cona
          </Text>
        </TouchableOpacity>

        <Text style={styles.date}>Date: {getCurrentDate()}</Text>

        {easterEggCount > 0 && (
          <Text style={styles.easterEgg}>Click count: {easterEggCount} 🎯</Text>
        )}

        <View style={styles.buttonContainer}>
          <Button title="Back to Home" onPress={() => router.push("/")} />
        </View>
      </View>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  appName: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#6200ea",
  },
  nameButton: {
    backgroundColor: "#6200ea",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  developerName: {
    fontSize: 18,
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
  date: {
    fontSize: 16,
    marginBottom: 20,
    color: "#666",
  },
  easterEgg: {
    fontSize: 14,
    color: "#ff6b35",
    marginBottom: 20,
    fontStyle: "italic",
  },
  buttonContainer: {
    marginTop: 20,
  },
});

export default AboutScreen;
