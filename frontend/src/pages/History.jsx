function History() {
  const tasks = [
    {
      task: "Build a React login page",
      date: "09-08-2026",
      agents: 4,
      status: "Completed",
    },
    {
      task: "Build an IoT based smart farming system",
      date: "09-08-2026",
      agents: 4,
      status: "Completed",
    },
  ];

  return (
    <div className="min-h-screen bg-[#050816] text-white p-10">

      <h1 className="text-5xl font-bold">
        Task History 📜
      </h1>

      <p className="text-gray-400 mt-3 text-lg">
        View your previously executed AI tasks.
      </p>

      <div className="mt-10 bg-[#111827] rounded-2xl border border-gray-800 overflow-hidden">

        <div className="grid grid-cols-4 gap-4 p-5 border-b border-gray-700 text-gray-400 font-semibold">
          <span>Task</span>
          <span>Date</span>
          <span>Agents</span>
          <span>Status</span>
        </div>

        {tasks.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-4 gap-4 p-5 border-b border-gray-800 hover:bg-[#172033]"
          >

            <span className="font-medium">
              {item.task}
            </span>

            <span className="text-gray-400">
              {item.date}
            </span>

            <span className="text-cyan-400">
              {item.agents} Agents
            </span>

            <span className="text-green-400">
              ✓ {item.status}
            </span>

          </div>
        ))}

      </div>

    </div>
  );
}

export default History;