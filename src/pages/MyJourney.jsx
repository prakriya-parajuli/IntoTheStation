import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

function MyJourney() {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const urlTab = query.get("tab");

  const [activeTab, setActiveTab] = useState("timeline");
  const [selectedEntry, setSelectedEntry] = useState("lastInternship");
  const [newReflection, setNewReflection] = useState({
    title: "",
    date: "",
    text: "",
    tags: "",
  });
  const [selectedFeeling, setSelectedFeeling] = useState("Starting Fresh");
  const [showOptions, setShowOptions] = useState(false);
  const [isAnonymousOn, setIsAnonymousOn] = useState(false);
  const [isLocationOn, setIsLocationOn] = useState(false);

  // Profile Dropdown State
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (urlTab === "write") setActiveTab("write");
    else if (urlTab === "timeline") setActiveTab("timeline");
  }, [urlTab]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const [reflections, setReflections] = useState({
    lastInternship: {
      title: "last day in the internship",
      date: "May 25, 2025",
      preview: "it was a good experience",
      text: "Finishing this internship feels like reaching the end of a long, winding road—one that taught me valuable lessons but also pushed me to my limits. There were moments of excitement and pride, but also days when exhaustion felt louder than motivation. Still, I showed up, gave it my best, and kept learning. Burnout taught me to pause, reflect, and protect my energy. And as I close this chapter, I leave with both gratitude and the reminder that growth should never come at the cost of well-being.",
      tags: ["Burnout"],
    },
    movingCities: {
      title: "moving cities",
      date: "May 25, 2025",
      preview: "Leaving behind a city isn’t just about packing boxes...",
      text: "Leaving behind a city isn’t just about packing boxes or saying goodbyes—it’s about letting go of routines, comfort zones, and a version of yourself that belonged there.Each street held a memory, each corner a story. Some places felt like home, some like heartbreak, and others like healing. Moving to a new city feels like a reset. It's unfamiliar, sometimes lonely, but full of possibility. You become a beginner again—learning where to buy your coffee, how the buses work, which sunset spot becomes yours. It's in this unfamiliarity that growth quietly begins.....",
      tags: ["Joy"],
    },
    newJob: {
      title: "First day at New job",
      date: "May 25, 2025",
      preview: "Starting a new job feels like opening a fresh chapter...",
      text: "Starting a new job feels like opening a fresh chapter—exciting, a little nerve-wracking, but full of possibility. It’s a chance to grow, to learn new things, and to step outside familiar routines. While everything feels new—faces, tasks, rhythms—I’m reminded that every beginning brings its own kind of strength. Here’s to finding my place, embracing the unknown, and becoming a little more of who I’m meant to be.",
      tags: ["Starting Fresh", "Joy"],
    },
  });

  const feelings = [
    {
      value: "Starting Fresh",
      icon: "./icons/plant.png",
      label: "Starting Fresh",
    },
    {
      value: "Overwhelmed",
      icon: "./icons/overwhelmed.png",
      label: "Overwhelmed",
    },
    { value: "Burnout", icon: "./icons/burnout.png", label: "Burnout" },
    { value: "Healing", icon: "./icons/healing.png", label: "Healing" },
    { value: "Grateful", icon: "./icons/greatful.png", label: "Grateful" },
    { value: "Lost", icon: "./icons/lost.png", label: "Lost" },
    { value: "Hopeful", icon: "./icons/hope.png", label: "Hopeful" },
  ];

  const handleSaveReflection = () => {
    if (newReflection.title && newReflection.date && newReflection.text) {
      const newId = `reflection_${Date.now()}`;
      setReflections({
        ...reflections,
        [newId]: {
          title: newReflection.title,
          date: newReflection.date,
          preview: newReflection.text.slice(0, 50) + "...",
          text: newReflection.text,
          tags: newReflection.tags
            ? newReflection.tags.split(",").map((tag) => tag.trim())
            : [selectedFeeling],
        },
      });
      setSelectedEntry(newId);
      setNewReflection({ title: "", date: "", text: "", tags: "" });
      setActiveTab("timeline");
    } else {
      alert("Please fill in all required fields (Title, Date, Description).");
    }
  };

  const renderCard = (id, entry) => (
    <div
      onClick={() => setSelectedEntry(id)}
      style={{
        width: "100%",
        maxWidth: "350px",
        padding: "16px",
        marginBottom: "20px",
        cursor: "pointer",
        border:
          selectedEntry === id ? "3px solid #758E4F" : "1px solid #CCCCCC",
        borderRadius: "10px",
        backgroundColor: selectedEntry === id ? "#D6E6FE80" : "#FFFFFF",
        transition: "border 0.3s, background-color 0.3s",
        fontFamily: "Poppins",
      }}
      key={id}
    >
      <p style={{ fontWeight: 600, marginBottom: "5px" }}>{entry.title}</p>
      <p style={{ marginBottom: "5px", color: "#555" }}>{entry.date}</p>
      <p style={{ marginBottom: "10px", color: "#777" }}>{entry.preview}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {entry.tags.map((tag, index) => (
          <span
            key={index}
            style={{
              backgroundColor: "#E0E0E0",
              padding: "4px 8px",
              borderRadius: "8px",
              fontSize: "12px",
              color: "#555",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        minHeight: "100vh",
        backgroundColor: "#FFFFFF",
      }}
    >
      {/* === MODERN NAVBAR (Updated with Profile Dropdown) === */}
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
          zIndex: 2000,
        }}
      >
        <div
          style={{
            maxWidth: "1640px",
            margin: "0 auto",
            padding: "0 24px",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <a
            href="/"
            style={{
              fontWeight: 700,
              fontSize: "20px",
              color: "#758E4F",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <img
              src="./icons/nav.png"
              alt="Reflekt Logo"
              style={{ height: "24px" }}
            />
            Reflekt
          </a>

          {/* Explore Stations + Profile Dropdown */}
          <div style={{ display: "flex", alignItems: "center", gap: "32px" }}> {/* ← Increased gap */}
            <a
              href="/explore-stations"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "16px",
                color: "#00000080",
                textDecoration: "none",
              }}
            >
              <img
                src="./icons/search.png"
                alt="Search"
                style={{ width: "20px" }}
              />
              Explore Stations
            </a>

            {/* Profile Image + Dropdown Trigger */}
            <div style={{ position: "relative" }} ref={dropdownRef}>
              <div
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                }}
              >
                <img
                  src="image.jpg"
                  alt="Profile"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
                <img
                  src="./icons/arrow.png"
                  alt="Dropdown"
                  style={{ width: "16px", height: "16px" }} // ← Enlarged arrow
                />
              </div>

              {/* Dropdown Menu */}
              {showProfileDropdown && (
                <>
                  <div
                    style={{
                      position: "absolute",
                      top: "52px",
                      right: 0,
                      width: "220px",
                      backgroundColor: "#FFFFFF",
                      borderRadius: "12px",
                      boxShadow: "0px 8px 16px rgba(0,0,0,0.1)",
                      overflow: "hidden",
                      zIndex: 3000,
                      fontFamily: "Poppins",
                    }}
                  >
                    <div
                      style={{
                        padding: "16px 20px",
                        fontSize: "16px",
                        fontWeight: 500,
                        color: "#2D3748",
                        borderBottom: "1px solid #E2E8F0",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        window.location.href = "/profile";
                        setShowProfileDropdown(false);
                      }}
                    >
                      Profile
                      <span style={{ fontSize: "14px", color: "#A0AEC0" }}>›</span>
                    </div>

                    <div
                      style={{
                        padding: "16px 20px",
                        fontSize: "16px",
                        color: "#2D3748",
                        borderBottom: "1px solid #E2E8F0",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        window.location.href = "/inbox";
                        setShowProfileDropdown(false);
                      }}
                    >
                      Inbox
                      <span style={{ fontSize: "14px", color: "#A0AEC0" }}>›</span>
                    </div>

                    <div
                      style={{
                        padding: "16px 20px",
                        fontSize: "16px",
                        color: "#2D3748",
                        borderBottom: "1px solid #E2E8F0",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        window.location.href = "/notifications";
                        setShowProfileDropdown(false);
                      }}
                    >
                      Notifications
                      <span style={{ fontSize: "14px", color: "#A0AEC0" }}>›</span>
                    </div>

                    <div
                      style={{
                        padding: "16px 20px",
                        fontSize: "16px",
                        color: "#2D3748",
                        borderBottom: "1px solid #E2E8F0",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                    >
                      Language: English
                      <span style={{ fontSize: "14px", color: "#A0AEC0" }}>›</span>
                    </div>

                    <div
                      style={{
                        padding: "16px 20px",
                        fontSize: "16px",
                        color: "#2D3748",
                        borderBottom: "1px solid #E2E8F0",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        window.location.href = "/help";
                        setShowProfileDropdown(false);
                      }}
                    >
                      Help
                      <span style={{ fontSize: "14px", color: "#A0AEC0" }}>›</span>
                    </div>

                    <div
                      style={{
                        padding: "16px 20px",
                        fontSize: "16px",
                        color: "#2D3748",
                        borderBottom: "1px solid #E2E8F0",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        window.location.href = "/settings";
                        setShowProfileDropdown(false);
                      }}
                    >
                      Settings
                      <span style={{ fontSize: "14px", color: "#A0AEC0" }}>›</span>
                    </div>

                    <div
                      style={{
                        padding: "16px 20px",
                        fontSize: "16px",
                        color: "#E53E3E",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        // Add logout logic
                        setShowProfileDropdown(false);
                      }}
                    >
                      Log Out
                      <span style={{ fontSize: "14px", color: "#A0AEC0" }}>›</span>
                    </div>
                  </div>

                  {/* Backdrop */}
                  <div
                    onClick={() => setShowProfileDropdown(false)}
                    style={{
                      position: "fixed",
                      inset: 0,
                      zIndex: 2999,
                    }}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* === REST OF THE COMPONENT (UNCHANGED) === */}
      {/* Main Content */}
      <div style={{ paddingTop: "90px", padding: "40px 24px" }}>
        <h1
          style={{
            color: "#758E4F",
            fontWeight: 700,
            marginBottom: "5px",
            fontSize: "32px",
          }}
        >
          My Journey
        </h1>
        <p style={{ marginBottom: "30px", color: "#555", fontSize: "16px" }}>
          Track your personal growth and celebrate your progress
        </p>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            gap: "40px",
            borderBottom: "1px solid #CCC",
            marginBottom: "30px",
            fontWeight: 600,
            fontSize: "18px",
            color: "#758E4F",
          }}
        >
          <div
            onClick={() => setActiveTab("timeline")}
            style={{
              cursor: "pointer",
              paddingBottom: "10px",
              borderBottom:
                activeTab === "timeline"
                  ? "3px solid #758E4F"
                  : "3px solid transparent",
              color: activeTab === "timeline" ? "#758E4F" : "#AAA",
            }}
          >
            Timeline
          </div>
          <div
            onClick={() => setActiveTab("write")}
            style={{
              cursor: "pointer",
              paddingBottom: "10px",
              borderBottom:
                activeTab === "write"
                  ? "3px solid #758E4F"
                  : "3px solid transparent",
              color: activeTab === "write" ? "#758E4F" : "#AAA",
            }}
          >
            Write
          </div>
        </div>

        {/* Timeline View */}
        {activeTab === "timeline" && (
          <div
            style={{
              display: "grid",
              gap: "30px",
              gridTemplateColumns: "1fr 2fr",
            }}
          >
            {/* Left: Timeline List */}
            <div
              style={{
                border: "1px solid #CCC",
                borderRadius: "10px",
                padding: "20px",
                backgroundColor: "#fff",
                boxShadow: "0 0 10px rgb(0 0 0 / 0.05)",
                maxHeight: "70vh",
                overflowY: "auto",
              }}
            >
              <h3
                style={{
                  fontWeight: 600,
                  fontSize: "18px",
                  marginBottom: "10px",
                  color: "#333",
                }}
              >
                Journey Timeline
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "#666",
                  marginBottom: "20px",
                }}
              >
                Track your personal growth and celebrate your progress
              </p>
              {Object.entries(reflections).map(([id, entry]) =>
                renderCard(id, entry)
              )}
            </div>

            {/* Right: Selected Reflection */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                padding: "30px",
                borderRadius: "8px",
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                minHeight: "350px",
              }}
            >
              <h2
                style={{ marginBottom: "6px", fontWeight: 700, color: "#444" }}
              >
                {reflections[selectedEntry]?.title}
              </h2>
              <p
                style={{
                  marginBottom: "20px",
                  fontWeight: 600,
                  color: "#666",
                  fontSize: "14px",
                }}
              >
                {reflections[selectedEntry]?.date}
              </p>
              <div
                style={{
                  marginBottom: "30px",
                  lineHeight: "1.6",
                  whiteSpace: "pre-line",
                  color: "#555",
                  fontSize: "16px",
                }}
              >
                {reflections[selectedEntry]?.text}
              </div>
              <div
                style={{
                  marginBottom: "30px",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                {reflections[selectedEntry]?.tags.map((tag, index) => (
                  <span
                    key={index}
                    style={{
                      backgroundColor: "#E0E0E0",
                      padding: "6px 12px",
                      borderRadius: "12px",
                      fontSize: "14px",
                      color: "#555",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", gap: "15px" }}>
                <button style={actionBtn}>Edit Station</button>
                <button style={deleteBtn}>Delete</button>
              </div>
            </div>
          </div>
        )}

        {/* Write View */}
        {activeTab === "write" && (
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <div
              style={{
                background: "#758E4F",
                padding: "20px",
                borderRadius: "10px",
                color: "#fff",
                marginBottom: "30px",
                position: "relative",
              }}
            >
              <h2
                style={{ fontSize: "30px", fontWeight: 600, margin: "0 0 8px" }}
              >
                New Reflection
              </h2>
              <p style={{ fontSize: "13.4px", margin: 0 }}>
                Take a moment to reflect on your experiences and capture your
                growth
              </p>
            </div>

            <div style={{ position: "relative" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                }}
              >
                What Happened? *
              </label>
              <input
                type="text"
                placeholder="First day at New job"
                value={newReflection.title}
                onChange={(e) =>
                  setNewReflection({ ...newReflection, title: e.target.value })
                }
                style={inputStyle}
              />

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                  margin: "16px 0",
                }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontSize: "14px",
                    }}
                  >
                    When did this happen?
                  </label>
                  <input
                    type="date"
                    value={newReflection.date}
                    onChange={(e) =>
                      setNewReflection({
                        ...newReflection,
                        date: e.target.value,
                      })
                    }
                    style={{ ...inputStyle, width: "100%" }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontSize: "12px",
                    }}
                  >
                    How are you feeling? *
                  </label>
                  <div style={{ position: "relative" }}>
                    <div
                      onClick={() => setShowOptions(!showOptions)}
                      style={{
                        ...inputStyle,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        cursor: "pointer",
                        padding: "12px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <img
                          src={
                            feelings.find((f) => f.value === selectedFeeling)
                              ?.icon
                          }
                          alt=""
                          style={{ width: "25px" }}
                        />
                        <span>{selectedFeeling}</span>
                      </div>
                      <img
                        src="./icons/arrow.png"
                        alt=""
                        style={{ width: "15px" }}
                      />
                    </div>
                    {showOptions && (
                      <>
                        <div
                          style={{
                            position: "absolute",
                            top: "100%",
                            left: 0,
                            right: 0,
                            background: "#fff",
                            border: "1px solid #ccc",
                            borderRadius: "8px",
                            maxHeight: "200px",
                            overflowY: "auto",
                            zIndex: 10,
                            marginTop: "4px",
                          }}
                        >
                          {feelings.map((f) => (
                            <div
                              key={f.value}
                              onClick={() => {
                                setSelectedFeeling(f.value);
                                setShowOptions(false);
                              }}
                              style={{
                                padding: "10px",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                background:
                                  selectedFeeling === f.value
                                    ? "#D6E6FE80"
                                    : "transparent",
                              }}
                            >
                              <img
                                src={f.icon}
                                alt=""
                                style={{ width: "20px" }}
                              />
                              {f.label}
                            </div>
                          ))}
                        </div>
                        <div
                          onClick={() => setShowOptions(false)}
                          style={{ position: "fixed", inset: 0, zIndex: 9 }}
                        />
                      </>
                    )}
                  </div>
                </div>
              </div>

              <textarea
                rows="6"
                placeholder="Starting a new job feels like opening a fresh chapter..."
                value={newReflection.text}
                onChange={(e) =>
                  setNewReflection({ ...newReflection, text: e.target.value })
                }
                style={{
                  ...inputStyle,
                  height: "198px",
                  resize: "vertical",
                  fontFamily: "Poppins",
                }}
              />

              {/* Anonymous Toggle */}
              <div style={toggleBox}>
                <label
                  style={toggleLabel}
                  onClick={() => setIsAnonymousOn(!isAnonymousOn)}
                >
                  <div style={toggleSwitch(isAnonymousOn)} />
                  Share anonymously with others
                </label>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#00000080",
                    margin: "4px 0 0",
                  }}
                >
                  Let others read this reflection in the explore section
                  (completely anonymous)
                </p>
              </div>

              {/* Location Toggle */}
              <div style={toggleBox}>
                <label
                  style={toggleLabel}
                  onClick={() => setIsLocationOn(!isLocationOn)}
                >
                  <div style={toggleSwitch(isLocationOn)} />
                  Share your Location with others
                </label>
              </div>

              <button onClick={handleSaveReflection} style={saveBtn}>
                Save Reflection
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer – Full Width, Flush Left & Right */}
      <footer
        style={{
          padding: "40px 24px",
          color: "rgba(0, 0, 0, 0.5)",
          fontSize: "12px",
          fontFamily: "Poppins",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            maxWidth: "none",
            margin: "0 auto",
            padding: "0",
          }}
        >
          {/* Flush Left: Copyright */}
          <p style={{ margin: 0, whiteSpace: "nowrap", textAlign: "left" }}>
            © 2025 Into the Station. All rights reserved.
          </p>

          {/* Flush Right: Links */}
          <div style={{ display: "flex", gap: "104px", flexWrap: "nowrap" }}>
            <a
              href="/privacy-policy"
              style={{
                color: "rgba(0, 0, 0, 0.5)",
                textDecoration: "none",
                fontFamily: "Poppins",
                whiteSpace: "nowrap",
              }}
            >
              Privacy Policy
            </a>
            <a
              href="/terms-conditions"
              style={{
                color: "rgba(0, 0, 0, 0.5)",
                textDecoration: "none",
                fontFamily: "Poppins",
                whiteSpace: "nowrap",
              }}
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* Reusable Styles */
const inputStyle = {
  width: "100%",
  padding: "10px",
  fontSize: "14px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  marginBottom: "10px",
  fontFamily: "Poppins",
};

const actionBtn = {
  backgroundColor: "#758E4F",
  color: "#FFF",
  padding: "10px 20px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: 600,
  fontFamily: "Poppins",
};

const deleteBtn = {
  backgroundColor: "#E53935",
  color: "#FFF",
  padding: "10px 20px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: 600,
  fontFamily: "Poppins",
};

const saveBtn = {
  width: "100%",
  padding: "12px 16px",
  background: "#2370E2",
  color: "#FFFFFF",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "14px",
  fontWeight: 400,
  fontFamily: "Poppins",
  marginTop: "16px",
};

const toggleBox = {
  background: "#758E4F33",
  borderRadius: "9px",
  padding: "16px",
  marginBottom: "16px",
};

const toggleLabel = {
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
  fontSize: "14px",
  color: "#000000",
  marginBottom: "4px",
};

const toggleSwitch = (isOn) => ({
  width: "40px",
  height: "20px",
  background: isOn ? "#2370E2" : "#ccc",
  borderRadius: "10px",
  position: "relative",
  marginRight: "12px",
  transition: "background 0.2s",
  "::before": {
    content: '""',
    width: "16px",
    height: "16px",
    background: "#FFFFFF",
    borderRadius: "50%",
    position: "absolute",
    top: "2px",
    left: isOn ? "22px" : "2px",
    transition: "left 0.2s",
  },
});

export default MyJourney;