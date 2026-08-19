function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/30 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-violet-500">
          TaskForge AI
        </h1>

        <div className="flex gap-8">

          <a href="#" className="text-white hover:text-violet-400">
            Home
          </a>

          <a href="#" className="text-white hover:text-violet-400">
            Features
          </a>

          <a href="#" className="text-white hover:text-violet-400">
            Dashboard
          </a>

          <button className="bg-violet-600 px-5 py-2 rounded-lg hover:bg-violet-700">
            Login
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;