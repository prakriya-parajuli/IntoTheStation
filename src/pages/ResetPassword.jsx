import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";

function ResetPassword() {
  const { token } = useParams(); 
  const [message, setMessage] = useState(""); 

  const handleReset = (e) => {
    e.preventDefault();
   
    console.log("Dummy reset with token:", token);
    setMessage(`Password reset completed `);
    
    window.location.href = "/login";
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
              src="/reset2.png"
              alt="Reset Password Background"
              style={{
                width: "840px",
                height: "770px",
                position: "absolute",
                top: 0,
                left: 0,
              }}
              onError={(e) => console.error("Failed to load reset password image", e)}
            />
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "840px",
                height: "770px",
                backgroundColor: "#0000004D",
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

        {/* Right Side Reset Form */}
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
            gap: "20px",
            zIndex: 1,
            boxShadow: "0px 4px 10px 0px #00000040",
            top: "-95px",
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
            Set New Password
          </h2>
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "14px",
              lineHeight: "20px",
              letterSpacing: "-4%",
              color: "#3D3D3D",
              margin: "0 0 20px",
              textAlign: "center",
              verticalAlign: "middle",
            }}
          >
            Enter your details below to create your account and start your journey.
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
             Password
              <input
                type="password"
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
               
              />
            </label>
            <label
              style={{
                fontFamily: "Poppins",
                fontWeight: 400,
                fontSize: "16px",
                color: "#000000",
              }}
            >
              Confirm Password
              <input
                type="password"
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
                
              />
            </label>
            {message && <p style={{ color: message.includes("success") ? "#28a745" : "#dc3545" }}>{message}</p>}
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
                animationDuration: "0ms", 
              }}
            >
              Submit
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
            }}
          >
            
          </p>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;