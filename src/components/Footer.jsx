import { Link } from "react-router-dom";
import backgroundImage from "../../public/background-image.png";

function Footer() {
  return (
    <footer
      style={{
        width: "1445px",
        height: "299.7119478213533px",
        top: "1700px",
        left: "-1.57px",
        transform: "rotate(0.12deg)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.2,
          zIndex: 0,
        }}
      />
      <div
        style={{
          width: "1122px",
          height: "212px",
          top: "35.5px",
          left: "159px",
          color: "#00000080",
          border: "0.5px solid",
          borderImageSource:
            "linear-gradient(90deg, rgba(255, 255, 255, 0.8) 2.4%, rgba(117, 142, 79, 0.8) 50.08%, rgba(255, 255, 255, 0.8) 100%)",
          position: "absolute",
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: "159px",
            height: "30px",
            position: "absolute",
            top: "40px",
            left: "0",
            fontFamily: "Poppins",
            fontWeight: 600,
            fontSize: "20px",
            lineHeight: "100%",
            letterSpacing: "0%",
            color: "#2370E2",
          }}
        >
          Into The Station
        </div>
        <div
          style={{
            width: "452px",
            height: "81px",
            position: "absolute",
            top: "95px",
            left: "0",
            fontFamily: "Poppins",
            fontWeight: 400,
            fontSize: "18px",
            lineHeight: "100%",
            letterSpacing: "2%",
            color: "#00000080",
          }}
        >
          Map your life as a journey through metaphorical stations. Reflect on
          your past, understand your present, and navigate toward your future.
        </div>
        <div
          style={{
            width: "95px",
            height: "170px",
            top: "38.5px",
            left: "926px",
            position: "absolute",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            color: "#2370E2",
            fontFamily: "Poppins",
            fontSize: "15px",
          }}
        >
          <span>Navigation</span>
          <Link to="/" style={{ color: "#00000080", textDecoration: "none" }}>
            Home
          </Link>
          <Link
            to="/my-journey"
            style={{ color: "#00000080", textDecoration: "none" }}
          >
            My Journey
          </Link>
          <Link
            to="/about"
            style={{ color: "#00000080", textDecoration: "none" }}
          >
            About
          </Link>
          <Link
            to="/privacy"
            style={{
              color: "#00000080",
              textDecoration: "none",
              fontSize: "15px",
            }}
          >
            Privacy Policy
          </Link>
        </div>
        <div
          style={{
            fontFamily: "Poppins",
            fontSize: "15px",
            width: "131px",
            height: "170px",
            top: "38.5px",
            left: "1118px",
            position: "absolute",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            color: "#2370E2",
          }}
        >
          <span>Account</span>
          <Link
            to="/sign-in"
            style={{ color: "#00000080", textDecoration: "none" }}
          >
            Sign In
          </Link>
          <Link
            to="/create-account"
            style={{ color: "#00000080", textDecoration: "none" }}
          >
            Create Account
          </Link>
          <Link
            to="/export-data"
            style={{ color: "#00000080", textDecoration: "none" }}
          >
            Export Data
          </Link>
          <Link
            to="/terms"
            style={{ color: "#00000080", textDecoration: "none" }}
          >
            Terms & Conditions
          </Link>
        </div>
        <div
          style={{
            width: "919px",
            top: "185.5px",
            left: "261px",
            position: "absolute",
            borderWidth: "0.5px",
            border: "0.5px solid",
            borderImageSource:
              "linear-gradient(90deg, rgba(255, 255, 255, 0.8) 2.4%, rgba(117, 142, 79, 0.8) 50.08%, rgba(255, 255, 255, 0.8) 100%)",
          }}
        />
        <div
          style={{
            width: "1122px",
            height: "21px",
            top: "209.5px",
            right: "425px",
            color: "#00000080",
            position: "absolute",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <span>© 2025 Into the Station. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
