import profile from "@/../data/profile.json";

interface Project {
  title: string;
  description: string;
  link: string;
}

export default function Projects() {
  return (
    <main className="flex flex-col items-center mt-15 min-h-screen bg-black p-8">
      <h1 className="text-4xl font-bold mb-4 text-blue-400">Projects</h1>
      <div className="grid gap-6 max-w-2xl w-full">
        {(profile.projects as Project[]).map((project) => (
          <div key={project.title} className="bg-gray-800 p-6 rounded shadow">
            <h2 className="text-2xl font-semibold text-blue-300 mb-2">{project.title}</h2>
            <p className="text-gray-300 mb-2">{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">View Project</a>
          </div>
        ))}
      </div>
    </main>
  );
}
