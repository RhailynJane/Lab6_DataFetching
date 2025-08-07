import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet } from "react-native";
import ToDoForm from "../components/ToDoForm";
import ToDoList from "../components/ToDoList";
import MainLayout from "../layouts/MainLayout";

const HomeScreen: React.FC = () => {
  const router = useRouter();
  const [tasks, setTasks] = useState<string[]>([
    "Do laundry",
    "Go to gym",
    "Walk dog",
  ]);

  const addTask = (task: string): boolean => {
    const trimmedTask = task.trim();
    if (!trimmedTask || tasks.includes(trimmedTask)) return false;
    setTasks([...tasks, trimmedTask]);
    return true;
  };

  return (
    <MainLayout>
      <ToDoForm addTask={addTask} />
      <ToDoList tasks={tasks} />
    </MainLayout>
  );
};

const styles = StyleSheet.create({});

export default HomeScreen;
