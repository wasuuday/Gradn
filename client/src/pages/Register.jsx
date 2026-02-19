import { useState } from "react";
import axios from "../utils/axiosInstance";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [extraData, setExtraData] = useState({});
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await axios.post("/auth/register", {
        role,
        email,
        password,
        extraData,
      });

      alert("Registered Successfully");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.glow}></div>

      <div style={styles.card}>
        <h2 style={styles.title}>Create Your Account</h2>
        <p style={styles.subtitle}>Join the future with GradNex</p>

        {/* Role Selector */}
        <div style={styles.roleContainer}>
          {["student", "recruiter", "placement"].map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              style={{
                ...styles.roleButton,
                background:
                  role === r
                    ? "linear-gradient(90deg, #00c6ff, #0072ff)"
                    : "rgba(255,255,255,0.1)",
                boxShadow:
                  role === r
                    ? "0 0 15px rgba(0,198,255,0.7)"
                    : "none",
              }}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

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

        {/* Student Fields */}
        {role === "student" && (
          <>
            <input style={styles.input} placeholder="Full Name"
              onChange={(e) =>
                setExtraData({ ...extraData, full_name: e.target.value })
              } />

            <input style={styles.input} placeholder="College Name"
              onChange={(e) =>
                setExtraData({ ...extraData, college_name: e.target.value })
              } />

            <input style={styles.input} placeholder="Branch"
              onChange={(e) =>
                setExtraData({ ...extraData, branch: e.target.value })
              } />

            <input style={styles.input} type="number" placeholder="Graduation Year"
              onChange={(e) =>
                setExtraData({
                  ...extraData,
                  graduation_year: parseInt(e.target.value),
                })
              } />

            <input style={styles.input} placeholder="Skills (comma separated)"
              onChange={(e) =>
                setExtraData({ ...extraData, skills: e.target.value })
              } />

            <input style={styles.input} placeholder="Resume Link (Google Drive URL)"
              onChange={(e) =>
                setExtraData({ ...extraData, resume_link: e.target.value })
              } />
          </>
        )}

        {/* Recruiter Fields */}
        {role === "recruiter" && (
          <>
            <input style={styles.input} placeholder="Company Name"
              onChange={(e) =>
                setExtraData({ ...extraData, company_name: e.target.value })
              } />

            <input style={styles.input} placeholder="Recruiter Name"
              onChange={(e) =>
                setExtraData({ ...extraData, recruiter_name: e.target.value })
              } />
          </>
        )}

        {/* Placement Fields */}
        {role === "placement" && (
          <>
            <input style={styles.input} placeholder="College Name"
              onChange={(e) =>
                setExtraData({ ...extraData, college_name: e.target.value })
              } />

            <input style={styles.input} placeholder="Officer Name"
              onChange={(e) =>
                setExtraData({ ...extraData, officer_name: e.target.value })
              } />
          </>
        )}

        <button style={styles.registerButton} onClick={handleRegister}>
          Register
        </button>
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
    padding: "20px",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    position: "relative",
    fontFamily: "'Poppins', sans-serif",
  },

  glow: {
    position: "absolute",
    width: "70vw",
    height: "70vw",
    maxWidth: "700px",
    maxHeight: "700px",
    background:
      "radial-gradient(circle, rgba(0,255,255,0.4) 0%, rgba(0,0,0,0) 70%)",
    filter: "blur(120px)",
  },

  card: {
    width: "100%",
    maxWidth: "500px",
    backdropFilter: "blur(20px)",
    background: "rgba(255,255,255,0.08)",
    borderRadius: "20px",
    padding: "50px 40px",
    textAlign: "center",
    boxShadow: "0 0 40px rgba(0,255,255,0.3)",
    border: "1px solid rgba(255,255,255,0.2)",
    zIndex: 2,
    maxHeight: "90vh",
    overflowY: "auto",
  },

  title: {
    color: "#fff",
    marginBottom: "5px",
    fontSize: "24px",
    fontWeight: "600",
  },

  subtitle: {
    color: "rgba(255,255,255,0.7)",
    fontSize: "14px",
    marginBottom: "25px",
  },

  roleContainer: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "25px",
    gap: "10px",
  },

  roleButton: {
    flex: 1,
    padding: "10px",
    borderRadius: "20px",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },

  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "18px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    background: "rgba(255,255,255,0.15)",
    color: "#fff",
    fontSize: "14px",
    boxShadow: "inset 0 0 10px rgba(0,255,255,0.3)",
  },

  registerButton: {
    width: "100%",
    padding: "14px",
    borderRadius: "30px",
    border: "none",
    background: "linear-gradient(90deg, #00c6ff, #0072ff)",
    color: "#fff",
    fontWeight: "600",
    fontSize: "15px",
    cursor: "pointer",
    marginTop: "10px",
    boxShadow: "0 0 20px rgba(0,198,255,0.6)",
  },
};
