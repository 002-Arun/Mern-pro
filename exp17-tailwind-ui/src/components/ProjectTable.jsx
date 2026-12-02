

const projects = [
  { id: "T-201", name: "Smart Library", owner: "Rahul", status: "Completed" },
  { id: "T-202", name: "Online Learning", owner: "Priya", status: "In Progress" },
  { id: "T-203", name: "Student Portal", owner: "Amit", status: "In Review" },
  { id: "T-204", name: "Health Tracker", owner: "Neha", status: "Completed" }
];


export default function ProjectTable() {
  return (
    <table className="w-full text-left border">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-3">Project ID</th>
          <th className="p-3">Project</th>
          <th className="p-3">Owner</th>
          <th className="p-3">Status</th>
        </tr>
      </thead>

      <tbody>
        {projects.map(project => (
          <tr key={project.id} className="border-t">
            <td className="p-3">{project.id}</td>
            <td className="p-3">{project.name}</td>
            <td className="p-3">{project.owner}</td>
            <td className="p-3">{project.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
