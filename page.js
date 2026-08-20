"use client";

import { useEffect, useState } from "react";

const SKILLS = [
  "JavaScript",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Tailwind CSS",
  "Git & GitHub",
  "REST APIs",
];

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", msg: "" });

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data.projects || []))
      .catch(() => setProjects([]))
      .finally(() => setLoadingProjects(false));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ state: "sending", msg: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setStatus({ state: "success", msg: "Message sent — thank you!" });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({ state: "error", msg: err.message });
    }
  }

  return (
    <main>
      {/* NAVBAR */}
      <header className="fixed top-0 w-full z-50 bg-dark/80 backdrop-blur-md border-b border-white/10">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <a href="#" className="font-bold text-xl tracking-tight">
            Your<span className="text-accent">Name</span>
          </a>
          <div className="hidden md:flex gap-8 text-sm text-gray-300">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24">
        <p className="text-accent font-medium mb-4">Hi, my name is</p>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          Your Name
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-400 mb-6">
          I build full-stack web applications.
        </h2>
        <p className="max-w-xl text-gray-400 mb-8">
          I&apos;m a developer specializing in building (and occasionally
          designing) exceptional digital experiences. Currently focused on
          creating accessible, performant products end-to-end.
        </p>
        <div className="flex gap-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-full bg-accent hover:bg-accent/80 transition-colors font-medium"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full border border-white/20 hover:border-accent transition-colors font-medium"
          >
            Contact Me
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-4xl mx-auto px-6 py-24">
        <h2 className="section-heading">About Me</h2>
        <p className="text-gray-400 leading-relaxed text-lg text-center">
          I&apos;m a passionate full-stack developer who loves turning ideas
          into real, working products. I enjoy the entire process — from
          designing clean interfaces to building robust APIs and structuring
          databases that scale. This portfolio itself is a full-stack
          project: a Next.js frontend, serverless API routes for the
          backend, and MongoDB for persistent storage.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-5xl mx-auto px-6 py-24">
        <h2 className="section-heading">Skills</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {SKILLS.map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="section-heading">Projects</h2>

        {loadingProjects ? (
          <p className="text-center text-gray-500">Loading projects…</p>
        ) : projects.length === 0 ? (
          <p className="text-center text-gray-500">No projects yet.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <div key={p._id || i} className="card flex flex-col">
                <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                <p className="text-gray-400 text-sm mb-4 flex-1">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {(p.tags || []).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded bg-accent/10 text-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 text-sm">
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent hover:underline"
                    >
                      Live Demo
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-gray-400 hover:text-white hover:underline"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-2xl mx-auto px-6 py-24">
        <h2 className="section-heading">Get In Touch</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent outline-none"
          />
          <input
            required
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent outline-none"
          />
          <textarea
            required
            rows={5}
            placeholder="Your Message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent outline-none"
          />
          <button
            type="submit"
            disabled={status.state === "sending"}
            className="px-6 py-3 rounded-full bg-accent hover:bg-accent/80 transition-colors font-medium disabled:opacity-50"
          >
            {status.state === "sending" ? "Sending…" : "Send Message"}
          </button>
          {status.msg && (
            <p
              className={
                status.state === "error" ? "text-red-400" : "text-green-400"
              }
            >
              {status.msg}
            </p>
          )}
        </form>
      </section>

      <footer className="text-center text-gray-500 text-sm py-10 border-t border-white/10">
        © {new Date().getFullYear()} Your Name. Built with Next.js, deployed
        on Vercel.
      </footer>
    </main>
  );
}
