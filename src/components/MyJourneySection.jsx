import React, { useState } from "react";

function MyJourneySection() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const reflection = { title, date, content };
    const existingReflections = JSON.parse(localStorage.getItem("reflections") || "[]");
    localStorage.setItem("reflections", JSON.stringify([...existingReflections, reflection]));
    console.log("Reflection saved:", reflection);
    setTitle("");
    setDate("");
    setContent("");
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        padding: "30px",
        backgroundColor: "#758E4F33",
        borderRadius: "8px",
        boxShadow: "0px 4px 10px 0px #00000040",
      }}
    >
      <h1
        style={{
          fontFamily: "Poppins",
          fontWeight: 600,
          fontSize: "40px",
          lineHeight: "100%",
          letterSpacing: "2%",
          textAlign: "center",
          color: "#758E4F",
          marginBottom: "20px",
        }}
      >
        Write New Reflection
      </h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Reflection Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            height: "40px",
            marginBottom: "20px",
            padding: "10px",
            fontFamily: "Poppins",
            fontSize: "16px",
            border: "2px solid #2370E2",
            borderRadius: "8px",
            outline: "none",
          }}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{
            width: "100%",
            height: "40px",
            marginBottom: "20px",
            padding: "10px",
            fontFamily: "Poppins",
            fontSize: "16px",
            border: "2px solid #2370E2",
            borderRadius: "8px",
            outline: "none",
          }}
        />
        <textarea
          placeholder="Write your reflection here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{
            width: "100%",
            height: "200px",
            marginBottom: "20px",
            padding: "10px",
            fontFamily: "Poppins",
            fontSize: "16px",
            border: "2px solid #2370E2",
            borderRadius: "8px",
            outline: "none",
            resize: "vertical",
          }}
        />
        <button
          type="submit"
          style={{
            width: "200px",
            height: "50px",
            backgroundColor: "#2370E2",
            color: "#FFFFFF",
            border: "none",
            borderRadius: "8px",
            fontFamily: "Poppins",
            fontWeight: 600,
            fontSize: "18px",
            cursor: "pointer",
            display: "block",
            margin: "0 auto",
          }}
        >
          Submit Reflection
        </button>
      </form>
    </div>
  );
}

export default MyJourneySection;