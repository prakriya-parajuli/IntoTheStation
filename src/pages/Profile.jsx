import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("public");
  const [isEditing, setIsEditing] = useState(false); // New state for edit mode

  const publicReflections = [
    {
      id: 1,
      title: "First Milestone",
      date: "June 2, 2025",
      content:
        "This is a sample reflection that would be shown on your profile.",
      likes: 23,
      comments: 5,
    },
    {
      id: 2,
      title: "Last day at internship",
      date: "May 15, 2025",
      content:
        "Another example of a reflection that would appear on your profile.",
      likes: 23,
      comments: 5,
    },
  ];

  // Private reflections (same as public for demo, but styled differently)
  const privateReflections = [
    {
      id: 3,
      title: "First day at new job",
      date: "June 2, 2025",
      content:
        "This is a sample reflection that would be shown on your profile.",
    },
    {
      id: 4,
      title: "Last day at internship",
      date: "June 2, 2025",
      content:
        "This is a sample reflection that would be shown on your profile.",
    },
  ];

  // Array of 5 real profile images (same image repeated)
  const followingAvatars = Array(5).fill("./icons/profile.png");

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        minHeight: "100vh",
        backgroundColor: "#F7FAFC",
      }}
    >
      {/* Navbar */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "80px",
          background: "#FFFFFF",
          boxShadow: "0px 4px 10.2px 0px #758E4F33",
          backdropFilter: "blur(10px)",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
        }}
      >
        <a
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            textDecoration: "none",
            color: "#758E4F",
            fontWeight: 700,
            fontSize: "20px",
          }}
        >
          <img src="./icons/nav.png" alt="Logo" style={{ height: "24px" }} />
          Reflekt
        </a>
        <button
          onClick={() => navigate(-1)}
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          Back
        </button>
      </nav>

      {/* Header */}
      <header
        style={{
          background:
            "linear-gradient(135deg, #A7C6ED 0%, #F9C2A0 50%, #F4A58D 100%)",
          padding: "120px 24px 40px",
          textAlign: "center",
          color: "white",
        }}
      >
        <img
          src="image.jpg"
          alt="Prakriya"
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            border: "4px solid white",
            marginBottom: "16px",
          }}
        />
        <h1 style={{ margin: "0 0 4px", fontSize: "28px", fontWeight: 600 }}>
          Prakriya Parajuli
        </h1>
        <p style={{ margin: 0, opacity: 0.9 }}>@prakriya_2025</p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            marginTop: "24px",
          }}
        >
          <div>
            <strong>3</strong>
            <br />
            <span style={{ fontSize: "14px" }}>Stations</span>
          </div>
          <div>
            <strong>2</strong>
            <br />
            <span style={{ fontSize: "14px" }}>Mentors</span>
          </div>
          <div>
            <strong>25</strong>
            <br />
            <span style={{ fontSize: "14px" }}>Followers</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div
        style={{ maxWidth: "960px", margin: "0 auto", padding: "40px 24px" }}
      >
        {/* Show Edit Form when isEditing is true */}
        {isEditing ? (
          <div
            style={{
              background: "white",
              padding: "32px",
              borderRadius: "16px",
              border: "1px solid #E2E8F0",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            <div style={{ marginBottom: "24px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#4A5568",
                }}
              >
                Display Name
              </label>
              <input
                type="text"
                defaultValue="Prakriya Parajuli"
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "8px",
                  border: "1px solid #CBD5E0",
                  fontSize: "14px",
                }}
              />
            </div>

            <div style={{ marginBottom: "24px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#4A5568",
                }}
              >
                Username
              </label>
              <input
                type="text"
                defaultValue="@prakriya_2025"
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "8px",
                  border: "1px solid #CBD5E0",
                  fontSize: "14px",
                }}
              />
            </div>

            <div style={{ marginBottom: "24px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#4A5568",
                }}
              >
                Bio
              </label>
              <textarea
                defaultValue="Life coach and avid journaler. I love helping people discover patterns in their lives through reflection."
                rows={4}
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "8px",
                  border: "1px solid #CBD5E0",
                  fontSize: "14px",
                  resize: "none",
                }}
              />
            </div>

            <div style={{ marginBottom: "24px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  color: "#4A5568",
                }}
              >
                Location
              </label>
              <input
                type="text"
                defaultValue="Seoul, South Korea"
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "8px",
                  border: "1px solid #CBD5E0",
                  fontSize: "14px",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "32px",
              }}
            >
              <div>
                <strong style={{ fontSize: "14px" }}>Public Profile</strong>
                <p
                  style={{
                    margin: "4px 0 0",
                    fontSize: "13px",
                    color: "#718096",
                  }}
                >
                  When enabled, your profile will be visible to other users.
                </p>
              </div>
              <label className="switch">
                <input type="checkbox" defaultChecked />
                <span
                  style={{
                    position: "relative",
                    display: "inline-block",
                    width: "48px",
                    height: "28px",
                    background: "#758E4F",
                    borderRadius: "50px",
                    cursor: "pointer",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: "4px",
                      left: "4px",
                      width: "20px",
                      height: "20px",
                      background: "white",
                      borderRadius: "50%",
                      transition: "0.2s",
                    }}
                  />
                </span>
              </label>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={() => setIsEditing(false)}
                style={{
                  flex: 1,
                  padding: "12px",
                  background: "white",
                  border: "1px solid #758E4F",
                  color: "#758E4F",
                  borderRadius: "8px",
                  fontSize: "14px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                style={{
                  flex: 1,
                  padding: "12px",
                  background: "#758E4F",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "14px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Save Changes
              </button>
            </div>
          </div>
        ) : (
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "24px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: "32px",
                  borderBottom: "2px solid #E2E8F0",
                  paddingBottom: "8px",
                }}
              >
                <button
                  style={{
                    border: "none",
                    background: "none",
                    fontWeight: 600,
                    color: "#758E4F",
                    borderBottom: "3px solid #758E4F",
                    paddingBottom: "8px",
                  }}
                >
                  About
                </button>
                <button
                  style={{
                    border: "none",
                    background: "none",
                    color: "#718096",
                  }}
                >
                  Followings
                </button>
              </div>
              <button
                onClick={() => setIsEditing(true)}
                style={{
                  padding: "8px 16px",
                  border: "1px solid #758E4F",
                  background: "white",
                  color: "#758E4F",
                  borderRadius: "8px",
                  fontSize: "14px",
                }}
              >
                Edit Profile
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "24px",
              }}
            >
              {/* Left: Bio */}
              <div
                style={{
                  background: "white",
                  padding: "24px",
                  borderRadius: "16px",
                  border: "1px solid #E2E8F0",
                }}
              >
                <p
                  style={{
                    margin: "0 0 16px",
                    fontSize: "15px",
                    color: "#4A5568",
                    lineHeight: "1.6",
                  }}
                >
                  Life coach and avid journaler. I love helping people discover
                  patterns in their lives through reflection.
                </p>
                <p style={{ fontSize: "14px", color: "#718096" }}>
                  Seoul, South Korea
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#718096",
                    marginBottom: "16px",
                  }}
                >
                  Joined January 23, 2024
                </p>

                {/* FOLLOWING with profile.png */}
                <div style={{ marginBottom: "16px" }}>
                  <strong style={{ fontSize: "14px" }}>FOLLOWING</strong>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      marginTop: "8px",
                      alignItems: "center",
                    }}
                  >
                    {followingAvatars.map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt={`Following ${i + 1}`}
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          border: "2px solid white",
                        }}
                      />
                    ))}
                    <div
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        background: "#758E4F",
                        color: "white",
                        fontSize: "12px",
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      +2
                    </div>
                  </div>
                </div>

                {/* SHARE PROFILE */}
                <div>
                  <strong
                    style={{
                      fontSize: "14px",
                      display: "block",
                      marginBottom: "8px",
                    }}
                  >
                    SHARE PROFILE
                  </strong>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <img
                      src="./icons/facebook.png"
                      alt="Facebook"
                      style={{ width: "39px", cursor: "pointer" }}
                    />
                    <img
                      src="./icons/instagram.png"
                      alt="Instagram"
                      style={{ width: "39px", cursor: "pointer" }}
                    />
                    <img
                      src="./icons/twitter.png"
                      alt="X"
                      style={{ width: "39px", cursor: "pointer" }}
                    />
                    <img
                      src="./icons/gmail.png"
                      alt="Gmail"
                      style={{ width: "40px", cursor: "pointer" }}
                    />
                  </div>
                </div>
              </div>

              {/* Right: Reflections */}
              <div>
                <div
                  style={{
                    display: "flex",
                    gap: "24px",
                    borderBottom: "2px solid #E2E8F0",
                    paddingBottom: "8px",
                    marginBottom: "16px",
                  }}
                >
                  <button
                    onClick={() => setActiveTab("public")}
                    style={{
                      border: "none",
                      background: "none",
                      fontWeight: activeTab === "public" ? 600 : 400,
                      color: activeTab === "public" ? "#758E4F" : "#718096",
                      borderBottom:
                        activeTab === "public" ? "3px solid #758E4F" : "none",
                      cursor: "pointer",
                    }}
                  >
                    Public Reflections
                  </button>
                  <button
                    onClick={() => setActiveTab("private")}
                    style={{
                      border: "none",
                      background: "none",
                      fontWeight: activeTab === "private" ? 600 : 400,
                      color: activeTab === "private" ? "#758E4F" : "#718096",
                      borderBottom:
                        activeTab === "private" ? "3px solid #758E4F" : "none",
                      cursor: "pointer",
                    }}
                  >
                    Private Reflections
                  </button>
                </div>

                {/* Public Reflections */}
                {activeTab === "public" &&
                  publicReflections.map((ref) => (
                    <div
                      key={ref.id}
                      style={{
                        background: "#E6F0E2",
                        padding: "16px",
                        borderRadius: "12px",
                        marginBottom: "16px",
                        border: "1px solid #E2E8F0",
                      }}
                    >
                      <h3
                        style={{
                          margin: "0 0 4px",
                          fontSize: "16px",
                          color: "#3182CE",
                        }}
                      >
                        {ref.title}
                      </h3>
                      <p
                        style={{
                          margin: "0 0 8px",
                          fontSize: "12px",
                          color: "#718096",
                        }}
                      >
                        Posted on {ref.date}
                      </p>
                      <p
                        style={{
                          margin: "0 0 12px",
                          fontSize: "14px",
                          color: "#4A5568",
                        }}
                      >
                        {ref.content}
                      </p>
                      <div
                        style={{
                          display: "flex",
                          gap: "16px",
                          color: "#718096",
                          fontSize: "13px",
                        }}
                      >
                        <button
                          style={{
                            background: "none",
                            border: "none",
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            cursor: "pointer",
                          }}
                        >
                          ❤️ {ref.likes} likes
                        </button>
                        <button
                          style={{
                            background: "none",
                            border: "none",
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            cursor: "pointer",
                          }}
                        >
                          💬 {ref.comments} comments
                        </button>
                      </div>
                    </div>
                  ))}

                {/* Private Reflections */}
                {activeTab === "private" &&
                  privateReflections.map((ref) => (
                    <div
                      key={ref.id}
                      style={{
                        background: "#E6F0E2",
                        padding: "16px",
                        borderRadius: "12px",
                        marginBottom: "16px",
                      }}
                    >
                      <h3
                        style={{
                          margin: "0 0 4px",
                          fontSize: "16px",
                          color: "#3182CE",
                        }}
                      >
                        {ref.title}
                      </h3>
                      <p
                        style={{
                          margin: "0 0 8px",
                          fontSize: "12px",
                          color: "#718096",
                        }}
                      >
                        Posted on {ref.date}
                      </p>
                      <p
                        style={{
                          margin: "0",
                          fontSize: "14px",
                          color: "#4A5568",
                        }}
                      >
                        {ref.content}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Profile;
