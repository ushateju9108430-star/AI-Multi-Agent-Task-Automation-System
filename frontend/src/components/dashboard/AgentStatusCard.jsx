function AgentsStatusCard({ title, icon, status }) {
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

export default AgentsStatusCard;
