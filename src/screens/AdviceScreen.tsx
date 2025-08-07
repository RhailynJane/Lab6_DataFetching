import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MainLayout from "../layouts/MainLayout";

const AdviceScreen: React.FC = () => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchAdvice = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://api.adviceslip.com/advice");
      const data = await response.json();
      setAdvice(data.slip.advice);
    } catch (error) {
      Alert.alert("Error", "Failed to fetch advice.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <View style={styles.container}>
        <Button title="Get Advice" onPress={fetchAdvice} />
        {loading && <ActivityIndicator style={styles.loading} />}
        {advice && <Text style={styles.adviceText}>{advice}</Text>}
      </View>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loading: {
    marginTop: 20,
  },
  adviceText: {
    marginTop: 20,
    fontSize: 18,
    fontStyle: "italic",
    textAlign: "center",
    paddingHorizontal: 20,
  },
});

export default AdviceScreen;
