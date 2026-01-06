import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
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

  return (
    <>
      {/* === MODERN NAVBAR (Updated with Profile Dropdown) === */}
      {isLoggedIn && (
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

            {/* Explore Stations + Profile Dropdown */}
            <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
              {" "}
              {/* ← Increased gap */}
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
                          navigate("/profile");
                          setShowProfileDropdown(false);
                        }}
                      >
                        Profile
                        <span style={{ fontSize: "14px", color: "#A0AEC0" }}>
                          ›
                        </span>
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
                        <span style={{ fontSize: "14px", color: "#A0AEC0" }}>
                          ›
                        </span>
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
                        <span style={{ fontSize: "14px", color: "#A0AEC0" }}>
                          ›
                        </span>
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
                        <span style={{ fontSize: "14px", color: "#A0AEC0" }}>
                          ›
                        </span>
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
                        <span style={{ fontSize: "14px", color: "#A0AEC0" }}>
                          ›
                        </span>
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
                        <span style={{ fontSize: "14px", color: "#A0AEC0" }}>
                          ›
                        </span>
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
                        <span style={{ fontSize: "14px", color: "#A0AEC0" }}>
                          ›
                        </span>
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
      )}

      {/* Dashboard Image */}
      <img
        src="./dash.png"
        alt="Dashboard Image"
        style={{
          width: "311.9567222404258px",
          height: "309.1230430760316px",
          position: "absolute",
          top: "110.97px",
          left: "70.78px",
        }}
      />

      {/* Main Content */}
      <div
        style={{
          padding: "0",
          fontFamily: "Poppins, sans-serif",
          minHeight: "100vh",
          backgroundColor: "#FFFFFF",
          position: "relative",
          width: "1440px",
          maxWidth: "100%",
          margin: "0 auto",
          marginTop: isLoggedIn ? "90px" : "0",
          paddingTop: "40px",
        }}
      >
        {/* Welcome back to your journey */}
        <h1
          style={{
            width: "643px",
            maxWidth: "90%",
            margin: "0 auto 16px",
            fontFamily: "Poppins",
            fontWeight: 600,
            fontSize: "40px",
            lineHeight: "1.2",
            letterSpacing: "2%",
            textAlign: "center",
            color: "#758E4F",
          }}
        >
          Welcome back to your journey
        </h1>

        <p
          style={{
            width: "1279px",
            maxWidth: "90%",
            margin: "0 auto 40px",
            fontFamily: "Poppins",
            fontWeight: 400,
            fontSize: "20px",
            lineHeight: "1.5",
            letterSpacing: "2%",
            textAlign: "center",
            color: "#00000099",
          }}
        >
          Continue exploring your path through life's stations
        </p>

        {/* Write New Reflection Button */}
        <button
          onClick={() => navigate("/my-journey")}
          style={{
            width: "409px",
            maxWidth: "90%",
            height: "134px",
            margin: "0 auto 60px",
            display: "block",
            position: "relative",
            color: "#2370E2",
            backgroundColor: "transparent",
            border: "2px solid #2370E2",
            borderRadius: "8px",
            fontFamily: "Poppins",
            fontWeight: 600,
            fontSize: "24px",
            cursor: "pointer",
            padding: "0",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "10px",
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            <img
              src="./icons/pen-line.png"
              alt="Pen Icon"
              style={{ width: "34px" }}
            />
          </div>
          Write New Reflection
        </button>

        {/* Recent Reflections & Journey Insights - Side by Side */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            justifyContent: "center",
            flexWrap: "wrap",
            padding: "0 24px",
          }}
        >
          {/* Recent Reflections */}
          <div
            style={{
              width: "628px",
              maxWidth: "100%",
              minHeight: "580px",
              backgroundColor: "#758E4F33",
              padding: "20px",
              borderRadius: "8px",
              boxShadow: "0px 4px 10px 0px #00000040",
              position: "relative",
            }}
          >
            <img
              src="./Rectangle.png"
              alt="Background"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                marginTop: "-1px",
                marginLeft: "-5px",
                zIndex: 0,
              }}
            />
            <h2
              style={{
                fontFamily: "Poppins",
                fontWeight: 600,
                fontSize: "30px",
                color: "#758E4F",
                margin: "0 0 40px",
                textAlign: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                position: "relative",
                zIndex: 1,
              }}
            >
              <img
                src="./icons/calender.png"
                alt="Calendar"
                style={{ width: "40px" }}
              />
              Recent Reflections
            </h2>

            {/* Reflection Items */}
            {[
              {
                title: "First day at new job",
                date: "2024-06-09",
                mood: "Grateful",
              },
              {
                title: "last day at internship",
                date: "2024-06-09",
                mood: "Burnout",
              },
              { title: "moving cities", date: "2024-06-08", mood: "Joy" },
            ].map((ref, i) => (
              <div
                key={i}
                style={{
                  background: "#FFFFFF",
                  width: "100%",
                  maxWidth: "511px",
                  margin: "0 auto 15px",
                  height: "80px",
                  borderRadius: "16px",
                  padding: "15px 27px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontFamily: "Poppins",
                }}
              >
                <div>
                  <p
                    style={{ fontSize: "20px", color: "#000000", margin: "0" }}
                  >
                    {ref.title}
                  </p>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#00000099",
                      margin: "0",
                    }}
                  >
                    {ref.date}
                  </p>
                </div>
                <span
                  style={{
                    background: "#2370E233",
                    color: "#2370E2",
                    borderRadius: "8px",
                    padding: "4px 19px",
                    fontSize: "14px",
                    fontWeight: 400,
                  }}
                >
                  {ref.mood}
                </span>
              </div>
            ))}

            <button
              onClick={() => navigate("/my-journey")}
              style={{
                width: "100%",
                maxWidth: "565px",
                height: "48px",
                borderRadius: "8px",
                backgroundColor: "#758E4F",
                color: "#FFFFFF",
                border: "none",
                margin: "25px auto 0",
                display: "block",
                cursor: "pointer",
                fontFamily: "Poppins",
                fontWeight: 400,
                fontSize: "14px",
              }}
            >
              View All
            </button>
          </div>

          {/* Journey Insights */}
          <div
            style={{
              width: "628px",
              maxWidth: "100%",
              minHeight: "570px",
              backgroundColor: "#758E4F33",
              padding: "20px",
              borderRadius: "8px",
              boxShadow: "0px 4px 10px 0px #00000040",
              position: "relative",
            }}
          >
            <h2
              style={{
                fontSize: "24px",
                fontWeight: 600,
                color: "#758E4F",
                marginBottom: "15px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <img src="./icons/up.png" alt="Up" style={{ width: "44px" }} />
              Journey Insights
            </h2>

            {[
              { icon: "./icons/three.png", label: "Total stations" },
              { icon: "./icons/three.png", label: "Day Streak" },
              { icon: "./icons/🥰.png", label: "Top emotion" },
            ].map((insight, i) => (
              <div
                key={i}
                style={{
                  background: "#FFFFFF",
                  width: "100%",
                  maxWidth: "511px",
                  margin: "0 auto 15px",
                  height: "80px",
                  borderRadius: "16px",
                  padding: "15px 27px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontFamily: "Poppins",
                }}
              >
                <img src={insight.icon} alt="" style={{ width: "16px" }} />
                <span style={{ fontSize: "23px", color: "#000000" }}>
                  {insight.label}
                </span>
              </div>
            ))}

            <img
              src="./Rectangle2.png"
              alt="Background"
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                marginRight: "-1px",
                marginBottom: "-1px",
                zIndex: 0,
              }}
            />
          </div>
        </div>

        {/* Footer – pushed left & right, no background */}
        <footer
          style={{
            padding: "40px 24px",
            textAlign: "center",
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
              maxWidth: "1440px",
              margin: "0 auto",
              padding: "0 24px",
              flexWrap: "nowrap",
            }}
          >
            {/* Far Left: Copyright */}
            <p style={{ margin: 0, whiteSpace: "nowrap", textAlign: "left" }}>
              © 2025 Into the Station. All rights reserved.
            </p>

            {/* Far Right: Links */}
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
    </>
  );
}

export default Dashboard;
