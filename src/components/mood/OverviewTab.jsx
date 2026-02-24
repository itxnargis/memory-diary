import { PieChart, TrendingUp } from "lucide-react";
import { MOOD_COMPONENTS } from "../../components/MoodComponents";

const getMoodGradient = (index) => {
  const gradients = [
    "linear-gradient(135deg,#38bdf8,#0284c7)",
    "linear-gradient(135deg,#34d399,#059669)",
    "linear-gradient(135deg,#fb923c,#dc2626)",
    "linear-gradient(135deg,#a78bfa,#7c3aed)",
    "linear-gradient(135deg,#f472b6,#db2777)",
  ];
  return gradients[index % gradients.length];
};

const Card = ({ children, style = {} }) => (
  <div
    style={{
      background: "#fff",
      border: "1px solid rgba(14,165,233,0.13)",
      borderRadius: 20,
      padding: "24px",
      boxShadow: "0 1px 4px rgba(12,42,62,0.05)",
      ...style,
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

const SummaryCard = ({ icon, label, value, gradient, isString = false }) => (
  <div
    style={{
      background: "#fff",
      border: "1px solid rgba(14,165,233,0.13)",
      borderRadius: 16,
      padding: "20px",
      boxShadow: "0 1px 4px rgba(12,42,62,0.05)",
      display: "flex",
      alignItems: "center",
      gap: 14,
      transition: "box-shadow 150ms ease, transform 150ms ease",
      cursor: "default",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.boxShadow = "0 6px 20px rgba(3,105,161,0.12)";
      e.currentTarget.style.transform = "translateY(-2px)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = "0 1px 4px rgba(12,42,62,0.05)";
      e.currentTarget.style.transform = "translateY(0)";
    }}
  >
    <div
      style={{
        width: 48,
        height: 48,
        borderRadius: 13,
        flexShrink: 0,
        background: gradient,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 22,
        boxShadow: "0 3px 10px rgba(0,0,0,0.12)",
      }}
    >
      {icon}
    </div>
    <div style={{ minWidth: 0 }}>
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: "#4a7fa0",
          textTransform: "uppercase",
          letterSpacing: "0.6px",
          marginBottom: 3,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: isString ? 16 : 26,
          fontWeight: 700,
          color: "#0c2a3e",
          letterSpacing: "-0.5px",
          lineHeight: 1,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {value}
      </div>
    </div>
  </div>
);

// FIXED: This component now uses actual mood components
const MoodDistributionItem = ({ mood, getMoodIcon, getMoodColor, index }) => {
  // Get the mood ID (could be id or emotion)
  const moodId = mood.id || mood.emotion || `mood-${index}`;
  const moodName = mood.name || mood.emotion || "Unknown";
  const moodCount = mood.count || 0;
  const moodPercentage = mood.percentage || 0;

  // Get the actual mood component
  const MoodComponent = MOOD_COMPONENTS?.regular?.[moodId] ||
    MOOD_COMPONENTS?.regular?.happy;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 11,
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 20,
          background: mood.color || getMoodColor(moodId) || "#e0f2fe",
          boxShadow: "0 2px 6px rgba(12,42,62,0.08)",
        }}
      >
        {MoodComponent ? (
          <MoodComponent size={24} isSelected={true} />
        ) : (
          "😐" // Fallback emoji
        )}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 6,
          }}
        >
          <span
            style={{
              fontSize: 13.5,
              fontWeight: 600,
              color: "#0c2a3e",
              letterSpacing: "-0.1px",
            }}
          >
            {moodName}
          </span>
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 500,
              color: "#4a7fa0",
              flexShrink: 0,
            }}
          >
            {moodCount} · {moodPercentage}%
          </span>
        </div>
        <div
          style={{
            height: 6,
            borderRadius: 99,
            background: "#f0f9ff",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${moodPercentage}%`,
              borderRadius: 99,
              background: getMoodGradient(index),
              transition: "width 700ms cubic-bezier(0.22,1,0.36,1)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

// FIXED: This component now uses actual mood components
const PatternEntry = ({ entry, getMoodIcon, getMoodColor }) => {
  // Safely format the date
  const formatDate = (dateValue) => {
    try {
      if (!dateValue) return "Invalid";

      if (typeof dateValue === "string") {
        if (dateValue.includes("-")) {
          const [year, month, day] = dateValue.split("-").map(Number);
          const date = new Date(year, month - 1, day);
          return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          });
        }
      }

      const date = new Date(dateValue);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        });
      }

      return "Invalid";
    } catch (error) {
      console.error("Date formatting error:", error);
      return "Invalid";
    }
  };

  // Extract mood data
  const moodData = entry.mood || entry;
  const moodId = moodData.id || moodData.emotion || "default";

  // Get the actual mood component
  const MoodComponent = MOOD_COMPONENTS?.regular?.[moodId] ||
    MOOD_COMPONENTS?.regular?.happy;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 13,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          background: moodData.color || getMoodColor(moodId) || "#e0f2fe",
          boxShadow: "0 2px 8px rgba(12,42,62,0.08)",
          cursor: "pointer",
          transition: "transform 150ms ease, box-shadow 150ms ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-3px) scale(1.06)";
          e.currentTarget.style.boxShadow = "0 6px 16px rgba(12,42,62,0.14)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0) scale(1)";
          e.currentTarget.style.boxShadow = "0 2px 8px rgba(12,42,62,0.08)";
        }}
      >
        {MoodComponent ? (
          <MoodComponent size={28} isSelected={true} />
        ) : (
          "😐" // Fallback emoji
        )}
      </div>
      <span
        style={{
          fontSize: 10.5,
          color: "#4a7fa0",
          fontWeight: 500,
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        {formatDate(entry.date)}
      </span>
    </div>
  );
};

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

const OverviewTab = ({ moodStats, moodIcons, moodColors }) => {
  // These are now fallbacks only
  const getMoodIcon = (id) => moodIcons?.[id] || "😐";
  const getMoodColor = (id) => moodColors?.[id] || "#e0f2fe";

  console.log("OverviewTab received moodStats:", moodStats);
  console.log("MOOD_COMPONENTS available:", MOOD_COMPONENTS);

  const stats = moodStats || {};

  let mostCommonName = "—";
  if (stats.mostCommon) {
    mostCommonName = stats.mostCommon.name ||
      stats.mostCommon.emotion ||
      (typeof stats.mostCommon === 'string' ? stats.mostCommon : "—");
  }

  const avgScore = stats.averageScore !== undefined ?
    (typeof stats.averageScore === 'number' ? stats.averageScore.toFixed(1) : stats.averageScore) :
    "0.0";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))",
          gap: 10,
        }}
      >
        <SummaryCard
          icon="📊"
          label="Total Entries"
          value={stats.totalEntries || 0}
          gradient="linear-gradient(135deg,#38bdf8,#0284c7)"
        />
        <SummaryCard
          icon="😊"
          label="Most Common"
          value={mostCommonName}
          gradient="linear-gradient(135deg,#fbbf24,#f59e0b)"
          isString
        />
        <SummaryCard
          icon="📈"
          label="Mood Streak"
          value={stats.currentStreak || 0}
          gradient="linear-gradient(135deg,#34d399,#059669)"
        />
        <SummaryCard
          icon="🎯"
          label="Avg Score"
          value={avgScore}
          gradient="linear-gradient(135deg,#a78bfa,#7c3aed)"
          isString
        />
      </div>

      <Card>
        <SectionHead icon={PieChart} title="Mood Distribution" />
        {stats.distribution && stats.distribution.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {stats.distribution.map((mood, i) => (
              <MoodDistributionItem
                key={mood.id || mood.emotion || i}
                mood={mood}
                getMoodIcon={getMoodIcon}
                getMoodColor={getMoodColor}
                index={i}
              />
            ))}
          </div>
        ) : (
          <Empty text="No distribution data yet" />
        )}
      </Card>

      <Card>
        <SectionHead icon={TrendingUp} title="Recent Pattern" />
        {(stats.recentPattern && stats.recentPattern.length > 0) ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              overflowX: "auto",
              paddingBottom: 4,
            }}
          >
            {stats.recentPattern.map((entry, i) => (
              <PatternEntry
                key={entry._id || i}
                entry={entry}
                getMoodIcon={getMoodIcon}
                getMoodColor={getMoodColor}
              />
            ))}
          </div>
        ) : (stats.recentEntries && stats.recentEntries.length > 0) ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              overflowX: "auto",
              paddingBottom: 4,
            }}
          >
            {stats.recentEntries.map((entry, i) => (
              <PatternEntry
                key={entry._id || i}
                entry={entry}
                getMoodIcon={getMoodIcon}
                getMoodColor={getMoodColor}
              />
            ))}
          </div>
        ) : (
          <Empty text="No recent entries yet" />
        )}
      </Card>
    </div>
  );
};

export default OverviewTab;