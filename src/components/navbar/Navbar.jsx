import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const navLinks = [
    { name: "Home", href: "/", width: "49px" },
    { name: "About", href: "/about", width: "auto" },
    { name: "Support", href: "/support", width: "auto" },
  ];

  const authLinks = [
    { name: "Sign In", href: "/login", width: "56px" },
    { name: "Sign Up", href: "/create-account", width: "100px" }, // Updated to /create-account
  ];

  return (
    <nav
      style={{
        width: "2040px",
        height: "90px",
        background: "#FFFFFF",
        boxShadow: "0px 4px 10.2px 0px #758E4F33",
        backdropFilter: "blur(10px)",
        position: "fixed",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 2000,
      }}
    >
      <div
        className="flex items-center justify-between h-full px-6 mx-auto"
        style={{ maxWidth: "1440px" }}
      >
        {/* Left: Into The Station */}
        <Link
          to="/"
          style={{
            width: "160px",
            height: "30px",
            position: "absolute",
            top: "35px",
            left: "69px",
            fontFamily: "Poppins",
            fontWeight: 700,
            fontSize: "20px",
            lineHeight: "100%",
            letterSpacing: "0%",
            color: "#758E4F",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0ms",
          }}
          onClick={(e) => {
            e.currentTarget.style.animationDuration = "0ms";
          }}
        >
          <img src="./icons/nav.png" alt="" />
          Reflekt
        </Link>

        {/* Middle: Home, About, Support */}
        <div
          className="flex items-center"
          style={{
            position: "absolute",
            left: "calc(235px + 401px + 190px)",
            top: "35px",
            color: "#00000080",
          }}
        >
          {navLinks.map((link, index) => (
            <Link
              key={index}
              to={link.href}
              style={{
                width: link.name === "Home" ? "49px" : link.width,
                height: "30px",
                fontFamily: "Poppins",
                fontWeight: link.name === "Home" ? 600 : 400,
                fontSize: "16px",
                lineHeight: "100%",
                letterSpacing: "0%",
                color: link.name === "Home" ? "#758E4F" : "#00000080",
                textDecoration: "none",
                marginRight: index < navLinks.length - 1 ? "60px" : "0",
                transition: "all 0ms",
                ...(location.pathname === link.href && {
                  fontWeight: 600,
                  color: "#758E4F",
                  textDecoration: "underline",
                  textDecorationStyle: "solid",
                  textDecorationOffset: "0%",
                  textDecorationThickness: "0%",
                  textDecorationSkipInk: "auto",
                }),
              }}
              onClick={(e) => {
                e.currentTarget.style.animationDuration = "0ms";
              }}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right: Sign In, Sign Up */}
        <div
          className="flex items-center"
          style={{
            top: "35px",
            position: "absolute",
            right: "80px",
          }}
        >
          {authLinks.map((link, index) => (
            <Link
              key={index}
              to={link.href}
              style={{
                width: link.name === "Sign In" ? "56px" : "100px",
                height: link.name === "Sign Up" ? "34px" : "24px",
                fontFamily: "Poppins",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "100%",
                letterSpacing: "0%",
                color: link.name === "Sign In" ? "#00000080" : "#FFFFFF",
                textDecoration: "none",
                background: link.name === "Sign Up" ? "#2370E2" : "transparent",
                borderRadius: link.name === "Sign Up" ? "8px" : "0",
                padding: link.name === "Sign Up" ? "10px 30px" : "0",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                transition: "all 0ms",
                marginRight: index < authLinks.length - 1 ? "30px" : "0",
              }}
              onClick={(e) => {
                e.currentTarget.style.animationDuration = "0ms";
              }}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
