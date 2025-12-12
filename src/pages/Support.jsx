import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/Footer";
import backgroundImage from "../../public/background-image.png";

function Support() {
  return (
    <>
      <Navbar />
      <div
        style={{
          width: "1440px",
          margin: "0 auto",
          padding: "40px 20px",
          fontFamily: "Poppins",
          backgroundColor: "#F9FAFB",
          minHeight: "calc(100vh - 90px - 299.7119478213533px)",
          marginTop: "90px",
        }}
      >
        <div
          style={{
            width: "1279px",
            height: "110px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              width: "967px",
              height: "30px",
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "40px",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#758E4F",
              marginTop:"10px",
              marginLeft:"140px",
              marginBottom: "35px",
            }}
          >
            Support Center
          </h1>
          <p
            style={{
              fontWeight: 500,
              fontSize: "20px",
              lineHeight: "100%",
              color: "#00000080",
              marginBottom: "20px",
            }}
          >
            Find answers to common questions and learn how to make the most of
            your reflection journey
          </p>
        </div>
        <div
          style={{
            width: "724px",
            height: "50px",
            margin: "0 auto",
            marginBottom: "40px",
            position: "relative",
          }}
        >
          <img
            src="./icons/search.png"
            alt=""
            style={{
              position: "absolute",
              left: "10px",
              top: "75%",
              transform: "translateY(-50%)",
              width: "24px",
              height: "24px",
              color: "#00000066",
            }}
          />
          <input
            type="text"
            style={{
              width: "724px",
              height: "50px",
              borderRadius: "10px",
              borderWidth: "1px",
              border: "1px solid #2370E2CC",
              padding: "10px 10px 10px 40px",
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "18px",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "0000004D",
              outline: "none",
            }}
            placeholder="What can we help you with?"
          />
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "20px",
            backgroundColor: "#fff",
            boxShadow: "0px 4px 10px 0px #00000040",
            borderLeft: "4px solid #6B7280",
          }}
        >
          <h3
            style={{
              width: "967px",
              height: "30px",
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "20px",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#6B7280",
              marginBottom: "1px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span>
              <img
                src="./icons/star.png"
                alt=""
                style={{ marginRight: "10px" }}
              />
              Support Center
              <span
                style={{
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "#00000080",
                  marginLeft: "10px",
                }}
              >
                Learn the basics of reflection journaling
              </span>
            </span>
            <img
              src="./icons/arrow.png"
              alt=""
              style={{
                width: "11.666666984558105",
                height: "5.833333492279053",
                top: "11.67px",
                left: "8.17px",
                borderWidth: "1.5px",
              }}
            />
          </h3>
          <div>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Creating your first reflection
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Ready to start your journey? First, click on 'Write New
              Reflection' or visit the Write page. Think of a recent meaningful
              experience - it could be a challenge you faced, a moment of joy,
              or simply how you're feeling right now. Write freely without
              worrying about perfect grammar. Add emotions, tags, and themes
              that resonate with your experience. Take a moment to read through
              what you've written before saving - insights often emerge from the
              act of putting thoughts into words.
            </p>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Setting up your profile
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Go to your Profile page to personalize your account. Add a profile
              picture, write a bio that reflects who you are, and set your
              display name. You can also customize your privacy settings to
              control who can see your reflections and follow you. Consider
              adding interests or themes that matter to you - this helps others
              with similar journeys find and connect with you.
            </p>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Privacy and sharing settings
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Your privacy is important. By default, your reflections are
              private. You can choose to make individual reflections public when
              writing them, or change their visibility later. In your Settings,
              you can control who can follow you, message you, and see your
              public reflections. You have full control over your digital
              footprint on the platform.
            </p>
          </div>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "20px",
            backgroundColor: "#fff",
            boxShadow: "0px 4px 10px 0px #00000040",
            borderLeft: "4px solid #6B7280",
          }}
        >
          <h3
            style={{
              width: "967px",
              height: "30px",
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "20px",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#6B7280",
              marginBottom: "1px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span>
              <img
                src="./icons/book.png"
                alt=""
                style={{ marginRight: "10px" }}
              />
              Learn the basics of reflection journaling
              <span
                style={{
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "#00000080",
                  marginLeft: "10px",
                }}
              >
                Get started with reflective practices
              </span>
            </span>
            <img
              src="./icons/arrow.png"
              alt=""
              style={{
                width: "11.666666984558105",
                height: "5.833333492279053",
                top: "11.67px",
                left: "8.17px",
                borderWidth: "1.5px",
              }}
            />
          </h3>
          <div>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                What is reflection journaling?
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Reflection journaling is a practice where you write about your
              thoughts, feelings, and experiences to gain insight and personal
              growth. It helps you process emotions, identify patterns, and set
              future goals by looking back on your life’s journey.
            </p>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Getting started with your first entry
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Begin by finding a quiet space and a few minutes to write. Start
              with a simple prompt like 'What happened today that stood out?' or
              'How do I feel right now?' Write without judgment, letting your
              thoughts flow naturally. Save your entry when you're done to track
              your progress over time.
            </p>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Tips for consistent journaling
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Set a regular time each day or week to journal, like morning or
              before bed. Use reminders to stay on track. Keep it short if
              needed—even 5 minutes can be valuable. Review past entries monthly
              to see your growth and adjust your practice as you go.
            </p>
          </div>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "20px",
            backgroundColor: "#fff",
            boxShadow: "0px 4px 10px 0px #00000040",
            borderLeft: "4px solid #6B7280",
          }}
        >
          <h3
            style={{
              width: "967px",
              height: "30px",
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "20px",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#6B7280",
              marginBottom: "1px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span>
              <img
                src="./icons/file.png"
                alt=""
                style={{ marginRight: "10px" }}
              />
              Writing & Reflections
              <span
                style={{
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "#00000080",
                  marginLeft: "10px",
                }}
              >
                Master the art of reflective writing
              </span>
            </span>
            <img
              src="./icons/arrow.png"
              alt=""
              style={{
                width: "11.666666984558105",
                height: "5.833333492279053",
                top: "11.67px",
                left: "8.17px",
                borderWidth: "1.5px",
              }}
            />
          </h3>
          <div>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                How to write meaningful reflection
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Start with what's on your mind - there's no wrong way to reflect.
              Ask yourself questions like 'What did I learn today?', 'How did
              this make me feel?', or 'What would I do differently?'. Be honest
              and authentic. Use the present moment as a starting point and let
              your thoughts flow. Don't edit yourself too much in the first
              draft. The magic happens when you're genuine about your
              experiences and emotions.
            </p>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Using prompts and themes
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Prompts are conversation starters for your reflection. Browse the
              available prompts if you're feeling stuck or want to explore a
              specific topic. Themes help categorize your reflections - whether
              it's 'Growth', 'Relationships', 'Career', or 'Spirituality'. You
              can also create custom themes that resonate with your personal
              journey. These tools help you dive deeper and find patterns in
              your thinking over time.
            </p>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Privacy and sharing settings
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Your privacy is important. By default, your reflections are
              private. You can choose to make individual reflections public when
              writing them, or change their visibility later. In your Settings,
              you can control who can follow you, message you, and see your
              public reflections. You have full control over your digital
              footprint on the platform.
            </p>
          </div>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "20px",
            backgroundColor: "#fff",
            boxShadow: "0px 4px 10px 0px #00000040",
            borderLeft: "4px solid #6B7280",
          }}
        >
          <h3
            style={{
              width: "967px",
              height: "30px",
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "20px",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#6B7280",
              marginBottom: "1px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span>
              <img
                src="./icons/group.png"
                alt=""
                style={{ marginRight: "10px" }}
              />
              Community & Sharing
              <span
                style={{
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "#00000080",
                  marginLeft: "10px",
                }}
              >
                Connect with others on their journeys
              </span>
            </span>
            <img
              src="./icons/arrow.png"
              alt=""
              style={{
                width: "11.666666984558105",
                height: "5.833333492279053",
                top: "11.67px",
                left: "8.17px",
                borderWidth: "1.5px",
              }}
            />
          </h3>
          <div>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Connect with others on their journeys
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Join a community of reflective individuals. Share your experiences
              and learn from others. Engage in discussions and find support
              through shared journeys.
            </p>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Setting up your profile
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Go to your Profile page to personalize your account. Add a profile
              picture, write a bio that reflects who you are, and set your
              display name. You can also customize your privacy settings to
              control who can see your reflections and follow you. Consider
              adding interests or themes that matter to you - this helps others
              with similar journeys find and connect with you.
            </p>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Privacy and sharing settings
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Your privacy is important. By default, your reflections are
              private. You can choose to make individual reflections public when
              writing them, or change their visibility later. In your Settings,
              you can control who can follow you, message you, and see your
              public reflections. You have full control over your digital
              footprint on the platform.
            </p>
          </div>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "20px",
            backgroundColor: "#fff",
            boxShadow: "0px 4px 10px 0px #00000040",
            borderLeft: "4px solid #6B7280",
          }}
        >
          <h3
            style={{
              width: "967px",
              height: "30px",
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "20px",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#6B7280",
              marginBottom: "1px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span>
              <img
                src="./icons/setting.png"
                alt=""
                style={{ marginRight: "10px" }}
              />
              Account & Settings
              <span
                style={{
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "#00000080",
                  marginLeft: "10px",
                }}
              >
                Manage your account preferences
              </span>
            </span>
            <img
              src="./icons/arrow.png"
              alt=""
              style={{
                width: "11.666666984558105",
                height: "5.833333492279053",
                top: "11.67px",
                left: "8.17px",
                borderWidth: "1.5px",
              }}
            />
          </h3>
          <div>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Manage your account preferences
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Adjust your account settings to suit your needs. Update your
              profile, change notification preferences, and manage your
              subscription details.
            </p>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Setting up your profile
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Go to your Profile page to personalize your account. Add a profile
              picture, write a bio that reflects who you are, and set your
              display name. You can also customize your privacy settings to
              control who can see your reflections and follow you. Consider
              adding interests or themes that matter to you - this helps others
              with similar journeys find and connect with you.
            </p>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Privacy and sharing settings
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Your privacy is important. By default, your reflections are
              private. You can choose to make individual reflections public when
              writing them, or change their visibility later. In your Settings,
              you can control who can follow you, message you, and see your
              public reflections. You have full control over your digital
              footprint on the platform.
            </p>
          </div>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "20px",
            backgroundColor: "#fff",
            boxShadow: "0px 4px 10px 0px #00000040",
            borderLeft: "4px solid #6B7280",
          }}
        >
          <h3
            style={{
              width: "967px",
              height: "30px",
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "20px",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#6B7280",
              marginBottom: "1px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span>
              <img
                src="./icons/what.png"
                alt=""
                style={{ marginRight: "10px" }}
              />
              Troubleshooting
              <span
                style={{
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "#00000080",
                  marginLeft: "10px",
                }}
              >
                Common issues and solutions
              </span>
            </span>
            <img
              src="./icons/arrow.png"
              alt=""
              style={{
                width: "11.666666984558105",
                height: "5.833333492279053",
                top: "11.67px",
                left: "8.17px",
                borderWidth: "1.5px",
              }}
            />
          </h3>
          <div>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Common issues and solutions
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Encountering a problem? Check our common issues guide for quick
              fixes. From login troubles to feature glitches, we’ve got you
              covered.
            </p>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Setting up your profile
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Go to your Profile page to personalize your account. Add a profile
              picture, write a bio that reflects who you are, and set your
              display name. You can also customize your privacy settings to
              control who can see your reflections and follow you. Consider
              adding interests or themes that matter to you - this helps others
              with similar journeys find and connect with you.
            </p>
            <h4
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                color: "#000000",
                marginBottom: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                e.currentTarget.nextSibling.style.display =
                  e.currentTarget.nextSibling.style.display === "block"
                    ? "none"
                    : "block";
              }}
            >
              <span style={{ marginRight: "10px" }}>
                Privacy and sharing settings
              </span>
              <img
                src="./icons/arrow.png"
                alt=""
                style={{
                  marginLeft: "10px",
                  width: "11.666666984558105",
                  height: "5.833333492279053",
                  top: "11.67px",
                  left: "8.17px",
                  borderWidth: "1.5px",
                }}
              />
            </h4>
            <p
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "150%",
                color: "#00000080",
                marginBottom: "20px",
                display: "none",
              }}
            >
              Your privacy is important. By default, your reflections are
              private. You can choose to make individual reflections public when
              writing them, or change their visibility later. In your Settings,
              you can control who can follow you, message you, and see your
              public reflections. You have full control over your digital
              footprint on the platform.
            </p>
          </div>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "40px",
            backgroundColor: "#fff",
            textAlign: "center",
            boxShadow: "0px 4px 10px 0px #00000040",
          }}
        >
          <h3
            style={{
              fontWeight: 500,
              fontSize: "20px",
              lineHeight: "100%",
              color: "#758E4F",
              marginBottom: "20px",
            }}
          >
            Still need help?
          </h3>
          <p
            style={{
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "150%",
              color: "#00000080",
              marginBottom: "20px",
            }}
          >
            Can't find what you're looking for? Our support team is here to
            help.
          </p>
          <Link to="/contact-support">
            <button
              style={{
                width: "200px",
                height: "50px",
                background: "#758E4F",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "10px",
                fontFamily: "Poppins",
                fontWeight: 500,
                fontSize: "16px",
                lineHeight: "100%",
                cursor: "pointer",
              }}
            >
              Contact Support
            </button>
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Support;
