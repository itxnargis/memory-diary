export default function LoadingState() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
      <div className="text-center space-y-6">
        <div className="relative w-16 h-16 mx-auto">
          <div className="w-16 h-16 bg-white rounded-lg shadow-lg border border-gray-200 flex flex-col overflow-hidden">
            <div className="h-3 bg-gradient-to-r from-blue-500 to-indigo-500" />
            <div className="flex-1 p-2 grid grid-cols-3 gap-1">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="bg-gray-100 rounded-sm animate-pulse"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-gray-700 text-lg font-medium">Loading calendar</p>
          <div className="flex justify-center gap-1">
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
          </div>
        </div>
      </div>
    </div>
  );
}