function Analytics() {
  return (
    <div className="min-h-screen bg-[#050816] text-white p-10">

      <h1 className="text-5xl font-bold">
        Analytics 📊
      </h1>

      <p className="text-gray-400 mt-3 text-lg">
        Track your AI task performance and productivity.
      </p>

      <div className="grid grid-cols-4 gap-6 mt-10">

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <p className="text-gray-400">Total Tasks</p>
          <h2 className="text-5xl font-bold text-violet-400 mt-3">
            2
          </h2>
        </div>

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <p className="text-gray-400">Completed</p>
          <h2 className="text-5xl font-bold text-green-400 mt-3">
            2
          </h2>
        </div>

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <p className="text-gray-400">Success Rate</p>
          <h2 className="text-5xl font-bold text-cyan-400 mt-3">
            98%
          </h2>
        </div>

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <p className="text-gray-400">Time Saved</p>
          <h2 className="text-5xl font-bold text-orange-400 mt-3">
            4h
          </h2>
        </div>

      </div>

      <div className="mt-10 bg-[#111827] border border-gray-800 rounded-2xl p-8">

        <h2 className="text-2xl font-bold">
          Agent Performance
        </h2>

        <div className="mt-8 space-y-6">

          <div>
            <div className="flex justify-between mb-2">
              <span>🧠 Planner Agent</span>
              <span>98%</span>
            </div>

            <div className="h-3 bg-gray-800 rounded-full">
              <div className="h-3 bg-violet-500 rounded-full w-[98%]" />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span>🔍 Research Agent</span>
              <span>95%</span>
            </div>

            <div className="h-3 bg-gray-800 rounded-full">
              <div className="h-3 bg-cyan-400 rounded-full w-[95%]" />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span>💻 Coding Agent</span>
              <span>92%</span>
            </div>

            <div className="h-3 bg-gray-800 rounded-full">
              <div className="h-3 bg-green-400 rounded-full w-[92%]" />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span>📚 Documentation Agent</span>
              <span>90%</span>
            </div>

            <div className="h-3 bg-gray-800 rounded-full">
              <div className="h-3 bg-orange-400 rounded-full w-[90%]" />
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Analytics;