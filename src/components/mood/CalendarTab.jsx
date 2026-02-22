import { Calendar } from "lucide-react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const CalendarDay = ({ day, getMoodIcon, getMoodColor }) => {
  const hasEntry = day.hasEntry;
  const bg = hasEntry ? getMoodColor(day.mood?.id) : "#f0f9ff";
  const icon = hasEntry ? getMoodIcon(day.mood?.id) : "";

  return (
    <div
      title={day.hasEntry ? `${day.mood?.name} — ${day.date}` : day.date}
      style={{
        aspectRatio: "1",
        borderRadius: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 18,
        position: "relative",
        background: bg,
        border: hasEntry
          ? "1.5px solid rgba(14,165,233,0.18)"
          : "1px solid rgba(14,165,233,0.08)",
        cursor: hasEntry ? "pointer" : "default",
        transition: "transform 150ms ease, box-shadow 150ms ease",
        boxShadow: hasEntry ? "0 1px 4px rgba(12,42,62,0.08)" : "none",
      }}
      onMouseEnter={(e) => {
        if (hasEntry) {
          e.currentTarget.style.transform = "translateY(-2px) scale(1.06)";
          e.currentTarget.style.boxShadow = "0 6px 14px rgba(12,42,62,0.13)";
        }
      }}
      onMouseLeave={(e) => {
        if (hasEntry) {
          e.currentTarget.style.transform = "translateY(0) scale(1)";
          e.currentTarget.style.boxShadow = "0 1px 4px rgba(12,42,62,0.08)";
        }
      }}
    >
      {icon}
      <span
        style={{
          position: "absolute",
          bottom: 3,
          right: 4,
          fontSize: 9,
          fontWeight: 700,
          color: hasEntry ? "rgba(12,42,62,0.55)" : "#8bbdd6",
          lineHeight: 1,
        }}
      >
        {day.day}
      </span>
    </div>
  );
};

const CalendarTab = ({ moodStats, moodIcons, moodColors }) => {
  const getMoodIcon = (id) => moodIcons[id] || "😐";
  const getMoodColor = (id) => moodColors[id] || "#e0f2fe";

  return (
    <div>
      <div
        style={{
          background: "#fff",
          border: "1px solid rgba(14,165,233,0.13)",
          borderRadius: 20,
          padding: 24,
          boxShadow: "0 1px 4px rgba(12,42,62,0.05)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: "linear-gradient(135deg,#38bdf8,#0369a1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 8px rgba(3,105,161,0.20)",
              flexShrink: 0,
            }}
          >
            <Calendar size={15} color="#fff" />
          </div>
          <span
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: "#0c2a3e",
              letterSpacing: "-0.2px",
            }}
          >
            Mood Calendar
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7,1fr)",
            gap: 6,
            marginBottom: 6,
          }}
        >
          {DAYS.map((d) => (
            <div
              key={d}
              style={{
                textAlign: "center",
                fontSize: 10.5,
                fontWeight: 700,
                color: "#4a7fa0",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                padding: "4px 0",
              }}
            >
              {d}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7,1fr)",
            gap: 6,
          }}
        >
          {moodStats?.calendar?.map((day, i) => (
            <CalendarDay
              key={i}
              day={day}
              getMoodIcon={getMoodIcon}
              getMoodColor={getMoodColor}
            />
          ))}
        </div>

        <div
          style={{
            height: 1,
            background: "rgba(14,165,233,0.09)",
            margin: "20px 0 16px",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: "#4a7fa0",
              textTransform: "uppercase",
              letterSpacing: "0.6px",
            }}
          >
            Legend
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 6,
                background: "#f0f9ff",
                border: "1px solid rgba(14,165,233,0.12)",
              }}
            />
            <span style={{ fontSize: 12, color: "#4a7fa0" }}>No entry</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 6,
                background: "linear-gradient(135deg,#38bdf8,#0284c7)",
                boxShadow: "0 1px 4px rgba(3,105,161,0.20)",
              }}
            />
            <span style={{ fontSize: 12, color: "#4a7fa0" }}>
              Has mood entry
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarTab;
