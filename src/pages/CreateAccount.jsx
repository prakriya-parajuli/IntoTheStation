import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function CreateAccount() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log("Create account attempt with:", { name, email, password });
    // In a real app, send data to API for registration
    console.log(`Account created successfully! Date: June 24, 2025, 02:14 PM +0545`);
    navigate("/login");
  };

  return (
    <div
      style={{
        backgroundColor: "#FFFFFF",
        padding: "40px 20px",
        fontFamily: "Poppins",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: "1440px",
          margin: "100px auto 0",
          position: "relative",
          display: "flex",
          height: "865px",
          width: "1440px",
          top: "10px",
        }}
      >
        {/* Left Side Image */}
        <div
          style={{
            width: "840px",
            height: "865px",
            position: "absolute",
            left: "-110px",
            top: "-95px",
            zIndex: 0,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "840px",
              height: "865px",
            }}
          >
            <img
              src="/createAccountImage.png"
              alt="Create Account Background"
              style={{
                width: "950px",
                height: "865px",
              }}
              onError={(e) =>
                console.error("Failed to load create account image", e)
              }
            />
            <div
              style={{
                position: "absolute",
                width: "171px",
                height: "15px",
                top: "40.32px",
                left: "334.5px",
                gap: "10px",
                fontFamily: "Poppins",
                fontWeight: 400,
                fontSize: "22px",
                lineHeight: "24px",
                letterSpacing: "0%",
                verticalAlign: "middle",
                color: "#FFFFFF",
              }}
            >
              <img src="/icons/Group1.png" alt="" /> Into The Station
            </div>
            <div
              style={{
                position: "absolute",
                width: "623px",
                height: "264px",
                top: "86px",
                left: "109px",
                fontFamily: "Noto Serif",
                fontWeight: 500,
                fontSize: "96px",
                lineHeight: "88px",
                letterSpacing: "-12%",
                textAlign: "center",
                color: "#FFFFFF",
              }}
            >
              Map your life as a journey through stations
            </div>
          </div>
        </div>

        {/* Create Account Form Section */}
        <div
          style={{
            width: "600px",
            height: "815px",
            left: "730px",
            position: "absolute",
            backgroundColor: "#FFFFFF",
            padding: "24px 136px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            top: "-94px",
            zIndex: 1,
            boxShadow: "0px 4px 10px 0px #00000040",
          }}
        >
          <h2
            style={{
              width: "382px",
              height: "64px",
              fontFamily: "Noto Serif",
              fontWeight: 600,
              fontSize: "48px",
              lineHeight: "64px",
              letterSpacing: "-6%",
              textAlign: "left",
              verticalAlign: "middle",
              color: "#121212",
              margin: "0",
            }}
          >
            Create an account
          </h2>
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "14px",
              lineHeight: "20px",
              letterSpacing: "-4%",
              textAlign: "left",
              verticalAlign: "middle",
              color: "#3D3D3D",
              margin: "0 0 20px",
            }}
          >
            Enter your details below to create your account and start your
            journey.
          </p>
          <form
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              width: "100%",
            }}
            onSubmit={handleSubmit}
          >
            <label
              style={{
                fontFamily: "Inter",
                fontWeight: 400,
                fontSize: "16px",
                color: "#000000",
              }}
            >
              Name
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  width: "100%",
                  height: "50px",
                  padding: "10px",
                  border: "1px solid #D1D5DB",
                  borderRadius: "5px",
                  fontFamily: "Inter",
                  fontWeight: 400,
                  fontSize: "16px",
                  marginTop: "5px",
                }}
              />
            </label>
            <label
              style={{
                fontFamily: "Inter",
                fontWeight: 400,
                fontSize: "16px",
                color: "#000000",
              }}
            >
              Email
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: "100%",
                  height: "50px",
                  padding: "10px",
                  border: "1px solid #D1D5DB",
                  borderRadius: "5px",
                  fontFamily: "Inter",
                  fontWeight: 400,
                  fontSize: "16px",
                  marginTop: "5px",
                }}
              />
            </label>
            <label
              style={{
                fontFamily: "Inter",
                fontWeight: 400,
                fontSize: "16px",
                color: "#000000",
                position: "relative",
              }}
            >
              Password
              <div style={{ position: "relative", width: "100%" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    width: "100%",
                    height: "50px",
                    padding: "10px",
                    border: "1px solid #D1D5DB",
                    borderRadius: "5px",
                    fontFamily: "Inter",
                    fontWeight: 400,
                    fontSize: "16px",
                    marginTop: "5px",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    transition: "none",
                  }}
                >
                  <img
                    src={showPassword ? "/icons/eye.png" : "/icons/eyeoff.png"}
                    alt={showPassword ? "Show password" : "Hide password"}
                    style={{ width: "20px", height: "20px" }}
                  />
                </button>
              </div>
            </label>
            <label
              style={{
                fontFamily: "Inter",
                fontWeight: 400,
                fontSize: "16px",
                color: "#000000",
                position: "relative",
              }}
            >
              Confirm Password
              <div style={{ position: "relative", width: "100%" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  style={{
                    width: "100%",
                    height: "50px",
                    padding: "10px",
                    border: "1px solid #D1D5DB",
                    borderRadius: "5px",
                    fontFamily: "Inter",
                    fontWeight: 400,
                    fontSize: "16px",
                    marginTop: "5px",
                  }}
                />
              </div>
            </label>
            <button
              type="submit"
              style={{
                width: "100%",
                height: "50px",
                borderRadius: "8px",
                padding: "10px",
                backgroundColor: "#2370E2",
                color: "#FFFFFF",
                border: "none",
                cursor: "pointer",
                fontFamily: "Inter",
                fontWeight: 500,
                fontSize: "16px",
              }}
            >
              Create Account
            </button>
          </form>
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "14px",
              color: "#000000",
              textAlign: "center",
              margin: "20px 0",
            }}
          >
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                color: "#2370E2",
                textDecoration: "none",
                fontFamily: "Inter",
              }}
            >
              Sign in
            </Link>
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              marginTop: "10px",
            }}
          >
            <p
              style={{
                fontFamily: "Inter",
                fontWeight: 400,
                fontSize: "14px",

                color: "#6B6B6B",
                textAlign: "center",
                margin: "0",
              }}
            >
              Or continue with
            </p>
            <div
              style={{
                display: "flex",
                gap: "20px",
                justifyContent: "center",
              }}
            >
              <button
                style={{
                  width: "150px",
                  height: "50px",
                  border: "1px solid #D1D5DB",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  backgroundColor: "#FFFFFF",
                  cursor: "pointer",
                  fontFamily: "Inter",
                }}
              >
                <img
                  src="/icons/google.png"
                  alt="Google"
                  style={{ width: "20px", height: "20px" }}
                />
                Google
              </button>
              <button
                style={{
                  width: "150px",
                  height: "50px",
                  border: "1px solid #D1D5DB",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  backgroundColor: "#FFFFFF",
                  cursor: "pointer",
                  fontFamily: "Inter",
                }}
              >
                <img
                  src="/icons/facebook.png"
                  alt="Facebook"
                  style={{ width: "20px", height: "20px" }}
                />
                Facebook
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateAccount;