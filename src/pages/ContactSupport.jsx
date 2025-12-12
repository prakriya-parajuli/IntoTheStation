import React from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/Footer";
import contactSupportImage from "../../public/contactSupport.png";

function ContactSupport() {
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
      <Navbar />
      <div
        style={{
          maxWidth: "1440px",
          width: "1440px",
          height: "1163px", // Updated to match the specified height
          top: "100px",
          margin: "100px auto 0",
          position: "relative",
          textAlign: "center",
        }}
      >
        {/* Back to Support Center Link */}
        <Link
          to="/support"
          style={{
            width: "228px",
            height: "24px",
            top: "-115px",
            left: "-75px",
            gap: "19px",
            fontFamily: "Poppins",
            fontWeight: 400,
            fontSize: "16px",
            lineHeight: "100%",
            letterSpacing: "0%",
            color: "#000000",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            position: "absolute",
            animationDuration: "0ms",
          }}
          onClick={(e) => {
            e.currentTarget.style.animationDuration = "0ms";
          }}
        >
          ← Back to Support Center
        </Link>

        {/* Left Image */}
        <img
          src={contactSupportImage}
          alt="Contact Support Background"
          style={{
            width: "353px",
            height: "698px",
            top: "-95px",
            left: "-65px",
            position: "absolute",
            zIndex: 0,
          }}
        />

        {/* Contact Support Box */}
        <div
          style={{
            width: "935px",
            height: "742px",
            top: "-20px",
            left: "270px",
            position: "absolute",
            backgroundColor: "#FFFFFF",
            borderRadius: "10px",
            padding: "20px",
            boxShadow: "0px 4px 10px 0px #00000040",
            margin: "0 auto",
            zIndex: 1,
          }}
        >
          <h2
            style={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: "40px",
              lineHeight: "100%",
              letterSpacing: "2%",
              textAlign: "left",
              width: "348px",
              height: "60px",
              top: "50px",
              marginLeft: "50px",
              gap: "47px",
              color: "#758E4F",
              margin: "0 auto 20px",
              position: "absolute",
            }}
          >
            Contact Support
          </h2>
          <p
            style={{
              width: "737px",
              height: "48px",
              top: "120px",
              marginLeft: "50px",
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "100%",
              textAlign: "left",
              letterSpacing: "2%",
              color: "#00000099",
              margin: "0 auto 20px",
              position: "absolute",
            }}
          >
            Can't find what you're looking for? Our support team is here to
            help. Send us a message and we'll get back to you as soon as
            possible.
          </p>
          <form
            style={{
              width: "737px",
              height: "464px",
              top: "228px",
              left: "32px",
              gap: "20px",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              margin: "0 auto",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "20px",
              }}
            >
              <input
                type="text"
                placeholder="Name"
                style={{
                  width: "352px",
                  height: "50px",
                  padding: "10px",
                  border: "1px solid #D1D5DB",
                  borderRadius: "5px",
                  fontFamily: "Poppins",
                  fontWeight: 400,
                  fontSize: "16px",
                }}
              />
              <input
                type="email"
                placeholder="Email"
                style={{
                  width: "352px",
                  height: "50px",
                  padding: "10px",
                  border: "1px solid #D1D5DB",
                  borderRadius: "5px",
                  fontFamily: "Poppins",
                  fontWeight: "400",
                  fontSize: "16px",
                }}
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              style={{
                width: "737px",
                height: "50px",
                padding: "10px",
                border: "1px solid #D1D5DB",
                borderRadius: "5px",
                fontFamily: "Poppins",
                fontWeight: 400,
                fontSize: "16px",
              }}
            />
            <textarea
              placeholder="Message"
              style={{
                width: "737px",
                height: "150px",
                padding: "10px",
                border: "1px solid #D1D5DB",
                borderRadius: "5px",
                fontFamily: "Poppins",
                fontWeight: 400,
                fontSize: "16px",
              }}
            />
            <button
              type="submit"
              style={{
                width: "737px",
                height: "50px",
                gap: "10px",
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
              Send Message
            </button>
          </form>
        </div>

        {/* Right Image */}
        <img
          src={contactSupportImage}
          alt="Contact Support Background"
          style={{
            width: "373px",
            height: "798px",
            top: "210px",
            right: "-130px",
            position: "absolute",
            zIndex: 0,
          }}
        />

        <div
          style={{
            width: "802px",
            height: "197px",
            top: "812px",
            left: "270px",
            position: "absolute",
            textAlign: "left",
            margin: "0",
            zIndex: 1,
          }}
        >
          <h3
            style={{
              width: "405px",
              height: "45px",
              top: "20px",
              left: "30px",
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: "30px",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#758E4F",
              margin: "0",
              position: "absolute",
            }}
          >
            Other Ways to Reach Us
          </h3>
          <p
            style={{
              width: "738px",
              height: "39px",
              top: "70px",
              left: "30px",
              gap: "20px",
              color: "#00000080",
              fontSize: "14px",
              margin: "0",
              position: "absolute",
            }}
          >
            <span>
              {" "}
              <img src="./icons/email.png" alt="" /> Email Support
            </span>
            <br />
            <a
              href="mailto:support@intothestation.com"
              style={{ color: "#00000080" }}
            >
              support@intothestation.com
            </a>
          </p>
          <p
            style={{
              width: "738px",
              height: "39px",
              top: "130px",
              left: "31px",
              gap: "20px",
              color: "#00000080",
              fontSize: "14px",
              margin: "0",
              position: "absolute",
            }}
          >
            <span>
              <img src="./icons/email.png" alt="" /> Response Time
            </span>
            <br />
            We typically respond within 24 hours
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ContactSupport;
