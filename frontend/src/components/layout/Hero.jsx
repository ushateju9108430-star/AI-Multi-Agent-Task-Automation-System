function Hero() {
  return (
    <section className="min-h-screen pt-32 bg-[#050816] flex flex-col justify-center items-center px-6 text-center">
      <p className="text-violet-400 uppercase tracking-[6px] mb-4">
        Next Generation AI Platform
      </p>

      <h1 className="text-7xl md:text-8xl font-black text-white">
        TaskForge AI
      </h1>

      <h2 className="text-3xl mt-5 text-violet-400">
        Multi-Agent Task Automation System
      </h2>

      <p className="mt-8 max-w-3xl text-gray-400 text-xl">
        Collaborate with multiple AI agents to automate planning,
        research, coding, documentation and workflow management.
      </p>

      <div className="flex justify-center gap-8 mt-12 flex-wrap">
        <button className="bg-violet-600 hover:bg-violet-700 px-8 py-4 rounded-xl">
          🚀 Launch AI
        </button>

        <button className="border border-violet-600 px-8 py-4 rounded-xl hover:bg-violet-600/20">
          View Dashboard
        </button>
      </div>

    </section>
  );
}

export default Hero;