import { useState } from "react";
import { Sparkles, Palette, Check } from "lucide-react";

const ThemeCard = ({ theme, isCurrent, isApplying, onClick }) => (
  <div
    onClick={onClick}
    style={{
      borderRadius: 16,
      overflow: "hidden",
      cursor: "pointer",
      position: "relative",
      border: isCurrent
        ? "2px solid #0ea5e9"
        : "1.5px solid rgba(14,165,233,0.14)",
      boxShadow: isCurrent
        ? "0 0 0 3px rgba(14,165,233,0.15), 0 4px 16px rgba(3,105,161,0.14)"
        : "0 1px 4px rgba(12,42,62,0.06)",
      transition: "transform 200ms ease, box-shadow 200ms ease",
    }}
    onMouseEnter={(e) => {
      if (!isCurrent) {
        e.currentTarget.style.transform = "translateY(-3px)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(3,105,161,0.16)";
      }
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = isCurrent
        ? "0 0 0 3px rgba(14,165,233,0.15), 0 4px 16px rgba(3,105,161,0.14)"
        : "0 1px 4px rgba(12,42,62,0.06)";
    }}
  >
    <div style={{ position: "relative", height: 160 }}>
      <img
        src={theme.url}
        alt={theme.name}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.18) 55%, transparent 100%)",
        }}
      />

      {isCurrent && (
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            display: "flex",
            alignItems: "center",
            gap: 4,
            padding: "4px 10px",
            borderRadius: 99,
            background: "linear-gradient(135deg,#0ea5e9,#0369a1)",
            fontSize: 11,
            fontWeight: 700,
            color: "#fff",
            boxShadow: "0 2px 8px rgba(3,105,161,0.30)",
          }}
        >
          <Check size={10} strokeWidth={3} /> Active
        </div>
      )}

      <div
        className="theme-hover-overlay"
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(2,132,199,0.85)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          opacity: 0,
          transition: "opacity 200ms ease",
        }}
      >
        {isCurrent ? (
          <Check size={28} color="#fff" />
        ) : (
          <Palette size={28} color="#fff" />
        )}
        <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>
          {isCurrent ? "Current Theme" : "Apply Theme"}
        </span>
      </div>

      {isApplying && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(2,132,199,0.92)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              border: "3px solid rgba(255,255,255,0.30)",
              borderTopColor: "#fff",
              borderRadius: "50%",
              animation: "th-spin 0.7s linear infinite",
            }}
          />
          <span style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}>
            Applying…
          </span>
        </div>
      )}
    </div>

    <div style={{ padding: "12px 14px 14px", background: "#fff" }}>
      <div
        style={{
          fontSize: 13.5,
          fontWeight: 700,
          color: "#0c2a3e",
          marginBottom: 3,
          letterSpacing: "-0.1px",
        }}
      >
        {theme.name}
      </div>
      <div
        style={{
          fontSize: 12,
          color: "#4a7fa0",
          lineHeight: 1.45,
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {theme.description}
      </div>
    </div>
  </div>
);

const ThemesTab = ({ themes, currentTheme, onApplyTheme }) => {
  const [isApplying, setIsApplying] = useState(false);
  const [previewTheme, setPreviewTheme] = useState(null);

  const handleThemeClick = async (theme) => {
    setIsApplying(true);
    setPreviewTheme(theme);
    await onApplyTheme(theme);
    setTimeout(() => {
      setIsApplying(false);
      setPreviewTheme(null);
    }, 800);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <style>{`
        @keyframes th-spin { to { transform: rotate(360deg) } }
        .theme-card-wrap:hover .theme-hover-overlay { opacity: 1 !important }
      `}</style>

      <div
        style={{
          borderRadius: 20,
          overflow: "hidden",
          border: "1px solid rgba(14,165,233,0.14)",
          boxShadow: "0 1px 4px rgba(12,42,62,0.06)",
          position: "relative",
          height: 200,
        }}
      >
        <img
          src={currentTheme?.url}
          alt={currentTheme?.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.25) 50%, transparent 100%)",
          }}
        />
        <div style={{ position: "absolute", bottom: 20, left: 22, right: 22 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              marginBottom: 5,
            }}
          >
            <Sparkles size={15} color="#fde68a" />
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "rgba(255,255,255,0.75)",
                textTransform: "uppercase",
                letterSpacing: "0.7px",
              }}
            >
              Current Theme
            </span>
          </div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "#fff",
              letterSpacing: "-0.3px",
              marginBottom: 3,
            }}
          >
            {currentTheme?.name}
          </div>
          <div
            style={{
              fontSize: 12.5,
              color: "rgba(255,255,255,0.80)",
              lineHeight: 1.45,
            }}
          >
            {currentTheme?.description}
          </div>
        </div>
      </div>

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
            justifyContent: "space-between",
            marginBottom: 18,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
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
              <Palette size={15} color="#fff" />
            </div>
            <span
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: "#0c2a3e",
                letterSpacing: "-0.2px",
              }}
            >
              Available Themes
            </span>
          </div>
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: "#4a7fa0",
              padding: "4px 10px",
              borderRadius: 99,
              background: "#f0f9ff",
              border: "1px solid rgba(14,165,233,0.14)",
            }}
          >
            {themes.length} themes
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
            gap: 12,
          }}
        >
          {themes.map((theme) => (
            <div
              key={theme.id}
              className="theme-card-wrap"
              style={{ position: "relative" }}
            >
              <ThemeCard
                theme={theme}
                isCurrent={currentTheme?.id === theme.id}
                isApplying={isApplying && previewTheme?.id === theme.id}
                onClick={() => handleThemeClick(theme)}
              />
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          background: "#f8fcff",
          border: "1px solid rgba(14,165,233,0.13)",
          borderRadius: 16,
          padding: "18px 20px",
          boxShadow: "0 1px 3px rgba(12,42,62,0.04)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 12,
          }}
        >
          <Sparkles size={14} color="#0ea5e9" />
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#0369a1",
              textTransform: "uppercase",
              letterSpacing: "0.6px",
            }}
          >
            Tips
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            "Click any theme to instantly apply it to your diary experience.",
            "Your preference is saved automatically and persists across sessions.",
            "Themes help personalize your mood tracking journey.",
          ].map((tip, i) => (
            <div
              key={i}
              style={{ display: "flex", alignItems: "flex-start", gap: 8 }}
            >
              <div
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  background: "#38bdf8",
                  flexShrink: 0,
                  marginTop: 6,
                }}
              />
              <span
                style={{ fontSize: 12.5, color: "#1e4a6a", lineHeight: 1.55 }}
              >
                {tip}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ThemesTab;
