import { createContext, useContext, useState } from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("taskforge_tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const addTask = (task) => {
    const newTask = {
      id: Date.now(),
      task: task.task,
      date: new Date().toLocaleDateString("en-GB"),
      agents: 4,
      status: "Completed",
      results: task.results || {},
    };

    const updatedTasks = [newTask, ...tasks];

    setTasks(updatedTasks);

    localStorage.setItem(
      "taskforge_tasks",
      JSON.stringify(updatedTasks)
    );
  };

  const clearTasks = () => {
    setTasks([]);
    localStorage.removeItem("taskforge_tasks");
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        clearTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  return useContext(TaskContext);
}