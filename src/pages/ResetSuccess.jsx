import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function ResetSuccess() {
  const location = useLocation();
  const email = location.state?.email || "sarahchen123@gmail.com";
  const token = location.state?.token || "abc123";

  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = `/reset-password/${token}`; 
    }, 2000); 
    return () => clearTimeout(timer);
  }, [token]);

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
              src="/reset1.png"
              alt="Reset Success Background"
              style={{
                width: "840px",
                height: "770px",
                position: "absolute",
                top: 0,
                left: 0,
              }}
              onError={(e) =>
                console.error("Failed to load reset success image", e)
              }
            />
            <div
              style={{
                position: "absolute",
                top: "0px",
                left: "0px",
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

        {/* Right Side Success Message */}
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
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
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
            }}
          >
            Forgot Password?
          </h2>
          <p
            style={{
              width: "448px",
              height: "90px",
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "100%",
              color: "#00000099",
              margin: "0 0 20px",
            }}
          >
            An email has been sent to your account. Please <br />
            follow the instructions there to complete <br /> resetting your
            password.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ResetSuccess;
