import { useState } from "react";

function CreateTask() {
  const [task, setTask] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const executeTask = async () => {
    if (!task.trim()) {
      setError("Please enter a task first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/execute", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          task: task,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to execute task");
      }

      const data = await response.json();

      console.log("AI Response:", data);

      setResult(data);
    } catch (err) {
      console.error(err);
      setError(
        "Unable to connect to the backend. Make sure FastAPI is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white p-10">

      {/* Header */}
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold">
          Create AI Task
        </h1>

        <p className="text-gray-400 mt-2">
          Give TaskForge AI a goal and let your AI agents work together.
        </p>

        {/* Task Input */}
        <div className="mt-10 bg-[#111827] border border-gray-800 rounded-2xl p-6">

          <label className="block text-lg font-semibold mb-3">
            What do you want the AI agents to do?
          </label>

          <textarea
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Example: Build a React login page"
            className="w-full h-40 bg-[#050816] border border-gray-700 rounded-xl p-4 text-white outline-none focus:border-violet-500 resize-none"
          />

          {/* Execute Button */}
          <button
            onClick={executeTask}
            disabled={loading}
            className="mt-5 px-8 py-4 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 rounded-xl font-semibold transition"
          >
            {loading ? "🤖 AI Agents Working..." : "🚀 Execute Task"}
          </button>

          {/* Error */}
          {error && (
            <div className="mt-5 bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl">
              {error}
            </div>
          )}

        </div>

        {/* Results */}
        {result && (
          <div className="mt-8 space-y-5">

            <h2 className="text-2xl font-bold">
              AI Agent Results
            </h2>

            {/* Planner */}
            {result.planner && (
              <div className="bg-[#111827] border border-violet-500/30 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-violet-400">
                  🧠 Planner Agent
                </h3>

                <p className="text-gray-300 mt-3 whitespace-pre-wrap">
                  {result.planner}
                </p>
              </div>
            )}

            {/* Research */}
            {result.research && (
              <div className="bg-[#111827] border border-cyan-500/30 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-cyan-400">
                  🔍 Research Agent
                </h3>

                <p className="text-gray-300 mt-3 whitespace-pre-wrap">
                  {result.research}
                </p>
              </div>
            )}

            {/* Coding */}
            {result.coding && (
              <div className="bg-[#111827] border border-green-500/30 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-green-400">
                  💻 Coding Agent
                </h3>

                <pre className="text-gray-300 mt-3 whitespace-pre-wrap overflow-auto">
                  {result.coding}
                </pre>
              </div>
            )}

            {/* Documentation */}
            {result.documentation && (
              <div className="bg-[#111827] border border-pink-500/30 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-pink-400">
                  📄 Documentation Agent
                </h3>

                <p className="text-gray-300 mt-3 whitespace-pre-wrap">
                  {result.documentation}
                </p>
              </div>
            )}

            {/* Fallback */}
            {!result.planner &&
              !result.research &&
              !result.coding &&
              !result.documentation && (
                <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
                  <h3 className="text-xl font-bold">
                    AI Response
                  </h3>

                  <pre className="mt-3 text-gray-300 whitespace-pre-wrap">
                    {JSON.stringify(result, null, 2)}
                  </pre>
                </div>
              )}

          </div>
        )}

      </div>
    </div>
  );
}

export default CreateTask;