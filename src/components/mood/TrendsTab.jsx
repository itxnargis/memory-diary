// src/components/mood/TrendsTab.jsx
import { BarChart3, Eye, TrendingUp } from "lucide-react"

const TrendsTab = ({ moodStats }) => {
  return (
    <div className="space-y-6">
      {/* Weekly Trends */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          Weekly Trends
        </h3>

        <div className="space-y-5">
          {moodStats?.weeklyTrends?.map((week, index) => (
            <WeeklyTrendItem key={index} week={week} index={index} />
          ))}
        </div>
      </div>

      {/* Mood Insights */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-sky-200">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
            <Eye className="w-5 h-5 text-white" />
          </div>
          Insights
        </h3>

        <div className="space-y-4">
          {moodStats?.insights?.map((insight, index) => (
            <InsightCard key={index} insight={insight} index={index} />
          ))}
        </div>
      </div>
    </div>
  )
}

// Sub-components for TrendsTab
const WeeklyTrendItem = ({ week, index }) => (
  <div className="flex items-center gap-4">
    <div className="w-24 text-sm font-semibold text-gray-700">Week {week.week}</div>
    <div className="flex-1">
      <div className="flex items-center justify-between mb-2">
        <span className="font-semibold text-gray-900">Average Mood</span>
        <span className="text-sm text-gray-600 font-medium">{week.averageScore.toFixed(1)}/5.0</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className="h-4 rounded-full bg-gradient-to-r from-sky-400 to-blue-600 transition-all duration-700"
          style={{ width: `${(week.averageScore / 5) * 100}%` }}
        />
      </div>
    </div>
  </div>
)

const InsightCard = ({ insight, index }) => (
  <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-sky-50 to-blue-50 rounded-xl border border-sky-200 hover:shadow-md transition-all duration-300">
    <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-md flex-shrink-0">
      {index + 1}
    </div>
    <div>
      <h4 className="font-bold text-gray-900 mb-2 text-lg">{insight.title}</h4>
      <p className="text-gray-700">{insight.description}</p>
    </div>
  </div>
)

export default TrendsTab