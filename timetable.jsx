import { useState, useEffect } from "react";

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

const schedule = {
  Monday: {
    tag: "EXTRA CLASS DAY",
    tagColor: "#FF6B6B",
    extraClass: "Maths (BBA) / English (LHT) / Afrikaans (STN/CHE or NST/CHE)",
    blocks: [
      { time: "04:00–07:00", label: "Wake Up + Morning Prep", type: "morning", note: "Get ready, breakfast, pack bag" },
      { time: "07:00–14:00", label: "School", type: "school" },
      { time: "14:15–15:00", label: "Extra Class", type: "extra", note: "Maths (BBA) · English (LHT) · Afrikaans (STN/CHE or NST/CHE) — check schedule" },
      { time: "15:00–16:15", label: "Rest & Decompress", type: "rest", note: "No screens. Snack, breathe." },
      { time: "16:15–17:30", label: "Gym 💪", type: "gym", note: "1h 15min session" },
      { time: "17:30–18:00", label: "Shower + Dinner", type: "food" },
      { time: "18:00–18:45", label: "Study Block 1", type: "study", note: "Mathematics — Whole Numbers, Integers, Fractions" },
      { time: "18:45–18:55", label: "Break", type: "break" },
      { time: "18:55–19:45", label: "Study Block 2", type: "study", note: "English HL — Comprehension + Language (Parts of speech, Direct/Indirect speech)" },
      { time: "19:45–19:55", label: "Break", type: "break" },
      { time: "19:55–20:30", label: "Study Block 3", type: "study", note: "Social Science — History (Slave trade → Gold mining)" },
      { time: "20:30–21:00", label: "Wind Down 🌙", type: "wind", note: "No phone. Lights out at 21:00." },
    ],
  },
  Tuesday: {
    tag: "EXTRA + SCIENCE DAY",
    tagColor: "#4ECDC4",
    extraClass: "Natural Sciences extra class (check teacher schedule)",
    blocks: [
      { time: "04:00–07:00", label: "Wake Up + Morning Prep", type: "morning", note: "Get ready, breakfast, pack bag" },
      { time: "07:00–14:00", label: "School", type: "school" },
      { time: "14:15–15:00", label: "Extra Class — Science", type: "extra", note: "Natural Sciences extra (NST/JCR or teacher on schedule)" },
      { time: "15:00–16:15", label: "Rest & Decompress", type: "rest", note: "Full rest — no screens if possible." },
      { time: "16:15–17:30", label: "Gym 💪", type: "gym", note: "1h 15min session" },
      { time: "17:30–18:00", label: "Shower + Dinner", type: "food" },
      { time: "18:00–18:45", label: "Study Block 1", type: "study", note: "Natural Sciences — Periodic Table, Atoms, Sub-atomic particles" },
      { time: "18:45–18:55", label: "Break", type: "break" },
      { time: "18:55–19:45", label: "Study Block 2", type: "study", note: "Afrikaans — Visuele Teks / Opsomming / Taal (rotate per week)" },
      { time: "19:45–19:55", label: "Break", type: "break" },
      { time: "19:55–20:30", label: "Study Block 3", type: "study", note: "EMS — Accounting concepts, Source documents, Accounting cycle" },
      { time: "20:30–21:00", label: "Wind Down 🌙", type: "wind", note: "Lights out at 21:00." },
    ],
  },
  Wednesday: {
    tag: "EXTRA CLASS DAY",
    tagColor: "#FF6B6B",
    extraClass: "Maths (BBA) / English (LHT) / Afrikaans (NST/JCR or STN/JCR)",
    blocks: [
      { time: "04:00–07:00", label: "Wake Up + Morning Prep", type: "morning", note: "Get ready, breakfast, pack bag" },
      { time: "07:00–14:00", label: "School", type: "school" },
      { time: "14:15–15:00", label: "Extra Class", type: "extra", note: "Maths (BBA) · English (LHT) · Afrikaans (NST/JCR or STN/JCR) — check schedule" },
      { time: "15:00–16:15", label: "Rest & Decompress", type: "rest", note: "Full rest. You've earned it." },
      { time: "16:15–17:30", label: "Gym 💪", type: "gym", note: "1h 15min session" },
      { time: "17:30–18:00", label: "Shower + Dinner", type: "food" },
      { time: "18:00–18:45", label: "Study Block 1", type: "study", note: "Mathematics — Exponents, Patterns, Functions & Relationships" },
      { time: "18:45–18:55", label: "Break", type: "break" },
      { time: "18:55–19:45", label: "Study Block 2", type: "study", note: "Digital Technology — Systems & Tech, Word Processing, Spreadsheets" },
      { time: "19:45–19:55", label: "Break", type: "break" },
      { time: "19:55–20:30", label: "Study Block 3", type: "study", note: "L.O. — Development of Self, World of Work, Substance abuse" },
      { time: "20:30–21:00", label: "Wind Down 🌙", type: "wind", note: "Lights out at 21:00." },
    ],
  },
  Thursday: {
    tag: "NO EXTRA CLASSES",
    tagColor: "#A29BFE",
    extraClass: null,
    blocks: [
      { time: "04:00–07:00", label: "Wake Up + Morning Prep", type: "morning", note: "Get ready, breakfast, pack bag" },
      { time: "07:00–14:00", label: "School", type: "school" },
      { time: "14:00–16:00", label: "Rest & Decompress", type: "rest", note: "Longer rest — no extra class today." },
      { time: "16:00–17:15", label: "Gym 💪", type: "gym", note: "1h 15min session" },
      { time: "17:15–17:45", label: "Shower + Dinner", type: "food" },
      { time: "17:45–18:30", label: "Study Block 1", type: "study", note: "Maths — Exponents, Patterns, Functions & Relationships" },
      { time: "18:30–18:40", label: "Break", type: "break" },
      { time: "18:40–19:30", label: "Study Block 2", type: "study", note: "Digital Technology — Systems & Tech, Word Processing, Spreadsheets" },
      { time: "19:30–19:40", label: "Break", type: "break" },
      { time: "19:40–20:20", label: "Study Block 3", type: "study", note: "L.O. — Development of Self, World of Work, Substance abuse" },
      { time: "20:20–21:00", label: "Wind Down 🌙", type: "wind", note: "Lights out at 21:00." },
    ],
  },
  Friday: {
    tag: "LIGHT DAY",
    tagColor: "#FD79A8",
    extraClass: null,
    blocks: [
      { time: "04:00–07:00", label: "Wake Up + Morning Prep", type: "morning", note: "Get ready, breakfast, pack bag" },
      { time: "07:00–14:00", label: "School", type: "school" },
      { time: "14:00–15:30", label: "Rest & Decompress", type: "rest", note: "Longer rest — no extra class today!" },
      { time: "15:30–16:45", label: "Gym 💪", type: "gym", note: "1h 15min session" },
      { time: "16:45–17:15", label: "Shower + Dinner", type: "food" },
      { time: "17:15–18:15", label: "Study Block 1", type: "study", note: "Social Science Geography — SA Provinces, Ocean currents, Climate, Compass" },
      { time: "18:15–18:25", label: "Break", type: "break" },
      { time: "18:25–19:15", label: "Study Block 2", type: "study", note: "Creative Arts — Visual Art (POP Art, Pottery, Colour) + Drama (Elements, Poetry)" },
      { time: "19:15–19:25", label: "Break", type: "break" },
      { time: "19:25–20:15", label: "Study Block 3", type: "study", note: "Social Science — History revision" },
      { time: "20:15–21:00", label: "Wind Down 🌙", type: "wind", note: "Lights out at 21:00." },
    ],
  },
  Saturday: {
    tag: "ENTREPRENEURSHIP + STUDY",
    tagColor: "#FDCB6E",
    extraClass: null,
    blocks: [
      { time: "04:00–09:00", label: "Morning Rest / Sleep In", type: "rest", note: "You've earned it." },
      { time: "09:00–11:00", label: "Entrepreneurship 🚀", type: "business", note: "Your business activities / projects" },
      { time: "11:00–11:30", label: "Break + Lunch", type: "food" },
      { time: "11:30–13:00", label: "Study Block 1", type: "study", note: "Maths — Algebraic Expressions, Graphs (22 May exam prep)" },
      { time: "13:00–14:30", label: "Gym 💪", type: "gym", note: "1h 30min session" },
      { time: "14:30–16:00", label: "Rest / Free Time", type: "rest", note: "Recharge." },
      { time: "16:00–17:30", label: "Study Block 2", type: "study", note: "EMS Paper 2 — Government, National Budget, Standard of Living" },
      { time: "20:00–21:00", label: "Wind Down 🌙", type: "wind", note: "Lights out at 21:00." },
    ],
  },
  Sunday: {
    tag: "LIGHT REVIEW + PREP",
    tagColor: "#55EFC4",
    extraClass: null,
    blocks: [
      { time: "04:00–10:00", label: "Morning Rest / Church / Family", type: "rest", note: "Rest well." },
      { time: "10:00–12:00", label: "Entrepreneurship 🚀", type: "business", note: "Planning, admin, or active business work" },
      { time: "12:00–13:00", label: "Lunch + Rest", type: "food" },
      { time: "13:00–14:30", label: "Catch-Up / Weak Subject", type: "study", note: "Focus on whichever subject felt hardest this week" },
      { time: "14:30–16:00", label: "Gym 💪", type: "gym", note: "1h 30min session" },
      { time: "16:00–17:00", label: "Rest / Free Time", type: "rest" },
      { time: "17:00–18:30", label: "Prep for Monday", type: "study", note: "Organise notes, pack bag, light revision of upcoming topics" },
      { time: "20:00–21:00", label: "Wind Down 🌙", type: "wind", note: "Early night — big week ahead!" },
    ],
  },
};

const afrikaans = [
  { date: "29 Apr", teacher: "STN/CHE", room: "C15/D3", topic: "Visuele Teks" },
  { date: "4 May", teacher: "NST/CHE", room: "E6/D3", topic: "Visuele Teks" },
  { date: "6 May", teacher: "NST/JCR", room: "E6/C5", topic: "Opsomming" },
  { date: "11 May", teacher: "STN/CHE", room: "C15/D3", topic: "Opsomming" },
  { date: "13 May", teacher: "STN/JCR", room: "C15/C5", topic: "Taal" },
  { date: "18 May", teacher: "NST/JCR", room: "E6/C5", topic: "Taal" },
];

const typeStyle = {
  morning: { bg: "#1a1a2e", accent: "#6C63FF", icon: "🌅" },
  school:  { bg: "#0f3460", accent: "#16213e", icon: "🏫" },
  extra:   { bg: "#1b1b2f", accent: "#e94560", icon: "📚" },
  rest:    { bg: "#1a2a1a", accent: "#55EFC4", icon: "😌" },
  gym:     { bg: "#1a1a0f", accent: "#FDCB6E", icon: "💪" },
  food:    { bg: "#1a1a1a", accent: "#FD79A8", icon: "🍽️" },
  study:   { bg: "#1a0f2e", accent: "#a29bfe", icon: "📖" },
  break:   { bg: "#1a1a1a", accent: "#636e72", icon: "⏸️" },
  wind:    { bg: "#0d0d1a", accent: "#74b9ff", icon: "🌙" },
  business:{ bg: "#1a1200", accent: "#FDCB6E", icon: "🚀" },
};

const NOW = new Date();
const todayName = DAYS[NOW.getDay() === 0 ? 6 : NOW.getDay() - 1];

export default function App() {
  const [activeDay, setActiveDay] = useState(todayName);
  const [expandedBlock, setExpandedBlock] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const day = schedule[activeDay];

  const timeStr = currentTime.toLocaleTimeString("en-ZA", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const dateStr = currentTime.toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
      color: "#fff",
      paddingBottom: 40,
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        padding: "28px 20px 20px",
        borderBottom: "1px solid #ffffff15",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ fontSize: 11, color: "#a29bfe", letterSpacing: 3, textTransform: "uppercase", marginBottom: 4 }}>
          Alberton High · Grade 8 · Term 2 2026
        </div>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>
          Study Timetable
        </div>
        <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 12, color: "#636e72" }}>{dateStr}</div>
          <div style={{
            fontSize: 18, fontWeight: 700, color: "#a29bfe",
            fontVariantNumeric: "tabular-nums",
          }}>{timeStr}</div>
        </div>
      </div>

      {/* Day Tabs */}
      <div style={{
        display: "flex",
        overflowX: "auto",
        gap: 8,
        padding: "14px 16px",
        scrollbarWidth: "none",
        background: "#0a0a0f",
        position: "sticky",
        top: 106,
        zIndex: 99,
        borderBottom: "1px solid #ffffff10",
      }}>
        {DAYS.map(d => (
          <button
            key={d}
            onClick={() => { setActiveDay(d); setExpandedBlock(null); }}
            style={{
              flexShrink: 0,
              padding: "8px 16px",
              borderRadius: 20,
              border: "none",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: activeDay === d ? 700 : 500,
              background: activeDay === d ? schedule[d].blocks[0] && "#a29bfe" : "#1a1a2e",
              color: activeDay === d ? "#0a0a0f" : "#aaa",
              transition: "all 0.2s",
              ...(d === todayName && activeDay !== d ? { border: "1px solid #a29bfe55", color: "#a29bfe" } : {}),
            }}
          >
            {d.slice(0, 3)}
            {d === todayName && <span style={{ marginLeft: 4, fontSize: 8 }}>●</span>}
          </button>
        ))}
      </div>

      {/* Day Tag */}
      <div style={{ padding: "14px 16px 0" }}>
        <span style={{
          display: "inline-block",
          background: day.tagColor + "22",
          color: day.tagColor,
          border: `1px solid ${day.tagColor}55`,
          borderRadius: 6,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 2,
          padding: "4px 10px",
          textTransform: "uppercase",
        }}>
          {activeDay} — {day.tag}
        </span>
        {day.extraClass && (
          <div style={{ marginTop: 8, fontSize: 12, color: "#b2bec3", padding: "8px 12px", background: "#1a1a2e", borderRadius: 8, borderLeft: `3px solid ${day.tagColor}` }}>
            📋 Extra class: {day.extraClass}
          </div>
        )}
      </div>

      {/* Blocks */}
      <div style={{ padding: "12px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
        {day.blocks.map((block, i) => {
          const s = typeStyle[block.type] || typeStyle.study;
          const isOpen = expandedBlock === i;
          return (
            <div
              key={i}
              onClick={() => setExpandedBlock(isOpen ? null : (block.note ? i : null))}
              style={{
                background: s.bg,
                borderRadius: 14,
                padding: "12px 14px",
                borderLeft: `3px solid ${s.accent}`,
                cursor: block.note ? "pointer" : "default",
                transition: "all 0.2s",
                transform: isOpen ? "scale(1.01)" : "scale(1)",
                boxShadow: isOpen ? `0 4px 20px ${s.accent}33` : "none",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 18 }}>{s.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, color: s.accent, letterSpacing: 1, fontWeight: 600 }}>
                    {block.time}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, marginTop: 2 }}>
                    {block.label}
                  </div>
                </div>
                {block.note && (
                  <span style={{ fontSize: 12, color: "#636e72" }}>{isOpen ? "▲" : "▼"}</span>
                )}
              </div>
              {isOpen && block.note && (
                <div style={{
                  marginTop: 10,
                  paddingTop: 10,
                  borderTop: `1px solid ${s.accent}33`,
                  fontSize: 13,
                  color: "#b2bec3",
                  lineHeight: 1.5,
                }}>
                  {block.note}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Afrikaans Extra Class Schedule */}
      <div style={{ padding: "0 16px 8px" }}>
        <div style={{
          background: "#1a1a2e",
          borderRadius: 14,
          padding: "14px",
          border: "1px solid #6C63FF33",
        }}>
          <div style={{ fontSize: 12, color: "#a29bfe", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>
            📅 Afrikaans Extra Classes (Mon & Wed 14:15–15:00)
          </div>
          {afrikaans.map((a, i) => (
            <div key={i} style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "7px 0",
              borderBottom: i < afrikaans.length - 1 ? "1px solid #ffffff0a" : "none",
              fontSize: 13,
            }}>
              <span style={{ color: "#6C63FF", fontWeight: 700, minWidth: 48 }}>{a.date}</span>
              <span style={{ color: "#e94560", minWidth: 60, fontWeight: 600 }}>{a.teacher}</span>
              <span style={{ color: "#636e72", minWidth: 48 }}>{a.room}</span>
              <span style={{ color: "#dfe6e9" }}>{a.topic}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Exam Quick Ref */}
      <div style={{ padding: "8px 16px" }}>
        <div style={{ fontSize: 11, color: "#636e72", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>Key Exam Dates</div>
        {[
          { date: "22 May", subj: "Mathematics", marks: "60 marks · 1.5hrs", color: "#FDCB6E" },
          { date: "5 Jun", subj: "Creative Arts", marks: "100 marks · 1.5hrs", color: "#FD79A8" },
          { date: "Jun", subj: "English HL", marks: "60 marks · 2hrs", color: "#55EFC4" },
          { date: "Jun", subj: "Afrikaans EAT", marks: "60 marks", color: "#74b9ff" },
          { date: "Jun", subj: "Social Science", marks: "2 papers · 1hr each", color: "#a29bfe" },
          { date: "Jun", subj: "EMS", marks: "2 papers · 50 marks each", color: "#e17055" },
          { date: "Jun", subj: "L.O.", marks: "70 marks", color: "#fd79a8" },
        ].map((e, i) => (
          <div key={i} style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "9px 12px",
            background: "#1a1a2e",
            borderRadius: 10,
            marginBottom: 6,
            borderLeft: `3px solid ${e.color}`,
            fontSize: 13,
          }}>
            <span style={{ color: e.color, fontWeight: 700, minWidth: 40 }}>{e.date}</span>
            <span style={{ flex: 1, fontWeight: 600 }}>{e.subj}</span>
            <span style={{ color: "#636e72", fontSize: 11 }}>{e.marks}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        textAlign: "center",
        padding: "20px 16px",
        fontSize: 11,
        color: "#2d3436",
        letterSpacing: 2,
        textTransform: "uppercase",
      }}>
        Alberton High · Grade 8 · Term 2 2026 · Lights out 21:00 💪
      </div>
    </div>
  );
}
