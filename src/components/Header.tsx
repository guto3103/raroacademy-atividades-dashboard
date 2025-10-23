import { Link } from "react-router-dom";
import { useUser } from "../contexts/UserContext";
import { useTheme } from "../contexts/ThemeContext";

export default function Header() {
  const { user, logout } = useUser();
  const { theme, toggleTheme } = useTheme();

  return (
    <header>
      <div>
        <h3 className="brand">Dashboard</h3>
        <nav>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/about">About</Link>
        </nav>
      </div>
      <div>
        <span className="user-name">{user?.name}</span>
        <button onClick={toggleTheme}>
          {theme === "light" ? "Dark" : "Light"}
        </button>
        <button onClick={logout}>Logout</button>
      </div>
    </header>
  );
}
