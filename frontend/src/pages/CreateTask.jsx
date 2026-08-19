import { useState } from "react";

function CreateTask() {
  const [task, setTask] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  const executeTask = async () => {
    if (!task.trim()) {
      setError("Please enter a task first.");
      return;
    }

    setLoading(true);
    setError("");
    setResults(null);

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

      console.log("AI Results:", data);

      setResults(data);
      const existingTasks = JSON.parse(
  localStorage.getItem("taskforge_tasks") || "[]"
);

existingTasks.push({
  task: task,
  date: new Date().toLocaleString(),
});

localStorage.setItem(
  "taskforge_tasks",
  JSON.stringify(existingTasks)
);
    } catch (err) {
      console.error(err);
      setError(
        "Unable to connect to the AI backend. Make sure FastAPI is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white p-10">

      {/* Header */}
      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold">
          Create AI Task
        </h1>

        <p className="text-gray-400 mt-3">
          Give TaskForge AI a task and let multiple AI agents work together.
        </p>

        {/* Task Input */}
        <div className="mt-10 bg-[#111827] border border-gray-800 rounded-2xl p-8">

          <label className="text-lg font-semibold">
            What do you want TaskForge AI to do?
          </label>

          <textarea
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Example: Build an IoT based smart farming system"
            className="w-full h-40 mt-4 p-5 rounded-xl bg-[#050816] border border-gray-700 text-white outline-none focus:border-violet-500 resize-none"
          />

          {/* Execute Button */}
          <button
            onClick={executeTask}
            disabled={loading}
            className="mt-6 px-8 py-4 rounded-xl bg-violet-600 hover:bg-violet-700 font-bold text-lg transition disabled:opacity-50"
          >
            {loading ? "🤖 AI Agents Working..." : "🚀 Execute Task"}
          </button>

          {/* Error */}
          {error && (
            <p className="mt-5 text-red-400">
              {error}
            </p>
          )}

        </div>

        {/* Results */}
        {results && (
          <div className="mt-10">

            <h2 className="text-3xl font-bold mb-6">
              AI Agent Results
            </h2>

            {/* Planner */}
            {results.planner && (
              <div className="bg-[#111827] border border-violet-500/40 rounded-2xl p-7 mb-6">

                <h3 className="text-2xl font-bold text-violet-400">
                  🧠 Planner Agent
                </h3>

                <pre className="mt-5 whitespace-pre-wrap text-gray-300 leading-7 font-sans">
                  {results.planner}
                </pre>

              </div>
            )}

            {/* Research */}
            {results.research && (
              <div className="bg-[#111827] border border-cyan-500/40 rounded-2xl p-7 mb-6">

                <h3 className="text-2xl font-bold text-cyan-400">
                  🔎 Research Agent
                </h3>

                <pre className="mt-5 whitespace-pre-wrap text-gray-300 leading-7 font-sans">
                  {results.research}
                </pre>

              </div>
            )}

            {/* Coding */}
            {results.coding && (
              <div className="bg-[#111827] border border-green-500/40 rounded-2xl p-7 mb-6">

                <h3 className="text-2xl font-bold text-green-400">
                  💻 Coding Agent
                </h3>

                <pre className="mt-5 whitespace-pre-wrap text-gray-300 leading-7 font-sans overflow-x-auto">
                  {results.coding}
                </pre>

              </div>
            )}

            {/* Documentation */}
            {results.documentation && (
              <div className="bg-[#111827] border border-orange-500/40 rounded-2xl p-7 mb-6">

                <h3 className="text-2xl font-bold text-orange-400">
                  📚 Documentation Agent
                </h3>

                <pre className="mt-5 whitespace-pre-wrap text-gray-300 leading-7 font-sans">
                  {results.documentation}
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