import { useState } from "react";
import "./App.css";

function App() {
  const [openModal, setOpenModal] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    if (username.trim() !== "" && password.trim() !== "") {
      setIsLoggedIn(true);
      setOpenModal(null);
    } else {
      alert("Please fill all details");
    }
  };

  return (
    <>
      {!isLoggedIn && (
        <>
          <button onClick={() => setOpenModal("login")}>Open Login</button>
          <button onClick={() => setOpenModal("register")}>
            Open Registration
          </button>
        </>
      )}

      {/* Dashboard (same page) */}
      {isLoggedIn && (
        <div className="dashboard">
          <h1>Welcome to Dashboard</h1>
          <button onClick={() => setIsLoggedIn(false)}>Logout</button>
        </div>
      )}

      {/* Login Modal */}
      {openModal === "login" && (
        <div className="overlay">
          <div className="modal">
            <h2>Login</h2>

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <br />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className="actions">
              <button onClick={() => setOpenModal(null)}>Cancel</button>
              <button onClick={handleLogin}>Login</button>
            </div>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {openModal === "register" && (
        <div className="overlay">
          <div className="modal">
            <h2>Registration</h2>
            <input type="text" placeholder="Username" />
            <br />
            <input type="email" placeholder="Email" />
            <br />
            <input type="password" placeholder="Password" />

            <div className="actions">
              <button onClick={() => setOpenModal(null)}>Cancel</button>
              <button>Register</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
