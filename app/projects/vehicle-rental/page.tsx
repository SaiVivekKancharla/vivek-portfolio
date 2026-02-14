export function VehicleRentalProject() {
    return (
      <main className="bg-slate-950 text-white min-h-screen px-6 py-24 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-indigo-400">
          Vehicle Rental Data Management System
        </h1>
  
        <p className="text-slate-300 mb-8 leading-relaxed">
          Enterprise-style data management platform supporting transactional and
          reporting workloads for a vehicle rental business.
        </p>
  
        <h2 className="text-2xl font-semibold mb-4">Key Contributions</h2>
        <ul className="list-disc ml-6 text-slate-300 space-y-2 mb-10">
          <li>Built relational schemas for enterprise datasets</li>
          <li>Developed SQL validation and reporting queries</li>
          <li>Implemented backend REST API services</li>
          <li>Validated ingestion outputs for accuracy</li>
          <li>Collaborated via GitHub version control</li>
        </ul>
  
        <h2 className="text-2xl font-semibold mb-4">Tech Stack</h2>
        <div className="flex gap-3 flex-wrap mb-12">
          {[
            "Python",
            "SQL",
            "Data Modeling",
            "REST APIs",
            "GitHub",
          ].map((tech) => (
            <span
              key={tech}
              className="bg-slate-800 px-4 py-2 rounded-xl text-sm"
            >
              {tech}
            </span>
          ))}
        </div>
  
        <a
          href="#"
          className="bg-indigo-500 hover:bg-indigo-600 px-6 py-3 rounded-xl"
        >
          View GitHub Repository
        </a>
      </main>
    );
  }
  
  export default VehicleRentalProject;
  
  