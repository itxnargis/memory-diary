import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import apiService from "../services/api"
import themes from "../data/themes"
import LoadingState from "../components/mood/LoadingState"
import OverviewTab from "../components/mood/OverviewTab"
import TrendsTab from "../components/mood/TrendsTab"
import CalendarTab from "../components/mood/CalendarTab"
import ThemesTab from "../components/mood/ThemesTab"
import SettingsTab from "../components/mood/SettingsTab"
import { MOOD_ICONS, MOOD_COLORS } from "../components/mood/constants"
import { toast } from "react-hot-toast"

const NAV = [
  { id: "overview", label: "Overview", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /></svg> },
  { id: "trends", label: "Trends", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22,12 18,12 15,21 9,3 6,12 2,12" /></svg> },
  { id: "calendar", label: "Calendar", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg> },
  { id: "themes", label: "Themes", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a10 10 0 0 1 0 20M2 12h20" /></svg> },
  { id: "settings", label: "Settings", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" /></svg> },
]

const PERIODS = ["week", "month", "year"]

const S = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
  :root {
    --s50:#f0f9ff;--s100:#e0f2fe;--s200:#bae6fd;--s300:#7dd3fc;
    --s400:#38bdf8;--s500:#0ea5e9;--s600:#0284c7;--s700:#0369a1;
    --i1:#0c2a3e;--i2:#1e4a6a;--i3:#4a7fa0;--i4:#8bbdd6;
    --bg:#f2f7fb;--sur:#fff;
    --bd:rgba(14,165,233,.13);--bdm:rgba(3,105,161,.22);
    --sh:0 1px 3px rgba(12,42,62,.06);--shm:0 4px 16px rgba(12,42,62,.09);
    --e:cubic-bezier(.4,0,.2,1);
    --f:'Inter',-apple-system,sans-serif;
  }
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  @keyframes in  {from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
  @keyframes bar {from{background-position:-200% center}to{background-position:200% center}}

  html,body{height:100%;overflow:hidden}
  .mp{display:flex;height:100vh;font-family:var(--f);background:var(--bg);color:var(--i2);-webkit-font-smoothing:antialiased;overflow:hidden}

  /* sidebar */
  .sb{width:220px;flex-shrink:0;height:100vh;display:flex;flex-direction:column;background:var(--sur);border-right:1px solid var(--bd);position:relative;overflow:hidden}
  .sb::after{content:'';position:absolute;top:0;left:0;right:0;height:160px;background:linear-gradient(180deg,rgba(224,242,254,.55) 0%,transparent 100%);pointer-events:none}
  .sb-top{padding:18px 14px 14px;position:relative;z-index:1}
  .back{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:500;color:var(--i3);background:none;border:none;cursor:pointer;padding:5px 8px;border-radius:6px;font-family:var(--f);margin-bottom:16px;transition:background 140ms var(--e),color 140ms var(--e)}
  .back:hover{background:var(--s50);color:var(--i1)}
  .brand{display:flex;align-items:center;gap:10px;padding-bottom:14px;border-bottom:1px solid var(--bd)}
  .brand-ico{width:32px;height:32px;background:linear-gradient(135deg,var(--s400),var(--s700));border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:15px;box-shadow:0 2px 8px rgba(3,105,161,.22)}
  .brand-name{font-size:13.5px;font-weight:700;color:var(--i1);display:block;letter-spacing:-.2px}
  .brand-sub{font-size:11px;color:var(--i4)}
  .nav{flex:1;padding:12px 8px;display:flex;flex-direction:column;gap:1px;overflow-y:auto;position:relative;z-index:1}
  .nav-lbl{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.8px;color:var(--i4);padding:4px 10px 6px}
  .nav-btn{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:8px;font-size:13.5px;font-weight:500;color:var(--i3);cursor:pointer;border:none;background:none;font-family:var(--f);width:100%;text-align:left;transition:background 130ms var(--e),color 130ms var(--e);position:relative}
  .nav-btn:hover{background:var(--s50);color:var(--i2)}
  .nav-btn.on{background:var(--s50);color:var(--s700);font-weight:600}
  .nav-btn.on::before{content:'';position:absolute;left:0;top:25%;bottom:25%;width:3px;background:var(--s500);border-radius:0 99px 99px 0}
  .nav-btn svg{flex-shrink:0;opacity:.65}
  .nav-btn.on svg{opacity:1}
  .sb-foot{padding:12px 8px 16px;border-top:1px solid var(--bd);position:relative;z-index:1}
  .foot-lbl{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.8px;color:var(--i4);padding:0 4px 8px;display:block}
  .periods{display:flex;gap:4px}
  .per-btn{flex:1;padding:6px 0;font-size:12px;font-weight:500;font-family:var(--f);border:1px solid var(--bd);background:transparent;color:var(--i3);border-radius:7px;cursor:pointer;transition:all 130ms var(--e)}
  .per-btn:hover{background:var(--s50);color:var(--s700);border-color:var(--s200)}
  .per-btn.on{background:var(--s600);color:#fff;border-color:transparent;box-shadow:0 1px 4px rgba(3,105,161,.28)}

  /* main panel */
  .panel{flex:1;min-width:0;display:flex;flex-direction:column;height:100vh;overflow:hidden}
  .topbar{height:54px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between;padding:0 24px;background:var(--sur);border-bottom:1px solid var(--bd);position:relative}
  .topbar::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--s200),var(--s500),var(--s300),var(--s600),var(--s200));background-size:200% auto;animation:bar 6s linear infinite}
  .crumb{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:500}
  .crumb span:first-child{color:var(--i4);font-weight:400}
  .crumb .sep{color:var(--i4);font-size:12px}
  .crumb .cur{color:var(--i1);font-weight:600}
  .pill{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:500;color:var(--i3);padding:5px 12px;background:var(--s50);border-radius:99px;border:1px solid var(--bd)}
  .dot{width:6px;height:6px;border-radius:50%;background:var(--s400);flex-shrink:0}
  .canvas{flex:1;overflow-y:auto;overflow-x:hidden;padding:24px;animation:in .28s var(--e) both}
  .canvas::-webkit-scrollbar{width:4px}
  .canvas::-webkit-scrollbar-thumb{background:var(--s200);border-radius:99px}

  /* child component cascade */
  .canvas *{font-family:var(--f)!important}
  .canvas [class*=card],.canvas [class*=Card],.canvas [class*=panel],.canvas [class*=Panel],
  .canvas [class*=widget],.canvas [class*=stat],.canvas [class*=Stat],
  .canvas [class*=tile],.canvas [class*=Tile],.canvas [class*=box],.canvas section,.canvas article{
    background:var(--sur)!important;border:1px solid var(--bd)!important;border-radius:16px!important;
    box-shadow:var(--sh)!important;transition:box-shadow 150ms var(--e),border-color 150ms var(--e),transform 150ms var(--e)!important}
  .canvas [class*=card]:hover,.canvas [class*=tile]:hover{border-color:var(--bdm)!important;box-shadow:var(--shm)!important;transform:translateY(-1px)!important}
  .canvas [class*=active],.canvas [class*=selected]{background:var(--s50)!important;border-color:var(--s300)!important;box-shadow:0 0 0 3px rgba(14,165,233,.1)!important}
  .canvas h1{font-size:21px!important;font-weight:700!important;color:var(--i1)!important;letter-spacing:-.4px!important}
  .canvas h2{font-size:16px!important;font-weight:600!important;color:var(--i1)!important}
  .canvas h3{font-size:14px!important;font-weight:600!important;color:var(--i1)!important}
  .canvas h4,.canvas h5,.canvas h6{font-size:11px!important;font-weight:600!important;color:var(--i4)!important;text-transform:uppercase!important;letter-spacing:.6px!important}
  .canvas p,.canvas li,.canvas span{font-size:13.5px!important;line-height:1.6!important;color:var(--i2)!important}
  .canvas [class*=muted],.canvas [class*=secondary],.canvas [class*=subtitle]{font-size:12px!important;color:var(--i3)!important}
  .canvas [class*=count],.canvas [class*=value],.canvas [class*=total]{font-size:28px!important;font-weight:700!important;color:var(--i1)!important;letter-spacing:-.8px!important}
  .canvas input,.canvas select,.canvas textarea{font-size:13.5px!important;background:var(--sur)!important;border:1px solid var(--bd)!important;border-radius:8px!important;color:var(--i1)!important;padding:9px 12px!important;outline:none!important;box-shadow:var(--sh)!important;transition:border-color 150ms,box-shadow 150ms!important}
  .canvas input:focus,.canvas select:focus,.canvas textarea:focus{border-color:var(--s400)!important;box-shadow:0 0 0 3px rgba(14,165,233,.14)!important}
  .canvas button{font-size:13.5px!important;font-weight:500!important;border-radius:8px!important;cursor:pointer!important;transition:all 150ms var(--e)!important}
  .canvas button:hover:not(:disabled){transform:translateY(-1px)!important}
  .canvas [class*=primary],.canvas [class*=apply],.canvas [class*=save]{background:var(--s600)!important;color:#fff!important;border:none!important;box-shadow:0 1px 3px rgba(3,105,161,.28)!important}
  .canvas [class*=primary]:hover{background:var(--s700)!important}
  .canvas [role=switch],.canvas [class*=toggle]{accent-color:var(--s600)!important}
  .canvas text,.canvas svg text{fill:var(--i3)!important;font-size:11px!important}
  .canvas .recharts-cartesian-grid line{stroke:rgba(14,165,233,.08)!important}
  .canvas .recharts-line path{stroke:var(--s500)!important}
  .canvas .recharts-bar rect{fill:var(--s400)!important}
  .canvas td,.canvas [class*=day]{border-radius:7px!important;transition:background 120ms!important}
  .canvas td:hover,.canvas [class*=day]:hover{background:var(--s50)!important}
  .canvas [class*=today]{background:var(--s100)!important;color:var(--s700)!important;font-weight:600!important}

  /* loading */
  .mp-load{display:flex;align-items:center;justify-content:center;height:100vh;background:var(--bg)}

  /* mobile */
  .mob-header,.mob-nav{display:none}

  @media(max-width:767px){
    html,body{overflow:auto;height:auto}
    .mp{flex-direction:column;height:auto;min-height:100vh;overflow:visible}
    .sb,.topbar{display:none}
    .panel{height:auto;overflow:visible}
    .canvas{overflow:visible;padding:14px 14px 88px}

    .mob-header{display:flex;align-items:center;justify-content:space-between;height:56px;padding:0 16px;background:var(--sur);border-bottom:1px solid var(--bd);position:sticky;top:0;z-index:200;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);flex-shrink:0;position:relative}
    .mob-header::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--s200),var(--s500),var(--s300),var(--s600),var(--s200));background-size:200% auto;animation:bar 6s linear infinite}
    .mob-back{display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:8px;border:1px solid var(--bd);background:var(--sur);color:var(--i2);cursor:pointer}
    .mob-left{display:flex;align-items:center;gap:10px}
    .mob-title{font-size:15px;font-weight:700;color:var(--i1);letter-spacing:-.3px;font-family:var(--f)}
    .mob-periods{display:flex;gap:4px}
    .mob-per{padding:5px 10px;font-size:12px;font-weight:500;font-family:var(--f);border:1px solid var(--bd);background:transparent;color:var(--i3);border-radius:7px;cursor:pointer;transition:all 130ms var(--e)}
    .mob-per.on{background:var(--s600);color:#fff;border-color:transparent}

    .mob-nav{display:flex;align-items:stretch;position:fixed;bottom:0;left:0;right:0;height:64px;background:rgba(255,255,255,.96);border-top:1px solid var(--bd);z-index:200;backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);padding-bottom:env(safe-area-inset-bottom)}
    .tab{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:none;background:none;cursor:pointer;padding:8px 4px;position:relative;transition:background 130ms var(--e);-webkit-tap-highlight-color:transparent}
    .tab:active{background:var(--s50)}
    .tab.on::before{content:'';position:absolute;top:0;left:20%;right:20%;height:2px;background:var(--s500);border-radius:0 0 99px 99px}
    .tab-ico{color:var(--i4);display:flex;transition:color 130ms var(--e)}
    .tab.on .tab-ico{color:var(--s600)}
    .tab-lbl{font-size:10px;font-weight:500;color:var(--i4);font-family:var(--f);transition:color 130ms var(--e)}
    .tab.on .tab-lbl{color:var(--s600);font-weight:600}
  }

  @media(min-width:768px) and (max-width:1023px){
    .sb{width:190px}
    .canvas{padding:20px}
    .topbar{padding:0 20px}
  }
`

const MoodPage = () => {
  const navigate = useNavigate()
  const [moodStats, setMoodStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const [selectedView, setSelectedView] = useState("overview")
  const [currentTheme, setCurrentTheme] = useState(null)
  const [settings, setSettings] = useState({ notifications: true, dailyReminder: true, privateMode: false, shareAnalytics: false })
  const [selectedMoodStyle, setSelectedMoodStyle] = useState("regular")
  const [dailyReminderTime, setDailyReminderTime] = useState("21:00")
  const [reminderEnabled, setReminderEnabled] = useState(false)
  const [startOfWeek, setStartOfWeek] = useState("monday")

  useEffect(() => {
    const loadSettings = () => {
      const saved = (key, fallback) => {
        const v = localStorage.getItem(key);
        return v ? JSON.parse(v) : fallback
      }
      setCurrentTheme(saved("selectedTheme", themes[0]))
      const ms = localStorage.getItem("moodSettings");
      if (ms) setSettings(JSON.parse(ms))
      const style = localStorage.getItem("selectedMoodStyle");
      if (style) setSelectedMoodStyle(style)
      const t = localStorage.getItem("dailyReminderTime");
      if (t) setDailyReminderTime(t)
      const e = localStorage.getItem("reminderEnabled");
      if (e !== null) setReminderEnabled(e === "true")
      const sw = localStorage.getItem("startOfWeek");
      if (sw) setStartOfWeek(sw)
    }
    loadSettings()
  }, [])

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        console.log("Fetching mood statistics for period:", selectedPeriod);
        const data = await apiService.getMoodStatistics(selectedPeriod);
        console.log("Received mood statistics:", data);
        setMoodStats(data);
      } catch (error) {
        console.error("Failed to fetch mood statistics:", error);
        toast.error("Failed to load mood statistics");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [selectedPeriod]);

  useEffect(() => {
    if (!reminderEnabled || !dailyReminderTime) return;

    if ("Notification" in window && Notification.permission !== "granted" && Notification.permission !== "denied") {
      Notification.requestPermission();
    }

    const checkReminder = () => {
      if (Notification.permission !== "granted") return;

      const now = new Date();
      const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

      if (currentTime === dailyReminderTime) {
        new Notification("Time to Write Your Diary! 📝", {
          body: "Take a moment to reflect on your day and record your mood.",
          icon: "/diary-icon.png",
          tag: "daily-diary-reminder",
          requireInteraction: false,
          silent: false
        });
      }
    };

    const intervalId = setInterval(checkReminder, 60000);
    checkReminder();

    return () => clearInterval(intervalId);
  }, [reminderEnabled, dailyReminderTime]);

  const save = (key, val) => localStorage.setItem(key, typeof val === "object" ? JSON.stringify(val) : String(val))

  const handleApplyTheme = async (theme) => {
    try {
      await apiService.saveUserTheme(theme)
    } catch (_) {
      console.log("Theme save failed, saving locally only");
    }
    save("selectedTheme", theme);
    setCurrentTheme(theme)
  }

  const handleSettingChange = (k, v) => {
    const n = { ...settings, [k]: v };
    setSettings(n);
    save("moodSettings", n)
  }

  const handleMoodStyleChange = (v) => {
    setSelectedMoodStyle(v);
    save("selectedMoodStyle", v)
  }

  const handleDailyReminderTimeChange = (v) => {
    setDailyReminderTime(v);
    save("dailyReminderTime", v)
  }

  const handleReminderEnabledChange = (v) => {
    setReminderEnabled(v);
    save("reminderEnabled", v)
  }

  const handleStartOfWeekChange = (v) => {
    setStartOfWeek(v);
    save("startOfWeek", v)
  }

  const cur = NAV.find(n => n.id === selectedView) || NAV[0]
  const label = cur.label
  const periodLabel = selectedPeriod.charAt(0).toUpperCase() + selectedPeriod.slice(1)

  const Content = () => (
    <>
      {selectedView === "overview" && <OverviewTab moodStats={moodStats} moodIcons={MOOD_ICONS} moodColors={MOOD_COLORS} />}
      {selectedView === "trends" && <TrendsTab moodStats={moodStats} />}
      {selectedView === "calendar" && <CalendarTab moodStats={moodStats} moodIcons={MOOD_ICONS} moodColors={MOOD_COLORS} startOfWeek={startOfWeek} />}
      {selectedView === "themes" && <ThemesTab themes={themes} currentTheme={currentTheme} onApplyTheme={handleApplyTheme} />}
      {selectedView === "settings" && <SettingsTab
        settings={settings}
        onSettingChange={handleSettingChange}
        selectedMoodStyle={selectedMoodStyle}
        onMoodStyleChange={handleMoodStyleChange}
        dailyReminderTime={dailyReminderTime}
        onDailyReminderTimeChange={handleDailyReminderTimeChange}
        reminderEnabled={reminderEnabled}
        onReminderEnabledChange={handleReminderEnabledChange}
        startOfWeek={startOfWeek}
        onStartOfWeekChange={handleStartOfWeekChange}
      />}
    </>
  )

  const BackIcon = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15,18 9,12 15,6" /></svg>

  if (loading) return <><style>{S}</style><div className="mp-load"><LoadingState /></div></>

  return (
    <>
      <style>{S}</style>
      <div className="mp">
        <aside className="sb">
          <div className="sb-top">
            <button className="back" onClick={() => navigate("/diary")}><BackIcon /> Back to Diary</button>
            <div className="brand">
              <div className="brand-ico">🌤</div>
              <div><span className="brand-name">Mood Insights</span><span className="brand-sub">Your emotional journey</span></div>
            </div>
          </div>
          <nav className="nav">
            <div className="nav-lbl">Views</div>
            {NAV.map(n => (
              <button key={n.id} className={`nav-btn ${selectedView === n.id ? "on" : ""}`} onClick={() => setSelectedView(n.id)}>
                {n.icon}{n.label}
              </button>
            ))}
          </nav>
          <div className="sb-foot">
            <span className="foot-lbl">Time period</span>
            <div className="periods">
              {PERIODS.map(p => (
                <button key={p} className={`per-btn ${selectedPeriod === p ? "on" : ""}`} onClick={() => setSelectedPeriod(p)}>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="panel">
          <header className="mob-header" style={{ position: "sticky", top: 0 }}>
            <div className="mob-left">
              <button className="mob-back" onClick={() => navigate("/diary")}><BackIcon /></button>
              <span className="mob-title">{label}</span>
            </div>
            <div className="mob-periods">
              {PERIODS.map(p => (
                <button key={p} className={`mob-per ${selectedPeriod === p ? "on" : ""}`} onClick={() => setSelectedPeriod(p)}>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </header>

          <div className="topbar">
            <div className="crumb">
              <span>Mood Insights</span>
              <span className="sep">/</span>
              <span className="cur">{label}</span>
            </div>
            <div className="pill"><div className="dot" />{periodLabel}</div>
          </div>

          <div className="canvas" key={selectedView}><Content /></div>

          <nav className="mob-nav">
            {NAV.map(n => (
              <button key={n.id} className={`tab ${selectedView === n.id ? "on" : ""}`} onClick={() => setSelectedView(n.id)}>
                <span className="tab-ico">{n.icon}</span>
                <span className="tab-lbl">{n.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </>
  )
}

export default MoodPage
