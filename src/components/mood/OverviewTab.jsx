// src/components/mood/OverviewTab.jsx
import { PieChart, TrendingUp } from "lucide-react"

const OverviewTab = ({ moodStats, moodIcons, moodColors }) => {
  const getMoodIcon = (moodId) => moodIcons[moodId] || "😐"
  const getMoodColor = (moodId) => moodColors[moodId] || "#E5E7EB"

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard
          icon="📊"
          label="Total Entries"
          value={moodStats?.totalEntries || 0}
          gradient="from-green-400 to-emerald-500"
        />
        <SummaryCard
          icon="😊"
          label="Most Common"
          value={moodStats?.mostCommon?.name || "No data"}
          gradient="from-yellow-400 to-orange-500"
          isString={true}
        />
        <SummaryCard
          icon="📈"
          label="Mood Streak"
          value={moodStats?.currentStreak || 0}
          gradient="from-sky-400 to-blue-500"
        />
        <SummaryCard
          icon="🎯"
          label="Avg Score"
          value={moodStats?.averageScore ? moodStats.averageScore.toFixed(1) : "0.0"}
          gradient="from-purple-400 to-indigo-500"
          isString={true}
        />
      </div>

      {/* Mood Distribution */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
            <PieChart className="w-5 h-5 text-white" />
          </div>
          Mood Distribution
        </h3>

        <div className="space-y-5">
          {moodStats?.distribution?.map((mood, index) => (
            <MoodDistributionItem
              key={mood.id}
              mood={mood}
              getMoodIcon={getMoodIcon}
              getMoodColor={getMoodColor}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Recent Mood Pattern */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          Recent Pattern
        </h3>

        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {moodStats?.recentPattern?.map((entry, index) => (
            <div key={index} className="flex flex-col items-center gap-2 min-w-[70px]">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shadow-md hover:scale-110 transition-transform cursor-pointer"
                style={{ backgroundColor: getMoodColor(entry.mood.id) }}
              >
                {getMoodIcon(entry.mood.id)}
              </div>
              <span className="text-xs text-gray-600 font-medium text-center">
                {new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Sub-components for OverviewTab
const SummaryCard = ({ icon, label, value, gradient, isString = false }) => (
  <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-sky-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
    <div className="flex items-center gap-4">
      <div className={`w-14 h-14 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center text-white text-2xl shadow-lg`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-600 font-medium">{label}</p>
        <p className={`${isString ? 'text-lg' : 'text-3xl'} font-bold text-gray-900`}>
          {value}
        </p>
      </div>
    </div>
  </div>
)

const MoodDistributionItem = ({ mood, getMoodIcon, getMoodColor, index }) => (
  <div className="flex items-center gap-4">
    <div
      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-md"
      style={{ backgroundColor: getMoodColor(mood.id) }}
    >
      {getMoodIcon(mood.id)}
    </div>
    <div className="flex-1">
      <div className="flex items-center justify-between mb-2">
        <span className="font-semibold text-gray-900 text-lg">{mood.name}</span>
        <span className="text-sm text-gray-600 font-medium">
          {mood.count} entries ({mood.percentage}%)
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className="h-3 rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${mood.percentage}%`,
            backgroundColor: getMoodColor(mood.id),
          }}
        />
      </div>
    </div>
  </div>
)

export default OverviewTab