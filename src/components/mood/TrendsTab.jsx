import { BarChart3, Eye } from "lucide-react";

const Card = ({ children }) => (
  <div
    style={{
      background: "#fff",
      border: "1px solid rgba(14,165,233,0.13)",
      borderRadius: 20,
      padding: 24,
      boxShadow: "0 1px 4px rgba(12,42,62,0.05)",
    }}
  >
    {children}
  </div>
);

const SectionHead = ({ icon: Icon, title }) => (
  <div
    style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}
  >
    <div
      style={{
        width: 34,
        height: 34,
        borderRadius: 10,
        flexShrink: 0,
        background: "linear-gradient(135deg,#38bdf8,#0369a1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 2px 8px rgba(3,105,161,0.20)",
      }}
    >
      <Icon size={15} color="#fff" />
    </div>
    <span
      style={{
        fontSize: 15,
        fontWeight: 700,
        color: "#0c2a3e",
        letterSpacing: "-0.2px",
      }}
    >
      {title}
    </span>
  </div>
);

const Empty = ({ text }) => (
  <div
    style={{
      padding: "32px 0",
      textAlign: "center",
      color: "#8bbdd6",
      fontSize: 13,
    }}
  >
    {text}
  </div>
);

const scoreColor = (score) => {
  if (score >= 4) return "linear-gradient(90deg,#34d399,#059669)";
  if (score >= 3) return "linear-gradient(90deg,#38bdf8,#0284c7)";
  if (score >= 2) return "linear-gradient(90deg,#fbbf24,#f59e0b)";
  return "linear-gradient(90deg,#fb923c,#dc2626)";
};

const WeeklyTrendItem = ({ week, index }) => {
  const pct = Math.min((week.averageScore / 5) * 100, 100);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div
        style={{
          width: 60,
          flexShrink: 0,
          fontSize: 11,
          fontWeight: 600,
          color: "#4a7fa0",
          textTransform: "uppercase",
          letterSpacing: "0.6px",
        }}
      >
        Wk {week.week}
      </div>

      <div style={{ flex: 1 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 6,
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 500, color: "#1e4a6a" }}>
            Average Mood
          </span>
          <span style={{ fontSize: 12, fontWeight: 700, color: "#0369a1" }}>
            {week.averageScore.toFixed(1)}
            <span style={{ color: "#8bbdd6", fontWeight: 400 }}>/5</span>
          </span>
        </div>
        <div
          style={{
            height: 7,
            borderRadius: 99,
            background: "#f0f9ff",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${pct}%`,
              borderRadius: 99,
              background: scoreColor(week.averageScore),
              transition: "width 700ms cubic-bezier(0.22,1,0.36,1)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

const InsightCard = ({ insight, index }) => (
  <div
    style={{
      display: "flex",
      alignItems: "flex-start",
      gap: 14,
      padding: "16px 18px",
      borderRadius: 14,
      background: "#f8fcff",
      border: "1px solid rgba(14,165,233,0.13)",
      transition:
        "box-shadow 150ms ease, transform 150ms ease, border-color 150ms ease",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.boxShadow = "0 4px 16px rgba(3,105,161,0.10)";
      e.currentTarget.style.transform = "translateY(-1px)";
      e.currentTarget.style.borderColor = "rgba(14,165,233,0.28)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = "none";
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.borderColor = "rgba(14,165,233,0.13)";
    }}
  >
    <div
      style={{
        width: 28,
        height: 28,
        borderRadius: 8,
        flexShrink: 0,
        background: "linear-gradient(135deg,#38bdf8,#0369a1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 12,
        fontWeight: 700,
        color: "#fff",
        boxShadow: "0 2px 6px rgba(3,105,161,0.22)",
      }}
    >
      {index + 1}
    </div>

    <div style={{ minWidth: 0 }}>
      <div
        style={{
          fontSize: 13.5,
          fontWeight: 700,
          color: "#0c2a3e",
          marginBottom: 4,
          letterSpacing: "-0.1px",
        }}
      >
        {insight.title}
      </div>
      <div style={{ fontSize: 13, color: "#1e4a6a", lineHeight: 1.55 }}>
        {insight.description}
      </div>
    </div>
  </div>
);

const TrendsTab = ({ moodStats }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
    <Card>
      <SectionHead icon={BarChart3} title="Weekly Trends" />
      {moodStats?.weeklyTrends?.length ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {moodStats.weeklyTrends.map((week, i) => (
            <WeeklyTrendItem key={i} week={week} index={i} />
          ))}
        </div>
      ) : (
        <Empty text="No weekly data yet" />
      )}
    </Card>

    <Card>
      <SectionHead icon={Eye} title="Insights" />
      {moodStats?.insights?.length ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {moodStats.insights.map((insight, i) => (
            <InsightCard key={i} insight={insight} index={i} />
          ))}
        </div>
      ) : (
        <Empty text="No insights yet" />
      )}
    </Card>
  </div>
);

export default TrendsTab;
