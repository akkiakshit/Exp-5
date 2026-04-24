import { useState } from "react";

const MAX_LIMIT = 200;

export default function CharacterCounter() {
  const [text, setText] = useState("");

  const charCount = text.length;
  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const remaining = MAX_LIMIT - charCount;
  const percentage = Math.min((charCount / MAX_LIMIT) * 100, 100);

  const isWarning = charCount >= MAX_LIMIT * 0.8 && charCount < MAX_LIMIT;
  const isExceeded = charCount > MAX_LIMIT;

  const handleClear = () => setText("");

  const getBarColor = () => {
    if (isExceeded) return "#ef4444";
    if (isWarning) return "#f59e0b";
    return "#6366f1";
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.title}>✍️ Live Character Counter</h1>
        <p style={styles.subtitle}>Type below and watch your stats update in real time</p>

        <textarea
          style={{
            ...styles.textarea,
            borderColor: isExceeded ? "#ef4444" : isWarning ? "#f59e0b" : "#e2e8f0",
            boxShadow: isExceeded
              ? "0 0 0 3px rgba(239,68,68,0.15)"
              : isWarning
              ? "0 0 0 3px rgba(245,158,11,0.15)"
              : undefined,
          }}
          placeholder="Start typing here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
        />

        {/* Progress Bar */}
        <div style={styles.progressBg}>
          <div
            style={{
              ...styles.progressFill,
              width: `${percentage}%`,
              backgroundColor: getBarColor(),
              transition: "width 0.2s ease, background-color 0.3s ease",
            }}
          />
        </div>

        {/* Stats Row */}
        <div style={styles.statsRow}>
          <span style={styles.stat}>
            <span style={styles.statNum}>{charCount}</span> Characters
          </span>
          <span style={styles.stat}>
            <span style={styles.statNum}>{wordCount}</span> Words
          </span>
          <span
            style={{
              ...styles.stat,
              color: isExceeded ? "#ef4444" : isWarning ? "#f59e0b" : "#64748b",
            }}
          >
            <span style={styles.statNum}>{remaining < 0 ? 0 : remaining}</span> Remaining
          </span>
        </div>

        {/* Warning / Error Message */}
        {isExceeded && (
          <div style={{ ...styles.alert, ...styles.alertError }}>
            ⚠️ Character limit exceeded by {Math.abs(remaining)} character{Math.abs(remaining) !== 1 ? "s" : ""}!
          </div>
        )}
        {isWarning && (
          <div style={{ ...styles.alert, ...styles.alertWarning }}>
            ⏳ Approaching limit — {remaining} characters left.
          </div>
        )}

        {/* Buttons */}
        <div style={styles.btnRow}>
          <button
            style={{
              ...styles.btn,
              ...styles.btnClear,
              opacity: text === "" ? 0.4 : 1,
              cursor: text === "" ? "not-allowed" : "pointer",
            }}
            onClick={handleClear}
            disabled={text === ""}
          >
            🗑 Clear
          </button>

          <button
            style={{
              ...styles.btn,
              ...styles.btnSave,
              opacity: isExceeded || text === "" ? 0.4 : 1,
              cursor: isExceeded || text === "" ? "not-allowed" : "pointer",
            }}
            disabled={isExceeded || text === ""}
            onClick={() => alert("Draft saved! (localStorage optional)")}
          >
            💾 Save Draft
          </button>
        </div>

        <p style={styles.limitNote}>Limit: {MAX_LIMIT} characters</p>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #f0f4ff 0%, #fafaff 100%)",
    padding: "24px",
    fontFamily: "'Segoe UI', sans-serif",
  },
  card: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "40px",
    width: "100%",
    maxWidth: "600px",
    boxShadow: "0 8px 40px rgba(99,102,241,0.12)",
  },
  title: {
    fontSize: "1.8rem",
    fontWeight: "700",
    color: "#1e1b4b",
    margin: "0 0 6px 0",
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    color: "#94a3b8",
    fontSize: "0.9rem",
    marginBottom: "24px",
  },
  textarea: {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px",
    fontSize: "1rem",
    borderRadius: "12px",
    border: "2px solid #e2e8f0",
    resize: "vertical",
    outline: "none",
    fontFamily: "inherit",
    color: "#1e293b",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
  },
  progressBg: {
    marginTop: "12px",
    height: "6px",
    borderRadius: "99px",
    background: "#f1f5f9",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: "99px",
  },
  statsRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "16px",
    padding: "12px 16px",
    background: "#f8fafc",
    borderRadius: "10px",
  },
  stat: {
    fontSize: "0.85rem",
    color: "#64748b",
  },
  statNum: {
    fontWeight: "700",
    fontSize: "1rem",
    color: "#1e293b",
    marginRight: "4px",
  },
  alert: {
    marginTop: "12px",
    padding: "10px 16px",
    borderRadius: "10px",
    fontSize: "0.875rem",
    fontWeight: "500",
  },
  alertError: {
    background: "#fef2f2",
    color: "#dc2626",
    border: "1px solid #fecaca",
  },
  alertWarning: {
    background: "#fffbeb",
    color: "#d97706",
    border: "1px solid #fde68a",
  },
  btnRow: {
    display: "flex",
    gap: "12px",
    marginTop: "20px",
  },
  btn: {
    flex: 1,
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    fontSize: "0.9rem",
    fontWeight: "600",
    transition: "opacity 0.2s",
  },
  btnClear: {
    background: "#f1f5f9",
    color: "#475569",
  },
  btnSave: {
    background: "#6366f1",
    color: "#ffffff",
  },
  limitNote: {
    textAlign: "center",
    fontSize: "0.78rem",
    color: "#cbd5e1",
    marginTop: "14px",
    marginBottom: "0",
  },
};