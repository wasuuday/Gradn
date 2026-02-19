import { useEffect, useState } from "react";
import axios from "../utils/axiosInstance";
import { useNavigate } from "react-router-dom";

export default function StudentDashboard() {
  const [profile, setProfile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [selectedRecruiter, setSelectedRecruiter] = useState(null);
  const [activeTab, setActiveTab] = useState("jobs");
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
    fetchJobs();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await axios.get("/students/profile");
      setProfile(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchJobs = async () => {
    try {
      const res = await axios.get("/jobs");
      setJobs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  if (!profile) return <div style={styles.loader}>Loading...</div>;

  return (
    <div style={styles.layout}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>GradNex</h2>

        <button
          style={{
            ...styles.sidebarButton,
            ...(activeTab === "jobs" ? styles.activeSidebar : {}),
          }}
          onClick={() => setActiveTab("jobs")}
        >
          Jobs
        </button>

        <button
          style={{
            ...styles.sidebarButton,
            ...(activeTab === "profile" ? styles.activeSidebar : {}),
          }}
          onClick={() => setActiveTab("profile")}
        >
          Profile
        </button>

        <div style={{ flex: 1 }} />

        <button style={styles.logoutButton} onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={styles.main}>
        {activeTab === "jobs" && (
          <>
            <h2 style={styles.heading}>Available Jobs</h2>

            {jobs.length === 0 && (
              <p style={styles.emptyText}>No jobs available</p>
            )}

            <div style={styles.grid}>
              {jobs.map((job) => (
                <div key={job.id} style={styles.card}>
                  <h3 style={styles.jobTitle}>{job.title}</h3>

                  <p style={styles.meta}>
                    <strong>Location:</strong> {job.location}
                  </p>

                  <p style={styles.meta}>
                    <strong>Salary:</strong> {job.salary_range}
                  </p>

                  <button
                    style={styles.primaryButton}
                    onClick={() => setSelectedRecruiter(job.recruiters)}
                  >
                    View Recruiter
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "profile" && (
          <>
            <h2 style={styles.heading}>My Profile</h2>

            <div style={styles.profileCard}>
              <ProfileRow label="Name" value={profile.full_name} />
              <ProfileRow label="College" value={profile.college_name} />
              <ProfileRow label="Branch" value={profile.branch} />
              <ProfileRow label="Graduation Year" value={profile.graduation_year} />
              <ProfileRow label="Skills" value={profile.skills} />

              <div style={styles.profileRow}>
                <span style={styles.profileLabel}>Resume</span>
                <a
                  href={profile.resume_link}
                  target="_blank"
                  rel="noreferrer"
                  style={styles.link}
                >
                  View Resume
                </a>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Modal */}
{selectedRecruiter && (
  <div style={styles.modalOverlay}>
    <div style={styles.modal}>
      <h3 style={{ marginBottom: 10, color: "#111827" }}>
        {selectedRecruiter.company_name}
      </h3>

      <p style={{ color: "#111827" }}>
        <strong>Recruiter:</strong> {selectedRecruiter.recruiter_name}
      </p>

      <p style={{ color: "#111827" }}>
  <strong>Website:</strong>{" "}
  {selectedRecruiter.company_website ? (
    <a
      href={selectedRecruiter.company_website}
      target="_blank"
      rel="noreferrer"
      style={{ ...styles.link, wordBreak: "break-all" }}
    >
      {selectedRecruiter.company_website}
    </a>
  ) : (
    <span style={{ color: "#6b7280" }}>No website available</span>
  )}
</p>

      <button
        style={{ ...styles.primaryButton, marginTop: 15 }}
        onClick={() => setSelectedRecruiter(null)}
      >
        Close
      </button>
    </div>
  </div>
)}

    </div>
  );
}

/* Small Reusable Row Component */
function ProfileRow({ label, value }) {
  return (
    <div style={styles.profileRow}>
      <span style={styles.profileLabel}>{label}</span>
      <span>{value}</span>
    </div>
  );
}

const styles = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    fontFamily: "'Inter', sans-serif",
  },

  /* ---------------- Sidebar ---------------- */

  sidebar: {
    width: "230px",
    backgroundColor: "#1f2937",
    color: "#ffffff",
    display: "flex",
    flexDirection: "column",
    padding: "24px",
  },

  logo: {
    marginBottom: "30px",
    fontSize: "20px",
    fontWeight: "600",
    color: "#ffffff",
  },

  sidebarButton: {
    background: "transparent",
    border: "none",
    color: "#d1d5db",
    padding: "10px 12px",
    textAlign: "left",
    cursor: "pointer",
    borderRadius: "6px",
    marginBottom: "10px",
    fontSize: "14px",
  },

  activeSidebar: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
  },

  logoutButton: {
    backgroundColor: "#dc2626",
    border: "none",
    padding: "10px",
    borderRadius: "6px",
    color: "#ffffff",
    cursor: "pointer",
    fontSize: "14px",
  },

  /* ---------------- Main Area ---------------- */

  main: {
    flex: 1,
    padding: "40px",
    color: "#111827", // force dark readable text
  },

  heading: {
    marginBottom: "24px",
    fontSize: "22px",
    fontWeight: "600",
    color: "#111827", // strong dark heading
  },

  emptyText: {
    color: "#6b7280",
    fontSize: "14px",
  },

  /* ---------------- Job Grid ---------------- */

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "20px",
  },

  card: {
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
    border: "1px solid #e5e7eb",
    color: "#111827", // force dark text inside cards
  },

  jobTitle: {
    marginBottom: "10px",
    fontSize: "16px",
    fontWeight: "600",
    color: "#111827",
  },

  meta: {
    marginBottom: "6px",
    fontSize: "14px",
    color: "#4b5563",
  },

  primaryButton: {
    marginTop: "12px",
    padding: "8px 14px",
    backgroundColor: "#2563eb",
    border: "none",
    color: "#ffffff",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "500",
  },

  /* ---------------- Profile ---------------- */

  profileCard: {
    backgroundColor: "#ffffff",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
    border: "1px solid #e5e7eb",
    maxWidth: "650px",
    color: "#111827",
  },

  profileRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "14px",
    borderBottom: "1px solid #e5e7eb",
    paddingBottom: "8px",
    fontSize: "14px",
  },

  profileLabel: {
    fontWeight: "600",
    color: "#374151",
  },

  link: {
    color: "#2563eb",
    textDecoration: "none",
    fontWeight: "500",
  },

  /* ---------------- Loader ---------------- */

  loader: {
    display: "flex",
    height: "100vh",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "18px",
    color: "#111827",
  },

  /* ---------------- Modal ---------------- */

  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.45)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    backgroundColor: "#ffffff",
    padding: "30px",
    borderRadius: "10px",
    width: "420px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
    color: "#111827",
  },
};
