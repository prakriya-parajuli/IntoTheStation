import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleReset = (e) => {
    e.preventDefault();
    console.log("Reset email sent to:", email);
    // Simulate token generation (in a real app, this would come from an API)
    const dummyToken = "abc123"; // Replace with actual token from API
    navigate("/reset-success", { state: { email, token: dummyToken } });
  };

  const handleEmailClick = () => {
    if (!email) {
      setEmail("sarahchen123@gmail.com");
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
          height: "770px",
          width: "1440px",
          top: "10px",
        }}
      >
        {/* Left Side Image with Overlay */}
        <div
          style={{
            width: "840px",
            height: "770px",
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
              height: "770px",
            }}
          >
            <img
              src="/forgot.png"
              alt="Forgot Password Background"
              style={{
                width: "840px",
                height: "770px",
                position: "absolute",
                top: 0,
                left: 0,
              }}
              onError={(e) =>
                console.error("Failed to load forgot password image", e)
              }
            />
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "840px",
                height: "770px",
                backgroundColor: "#00000033",
                zIndex: 1,
              }}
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
                zIndex: 2,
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
                zIndex: 2,
              }}
            >
              Map your life as a journey through stations
            </div>
          </div>
        </div>

        {/* Forgot Password Form Section */}
        <div
          style={{
            width: "600px",
            height: "720px",
            left: "730px",
            position: "absolute",
            backgroundColor: "#FFFFFF",
            padding: "24px 136px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            top: "-95px",
            zIndex: 1,
            boxShadow: "0px 4px 10px 0px #00000040",
          }}
        >
          <h2
            style={{
              fontFamily: "Noto Serif",
              fontWeight: 600,
              fontSize: "48px",
              lineHeight: "64px",
              color: "#121212",
              margin: "0",
              letterSpacing: "-6%",
              textAlign: "center",
              verticalAlign: "middle",
            }}
          >
            Forgot Password?
          </h2>
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "15px",
              lineHeight: "100%",
              letterSpacing: "0px",
              color: "#00000099",
              margin: "0 0 20px",
              textAlign: "center",
              verticalAlign: "middle",
            }}
          >
            Don’t worry! it happens, Please enter <br />
            email address.
          </p>
          <form
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              width: "100%",
            }}
            onSubmit={handleReset}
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
                onClick={handleEmailClick}
              />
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
                fontFamily: "Poppins",
                fontWeight: 500,
                fontSize: "16px",
              }}
            >
              Reset Password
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
              letterSpacing: "-4%",
              top: "1px",
              gap: "20px",
            }}
          >
            <Link
              to="/login"
              style={{
                color: "#2370E2",
                textDecoration: "none",
              }}
            >
              <img src="./icons/back.png" alt="" /> Back to Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
