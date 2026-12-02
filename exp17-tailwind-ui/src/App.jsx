
import { useState } from "react";
import StatCard from "./components/StatCard";
import ProjectTable from "./components/ProjectTable";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">

      {/* Header */}
      <header className="bg-green-900 text-white px-6 py-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">
            Campus<span className="text-yellow-400">Board</span>
          </h2>

          <button
            className="md:hidden border px-3 py-1 rounded"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>

          <nav className={`${menuOpen ? "flex" : "hidden"} md:flex flex-col md:flex-row gap-5`}>
            <a href="#overview">Overview</a>
            <a href="#projects">Projects</a>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto p-6">

        {/* Overview */}
        <section id="overview" className="mb-8">
          <p className="text-sm font-bold text-yellow-700">
            ACADEMIC WORKSPACE
          </p>

          <h1 className="text-3xl font-bold mt-2">
            Project Overview
          </h1>

          <p className="text-gray-500 mt-2">
            Monitor projects and team progress.
          </p>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Active Projects" value="24" change="+8.2%" />
          <StatCard label="Teams" value="12" change="+2 this month" />
          <StatCard label="In Review" value="06" change="Needs action" />
          <StatCard label="Completed" value="18" change="+4.5%" />
        </section>

        {/* Projects */}
        <section id="projects" className="mt-10">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold">Recent Projects</h2>

            <button className="bg-green-900 text-white px-4 py-2 rounded">
              Export Report
            </button>
          </div>

          <ProjectTable />
        </section>

      </main>
    </div>
  );
}
