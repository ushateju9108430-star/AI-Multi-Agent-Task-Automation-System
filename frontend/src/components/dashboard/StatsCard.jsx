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

export default StatsCard;