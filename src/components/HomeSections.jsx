import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, useCycle } from "framer-motion";

export function HeroSection() {
  const sentences = [
    '"In the midst of movement and chaos, keep stillness inside of you."',
    "\"Life isn't about waiting for the storm to pass, it's about learning to dance in the rain.\"",
    '"Pause. Breathe. Notice how you feel. Then proceed."',
    '"Every pause is a chance to reset."',
    "\"Don't underestimate the value of Doing Nothing, of just going along, listening to all the things you can't hear.\"",
    '"The quieter you become, the more you can hear."',
    '"Sometimes the most important thing in a whole day is the rest we take between two deep breaths."',
    '"Sometimes the most productive thing you can do is relax."',
  ];

  const [currentSentenceIndex, cycleSentence] = useCycle(
    ...sentences.map((_, index) => index)
  );
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      cycleSentence();
    }, 3000);
    return () => clearInterval(interval);
  }, [cycleSentence]);

  return (
    <section
      className="flex flex-col items-center bg-hero px-6 relative"
      style={{
        width: "1640px",
        height: "2545px",
        margin: "0 auto",
        backgroundColor: "#E6ECEF",
        marginTop: "90px",
        fontFamily: "Poppins",
      }}
    >
      {/* Hero Content */}
      <div
        className="relative"
        style={{ width: "1623px", height: "380px", top: "106px", left: "70px" }}
      >
        <motion.div
          className="font-poppins"
          style={{
            width: "818px",
            height: "160px",
            position: "absolute",
            top: "110px",
            left: "-80px",
            fontFamily: "Poppins",
            fontWeight: 600,
            fontSize: "55px",
            lineHeight: "80px",
            letterSpacing: "2%",
            color: "#758E4F",
          }}
          initial={{ opacity: 0, y: 400 }}
          animate={{
            opacity: 1,
            y: [8, 25, 20],
            transition: {
              delay: 0.002,
              duration: 2,
              ease: "easeIn",
              repeat: Infinity,
              repeatType: "loop",
              times: [0, 0.6, 1],
            },
          }}
        >
          <div>Everyone stops somewhere.</div>
          <div>What’s your station today?</div>
        </motion.div>
        <p
          className="font-poppins font-medium text-center"
          style={{
            width: "735px",
            height: "60px",
            position: "absolute",
            fontFamily: "Poppins",
            fontWeight: 500,
            fontSize: "18px",
            top: "350px",
            left: "-80px",
            lineHeight: "100%",
            letterSpacing: "2%",
            color: "#00000080",
          }}
        >
          Into the Station is a quiet space to pause, reflect, and write down
          what <br />
          you're feeling — no pressure, no judgment.
        </p>
        <div
          className="relative"
          style={{ position: "absolute", top: "420px", left: "-80px" }}
        >
          <motion.div
            className="absolute inset-0 rounded-[16px]"
            initial={{ opacity: 0 }}
            animate={{
              opacity: isClicked ? 1 : 0,
              width: isClicked ? "130px" : "270px",
              height: isClicked ? "60px" : "60px",
              left: isClicked ? "76px" : "0",
              backgroundColor: isClicked ? "#FFFFFF4D" : "transparent",
              backdropFilter: isClicked ? "blur(64.3px)" : "blur(0px)",
            }}
            transition={{ duration: 0.3 }}
          />
          <Link to="/about">
            <motion.button
              data-property="Default"
              className="shadow-lg relative z-10 rounded-[16px] font-poppins"
              style={{
                width: "270px",
                height: "60px",
                top: "0",
                left: "10px",
                background: "#758E4F",
                borderRadius: "16px",
                borderWidth: "0",
                fontFamily: "Poppins",
              }}
              animate={{
                width: isClicked ? "282px" : "270px",
                height: isClicked ? "64px" : "60px",
                borderWidth: isClicked ? "1px" : "0",
              }}
              whileHover={{
                scale: 1.05,
                transition: {
                  duration: 0.3,
                  ease: "ease-in",
                },
              }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsClicked(!isClicked)}
            >
              <span
                style={{
                  fontFamily: "Poppins",
                  fontWeight: 500,
                  fontSize: "20px",
                  lineHeight: "100%",
                  letterSpacing: "2%",
                  textAlign: "center",
                  color: "#FFFFFF",
                }}
              >
                Learn More
              </span>
            </motion.button>
          </Link>
          <motion.div
            className="absolute rounded-full"
            style={{
              width: "130px",
              height: "60px",
              left: "76px",
              backgroundColor: "transparent",
            }}
            initial={{ opacity: 0 }}
            whileHover={{
              backgroundColor: "#FFFFFF4D",
              transition: { duration: 0.3, ease: "ease-in" },
            }}
          />
        </div>
        <motion.div
          className="font-poppins font-normal italic text-base text-center"
          style={{
            position: "absolute",
            top: "660px",
            left: "calc(50% - 400.5px)",
            width: "691px",
            color: "#758E4F",
            fontFamily: "Poppins",
          }}
        >
          <motion.p
            key={currentSentenceIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {sentences[currentSentenceIndex]}
          </motion.p>
        </motion.div>
      </div>

      {/* Flower Image */}
      <div
        style={{
          position: "absolute",
          width: "642.6786934630547px",
          height: "609.8661930447528px",
          top: "1px",
          left: "1095px",
          overflow: "hidden",
        }}
      >
        <img
          src="./flower.png"
          alt="Decorative flower"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
      {/* Statistics Section */}
      <div
        style={{
          width: "2000px",
          height: "193px",
          top: "810px",
          background: "#FFFFFF",
          position: "absolute",
          left: "300px",
        }}
      >
        <div
          style={{
            width: "1261px",
            height: "93px",
            top: "50px",
            left: "89px",
            position: "absolute",
          }}
        >
          {/* 10,000+ and Reflections Written */}
          <div
            style={{
              width: "196px",
              height: "93px",
              top: "0",
              left: "-370px",
              position: "absolute",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "13px",
            }}
          >
            <h3
              style={{
                fontFamily: "Poppins",
                fontWeight: 600,
                fontSize: "36px",
                lineHeight: "100%",
                color: "#2370E2",
                margin: "0",
              }}
            >
              10,000+
            </h3>
            <p
              style={{
                fontFamily: "Poppins",
                fontWeight: 500,
                fontSize: "16px",
                lineHeight: "100%",
                color: "#00000080",
                margin: "0",
              }}
            >
              Reflections Written
            </p>
          </div>

          {/* 25,00+ and Life Journeys Mapped */}
          <div
            style={{
              width: "228px",
              height: "93px",
              top: "0",
              left: "136px",
              position: "absolute",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "13px",
            }}
          >
            <h3
              style={{
                fontFamily: "Poppins",
                fontWeight: 600,
                fontSize: "36px",
                lineHeight: "100%",
                color: "#2370E2",
                margin: "0",
              }}
            >
              25,00+
            </h3>
            <p
              style={{
                fontFamily: "Poppins",
                fontWeight: 500,
                fontSize: "16px",
                lineHeight: "100%",
                color: "#00000080",
                margin: "0",
              }}
            >
              Life Journeys Mapped
            </p>
          </div>

          {/* 95% and Users Find Clarity */}
          <div
            style={{
              width: "181px",
              height: "93px",
              top: "0",
              left: "664px",
              position: "absolute",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "13px",
            }}
          >
            <h3
              style={{
                fontFamily: "Poppins",
                fontWeight: 600,
                fontSize: "36px",
                lineHeight: "100%",
                color: "#2370E2",
                margin: "0",
              }}
            >
              95%
            </h3>
            <p
              style={{
                fontFamily: "Poppins",
                fontWeight: 500,
                fontSize: "16px",
                lineHeight: "100%",
                color: "#00000080",
                margin: "0",
              }}
            >
              Users Find Clarity
            </p>
          </div>

          {/* 4.9/5 and Average Rating */}
          <div
            style={{
              width: "161px",
              height: "93px",
              top: "0",
              left: "1190px",
              position: "absolute",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "13px",
            }}
          >
            <h3
              style={{
                fontFamily: "Poppins",
                fontWeight: 600,
                fontSize: "36px",
                lineHeight: "100%",
                color: "#2370E2",
                margin: "0",
              }}
            >
              4.9/5
            </h3>
            <p
              style={{
                fontFamily: "Poppins",
                fontWeight: 500,
                fontSize: "16px",
                lineHeight: "100%",
                color: "#00000080",
                margin: "0",
              }}
            >
              Average Rating
            </p>
          </div>
        </div>
      </div>

      {/* Your Life, Station by Station Section */}
      <div
        style={{
          width: "1540px",
          height: "603px",
          top: "970px",
          background: "#FFFFFF",
          position: "absolute",
          left: "-0.5px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "40px 1px",
        }}
      >
        <h2
          style={{
            fontFamily: "Poppins",
            fontWeight: 500,
            fontSize: "36px",
            lineHeight: "100%",
            color: "#758E4F",
            textAlign: "center",
            marginBottom: "50px",
          }}
        >
          Your Life, Station by Station
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "40px",
            width: "1440px",
            height: "580px",
            padding: "0 20px",
          }}
        >
          <div
            style={{
              background: "#F9FAFB",
              borderRadius: "8px",
              padding: "20px",
              textAlign: "center",
              border: "1px solid #E5E7EB",
            }}
          >
            <div
              style={{
                color: "#2370E2",
                fontSize: "24px",
                marginBottom: "10px",
                textAlign: "left",
              }}
            >
              <img src="./icons/Vector.png" alt="Life Stations Icon" />
            </div>
            <h3
              style={{
                fontFamily: "Poppins",
                fontWeight: 600,
                fontSize: "18px",
                color: "#1F2937",
                marginBottom: "15px",
                left: "70px",
                textAlign: "left",
              }}
            >
              Life Stations
            </h3>
            <p
              style={{
                fontFamily: "Poppins",
                fontWeight: 400,
                fontSize: "14px",
                color: "#6B7280",
                lineHeight: "150%",
                gap: "10px",
                textAlign: "left",
              }}
            >
              Add meaningful life events as <br />
              stations on your journey, complete
              <br />
              with details and reflections.
            </p>
          </div>
          <div
            style={{
              background: "#F9FAFB",
              borderRadius: "8px",
              padding: "20px",
              textAlign: "center",
              border: "1px solid #E5E7EB",
            }}
          >
            <div
              style={{
                color: "#2370E2",
                fontSize: "24px",
                marginBottom: "10px",
                textAlign: "left",
              }}
            >
              <img src="./icons/mobile.png" alt="Mobile Apps Icon" />
            </div>
            <h3
              style={{
                fontFamily: "Poppins",
                fontWeight: 600,
                fontSize: "18px",
                color: "#1F2937",
                textAlign: "left",
                marginBottom: "10px",
              }}
            >
              Mobile apps
            </h3>
            <p
              style={{
                fontFamily: "Poppins",
                fontWeight: 400,
                fontSize: "14px",
                color: "#6B7280",
                lineHeight: "150%",
                textAlign: "left",
              }}
            >
              You can write in your journal when <br /> not at your computer
              with our iOS <br /> and Android apps.
            </p>
          </div>
          <div
            style={{
              background: "#F9FAFB",
              borderRadius: "8px",
              padding: "20px",
              textAlign: "center",
              border: "1px solid #E5E7EB",
            }}
          >
            <div
              style={{
                color: "#2370E2",
                fontSize: "24px",
                marginBottom: "10px",
                textAlign: "left",
              }}
            >
              <img src="./icons/save.png" alt="Saves Icon" />
            </div>
            <h3
              style={{
                fontFamily: "Poppins",
                fontWeight: 600,
                fontSize: "18px",
                color: "#1F2937",
                marginBottom: "10px",
                textAlign: "left",
              }}
            >
              Saves as you go
            </h3>
            <p
              style={{
                fontFamily: "Poppins",
                fontWeight: 400,
                fontSize: "14px",
                color: "#6B7280",
                lineHeight: "150%",
                textAlign: "left",
              }}
            >
              Never worry about losing your work <br /> — Station saves as you
              type at your <br /> computer or on the go.
            </p>
          </div>
          <div
            style={{
              background: "#F9FAFB",
              borderRadius: "8px",
              padding: "20px",
              textAlign: "center",
              border: "1px solid #E5E7EB",
            }}
          >
            <div
              style={{
                color: "#2370E2",
                fontSize: "24px",
                marginBottom: "10px",
                textAlign: "left",
              }}
            >
              <img src="./icons/files.png" alt="Unlimited Entries Icon" />
            </div>
            <h3
              style={{
                fontFamily: "Poppins",
                fontWeight: 600,
                fontSize: "18px",
                color: "#1F2937",
                marginBottom: "10px",
                textAlign: "left",
              }}
            >
              Unlimited entries
            </h3>
            <p
              style={{
                fontFamily: "Poppins",
                fontWeight: 400,
                fontSize: "14px",
                color: "#6B7280",
                lineHeight: "150%",
                textAlign: "left",
              }}
            >
              Unlike other journaling platforms,
              <br /> you can write as much and as often
              <br /> as you like, all for free.
            </p>
          </div>
          <div
            style={{
              background: "#F9FAFB",
              borderRadius: "8px",
              padding: "20px",
              textAlign: "center",
              border: "1px solid #E5E7EB",
            }}
          >
            <div
              style={{
                color: "#2370E2",
                fontSize: "24px",
                marginBottom: "10px",
                textAlign: "left",
              }}
            >
              <img src="./icons/bell.png" alt="Reminders Icon" />
            </div>
            <h3
              style={{
                fontFamily: "Poppins",
                fontWeight: 600,
                fontSize: "18px",
                color: "#1F2937",
                marginBottom: "10px",
                textAlign: "left",
              }}
            >
              Reminders
            </h3>
            <p
              style={{
                fontFamily: "Poppins",
                fontWeight: 400,
                fontSize: "14px",
                color: "#6B7280",
                lineHeight: "150%",
                textAlign: "left",
              }}
            >
              Set daily, weekly or custom <br />
              reminders to ensure that you never
              <br />
              forget to write in your journal.
            </p>
          </div>
          <div
            style={{
              background: "#F9FAFB",
              borderRadius: "8px",
              padding: "20px",
              textAlign: "center",
              border: "1px solid #E5E7EB",
              textAlign: "left",
            }}
          >
            <div
              style={{
                color: "#2370E2",
                fontSize: "24px",
                marginBottom: "10px",
                textAlign: "left",
              }}
            >
              <img src="./icons/bling.png" alt="More Features Icon" />
            </div>
            <h3
              style={{
                fontFamily: "Poppins",
                fontWeight: 600,
                fontSize: "18px",
                color: "#1F2937",
                marginBottom: "10px",
                textAlign: "left",
              }}
            >
              So much more..
            </h3>
            <p
              style={{
                fontFamily: "Poppins",
                fontWeight: 400,
                fontSize: "14px",
                color: "#6B7280",
                lineHeight: "150%",
                textAlign: "left",
              }}
            >
              Enjoy unlimited devices, encryption,
              <br /> tagging, search, prompts, journal
              <br /> and entry locking, entry sharing and
              <br /> more.
            </p>
          </div>
        </div>
      </div>

      {/* Write Your Station Section */}
      <div
        style={{
          width: "1880px",
          height: "1005px",
          top: "1676px",
          position: "absolute",
          left: "-95px",
          borderBottomRightRadius: "30px",
          borderBottomLeftRadius: "30px",
          overflow: "hidden",
        }}
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          style={{
            position: "absolute",
            width: "2640px",
            height: "1205px",
            top: "-700px",
            left: "-260px",
            backgroundImage: "url('write_your_station.png')",
            backgroundSize: "cover",
            opacity: 0.2,
          }}
        />
        <h2
          style={{
            position: "absolute",
            width: "374px",
            height: "60px",
            top: "49px",
            left: "733px",
            fontFamily: "Poppins",
            fontWeight: 500,
            fontSize: "40px",
            lineHeight: "100%",
            letterSpacing: "2%",
            textAlign: "center",
            color: "#758E4F",
            zIndex: 1,
          }}
        >
          Write Your Station
        </h2>
        <p
          style={{
            position: "absolute",
            width: "479px",
            height: "30px",
            top: "140px",
            left: "680px",
            fontFamily: "Poppins",
            fontWeight: 500,
            fontSize: "20px",
            lineHeight: "100%",
            letterSpacing: "2%",
            textAlign: "center",
            color: "#00000080",
            zIndex: 1,
          }}
        >
          Start your journey in just three simple steps
        </p>
        <motion.div
          whileHover={{ scale: 1.05 }}
          style={{
            position: "absolute",
            width: "316px",
            height: "160px",
            top: "225px",
            left: "304px",
            background: "#758E4F",
            padding: "20px",
            borderRadius: "8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1,
          }}
        >
          <h3
            style={{
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "30px",
              lineHeight: "100%",
              letterSpacing: "2%",
              textAlign: "center",
              color: "#FFFFFF",
              margin: "0 0 10px 0",
            }}
          >
            Write Your Station
          </h3>
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "14px",
              lineHeight: "150%",
              textAlign: "center",
              color: "#FFFFFF",
              margin: "0",
            }}
          >
            Create your first station by writing <br /> about a meaningful
            moment in your
            <br />
            life. Add emotions, thoughts, and <br />
            context.
          </p>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          style={{
            position: "absolute",
            width: "316px",
            height: "160px",
            top: "225px",
            left: "700px",
            background: "#758E4F",
            padding: "20px",
            borderRadius: "8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1,
          }}
        >
          <h3
            style={{
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "30px",
              lineHeight: "100%",
              letterSpacing: "2%",
              textAlign: "center",
              color: "#FFFFFF",
              margin: "0 0 10px 0",
            }}
          >
            Reflect & Connect
          </h3>
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "14px",
              lineHeight: "150%",
              textAlign: "center",
              color: "#FFFFFF",
              margin: "0",
            }}
          >
            Use our reflection prompts to dive
            <br /> deeper. Connect the dots between
            <br />
            different stations and discover <br />
            patterns.
          </p>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          style={{
            position: "absolute",
            width: "316px",
            height: "158px",
            top: "225px",
            left: "1096px",
            background: "#758E4F",
            padding: "20px",
            borderRadius: "8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1,
          }}
        >
          <h3
            style={{
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: "30px",
              lineHeight: "100%",
              letterSpacing: "2%",
              textAlign: "center",
              color: "#FFFFFF",
              margin: "0 0 10px 0",
            }}
          >
            Grow & Share
          </h3>
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "14px",
              lineHeight: "150%",
              textAlign: "center",
              color: "#FFFFFF",
              margin: "0",
            }}
          >
            Watch your journey unfold visually.
            <br /> Export your reflections or share
            <br />
            selected stations with trusted friends.
          </p>
        </motion.div>
      </div>

      {/* What People Are Saying Section */}
      <div
        style={{
          width: "1440px",
          height: "420px",
          top: "2185px",
          backgroundColor: "#FFFFFF",
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          overflow: "hidden",
        }}
      >
        <h2
          style={{
            fontFamily: "Poppins",
            fontWeight: 600,
            fontSize: "36px",
            lineHeight: "100%",
            color: "#758E4F",
            textAlign: "center",
            marginBottom: "20px",
            position: "absolute",
            top: "10px",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          What People Are Saying
        </h2>
        <p
          style={{
            fontFamily: "Poppins",
            fontWeight: 500,
            fontSize: "20px",
            lineHeight: "100%",
            color: "#00000080",
            textAlign: "center",
            top: "100px",
            right: "350px",
            position: "absolute",
          }}
        >
          Join thousands of people who have found clarity through their journey
        </p>
        <div
          style={{
            width: "100%",
            height: "400px",
            position: "absolute",
            top: "110px",
            overflow: "hidden",
          }}
        >
          <motion.div
            style={{
              display: "flex",
              width: "fit-content",
              height: "100%",
              top: "65px",
              position: "absolute",
              gap: "10px",
            }}
            animate={{
              x: ["0%", "-100%"],
              transition: {
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 10,
                  ease: "linear",
                },
              },
            }}
          >
            {Array(6)
              .fill()
              .map((_, index) => (
                <div
                  key={index}
                  style={{
                    width: "292px",
                    height: "162px",
                    top: "34px",
                    left: "31px",
                    background: "#FFFFFF",
                    padding: "20px",
                    borderRadius: "8px",
                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                    marginRight: "20px",
                    color: "#00000080",
                    fontFamily: "Poppins",
                    fontWeight: 400,
                    fontSize: "14px",
                    lineHeight: "150%",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <p
                    style={{
                      fontStyle: "italic",
                      margin: "0",
                    }}
                  >
                    "Into the Station helped me understand patterns in my life I
                    never noticed before. It's like having a therapist and
                    journal combined."
                  </p>
                  <div>
                    <p style={{ margin: "10px 0 0", fontWeight: 500 }}>
                      Sarah Chen
                    </p>
                    <p style={{ margin: "0", fontWeight: 400 }}>Life Coach</p>
                  </div>
                </div>
              ))}
          </motion.div>
        </div>
      </div>

      {/* Privacy Section */}
      <div
        className="w-full mt-12 py-12"
        style={{
          width: "1440px",
          height: "926px",
          top: "2671px",
          background: "#FFFFFF",
          maxWidth: "1440px",
          marginTop: "0",
          backgroundColor: "#FFFFFF",
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "Poppins",
        }}
      >
        <h2
          style={{
            width: "521px",
            height: "60px",
            top: "50px",
            left: "459px",
            fontFamily: "Poppins",
            fontWeight: 500,
            fontSize: "40px",
            lineHeight: "100%",
            letterSpacing: "2%",
            textAlign: "center",
            color: "#758E4F",
            position: "absolute",
          }}
        >
          Privacy is our #1 concern
        </h2>
        <p
          style={{
            width: "1013px",
            height: "60px",
            top: "130px",
            left: "213px",
            fontFamily: "Poppins",
            fontWeight: 500,
            fontSize: "20px",
            lineHeight: "100%",
            letterSpacing: "2%",
            textAlign: "center",
            color: "#00000080",
            position: "absolute",
          }}
        >
          We believe your personal reflections should remain personal. That's
          why we've built Into the Station with privacy at its core.
        </p>
        <div
          style={{
            width: "485px",
            height: "485px",
            top: "325px",
            left: "104px",
            gap: "61px",
            position: "absolute",
            display: "flex",
            flexDirection: "column",
            fontFamily: "Poppins",
          }}
        >
          <div
            style={{
              width: "485px",
              height: "121px",
              gap: "30px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <p
              style={{
                width: "425px",
                height: "30px",
                fontFamily: "Poppins",
                fontWeight: 500,
                fontSize: "20px",
                lineHeight: "100%",
                letterSpacing: "2%",
                color: "#000000",
                margin: "0",
              }}
            >
              <img
                src="./icons/privacy.png"
                alt="Local Storage Icon"
                style={{ marginRight: "10px", verticalAlign: "middle" }}
              />
              Local Storage First
            </p>
            <p
              style={{
                width: "425px",
                height: "72px",
                fontFamily: "Poppins",
                fontWeight: 500,
                fontSize: "16px",
                lineHeight: "100%",
                letterSpacing: "2%",
                color: "#00000080",
                margin: "0",
              }}
            >
              Your reflections are stored locally on your device by default. No
              cloud uploads without your permission.
            </p>
          </div>
          <div
            style={{
              width: "485px",
              height: "121px",
              gap: "30px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <p
              style={{
                width: "425px",
                height: "30px",
                fontFamily: "Poppins",
                fontWeight: 500,
                fontSize: "20px",
                lineHeight: "100%",
                letterSpacing: "2%",
                color: "#000000",
                margin: "0",
              }}
            >
              <img
                src="./icons/privacy.png"
                alt="Encryption Icon"
                style={{ marginRight: "10px", verticalAlign: "middle" }}
              />
              End-to-End Encryption
            </p>
            <p
              style={{
                width: "425px",
                height: "72px",
                fontFamily: "Poppins",
                fontWeight: 500,
                fontSize: "16px",
                lineHeight: "100%",
                letterSpacing: "2%",
                color: "#00000080",
                margin: "0",
              }}
            >
              When you choose to sync, everything is encrypted before it leaves
              your device.
            </p>
          </div>
          <div
            style={{
              width: "485px",
              height: "121px",
              gap: "30px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <p
              style={{
                width: "425px",
                height: "30px",
                fontFamily: "Poppins",
                fontWeight: 500,
                fontSize: "20px",
                lineHeight: "100%",
                letterSpacing: "2%",
                color: "#000000",
                margin: "0",
              }}
            >
              <img
                src="./icons/privacy.png"
                alt="Sharing Icon"
                style={{ marginRight: "10px", verticalAlign: "middle" }}
              />
              You Control Sharing
            </p>
            <p
              style={{
                width: "425px",
                height: "72px",
                fontFamily: "Poppins",
                fontWeight: 500,
                fontSize: "16px",
                lineHeight: "100%",
                letterSpacing: "2%",
                color: "#00000080",
                margin: "0",
              }}
            >
              Decide which stations to keep private and which to share. Your
              choice, always.
            </p>
          </div>
        </div>
        <motion.img
          src="privacy.png"
          alt="Privacy Illustration"
          style={{
            width: "600px",
            height: "616px",
            top: "260px",
            left: "720px",
            borderRadius: "50px",
            position: "absolute",
          }}
        />
      </div>

      {/* Call to Action Section */}
      <div
        className="w-full text-center"
        style={{
          width: "1440px",
          height: "648px",
          top: "3597px",
          background: "#E1E5E8",
          maxWidth: "1440px",
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "Poppins",
          marginTop: "0",
          paddingTop: "0",
        }}
      >
        <motion.img
          src="Mailbox.png"
          alt="Call to Action Image"
          style={{
            width: "439px",
            height: "550px",
            top: "34px",
            left: "60px",
            position: "absolute",
          }}
        />
        <div
          style={{
            width: "846px",
            height: "237px",
            top: "190px",
            left: "534px",
            borderRadius: "16px",
            position: "absolute",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px",
          }}
        >
          <h2
            style={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: "36px",
              lineHeight: "100%",
              color: "#758E4F",
              marginBottom: "20px",
            }}
          >
            Ready to Begin Your Journey?
          </h2>
          <p
            style={{
              fontFamily: "Poppins",
              fontWeight: 400,
              fontSize: "20px",
              lineHeight: "100%",
              color: "#00000080",
              alignItems: "center",
            }}
          >
            Join thousands of people who have discovered the power of <br />
            visual life reflection. Your first station is just a click away!
          </p>
          <Link to="/login">
            <motion.button
              style={{
                width: "260px",
                height: "56px",
                top: "231px",
                left: "290px",
                borderRadius: "16px",
                padding: "10px",
                background: "#2370E2",
                border: "none",
                cursor: "pointer",
                position: "absolute",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              whileHover={{
                scale: 1.1,
                transition: { duration: 0.3, ease: "ease-in-out" },
              }}
            >
              <span
                style={{
                  fontFamily: "Poppins",
                  fontWeight: 400,
                  fontSize: "24px",
                  lineHeight: "100%",
                  letterSpacing: "2%",
                  color: "#FFFFFF",
                  textAlign: "center",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  height: "100%",
                }}
              >
                Start Your Journey
              </span>
            </motion.button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function SecondSection() {
  return null;
}

export function CommunitySection() {
  return null;
}