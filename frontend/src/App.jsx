import { useState } from "react";

function App() {

  const [theme, setTheme] = useState("");
  const [story, setStory] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleStart() {

    if (!theme) return;

    setLoading(true);

    const response = await fetch("http://127.0.0.1:8000/story/start", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        theme: theme
      })
    });

    const data = await response.json();

    setStory(data.story);
    setSessionId(data.session_id);
    setLoading(false);
  }

  async function handleContinue() {

    if (!input) return;

    setLoading(true);

    const response = await fetch("http://127.0.0.1:8000/story/continue", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        session_id: sessionId,
        user_input: input
      })
    });

    const data = await response.json();

    setStory(prev => prev + "\n\n" + data.story);
    setInput("");
    setLoading(false);
  }

  return (

    <div style={styles.page}>

      {/* Header */}
      <div style={styles.header}>
        AI Story Generator
      </div>

      {/* Start Story Section */}
      <div style={styles.startSection}>

        <input
          style={styles.input}
          placeholder="Enter story theme..."
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        />

        <button style={styles.button} onClick={handleStart}>
          Start Story
        </button>

      </div>

      {/* Story Area */}
      <div style={styles.storyArea}>

        {loading && <p>Generating story...</p>}

        <div style={styles.storyText}>
          {story}
        </div>

      </div>

      {/* Continue Story */}
      {sessionId && (

        <div style={styles.continueSection}>

          <input
            style={styles.input}
            placeholder="Continue the story..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button style={styles.button} onClick={handleContinue}>
            Continue
          </button>

        </div>

      )}

    </div>
  );
}

const styles = {

  page: {
    height: "100vh",
    width: "100%",
    background: "#0f172a",
    display: "flex",
    flexDirection: "column",
    color: "white",
    fontFamily: "Arial"
  },

  header: {
    fontSize: "28px",
    fontWeight: "bold",
    padding: "20px",
    textAlign: "center",
    borderBottom: "1px solid #334155"
  },

  startSection: {
    display: "flex",
    gap: "10px",
    padding: "20px",
    justifyContent: "center",
    borderBottom: "1px solid #334155"
  },

  continueSection: {
    display: "flex",
    gap: "10px",
    padding: "20px",
    justifyContent: "center",
    borderTop: "1px solid #334155"
  },

  input: {
    padding: "12px",
    width: "400px",
    borderRadius: "6px",
    border: "none"
  },

  button: {
    padding: "12px 20px",
    background: "#6366f1",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer"
  },

  storyArea: {
    flex: 1,
    overflowY: "auto",
    padding: "40px",
    maxWidth: "1000px",
    margin: "0 auto",
    width: "100%"
  },

  storyText: {
    lineHeight: "1.8",
    fontSize: "18px",
    whiteSpace: "pre-wrap"
  }

};

export default App;