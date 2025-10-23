import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { useUser } from "./UserContext";

export interface Task {
  id: string;
  text: string;
  done: boolean;
  userId: string;
  userName: string;
}

interface TasksContextType {
  tasks: Task[];
  allTasks: Task[];
  addTask: (text: string) => void;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;
}

const TasksContext = createContext<TasksContextType | undefined>(undefined);

export const TasksProvider = ({ children }: { children: ReactNode }) => {
  const { user: currentUser } = useUser();

  const [allTasks, setAllTasks] = useState<Task[]>(() => {
    const stored = localStorage.getItem("allTasks"); // Usaremos uma nova chave
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("allTasks", JSON.stringify(allTasks));
  }, [allTasks]);

  const addTask = (text: string) => {
    if (!currentUser) return;
    const newTask: Task = { id: uuidv4(), text, done: false, userId: currentUser.id, userName: currentUser.name};
    setAllTasks(prev => [...prev, newTask]);
  };

  const toggleTask = (id: string) => {
    setAllTasks(allTasks.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const removeTask = (id: string) => {
    setAllTasks(allTasks.filter(t => t.id !== id));
  };

  const userTasks = allTasks.filter(task => task.userId === currentUser?.id);

  return (
    <TasksContext.Provider value={{ tasks: userTasks, allTasks, addTask, toggleTask, removeTask }}>
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (!context) throw new Error("useTasks must be used within TasksProvider");
  return context;
};
