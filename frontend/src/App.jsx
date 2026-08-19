import { useEffect, useState } from "react";

import Dashboard from "./pages/Dashboard";
import CreateTask from "./pages/CreateTask";
import AIAgents from "./pages/AIAgents";
import History from "./pages/History";
import Analytics from "./pages/Analytics";

import { TaskProvider } from "./context/TaskContext";

function App() {
  const [path, setPath] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setPath(window.location.hash);
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  let page;

  switch (path) {
    case "#/create-task":
      page = <CreateTask />;
      break;

    case "#/agents":
      page = <AIAgents />;
      break;

    case "#/history":
      page = <History />;
      break;

    case "#/analytics":
      page = <Analytics />;
      break;

    default:
      page = <Dashboard />;
  }

  return (
    <TaskProvider>
      {page}
    </TaskProvider>
  );
}

export default App;