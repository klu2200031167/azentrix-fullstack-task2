import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-container">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Task Manager</h2>

        <div className="nav-buttons">
          <Link to="/login">
            <button>Login</button>
          </Link>

          <Link to="/register">
            <button>Register</button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Manage Your Tasks Efficiently</h1>

          <p>
            Organize projects, collaborate with teams,
            and track progress all in one place.
          </p>

          <div className="hero-buttons">
            <Link to="/register">
              <button className="start-btn">
                Get Started
              </button>
            </Link>

            <Link to="/login">
              <button className="learn-btn">
                Login
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">

        <div className="feature-card">
          <h3>📋 Boards</h3>
          <p>Create multiple project boards.</p>
        </div>

        <div className="feature-card">
          <h3>✅ Tasks</h3>
          <p>Add, edit and manage tasks easily.</p>
        </div>

        <div className="feature-card">
          <h3>👥 Teams</h3>
          <p>Assign tasks to team members.</p>
        </div>

        <div className="feature-card">
          <h3>📈 Progress</h3>
          <p>Track task completion status.</p>
        </div>

      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Task Manager | MERN Stack Project</p>
      </footer>

    </div>
  );
}

export default Home;