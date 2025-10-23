import Header from "../components/Header";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import TaskListGeneral from "../components/TaskListGeneral";
import Footer from "../components/Footer";

export const Dashboard = () => (
  <>
    <Header />
    <main className="dashboard-main">
      <div>
        <TaskForm />
        <br />
        <TaskList />
        <br />
        <TaskListGeneral />
      </div>
    </main>    
    <Footer />
  </>
);
