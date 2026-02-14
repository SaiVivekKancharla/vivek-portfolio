export function CropYieldProject() {
    return (
      <main className="bg-slate-950 text-white min-h-screen px-6 py-24 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-indigo-400">
          Crop Yield Data Engineering Pipeline
        </h1>

        <p className="text-slate-300 mb-8 leading-relaxed">
          This project focuses on building an end-to-end ETL pipeline to process
          environmental, soil, and weather datasets for crop yield analytics.
        </p>

        <h2 className="text-2xl font-semibold mb-4">Key Contributions</h2>
        <ul className="list-disc ml-6 text-slate-300 space-y-2 mb-10">
          <li>Designed ingestion pipelines for multi-source datasets</li>
          <li>Performed data profiling and anomaly detection</li>
          <li>Built transformation workflows in Python</li>
          <li>Modeled analytics-ready schemas</li>
          <li>Exposed curated datasets via REST APIs</li>
        </ul>

        <h2 className="text-2xl font-semibold mb-4">Tech Stack</h2>
        <div className="flex gap-3 flex-wrap mb-12">
          {[
            "Python",
            "SQL",
            "ETL Pipelines",
            "REST APIs",
            "Cloud Concepts",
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

  export default CropYieldProject;
