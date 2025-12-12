import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("sarahchen123@gmail.com");
  const [password, setPassword] = useState("sarahchen123");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple authentication check
    if (email === "sarahchen123@gmail.com" && password === "sarahchen123") {
      console.log("Login successful! Date: June 27, 2025, 09:41 AM +0545");
      localStorage.setItem("isLoggedIn", "true");
      navigate("/dashboard");
    } else {
      alert("Invalid email or password!");
    }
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
        {/* Right Side Image Carousel */}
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
              height: "2595px",
              animation: "slideVertical 3000ms infinite",
              animationTimingFunction: "ease-out",
            }}
          >
            {/* loginImage.png - 1st (becomes 2nd) */}
            <div
              style={{
                position: "absolute",
                width: "840px",
                height: "865px",
                top: "0",
                left: "20px",
                backgroundColor: "#00000033",
              }}
            >
              <img
                src="/loginImage.png"
                alt="Login Background 1"
                style={{
                  width: "840px",
                  height: "865px",
                  backgroundColor: "#00000033",
                }}
                onError={(e) => console.error("Failed to load image 1", e)}
              />
              <div
                style={{
                  position: "absolute",
                  width: "203px",
                  height: "21.35px",
                  top: "40.32px",
                  left: "318.5px",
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

            {/* login2.png - 2nd (becomes 3rd) */}
            <div
              style={{
                position: "absolute",
                width: "840px",
                height: "865px",
                top: "865px",
                left: "20px",
              }}
            >
              <img
                src="/login2.png"
                alt="Login Background 2"
                style={{
                  width: "840px",
                  height: "865px",
                }}
                onError={(e) => console.error("Failed to load image 2", e)}
              />
              <div
                style={{
                  position: "absolute",
                  width: "203px",
                  height: "21.35px",
                  top: "40.32px",
                  left: "318.5px",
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
                  width: "636px",
                  height: "264px",
                  top: "86px",
                  left: "102px",
                  fontFamily: "Noto Serif",
                  fontWeight: 500,
                  fontSize: "96px",
                  lineHeight: "88px",
                  letterSpacing: "-12%",
                  textAlign: "center",
                  color: "#FFFFFF",
                }}
              >
                At every stop, a new journey unfolds
              </div>
            </div>

            {/* login3.png - 3rd (becomes 1st) */}
            <div
              style={{
                position: "absolute",
                width: "840px",
                height: "865px",
                top: "1730px",
                left: "20px",
              }}
            >
              <img
                src="/login3.png"
                alt="Login Background 3"
                style={{
                  width: "840px",
                  height: "865px",
                }}
                onError={(e) => console.error("Failed to load image 3", e)}
              />
              <div
                style={{
                  position: "absolute",
                  width: "203px",
                  height: "21.35px",
                  top: "40.32px",
                  left: "318.5px",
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
                  width: "731px",
                  height: "176px",
                  top: "86px",
                  left: "54px",
                  fontFamily: "Noto Serif",
                  fontWeight: 500,
                  fontSize: "96px",
                  lineHeight: "88px",
                  letterSpacing: "-12%",
                  textAlign: "center",
                  color: "#FFFFFF",
                }}
              >
                What’s Your Station Today?
              </div>
            </div>
          </div>
        </div>

        {/* Login Form Section */}
        <div
          style={{
            width: "600px",
            height: "815px",
            left: "730px",
            top: "-94px",
            position: "absolute",
            backgroundColor: "#FFFFFF",
            padding: "24px 136px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            zIndex: 1,
            boxShadow: "0px 4px 10px 0px #00000040",
          }}
        >
          <h2
            style={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: "40px",
              lineHeight: "100%",
              color: "#121212",
              margin: "0",
            }}
          >
            Welcome Back
          </h2>
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "100%",
              color: "#00000099",
              margin: "0 0 20px",
            }}
          >
            Sign in to your account to continue your journey.
          </p>
          <form
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              width: "100%",
            }}
            onSubmit={handleLogin}
          >
            <label
              style={{
                fontFamily: "Poppins",
                fontWeight: 400,
                fontSize: "16px",
                color: "#000000",
              }}
            >
              Email
              <input
                type="email"
                placeholder="Enter your email"
                style={{
                  width: "100%",
                  height: "50px",
                  padding: "10px",
                  border: "1px solid #D1D5DB",
                  borderRadius: "5px",
                  fontFamily: "Poppins",
                  fontWeight: 400,
                  fontSize: "16px",
                  marginTop: "5px",
                }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label
              style={{
                fontFamily: "Poppins",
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
                  style={{
                    width: "100%",
                    height: "50px",
                    padding: "10px",
                    border: "1px solid #D1D5DB",
                    borderRadius: "5px",
                    fontFamily: "Poppins",
                    fontWeight: 400,
                    fontSize: "16px",
                    marginTop: "5px",
                  }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: "Poppins",
                fontWeight: "400",
                fontSize: "14px",
              }}
            >
              <label>
                <input type="checkbox" style={{ marginRight: "5px" }} />
                Remember me
              </label>
              <Link
                to="/forgot-password"
                style={{
                  color: "#2370E2",
                  textDecoration: "none",
                }}
              >
                Forgot password?
              </Link>
            </div>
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
                fontFamily: "Poppins",
                fontWeight: 500,
                fontSize: "16px",
              }}
            >
              Sign In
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
            Don’t have an account?{" "}
            <Link
              to="/create-account"
              style={{
                color: "#2370E2",
                textDecoration: "none",
              }}
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
      <style>
        {`
          @keyframes slideVertical {
            0% {
              transform: translateY(0);
            }
            33.33% {
              transform: translateY(0);
            }
            33.34% {
              transform: translateY(-865px);
            }
            66.66% {
              transform: translateY(-865px);
            }
            66.67% {
              transform: translateY(-1730px);
            }
            100% {
              transform: translateY(-1730px);
            }
          }
        `}
      </style>
    </div>
  );
}

export default Login;