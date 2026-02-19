import { useState, useEffect } from "react";
import axios from "../utils/axiosInstance";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogin = async () => {
    try {
      const res = await axios.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      navigate(`/${res.data.role}`);
    } catch (err) {
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.backgroundGlow}></div>

      <div
        style={{
          ...styles.card,
          padding: isMobile ? "40px 25px" : "60px 50px",
        }}
      >
        <img src={logo} alt="GradNex Logo" style={styles.logo} />

        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>Step into your future with GradNex</p>

        <input
          style={styles.input}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          style={styles.input}
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={handleLogin}>
          Login
        </button>

        <p style={styles.footerText}>
          No account?{" "}
          <Link to="/register" style={styles.link}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    overflow: "hidden",
    position: "relative",
    fontFamily: "'Poppins', sans-serif",
    padding: "20px",
  },

  backgroundGlow: {
    position: "absolute",
    width: "80vw",
    height: "80vw",
    maxWidth: "700px",
    maxHeight: "700px",
    background:
      "radial-gradient(circle, rgba(0,255,255,0.4) 0%, rgba(0,0,0,0) 70%)",
    filter: "blur(120px)",
  },

  card: {
    backdropFilter: "blur(20px)",
    background: "rgba(255,255,255,0.08)",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "420px",
    textAlign: "center",
    boxShadow: "0 0 40px rgba(0,255,255,0.3)",
    border: "1px solid rgba(255,255,255,0.2)",
    zIndex: 2,
  },

  logo: {
    width: "90px",
    marginBottom: "20px",
    filter: "drop-shadow(0 0 10px cyan)",
  },

  title: {
    color: "#ffffff",
    marginBottom: "5px",
    fontWeight: "600",
    letterSpacing: "1px",
    fontSize: "24px",
  },

  subtitle: {
    color: "rgba(255,255,255,0.7)",
    fontSize: "14px",
    marginBottom: "30px",
  },

  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "20px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    background: "rgba(255,255,255,0.15)",
    color: "#fff",
    fontSize: "15px",
    backdropFilter: "blur(10px)",
    boxShadow: "inset 0 0 10px rgba(0,255,255,0.3)",
  },

  button: {
    width: "100%",
    padding: "14px",
    borderRadius: "30px",
    border: "none",
    background: "linear-gradient(90deg, #00c6ff, #0072ff)",
    color: "#fff",
    fontWeight: "600",
    fontSize: "16px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 0 20px rgba(0,198,255,0.6)",
  },

  footerText: {
    marginTop: "20px",
    color: "rgba(255,255,255,0.7)",
    fontSize: "14px",
  },

  link: {
    color: "#00eaff",
    textDecoration: "none",
    fontWeight: "500",
  },
};
