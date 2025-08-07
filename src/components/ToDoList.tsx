import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

interface ToDoListProps {
  tasks: string[];
}

const ToDoList: React.FC<ToDoListProps> = ({ tasks }) => {
  return (
    <ScrollView style={styles.list}>
      {tasks.map((task, index) => (
        <View key={index} style={styles.task}>
          <Text style={styles.taskText}>{task}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  list: {
    marginTop: 10,
    marginHorizontal: 20,
    maxHeight: 300,
  },
  task: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  taskText: {
    fontSize: 16,
  },
});

export default ToDoList;
