import { useTasks } from "../contexts/TasksContext";

export default function TaskListGeneral() {
  const { allTasks, toggleTask, removeTask } = useTasks();

  return (
    <div className="task-list card">
      {allTasks.length === 0 ? (
        <p className="empty"></p>
      ) : (      
      <div className="task-list-container">
        <h2>General tasks</h2>
        <ul>
          {allTasks.map(task => (
            <li key={task.id} className={`task-item ${task.done ? 'done' : ''}`}>
              <span className="task-text">{task.userName}</span>              
              <span className="task-text">{task.text}</span>                            
              <div className="task-actions">
                <button className="btn btn-icon" onClick={() => toggleTask(task.id)}>
                  {task.done ? '↺' : '✔'}
                </button>
                <button className="btn btn-icon delete" onClick={() => removeTask(task.id)}>✖</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      )}
    </div>
  );
}
