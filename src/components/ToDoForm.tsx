import React, { useEffect, useState } from "react";
import { Alert, Button, StyleSheet, TextInput, View } from "react-native";

import tasksJson from "../data/tasks.json";

interface ToDoFormProps {
  addTask: (task: string) => boolean;
}

const ToDoForm: React.FC<ToDoFormProps> = ({ addTask }) => {
  const [taskText, setTaskText] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);

  useEffect(() => {
    setTasks(tasksJson.tasks);
  }, []);

  const handleAddTask = () => {
    const wasAdded = addTask(taskText);
    if (wasAdded) {
      setTaskText("");
    } else {
      Alert.alert("Task already exists or is empty");
    }
  };

  const handleGenerateRandomTask = () => {
    if (tasks.length === 0) {
      Alert.alert("No tasks available to generate.");
      return;
    }
    const randomTask = tasks[Math.floor(Math.random() * tasks.length)];
    setTaskText(randomTask);
  };

  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Add a new task..."
        value={taskText}
        onChangeText={setTaskText}
      />
      <View style={styles.buttonsContainer}>
        <Button title="Add" onPress={handleAddTask} />
        <Button
          title="Generate Random Task"
          onPress={handleGenerateRandomTask}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  form: {
    flexDirection: "column",
    marginHorizontal: 20,
    marginTop: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#888",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

export default ToDoForm;
