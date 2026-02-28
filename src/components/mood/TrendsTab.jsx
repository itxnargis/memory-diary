import { Sparkles, Brain, TrendingUp, Calendar, Heart, Coffee } from "lucide-react";

const TrendsTab = ({ moodStats }) => {
  if (!moodStats?.weeklyTrends?.length && !moodStats?.insights?.length) {
    return (
      <div style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "48px 24px",
        background: "linear-gradient(145deg, #ffffff 0%, #fafcff 100%)",
        borderRadius: 32,
        border: "1px solid rgba(56, 189, 248, 0.15)",
        boxShadow: "0 20px 40px -15px rgba(3, 105, 161, 0.15)"
      }}>
        <div style={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 24,
          animation: "gentleFloat 3s ease-in-out infinite"
        }}>
          <Sparkles size={32} color="#0369a1" />
        </div>

        <h3 style={{
          fontSize: 22,
          fontWeight: 600,
          color: "#0c2a3e",
          marginBottom: 12,
          letterSpacing: "-0.3px"
        }}>
          Your story begins here
        </h3>

        <p style={{
          fontSize: 15,
          color: "#547a99",
          maxWidth: 280,
          margin: "0 auto",
          lineHeight: 1.6
        }}>
          Every mood you log weaves a beautiful pattern. Start your journey today.
        </p>
        <style>{`
          @keyframes gentleFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
          }
        `}</style>
      </div>
    );
  }

  const getMoodStory = () => {
    if (!moodStats.weeklyTrends.length) return null;

    const latest = moodStats.weeklyTrends[moodStats.weeklyTrends.length - 1];
    const previous = moodStats.weeklyTrends.length > 1
      ? moodStats.weeklyTrends[moodStats.weeklyTrends.length - 2]
      : null;

    const today = new Date();
    const isCurrentWeek = latest.weekStart <= today &&
      new Date(latest.weekStart).setDate(new Date(latest.weekStart).getDate() + 7) > today;

    if (!previous) {
      if (latest.averageScore >= 4) {
        return {
          emoji: "✨",
          title: isCurrentWeek ? "What a beautiful week!" : "A beautiful week to remember",
          description: isCurrentWeek
            ? `Week of ${latest.weekLabel} - Your spirits are soaring high.`
            : `Looking back at ${latest.weekLabel} - Such a bright week for you.`
        };
      } else if (latest.averageScore >= 3) {
        return {
          emoji: "🌱",
          title: "Steady and true",
          description: `Week of ${latest.weekLabel} - Like a gentle stream, your mood flows with quiet consistency.`
        };
      } else {
        return {
          emoji: "🫂",
          title: "You're doing just fine",
          description: `Week of ${latest.weekLabel} - Some weeks are softer than others. That's perfectly okay.`
        };
      }
    }

    const change = latest.averageScore - previous.averageScore;
    const changeText = change > 0 ? `up by ${change.toFixed(1)}` : `down by ${Math.abs(change).toFixed(1)}`;

    if (change > 0.7) {
      return {
        emoji: "🌈",
        title: "Colors are getting brighter",
        description: `From ${previous.weekLabel} to ${latest.weekLabel}, your mood went ${changeText} points. Beautiful progress!`
      };
    } else if (change > 0.3) {
      return {
        emoji: "☀️",
        title: "A gentle rise",
        description: `Week of ${latest.weekLabel} is ${changeText} from last week. Small steps upward.`
      };
    } else if (change < -0.7) {
      return {
        emoji: "🌧️",
        title: "Clouds passing by",
        description: `This week (${latest.weekLabel}) is ${changeText} from last. It's okay to have quieter days.`
      };
    } else if (change < -0.3) {
      return {
        emoji: "🍂",
        title: "A softer week",
        description: `${latest.weekLabel} is ${changeText} from the week before. Even gentle dips have beauty.`
      };
    } else {
      return {
        emoji: "🌟",
        title: "In your rhythm",
        description: `${latest.weekLabel} stays steady with last week. There's peace in consistency.`
      };
    }
  };

  const moodStory = getMoodStory();

  const getFavoriteMood = () => {
    if (!moodStats.distribution?.length) return null;
    const top = moodStats.distribution[0];

    const recentMoodEntry = moodStats.recentEntries?.find(e => e.mood?.emotion === top.emotion);
    const recentDate = recentMoodEntry ? new Date(recentMoodEntry.date) : null;
    const daysAgo = recentDate ? Math.floor((new Date() - recentDate) / (1000 * 60 * 60 * 24)) : null;

    let timeContext = '';
    if (daysAgo === 0) timeContext = 'You felt this today';
    else if (daysAgo === 1) timeContext = 'You felt this yesterday';
    else if (daysAgo && daysAgo < 7) timeContext = `You felt this ${daysAgo} days ago`;
    else timeContext = `You've felt this ${top.count} times`;

    return {
      ...top,
      description: top.count === 1
        ? "You felt this once this period"
        : `${timeContext} — it's a familiar friend`
    };
  };

  const favoriteMood = getFavoriteMood();

  const formatWeekDisplay = (week) => {
    const start = new Date(week.weekStart);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);

    const startStr = start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const endStr = end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    if (start.getMonth() === end.getMonth()) {
      return `${startStr.split(' ')[0]} ${start.getDate()}-${end.getDate()}`;
    }
    return `${startStr} - ${endStr}`;
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 24,
      padding: "4px 0"
    }}>

      <div style={{
        background: "linear-gradient(135deg, #f0f9ff 0%, #e6f2f9 100%)",
        borderRadius: 28,
        padding: 28,
        border: "1px solid rgba(56, 189, 248, 0.2)",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute",
          top: -20,
          right: -20,
          width: 180,
          height: 180,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56,189,248,0.1) 0%, rgba(56,189,248,0) 70%)",
          pointerEvents: "none"
        }} />

        <div style={{
          position: "absolute",
          bottom: -30,
          left: -30,
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(3,105,161,0.08) 0%, rgba(3,105,161,0) 70%)",
          pointerEvents: "none"
        }} />

        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 16
          }}>
            <span style={{
              fontSize: 42,
              lineHeight: 1,
              filter: "drop-shadow(0 4px 8px rgba(3,105,161,0.2))"
            }}>
              {moodStory?.emoji || "🌿"}
            </span>
            <div>
              <h3 style={{
                fontSize: 20,
                fontWeight: 600,
                color: "#0c2a3e",
                marginBottom: 4,
                letterSpacing: "-0.3px"
              }}>
                {moodStory?.title || "Hello again"}
              </h3>
              <p style={{
                fontSize: 14,
                color: "#2c5779",
                lineHeight: 1.5,
                maxWidth: 320
              }}>
                {moodStory?.description || "Nice to see you. How are you feeling today?"}
              </p>
            </div>
          </div>

          {favoriteMood && (
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(255,255,255,0.6)",
              backdropFilter: "blur(10px)",
              padding: "8px 16px",
              borderRadius: 40,
              border: "1px solid rgba(255,255,255,0.8)",
              marginTop: 8
            }}>
              <div style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: favoriteMood.color,
                boxShadow: `0 0 0 3px ${favoriteMood.color}20`
              }} />
              <span style={{
                fontSize: 13,
                fontWeight: 500,
                color: "#1e4a6a"
              }}>
                {favoriteMood.name} • {favoriteMood.description}
              </span>
            </div>
          )}

          {moodStats.weeklyTrends.length > 0 && (
            <div style={{
              marginTop: 16,
              fontSize: 12,
              color: "#547a99",
              display: "flex",
              alignItems: "center",
              gap: 6
            }}>
              <Calendar size={12} />
              <span>
                Showing {formatWeekDisplay(moodStats.weeklyTrends[0])} to {formatWeekDisplay(moodStats.weeklyTrends[moodStats.weeklyTrends.length - 1])}
              </span>
            </div>
          )}
        </div>
      </div>

      {moodStats?.weeklyTrends?.length > 0 && (
        <div style={{
          background: "#ffffff",
          borderRadius: 28,
          padding: 28,
          border: "1px solid rgba(56, 189, 248, 0.15)",
          boxShadow: "0 8px 25px -8px rgba(3, 105, 161, 0.1)"
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 28
          }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: 18,
              background: "linear-gradient(135deg, #38bdf8, #0284c7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 18px -6px #0369a1"
            }}>
              <TrendingUp size={20} color="#fff" />
            </div>
            <div>
              <h4 style={{
                fontSize: 18,
                fontWeight: 600,
                color: "#0c2a3e",
                marginBottom: 2,
                letterSpacing: "-0.2px"
              }}>
                Your weekly journey
              </h4>
              <p style={{
                fontSize: 13,
                color: "#547a99"
              }}>
                {moodStats.weeklyTrends.length} weeks of your story
              </p>
            </div>
          </div>

          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: 24
          }}>
            {moodStats.weeklyTrends.map((week, index, array) => {
              const isLatest = index === array.length - 1;
              const prevWeek = array[index - 1];
              const trend = prevWeek
                ? week.averageScore - prevWeek.averageScore
                : 0;

              const weekLabel = formatWeekDisplay(week);

              return (
                <div key={week.weekStart || index} style={{
                  position: "relative",
                  paddingLeft: 36
                }}>
                  {index < array.length - 1 && (
                    <div style={{
                      position: "absolute",
                      left: 13,
                      top: 30,
                      width: 2,
                      height: "calc(100% + 24px)",
                      background: "linear-gradient(180deg, #bae6fd 0%, #7dd3fc 100%)",
                      opacity: 0.5
                    }} />
                  )}

                  <div style={{
                    position: "absolute",
                    left: 0,
                    top: 6,
                    width: 28,
                    height: 28,
                    borderRadius: 20,
                    background: isLatest
                      ? "linear-gradient(135deg, #38bdf8, #0284c7)"
                      : "#e0f2fe",
                    border: isLatest ? "3px solid #fff" : "none",
                    boxShadow: isLatest
                      ? "0 0 0 3px #38bdf8, 0 8px 16px -8px #0369a1"
                      : "0 2px 8px rgba(3,105,161,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: isLatest ? "#fff" : "#0284c7",
                    fontSize: 12,
                    fontWeight: 600
                  }}>
                    {index + 1}
                  </div>

                  <div style={{
                    background: isLatest ? "#f8fcff" : "transparent",
                    borderRadius: 18,
                    padding: isLatest ? 16 : 0
                  }}>
                    <div style={{
                      display: "flex",
                      alignItems: "baseline",
                      justifyContent: "space-between",
                      marginBottom: 12
                    }}>
                      <div>
                        <span style={{
                          fontSize: 15,
                          fontWeight: 600,
                          color: "#0c2a3e"
                        }}>
                          {weekLabel}
                        </span>
                        {trend !== 0 && (
                          <span style={{
                            marginLeft: 12,
                            fontSize: 13,
                            color: trend > 0 ? "#059669" : "#b45309",
                            background: trend > 0 ? "#d1fae5" : "#fed7aa",
                            padding: "4px 10px",
                            borderRadius: 30,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4
                          }}>
                            {trend > 0 ? "↑" : "↓"} {Math.abs(trend).toFixed(1)}
                          </span>
                        )}
                        {weekLabel.includes('Feb') && (
                          <span style={{
                            marginLeft: 12,
                            fontSize: 12,
                            color: "#8b5cf6",
                            background: "#ede9fe",
                            padding: "4px 10px",
                            borderRadius: 30
                          }}>
                            ⭐ Last week of Feb
                          </span>
                        )}
                      </div>
                      <span style={{
                        fontSize: 24,
                        fontWeight: 600,
                        color: "#0369a1",
                        lineHeight: 1
                      }}>
                        {week.averageScore.toFixed(1)}
                        <span style={{
                          fontSize: 14,
                          fontWeight: 400,
                          color: "#7ba9c7",
                          marginLeft: 2
                        }}>/5</span>
                      </span>
                    </div>

                    <div style={{
                      height: 12,
                      background: "#f0f9ff",
                      borderRadius: 20,
                      overflow: "hidden",
                      marginBottom: 12
                    }}>
                      <div style={{
                        height: "100%",
                        width: `${(week.averageScore / 5) * 100}%`,
                        background: `linear-gradient(90deg, 
                          ${getMoodGradient(week.averageScore).start}, 
                          ${getMoodGradient(week.averageScore).end})`,
                        borderRadius: 20,
                        transition: "width 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
                        position: "relative",
                        boxShadow: "inset 0 1px 2px rgba(255,255,255,0.3)"
                      }}>
                        <div style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                          transform: "translateX(-100%)",
                          animation: "shimmer 2s infinite"
                        }} />
                      </div>
                    </div>

                    {week.moodDistribution && Object.entries(week.moodDistribution).length > 0 && (
                      <div style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 8
                      }}>
                        {Object.entries(week.moodDistribution)
                          .sort((a, b) => b[1] - a[1])
                          .slice(0, 3)
                          .map(([mood, count]) => (
                            <span key={mood} style={{
                              fontSize: 12,
                              padding: "4px 12px",
                              background: "#ffffff",
                              borderRadius: 30,
                              border: `1px solid ${getMoodColor(mood)}30`,
                              color: "#1e4a6a",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 4
                            }}>
                              <span style={{
                                width: 6,
                                height: 6,
                                borderRadius: "50%",
                                background: getMoodColor(mood)
                              }} />
                              {mood.replace('_', ' ')} • {count}
                            </span>
                          ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {moodStats?.insights?.length > 0 && (
        <div style={{
          background: "linear-gradient(145deg, #ffffff 0%, #faf9fe 100%)",
          borderRadius: 28,
          padding: 28,
          border: "1px solid rgba(139, 92, 246, 0.15)",
          boxShadow: "0 8px 25px -8px rgba(139, 92, 246, 0.15)"
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 28
          }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: 18,
              background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 18px -6px #6d28d9"
            }}>
              <Brain size={20} color="#fff" />
            </div>
            <div>
              <h4 style={{
                fontSize: 18,
                fontWeight: 600,
                color: "#0c2a3e",
                marginBottom: 2,
                letterSpacing: "-0.2px"
              }}>
                Little observations
              </h4>
              <p style={{
                fontSize: 13,
                color: "#547a99"
              }}>
                Looking back at {moodStats.weeklyTrends[moodStats.weeklyTrends.length - 1]?.weekLabel || 'your recent weeks'}
              </p>
            </div>
          </div>

          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: 16
          }}>
            {moodStats.insights.map((insight, i) => (
              <div key={i} style={{
                padding: 20,
                background: "#ffffff",
                borderRadius: 20,
                border: "1px solid rgba(139, 92, 246, 0.1)",
                transition: "all 0.2s ease",
                cursor: "default",
                position: "relative",
                overflow: "hidden"
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 12px 28px -12px rgba(139, 92, 246, 0.3)";
                  e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.1)";
                }}>
                <div style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: 60,
                  height: 60,
                  background: `linear-gradient(135deg, transparent 50%, ${getInsightColor(i)}08 50%)`,
                  borderRadius: "0 0 0 60px"
                }} />

                <div style={{
                  display: "flex",
                  gap: 16,
                  position: "relative",
                  zIndex: 1
                }}>
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: 12,
                    background: getInsightGradient(i),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                    boxShadow: `0 6px 12px -6px ${getInsightColor(i)}`
                  }}>
                    {getInsightEmoji(i, insight.title)}
                  </div>

                  <div style={{ flex: 1 }}>
                    <h5 style={{
                      fontSize: 16,
                      fontWeight: 600,
                      color: "#0c2a3e",
                      marginBottom: 6,
                      letterSpacing: "-0.2px"
                    }}>
                      {insight.title}
                    </h5>
                    <p style={{
                      fontSize: 14,
                      color: "#3a5f7a",
                      lineHeight: 1.6,
                      marginBottom: 12
                    }}>
                      {insight.description}
                    </p>

                    <div style={{
                      fontSize: 13,
                      color: "#8b5cf6",
                      display: "flex",
                      alignItems: "center",
                      gap: 6
                    }}>
                      <Coffee size={14} />
                      <span>{getSuggestion(i, insight)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

const getMoodGradient = (score) => {
  if (score >= 4.5) return { start: "#34d399", end: "#059669" };
  if (score >= 4) return { start: "#4ade80", end: "#16a34a" };
  if (score >= 3.5) return { start: "#fbbf24", end: "#d97706" };
  if (score >= 3) return { start: "#f97316", end: "#ea580c" };
  if (score >= 2) return { start: "#fb7185", end: "#e11d48" };
  return { start: "#a78bfa", end: "#7c3aed" };
};

const getMoodColor = (mood) => {
  const colors = {
    happy: "#FBBF24",
    super_happy: "#F59E0B",
    heart_happy: "#EC4899",
    sad: "#60A5FA",
    worried: "#9CA3AF",
    angry: "#EF4444",
    shocked: "#8B5CF6",
    mood_off: "#6B7280"
  };
  return colors[mood] || "#94A3B8";
};

const getInsightColor = (index) => {
  const colors = ["#8b5cf6", "#ec4899", "#3b82f6"];
  return colors[index % colors.length];
};

const getInsightGradient = (index) => {
  const gradients = [
    "linear-gradient(135deg, #a78bfa, #7c3aed)",
    "linear-gradient(135deg, #f472b6, #db2777)",
    "linear-gradient(135deg, #60a5fa, #2563eb)"
  ];
  return gradients[index % gradients.length];
};

const getInsightEmoji = (index, title) => {
  const emojis = ["💭", "🌱", "🫧", "✨", "🕯️", "🌸"];
  if (title.toLowerCase().includes("improve")) return "🌱";
  if (title.toLowerCase().includes("consist")) return "🔄";
  if (title.toLowerCase().includes("dip")) return "🫂";
  if (title.toLowerCase().includes("friend")) return "🤍";
  return emojis[index % emojis.length];
};

const getSuggestion = (index, insight) => {
  const suggestions = [
    "Try noting what made you smile today",
    "Remember: small steps count too",
    "Take a moment to breathe deeply",
    "You're doing better than you think",
    "Celebrate the little wins",
    "Be gentle with yourself"
  ];

  if (insight.title.toLowerCase().includes("improve")) {
    return "What's one thing that brought you joy?";
  }
  if (insight.title.toLowerCase().includes("dip")) {
    return "It's okay to have quiet days. Rest if you need to.";
  }

  return suggestions[index % suggestions.length];
};

export default TrendsTab;