import { useEffect, useState } from "react";

function StatsCard({ title, value, color }) {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-2xl p-7">
      <p className="text-gray-400 text-lg mb-5">
        {title}
      </p>

      <h3 className={`text-5xl font-bold ${color}`}>
        {value}
      </h3>
    </div>
  );
}

function AgentCard({ title, icon, status }) {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">

      <div className="flex items-center justify-between mb-5">

        <h3 className="text-xl font-bold text-violet-400">
          {icon} {title}
        </h3>

        <span className="px-4 py-2 rounded-full bg-green-900/50 text-green-400 text-sm">
          ● {status}
        </span>

      </div>

      <p className="text-gray-400">
        AI agent is ready to work on your tasks.
      </p>

    </div>
  );
}

function Dashboard() {

  const [taskCount, setTaskCount] = useState(0);

  useEffect(() => {
    const savedTasks = localStorage.getItem("taskforge_tasks");

    if (savedTasks) {
      try {
        const tasks = JSON.parse(savedTasks);
        setTaskCount(tasks.length);
      } catch {
        setTaskCount(0);
      }
    }
  }, []);

  const goTo = (page) => {
    window.location.hash = page;
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white flex">

      {/* SIDEBAR */}
      <aside className="w-72 bg-[#111827] border-r border-gray-800 min-h-screen p-6">

        <h1 className="text-3xl font-bold text-violet-400 mb-10">
          TaskForge AI
        </h1>

        <div className="space-y-4">

          <button
            onClick={() => goTo("#/")}
            className="w-full py-4 rounded-xl bg-violet-600 hover:bg-violet-700 font-semibold transition"
          >
            Dashboard
          </button>

          <button
            onClick={() => goTo("#/create-task")}
            className="w-full py-4 rounded-xl bg-[#1f2a40] hover:bg-violet-600 font-semibold transition"
          >
            Create Task
          </button>

          <button
            onClick={() => goTo("#/agents")}
            className="w-full py-4 rounded-xl bg-[#1f2a40] hover:bg-violet-600 font-semibold transition"
          >
            AI Agents
          </button>

          <button
            onClick={() => goTo("#/history")}
            className="w-full py-4 rounded-xl bg-[#1f2a40] hover:bg-violet-600 font-semibold transition"
          >
            History
          </button>

          <button
            onClick={() => goTo("#/analytics")}
            className="w-full py-4 rounded-xl bg-[#1f2a40] hover:bg-violet-600 font-semibold transition"
          >
            Analytics
          </button>

        </div>

      </aside>

      {/* MAIN */}
      <main className="flex-1 p-10">

        {/* HEADER */}
        <div className="flex justify-between items-start mb-10">

          <div>
            <h2 className="text-5xl font-bold mb-3">
              Welcome Back 👋
            </h2>

            <p className="text-xl text-gray-400">
              Manage your AI agents from one dashboard.
            </p>
          </div>

          <button
            onClick={() => goTo("#/create-task")}
            className="px-7 py-4 rounded-xl bg-violet-600 hover:bg-violet-700 font-semibold text-lg transition"
          >
            + New Task
          </button>

        </div>

        {/* STATS */}
        <div className="grid grid-cols-4 gap-6 mb-12">

          <StatsCard
            title="Tasks Completed"
            value={taskCount}
            color="text-violet-400"
          />

          <StatsCard
            title="Active Agents"
            value="4"
            color="text-cyan-400"
          />

          <StatsCard
            title="Success Rate"
            value="98%"
            color="text-green-400"
          />

          <StatsCard
            title="Time Saved"
            value={`${taskCount * 2}h`}
            color="text-orange-400"
          />

        </div>

        {/* RECENT TASKS */}
        <section className="mb-12">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-3xl font-bold">
              Recent Tasks
            </h2>

            <button
              onClick={() => goTo("#/history")}
              className="text-violet-400 hover:text-violet-300 font-semibold"
            >
              View History →
            </button>

          </div>

          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-10 text-center">

            {taskCount === 0 ? (
              <>
                <p className="text-gray-400 text-lg mb-6">
                  No tasks executed yet.
                </p>

                <button
                  onClick={() => goTo("#/create-task")}
                  className="px-7 py-4 bg-violet-600 hover:bg-violet-700 rounded-xl font-semibold transition"
                >
                  Create Your First Task
                </button>
              </>
            ) : (
              <>
                <p className="text-green-400 text-lg mb-6">
                  ✓ {taskCount} task{taskCount > 1 ? "s" : ""} completed
                  successfully.
                </p>

                <button
                  onClick={() => goTo("#/history")}
                  className="px-7 py-4 bg-violet-600 hover:bg-violet-700 rounded-xl font-semibold transition"
                >
                  View Task History
                </button>
              </>
            )}

          </div>

        </section>

        {/* AGENTS */}
        <section>

          <h2 className="text-3xl font-bold mb-6">
            AI Agent Activity
          </h2>

          <div className="grid grid-cols-4 gap-6">

            <AgentCard
              title="Planner Agent"
              icon="🧠"
              status="Active"
            />

            <AgentCard
              title="Research Agent"
              icon="🔎"
              status="Active"
            />

            <AgentCard
              title="Coding Agent"
              icon="💻"
              status="Active"
            />

            <AgentCard
              title="Documentation Agent"
              icon="📚"
              status="Active"
            />

          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;