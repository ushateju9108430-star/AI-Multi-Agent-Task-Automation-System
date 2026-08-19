const agents = [
  {
    icon: "🧠",
    title: "Planner Agent",
    description: "Analyzes user goals and creates an execution strategy.",
  },
  {
    icon: "🔍",
    title: "Research Agent",
    description: "Searches documentation, APIs and collects information.",
  },
  {
    icon: "💻",
    title: "Coding Agent",
    description: "Generates production-ready code and fixes bugs.",
  },
  {
    icon: "📝",
    title: "Documentation Agent",
    description: "Creates reports, documentation and project summaries.",
  },
];

function AgentsSection() {
  return (
    <section className="bg-[#0B1020] py-24">

      <h2 className="text-center text-5xl font-bold mb-4">
        Meet Your AI Team
      </h2>

      <p className="text-center text-gray-400 mb-16 text-lg">
        Multiple intelligent agents collaborate to complete your tasks faster.
      </p>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8 px-6">

        {agents.map((agent, index) => (
          <div
            key={index}
            className="bg-[#151B2D] border border-gray-800 rounded-3xl p-8
            hover:scale-105 hover:border-violet-500 transition duration-300"
          >
            <div className="text-6xl mb-5">
              {agent.icon}
            </div>

            <h3 className="text-2xl font-bold mb-4">
              {agent.title}
            </h3>

            <p className="text-gray-400">
              {agent.description}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default AgentsSection;