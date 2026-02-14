"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileDown } from "lucide-react";
import Link from "next/link";

export default function Portfolio() {
  return (
    <main className="bg-slate-950 text-white min-h-screen font-sans">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-md z-50 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-lg">SVK</h1>

          <div className="flex gap-6 text-sm">
            <a href="#about" className="hover:text-indigo-400">About</a>
            <a href="#skills" className="hover:text-indigo-400">Skills</a>
            <a href="#projects" className="hover:text-indigo-400">Projects</a>
            <a href="#contact" className="hover:text-indigo-400">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Sai Vivek Kancharla
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-xl md:text-2xl text-indigo-400 mb-6"
        >
          Aspiring Data Engineer | ETL • SQL • Cloud Pipelines
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl text-slate-300 mb-8"
        >
          Transforming raw data into scalable, analytics-ready systems through engineered pipelines and cloud workflows.
        </motion.p>

        <div className="flex gap-4 flex-wrap justify-center">
          <a
            href="#projects"
            className="bg-indigo-500 hover:bg-indigo-600 px-6 py-3 rounded-2xl font-semibold shadow-lg"
          >
            View Projects
          </a>

          <a
            href="/resume.pdf"
            download
            className="border border-slate-600 hover:border-indigo-400 px-6 py-3 rounded-2xl flex items-center gap-2"
          >
            <FileDown size={18} /> Download Resume
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold mb-8 text-center">About Me</h3>

        <p className="text-slate-300 leading-relaxed text-lg text-center max-w-3xl mx-auto">
          I am an aspiring Data Engineer with hands-on experience designing ETL pipelines, building relational data models, and delivering analytics-ready datasets.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-24 bg-slate-900 px-6">
        <h3 className="text-3xl font-bold mb-16 text-center">Technical Skills</h3>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Programming",
              skills: ["Python", "SQL", "R", "JSON"],
            },
            {
              title: "Data Engineering",
              skills: [
                "ETL Pipelines",
                "Data Ingestion",
                "Transformation",
                "Data Validation",
                "Schema Design",
              ],
            },
            {
              title: "Cloud & Tools",
              skills: [
                "Microsoft Azure",
                "AWS Concepts",
                "GCP Concepts",
                "GitHub",
                "REST APIs",
              ],
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-800 p-8 rounded-2xl shadow-lg"
            >
              <h4 className="text-xl font-semibold mb-4 text-indigo-400">
                {card.title}
              </h4>
              <ul className="space-y-2 text-slate-300">
                {card.skills.map((skill, idx) => (
                  <li key={idx}>• {skill}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold mb-16 text-center">Projects</h3>

        <div className="grid md:grid-cols-2 gap-10">
          <Link href="/projects/crop-yield" className="bg-slate-900 p-8 rounded-2xl shadow-lg hover:scale-105 transition">
            <h4 className="text-xl font-semibold text-indigo-400 mb-4">
              Crop Yield Data Engineering Pipeline
            </h4>
            <p className="text-slate-300">
              End-to-end ETL pipeline ingesting environmental and weather datasets.
            </p>
          </Link>

          <Link href="/projects/vehicle-rental" className="bg-slate-900 p-8 rounded-2xl shadow-lg hover:scale-105 transition">
            <h4 className="text-xl font-semibold text-indigo-400 mb-4">
              Vehicle Rental Data Management System
            </h4>
            <p className="text-slate-300">
              Relational modeling and SQL validation workflows for reporting systems.
            </p>
          </Link>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact" className="py-24 px-6 text-center max-w-xl mx-auto">
        <h3 className="text-3xl font-bold mb-10">Contact Me</h3>

        <form
          action="https://formspree.io/f/your-form-id"
          method="POST"
          className="flex flex-col gap-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="p-3 rounded-xl bg-slate-900 border border-slate-700"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="p-3 rounded-xl bg-slate-900 border border-slate-700"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows={5}
            required
            className="p-3 rounded-xl bg-slate-900 border border-slate-700"
          />

          <button
            type="submit"
            className="bg-indigo-500 hover:bg-indigo-600 px-6 py-3 rounded-xl font-semibold"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} Sai Vivek Kancharla. All rights reserved.
      </footer>
    </main>
  );
}