import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function AboutSection() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section
        style={{
          background: "#FFFFFF",
          width: "1440px",
          height: "120px",
          marginTop: "96px",
          marginLeft: "auto",
          marginRight: "auto",
          position: "relative",
          top: "55px",
        }}
      >
        {/* About Into the Station */}
        <div
          style={{
            position: "absolute",
            top: "40px",
            left: "79px",
            width: "1279px",
            height: "144px",
            fontFamily: "Poppins",
            color: "#758E4F",
          }}
        >
          <motion.div
            style={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: "36px",
              marginBottom: "16px",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            About Into the Station
          </motion.div>
          <p
            style={{
              fontFamily: "Poppins",
              fontSize: "20px",
              color: "#00000099",
            }}
          >
            Into the Station is a creative reflection platform designed to help
            you pause and explore your thoughts through the
            <br />
            metaphor of "stations" - moments of transition in your journey.
          </p>
        </div>

        {/* What is a "Station"? */}
        <div
          style={{
            position: "absolute",
            top: "210px",
            left: "79px",
            width: "1279px",
            display: "flex",
          }}
        >
          <h2
            style={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: "32px",
              marginBottom: "16px",
            }}
          >
            What is a "Station"?
          </h2>
          <p
            style={{
              fontFamily: "Poppins",
              fontSize: "25px",
              color: "#00000099",
              marginBottom: "16px",
            }}
          ></p>
          <img
            src="/GIF.gif"
            alt="Station Journey GIF"
            style={{
              top: "120px",
              position: "absolute",
              width: "341.9786071777344px",
              height: "300px",
              borderRadius: "24px",
              objectFit: "cover",
              marginLeft: "5px",
              // bottom:'308px',
            }}
          />
          <p
            style={{
              position: "absolute",
              width: "881.1648559570312px",
              height: "180px",
              top: "170px",
              right: "10px",
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "20px",
              color: "#00000099",
              lineHeight: "100%",
              letterSpacing: "0.2px",
            }}
          >
            In life's journey, we all pass through different stations - places
            where we stop, if only briefly, to process what's happening around
            and within us.
            <br />
            <br />
            Some stations are planned destinations. Others are unexpected stops.
            Some feel like home, while others feel foreign. But each station
            offers a chance to reflect on where we've been and consider where
            we're going next.
          </p>
        </div>

        {/* Why We Created This Space */}
        <div
          style={{
            position: "absolute",
            top: "658px",
            left: "79px",
            width: "1279px",
            height: "362px",
            fontFamily: "Poppins",
            color: "#000000",
          }}
        >
          <h2
            style={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: "25px",
              marginBottom: "16px",
            }}
          >
            Why We Created This Space
          </h2>
          <p
            style={{
              fontWeight: "400",
              fontFamily: "Poppins",
              fontSize: "20px",
              color: "#00000099",
              marginBottom: "16px",
            }}
          >
            In our fast-paced world, we rarely take time to stop and reflect.
            Into the Station was created as a quiet corner of the internet where
            you can pause, write down your thoughts, and perhaps gain clarity
            about your journey. This isn't therapy or a solution to life's
            challenges. It's simply a moment to acknowledge where you are right
            now - a station on your ongoing journey.
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "30px",
            }}
          >
            <div
              style={{
                width: "5px",
                height: "120px",
                background: "#2370E2",
                transform: "rotate(-0deg)",
              }}
            />
            <p
              style={{
                fontFamily: "Poppins",
                fontSize: "16px",
                fontStyle: "italic",
                color: "#00000099",
              }}
            >
              "The journey between what you once were and who you are now
              becoming is where the dance of life really takes place." <br />—
              Barbara De Angelis
            </p>
          </div>
        </div>

        {/* How to Use This Space */}
        <div
          style={{
            position: "absolute",
            top: "990px",
            left: "79px",
            width: "1280px",
            height: "285px",
            fontFamily: "Poppins",
            color: "#000000",
          }}
        >
          <h2
            style={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: "30px",
              marginBottom: "16px",
            }}
          >
            How to Use This Space
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "26px",
            }}
          >
            <div
              style={{
                background: "#E0E0E0",
                padding: "16px",
                borderRadius: "8px",
                textAlign: "center",
                height: "187px",
                width: "233px",
              }}
            >
              <img
                src="./icons/1.png"
                alt=""
                style={{
                  width: "40px",
                  height: "40px",
                  marginBottom: "8px",
                }}
              />
              <p
                style={{
                  fontFamily: "Poppins",
                  fontWeight: "600",
                  fontSize: "20px",
                  color: "#00000099",
                }}
              >
                Identify Your Station
              </p>
              <p
                style={{
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "#00000099",
                }}
              >
                Where are you right now in your journey? What's <br />
                happening in your life?
              </p>
            </div>
            <div
              style={{
                background: "#E0E0E0",
                padding: "16px",
                borderRadius: "8px",
                textAlign: "center",
                height: "187px",
                width: "233px",
              }}
            >
              <img
                src="./icons/2.png"
                alt=""
                style={{
                  width: "40px",
                  height: "40px",
                  marginBottom: "8px",
                }}
              />
              <p
                style={{
                  fontFamily: "Poppins",
                  fontWeight: "600",
                  fontSize: "20px",
                  color: "#00000099",
                }}
              >
                Reflect & Write
              </p>
              <p
                style={{
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "#00000099",
                }}
              >
                Take a moment to express <br /> what's on your mind and
                <br /> heart.
              </p>
            </div>
            <div
              style={{
                background: "#E0E0E0",
                padding: "16px",
                borderRadius: "8px",
                textAlign: "center",
                height: "187px",
                width: "233px",
              }}
            >
              <img
                src="./icons/3.png"
                alt=""
                style={{
                  width: "40px",
                  height: "40px",
                  marginBottom: "8px",
                }}
              />
              <p
                style={{
                  fontFamily: "Poppins",
                  fontWeight: "600",
                  fontSize: "20px",
                  color: "#00000099",
                }}
              >
                Choose to Share
              </p>
              <p
                style={{
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "#00000099",
                  letterSpacing: "0.2px",
                }}
              >
                Keep your thoughts private <br /> or share them anonymously{" "}
                <br /> with the community.
              </p>
            </div>
            <div
              style={{
                background: "#E0E0E0",
                padding: "16px",
                borderRadius: "8px",
                textAlign: "center",
                height: "187px",
                width: "233px",
              }}
            >
              <img
                src="./icons/4.png"
                alt=""
                style={{
                  width: "40px",
                  height: "40px",
                  marginBottom: "8px",
                }}
              />
              <p
                style={{
                  fontFamily: "Poppins",
                  fontWeight: "600",
                  fontSize: "20px",
                  color: "#00000099",
                }}
              >
                Continue Forward
              </p>
              <p
                style={{
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "#00000099",
                }}
              >
                Carry on your journey,
                <br /> knowing you can return <br /> anytime to reflect.
              </p>
            </div>
          </div>
        </div>

        {/* Ready to Begin Your Reflection Journey? */}
        <div
          style={{
            position: "absolute",
            top: "1405px",
            left: "157px",
            width: "1125px",
            height: "315px",
            fontFamily: "Poppins",
            textAlign: "center",
            color: "#000000",
          }}
        >
          <p
            style={{
              fontFamily: "Poppins",
              fontSize: "24px",
              color: "#00000099",
              marginBottom: "16px",
            }}
          >
            Ready to Begin Your Reflection Journey?
          </p>
          <p
            style={{
              fontFamily: "Poppins",
              fontSize: "18px",
              color: "#00000099",
              marginBottom: "24px",
            }}
          >
            Take a moment to pause and reflect on where you are in your journey.
            Your thoughts matter, and this is your <br /> space to explore them.
          </p>
          <img src="./about.png
          " alt=""style={{
            width: "300px",
height: "380px",
marginTop: "-250px",
marginRight: "2010px",
angle: "-79.99 deg",
opacity:"0.6",

          }}
          
 />
          <motion.button
            onClick={() => navigate("/login")}
            style={{
              position: "absolute",
              top: "180px",
              left: "445px",
              width: "270px",
              height: "50px",
              background: "#758E4F",
              color: "#FFFFFF",
              borderRadius: "16px",
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              letterSpacing:"2%",
              gap: "10px",
            }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <span>
              <img src="./icons/pen.png" alt="" />
            </span>{" "}
            Write your Reflection
          </motion.button>
          <p
            style={{
              fontFamily: "Poppins",
              fontSize: "18px",
              fontStyle: "italic",
              color: "#00000099",
              fontWeight:400,
              marginTop: "-20px",
            }}
          >
            This is not therapy. This is a reflection space.
          </p>
        </div>
      </section>
    </div>
  );
}

export default AboutSection;
