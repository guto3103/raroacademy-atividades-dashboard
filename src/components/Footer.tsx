import { useTasks } from "../contexts/TasksContext";
import { useWindowSize } from "../hooks/useWindowSize";

export default function Footer() {
  const { tasks } = useTasks();
  const { allTasks } = useTasks();
  const { width, height } = useWindowSize();

  return (
    <footer>
      <div> Total tasks logged in user: <strong>{tasks.length}</strong> </div>
      <div> Total tasks for all users: <strong>{allTasks.length}</strong> </div>
      <div>Window: {width} x {height}</div>
    </footer>
  );
}
