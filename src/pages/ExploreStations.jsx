import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ExploreStations() {
  const navigate = useNavigate();

  // Dropdown state
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const dropdownRef = useRef(null);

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

  const stations = [
    {
      id: 1,
      title: "Joy",
      content: "It's going to be hard, but I am ready!!!",
      author: "Anonymous Wanderer #123",
      location: "Unknown Location",
      likes: 23,
      comments: 2,
      date: "3w ago",
    },
    {
      id: 2,
      title: "Joy",
      content: "It's going to be hard, but I am ready!!!",
      author: "Anonymous Wanderer #123",
      location: "Unknown Location",
      likes: 23,
      comments: 2,
      date: "3w ago",
    },
    {
      id: 3,
      title: "Joy",
      content: "It's going to be hard, but I am ready!!!",
      author: "Anonymous Wanderer #123",
      location: "Unknown Location",
      likes: 23,
      comments: 2,
      date: "3w ago",
    },
    {
      id: 4,
      title: "Burnout",
      content:
        "It's been three months since my breakup, and today I woke up and actually felt okay, I didn't immediately think about them. Maybe healing isn't linear, but I'm making progress.",
      author: "Mark Lee",
      location: "San Francisco Bay Area",
      likes: 23,
      comments: 1,
      date: "89w ago",
    },
    {
      id: 5,
      title: "Burnout",
      content:
        "It's been three months since my breakup, and today I woke up and actually felt okay, I didn't immediately think about them. Maybe healing isn't linear, but I'm making progress.",
      author: "Mark Lee",
      location: "San Francisco Bay Area",
      likes: 23,
      comments: 1,
      date: "89w ago",
    },
    {
      id: 6,
      title: "Burnout",
      content:
        "It's been three months since my breakup, and today I woke up and actually felt okay, I didn't immediately think about them. Maybe healing isn't linear, but I'm making progress.",
      author: "Mark Lee",
      location: "San Francisco Bay Area",
      likes: 23,
      comments: 1,
      date: "89w ago",
    },
  ];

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

  const sortOptions = [
    { value: "Recent", icon: "./icons/plant.png", label: "Recent" },
    { value: "Oldest", icon: "./icons/hope.png", label: "Oldest" },
  ];

  const [selectedFeeling, setSelectedFeeling] = useState("All Stations");
  const [showFeelingOptions, setShowFeelingOptions] = useState(false);
  const [selectedSort, setSelectedSort] = useState("Recent");
  const [showSortOptions, setShowSortOptions] = useState(false);

  return (
    <div style={{ fontFamily: "Poppins, sans-serif" }}>
      {/* Navbar */}
      <nav
        style={{
          width: "100%",
          maxWidth: "2040px",
          height: "80px",
          background: "#FFFFFF",
          boxShadow: "0px 4px 10.2px 0px #758E4F33",
          backdropFilter: "blur(10px)",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 2000,
          fontFamily: "Poppins, sans-serif",
        }}
      >
        <div
          style={{
            maxWidth: "1690px",
            height: "100%",
            margin: "0 auto",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <a
            href="/"
            style={{
              fontFamily: "Poppins",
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

          {/* Center + Right: Explore Stations + Profile Dropdown */}
          <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
            {/* Explore Stations */}
            <a
              href="/explore-stations"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "16px",
                color: "#00000080",
                textDecoration: "none",
                fontFamily: "Poppins",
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
                  style={{ width: "16px", height: "16px" }}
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
                        navigate("/profile");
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
                        navigate("/inbox");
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
                        navigate("/notifications");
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
                        navigate("/help");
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
                        navigate("/settings");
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
      <section
        style={{
          backgroundColor: "#F7FAFC",
          padding: "120px 24px 60px",
          minHeight: "100vh",
          fontFamily: "Poppins, sans-serif",
        }}
      >
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <h1
              style={{
                fontSize: "40px",
                fontWeight: 600,
                color: "#758E4F",
                margin: "0 0 8px 0",
                fontFamily: "Poppins",
              }}
            >
              Discover & Connect
            </h1>
            <p
              style={{
                fontSize: "18px",
                color: "rgba(0, 0, 0, 0.6)",
                margin: 0,
                lineHeight: "1.5",
                fontFamily: "Poppins",
              }}
            >
              Explore anonymous reflections, connect with mentors, and find your
              community
              <br />
              through shared experiences.
            </p>
          </div>

          {/* Search & Filters */}
          <div
            style={{
              backgroundColor: "#D9D9D980",
              borderRadius: "12px",
              padding: "24px",
              marginBottom: "32px",
              display: "flex",
              gap: "16px",
              alignItems: "center",
              fontFamily: "Poppins",
            }}
          >
            <input
              type="text"
              placeholder="Search reflections by content or station type..."
              style={{
                flex: 1,
                height: "50px",
                padding: "0 16px",
                border: "1px solid #2370E2CC",
                borderRadius: "8px",
                fontSize: "16px",
                outline: "none",
                fontFamily: "Poppins",
              }}
            />

            {/* Feeling Dropdown */}
            <div style={{ position: "relative", width: "190px" }}>
              <div
                onClick={() => setShowFeelingOptions(!showFeelingOptions)}
                style={{
                  height: "50px",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  backgroundColor: "#fff",
                  padding: "0 12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  fontFamily: "Poppins",
                }}
              >
                <span style={{ fontSize: "14px" }}>{selectedFeeling}</span>
                <img
                  src="./icons/arrow.png"
                  alt="Down Arrow"
                  style={{ width: "12px" }}
                />
              </div>
              {showFeelingOptions && (
                <>
                  <div
                    style={{
                      position: "absolute",
                      top: "56px",
                      left: 0,
                      width: "100%",
                      backgroundColor: "#fff",
                      border: "1px solid #ccc",
                      borderRadius: "8px",
                      maxHeight: "200px",
                      overflowY: "auto",
                      zIndex: 10,
                      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                      fontFamily: "Poppins",
                    }}
                  >
                    <div
                      onClick={() => {
                        setSelectedFeeling("All Stations");
                        setShowFeelingOptions(false);
                      }}
                      style={{
                        padding: "10px 12px",
                        cursor: "pointer",
                        backgroundColor:
                          selectedFeeling === "All Stations"
                            ? "#D6E6FE80"
                            : "transparent",
                        fontSize: "14px",
                      }}
                    >
                      All Stations
                    </div>
                    {feelings.map((f) => (
                      <div
                        key={f.value}
                        onClick={() => {
                          setSelectedFeeling(f.value);
                          setShowFeelingOptions(false);
                        }}
                        style={{
                          padding: "10px 12px",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          backgroundColor:
                            selectedFeeling === f.value
                              ? "#D6E6FE80"
                              : "transparent",
                          fontSize: "14px",
                        }}
                      >
                        <img src={f.icon} alt="" style={{ width: "18px" }} />
                        {f.label}
                      </div>
                    ))}
                  </div>
                  <div
                    onClick={() => setShowFeelingOptions(false)}
                    style={{ position: "fixed", inset: 0, zIndex: 9 }}
                  />
                </>
              )}
            </div>

            {/* Sort Dropdown */}
            <div style={{ position: "relative", width: "190px" }}>
              <div
                onClick={() => setShowSortOptions(!showSortOptions)}
                style={{
                  height: "50px",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  backgroundColor: "#fff",
                  padding: "0 12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  fontFamily: "Poppins",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <img
                    src={
                      sortOptions.find((o) => o.value === selectedSort)?.icon
                    }
                    alt=""
                    style={{ width: "18px" }}
                  />
                  <span style={{ fontSize: "14px" }}>{selectedSort}</span>
                </div>
                <img
                  src="./icons/arrow.png"
                  alt="Down Arrow"
                  style={{ width: "12px" }}
                />
              </div>
              {showSortOptions && (
                <>
                  <div
                    style={{
                      position: "absolute",
                      top: "56px",
                      left: 0,
                      width: "100%",
                      backgroundColor: "#fff",
                      border: "1px solid #ccc",
                      borderRadius: "8px",
                      zIndex: 10,
                      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                      fontFamily: "Poppins",
                    }}
                  >
                    {sortOptions.map((opt) => (
                      <div
                        key={opt.value}
                        onClick={() => {
                          setSelectedSort(opt.value);
                          setShowSortOptions(false);
                        }}
                        style={{
                          padding: "10px 12px",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          backgroundColor:
                            selectedSort === opt.value
                              ? "#D6E6FE80"
                              : "transparent",
                          fontSize: "14px",
                        }}
                      >
                        <img src={opt.icon} alt="" style={{ width: "18px" }} />
                        {opt.label}
                      </div>
                    ))}
                  </div>
                  <div
                    onClick={() => setShowSortOptions(false)}
                    style={{ position: "fixed", inset: 0, zIndex: 9 }}
                  />
                </>
              )}
            </div>
          </div>

          {/* Station Cards Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "20px",
              marginBottom: "60px",
              fontFamily: "Poppins",
            }}
          >
            {stations.map((station) => (
              <div
                key={station.id}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "12px",
                  padding: "20px",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                  fontFamily: "Poppins",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                  }}
                >
                  <span
                    style={{
                      backgroundColor: "#BEE3F8",
                      color: "#2B6CB0",
                      padding: "4px 12px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: 500,
                    }}
                  >
                    {station.title}
                  </span>
                  <span style={{ fontSize: "12px", color: "#A0AEC0" }}>
                    {station.date}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#2D3748",
                    lineHeight: "1.6",
                    margin: "0 0 16px 0",
                  }}
                >
                  {station.content}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "16px",
                  }}
                >
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      backgroundColor: "#E2E8F0",
                      borderRadius: "50%",
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontSize: "13px",
                        fontWeight: 500,
                        color: "#4A5568",
                      }}
                    >
                      {station.author}
                    </div>
                    <div style={{ fontSize: "12px", color: "#A0AEC0" }}>
                      {station.location}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    fontSize: "13px",
                    color: "#718096",
                  }}
                >
                  <button
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontFamily: "Poppins",
                    }}
                  >
                    <span>❤️</span> {station.likes} likes
                  </button>
                  <button
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontFamily: "Poppins",
                    }}
                  >
                    <span>💬</span> {station.comments} comments
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* SHARE YOUR STORY SECTION */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E2E8F0",
              borderRadius: "16px",
              padding: "32px",
              textAlign: "center",
              maxWidth: "960px",
              margin: "0 auto",
              fontFamily: "Poppins",
            }}
          >
            <h2
              style={{
                fontSize: "28px",
                fontWeight: 600,
                color: "#758E4F",
                margin: "0 0 12px 0",
              }}
            >
              Share Your Story
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "#4A5568",
                margin: "0 0 24px 0",
                lineHeight: "1.6",
              }}
            >
              Your reflection could be exactly what someone else needs to hear
              today.
              <br />
              Join our community and share your experience anonymously.
            </p>
            <div
              style={{ display: "flex", gap: "16px", justifyContent: "center" }}
            >
              <button
                onClick={() => navigate("/my-journey?tab=write")}
                style={{
                  padding: "12px 32px",
                  backgroundColor: "#758E4F",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  fontSize: "16px",
                  fontWeight: 500,
                  cursor: "pointer",
                  minWidth: "160px",
                  fontFamily: "Poppins",
                }}
              >
                Write Reflection
              </button>

              <button
                onClick={() => navigate("/my-journey?tab=timeline")}
                style={{
                  padding: "12px 32px",
                  backgroundColor: "#758E4F",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  fontSize: "16px",
                  fontWeight: 500,
                  cursor: "pointer",
                  minWidth: "160px",
                  fontFamily: "Poppins",
                }}
              >
                View Journey
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer – updated layout */}
      <footer
        style={{
          padding: "40px 24px",
          textAlign: "center",
          color: "rgba(0, 0, 0, 0.5)",
          fontSize: "12px",
          backgroundColor: "#F7FAFC",
          fontFamily: "Poppins",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            maxWidth: "960px",
            margin: "0 auto",
            flexWrap: "nowrap",
          }}
        >
          <p style={{ margin: 0, whiteSpace: "nowrap" }}>
            © 2025 Into the Station. All rights reserved.
          </p>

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

export default ExploreStations;