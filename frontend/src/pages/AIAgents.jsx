function AIAgents() {
  const agents = [
    {
      icon: "🧠",
      name: "Planner Agent",
      description: "Breaks complex tasks into clear implementation steps.",
      status: "Active",
    },
    {
      icon: "🔍",
      name: "Research Agent",
      description: "Researches technologies, tools, and possible solutions.",
      status: "Active",
    },
    {
      icon: "💻",
      name: "Coding Agent",
      description: "Creates practical implementation approaches and code.",
      status: "Active",
    },
    {
      icon: "📚",
      name: "Documentation Agent",
      description: "Prepares documentation and explains completed tasks.",
      status: "Active",
    },
  ];

  return (
    <div className="min-h-screen bg-[#050816] text-white p-10">

      <h1 className="text-5xl font-bold">
        AI Agents 🤖
      </h1>

      <p className="text-gray-400 mt-3 text-lg">
        Meet the intelligent agents working together to complete your tasks.
      </p>

      <div className="grid grid-cols-2 gap-6 mt-10">

        {agents.map((agent) => (
          <div
            key={agent.name}
            className="bg-[#111827] border border-gray-800 rounded-2xl p-7 hover:border-violet-500 transition"
          >

            <div className="flex items-center justify-between">

              <h2 className="text-2xl font-bold text-violet-400">
                {agent.icon} {agent.name}
              </h2>

              <span className="px-4 py-1 rounded-full bg-green-500/20 text-green-400">
                ● {agent.status}
              </span>

            </div>

            <p className="text-gray-400 mt-5 text-lg">
              {agent.description}
            </p>

            <button className="mt-6 px-5 py-3 rounded-xl bg-[#1E293B] hover:bg-violet-600 transition">
              View Agent
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default AIAgents;