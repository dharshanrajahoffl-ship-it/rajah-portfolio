
import { motion } from "framer-motion";
import { Award } from "lucide-react";

import {
  Mail,
  Download,
  Code2,
  Database,
  Brain,
  GraduationCap,
  ArrowUpRight,
  MapPin,
  Menu,
  X
} from "lucide-react";

import {
  FaGithub as Github,
  FaLinkedin as Linkedin
} from "react-icons/fa";

import { useState } from "react";

export default function App() {
  const [menu, setMenu] = useState(false);

  const skills = [
    { name: "Programming Languages", icon: Code2, items: ["C#", "Python", "SQL"] },
    { name: "Web Development", icon: Code2, items: ["ASP.NET Core", "HTML", "CSS", "React (project experience)"] },
    { name: "Databases", icon: Database, items: ["SQL Server", "SSMS", "MongoDB fundamentals"] },
    { name: "AI & Data Science", icon: Brain, items: ["Machine Learning", "NLP", "Transformers", "Streamlit"] },
    { name: "Computer Science Fundamentals", icon: GraduationCap, items: ["OOP", "Data Structures", "Algorithms"] },
    { name: "Developer Tools & Deployment", icon: Github, items: ["Git", "GitHub", "Visual Studio", "VS Code", "Vercel", "Azure (Learning)"] },
  ];

  const certifications = [
    {
      title: "C# (Basics)",
      issuer: "HackerRank",
      date: "",
      credential: "",
      link: "",
    },
    {
      title: "Divide and Conquer, Sorting and Searching, and Randomized Algorithms",
      issuer: "Stanford University",
      date: "May 2024",
      credential: "A4ZHEHJKSVAL",
      link: "https://www.coursera.org/verify/A4ZHEHJKSVAL",
    },
    {
      title: "Object-Oriented Design",
      issuer: "University of Alberta",
      date: "April 2023",
      credential: "X59X2JRH2XSY",
      link: "https://www.coursera.org/verify/X59X2JRH2XSY",
    },
    {
      title: "Programming for Everybody (Getting Started with Python)",
      issuer: "University of Michigan",
      date: "December 2025",
      credential: "JWE8P72NJ5KB",
      link: "https://www.coursera.org/verify/JWE8P72NJ5KB",
    },
    {
      title: "Tools for Data Science",
      issuer: "IBM",
      date: "April 2025",
      credential: "8Y4QV18P1JNX",
      link: "https://www.coursera.org/verify/8Y4QV18P1JNX",
    },
  ];

  const projects = [
    {
      number: "01",
      title: "Organization Management Service",
      category: "Backend Development",
      description: "A multi-tenant backend service supporting organization management, dynamic MongoDB collections, administrator authentication, bcrypt password hashing and JWT-based authorization.",
      tech: ["Python", "FastAPI", "MongoDB", "JWT", "Docker", "REST API"],
      github: "https://github.com/dharshanrajahoffl-ship-it/Organization-management-service",
    },
    {
      number: "02",
      title: "Agent Workflow Engine",
      category: "Workflow Orchestration",
      description: "A modular, graph-based workflow engine supporting multi-step task execution, shared state management, asynchronous processing, pluggable tools and workflow status tracking.",
      tech: ["Python", "FastAPI", "Async Programming", "Graph Execution", "REST API"],
      github: "https://github.com/dharshanrajahoffl-ship-it/Agent-workflow-engine",
    },


    {
      number: "03",
      title: "Talent Nexus",
      category: "Full Stack Development",
      description:
        "A smart job portal designed to connect candidates and recruiters through job listings, application management and recruitment workflows.",
      tech: ["C#", "ASP.NET Core", "SQL Server"],
      github: "",
    },
    {
      number: "04",
      title: "CognitiveShield PRO",
      category: "Artificial Intelligence",
      description:
        "A multilingual fake news detection system that uses semantic analysis and a Cognitive Drift Index to evaluate news credibility across English, Tamil and Hindi.",
      tech: ["Python", "NLP", "Transformers", "Streamlit"],
      github: "",
    },
  ];
   const links = [
  "Home",
  "About",
  "Skills",
  "Certifications",
  "Projects",
  "Research",
  "Contact"
];

  return (
    <div className="min-h-screen bg-[#080b14] text-white">

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-[#080b14]/90 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <a href="#home" className="text-xl font-bold">
            DR<span className="text-indigo-400">.</span>
          </a>

          <div className="hidden md:flex gap-8 text-sm text-slate-400">
            {links.map((link) => (
              <a key={link}
                href={`#${link.toLowerCase()}`}
                className="hover:text-indigo-400 transition">
                {link}
              </a>
            ))}
          </div>

          <a
  href="mailto:dharshanrajahoffl@gmail.com?subject=Job%20Opportunity"
  className="hidden md:block border border-indigo-500 rounded-lg px-5 py-2 text-sm hover:bg-indigo-600 transition"
>
  Hire Me
</a>

          <button className="md:hidden"
            aria-label="Toggle navigation"
            onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>

        {menu && (
          <div className="md:hidden px-6 pb-5 flex flex-col gap-4">
            {links.map((link) => (
              <a key={link}
                onClick={() => setMenu(false)}
                href={`#${link.toLowerCase()}`}>
                {link}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="home"
        className="relative min-h-screen flex items-center overflow-hidden px-6 pt-24">

        <div className="absolute top-24 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 left-0 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto w-full relative">

          <div className="inline-flex items-center gap-2 border border-emerald-500/30 bg-emerald-500/10 rounded-full px-4 py-2 text-sm text-emerald-400 mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for work
          </div>

          <p className="text-indigo-400 text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-8xl font-bold tracking-tight">
            Dharshanaa
            <span className="block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Rajah.
            </span>
          </h1>

          <h2 className="text-xl md:text-3xl text-slate-300 mt-6">
            Aspiring Software Developer
          </h2>

          <p className="text-slate-400 max-w-xl mt-5 leading-relaxed">
            Computer Science graduate passionate about
            building software solutions using .NET, C#,
            SQL Server and Artificial Intelligence.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a href="#projects"
              className="bg-indigo-600 hover:bg-indigo-500 rounded-xl px-6 py-3 flex items-center gap-2 transition">
              View Projects <ArrowUpRight size={18} />
            </a>

            <a href="/resume.pdf" download
              className="border border-slate-600 hover:border-indigo-400 rounded-xl px-6 py-3 flex items-center gap-2 transition">
              <Download size={18} /> Download CV
            </a>
          </div>

          <div className="flex items-center gap-2 text-slate-500 mt-8">
            <MapPin size={17} /> Hyderabad, India
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-24 scroll-mt-16">
        <p className="text-indigo-400 mb-3">01 / ABOUT ME</p>
        <h2 className="text-4xl font-bold mb-8">
          A little about me.
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="text-slate-400 leading-loose">
            <p>
              I am a B.Tech Computer Science and Engineering
              graduate from SRM Institute of Science and
              Technology, with an interest in software
              development, databases and artificial intelligence.
            </p>
            <p className="mt-5">
              I enjoy solving problems, learning new technologies
              and developing applications that address real-world
              challenges. I am currently seeking entry-level
              opportunities in the IT industry.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <GraduationCap className="text-indigo-400 mb-4" size={36} />
            <h3 className="text-xl font-bold">
              B.Tech Computer Science & Engineering
            </h3>
            <p className="text-slate-400 mt-3">SRM Institute of Science and Technology</p>
            <p className="text-slate-400 mt-2">2022 – 2026</p>
            <p className="text-3xl font-bold text-indigo-400 mt-5">
              8.60 / 10
            </p>
            <p className="text-slate-500">CGPA</p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-24 scroll-mt-16">
        <p className="text-indigo-400 mb-3">02 / TECHNICAL SKILLS</p>
        <h2 className="text-4xl font-bold mb-10">
          Technologies I work with.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map(({ name, icon: Icon, items }) => (
            <motion.div
              key={name}
              whileHover={{ y: -5 }}
              className="bg-white/5 border border-white/10 hover:border-indigo-500/60 rounded-2xl p-6 transition">
              <Icon className="text-indigo-400 mb-4" size={30} />
              <h3 className="font-medium mb-4">{name}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="bg-indigo-500/10 text-indigo-300 rounded-full px-3 py-1 text-xs">{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      
{/* Certifications */}
<section
  id="certifications"
  className="max-w-6xl mx-auto px-6 py-24 scroll-mt-16"
>
  <p className="text-indigo-400 mb-3">
    03 / CERTIFICATIONS
  </p>

  <h2 className="text-4xl font-bold mb-4">
    Professional credentials.
  </h2>

  <p className="text-slate-400 mb-10">
    Selected certifications demonstrating my technical
    knowledge and commitment to continuous learning.
  </p>

  <div className="grid md:grid-cols-2 gap-6">
    {certifications.map((cert) => (
      <motion.div
        key={cert.title}
        whileHover={{ y: -5 }}
        className="bg-white/5 border border-white/10
        hover:border-indigo-500/60 rounded-2xl p-6
        transition"
      >
        <div className="flex items-start gap-4">
          <div className="bg-indigo-500/10 p-3 rounded-xl">
            <Award
              size={30}
              className="text-indigo-400"
            />
          </div>

          <div>
            <h3 className="text-lg font-bold">
              {cert.title}
            </h3>

            <p className="text-indigo-400 mt-2">
              {cert.issuer}
            </p>

            {cert.date && (
              <p className="text-slate-400 text-sm mt-2">
                Issued: {cert.date}
              </p>
            )}

            {cert.credential && (
              <p className="text-slate-500 text-xs mt-2">
                Credential ID: {cert.credential}
              </p>
            )}
          </div>
        </div>

        {cert.link && (
          <a
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2
            text-indigo-400 hover:text-indigo-300
            mt-6 text-sm"
          >
            View Credential
            <ArrowUpRight size={16} />
          </a>
        )}
      </motion.div>
    ))}
  </div>
</section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-24 scroll-mt-16">
        <p className="text-indigo-400 mb-3">04 / MY WORK</p>
        <h2 className="text-4xl font-bold mb-10">
          Featured projects.
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              whileHover={{ y: -6 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-indigo-500/50 transition">

              <span className="text-5xl font-bold text-indigo-500/30">
                {project.number}
              </span>

              <p className="text-indigo-400 text-sm mt-5">
                {project.category}
              </p>

              <h3 className="text-2xl font-bold mt-2">
                {project.title}
              </h3>

              <p className="text-slate-400 mt-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {project.tech.map((tech) => (
                  <span key={tech}
                    className="bg-indigo-500/10 text-indigo-300 rounded-full px-3 py-1 text-xs">
                    {tech}
                  </span>
                ))}
              </div>

              {project.github && (
                <a href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 mt-7 text-indigo-400">
                  <Github size={18} /> View Source Code
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Research */}
      <section id="research" className="max-w-6xl mx-auto px-6 py-24 scroll-mt-16">
        <p className="text-indigo-400 mb-3">05 / RESEARCH</p>
        <h2 className="text-4xl font-bold mb-10">Research &amp; Publications.</h2>
        <motion.article whileHover={{ y: -5 }} className="bg-white/5 border border-white/10 hover:border-indigo-500/60 rounded-2xl p-8 transition">
          <GraduationCap size={36} className="text-indigo-400 mb-5" />
          <h3 className="text-2xl font-bold">Cognitive Drift-Aware Multilingual Fake News Detection Using Reasoning-Based Semantic Alignment</h3>
          <p className="text-slate-400 mt-4">Swethan Gupta, <strong className="text-white">Dharshanaa Rajah</strong>, Mani Aadithyaa, Niveditha S.</p>
          <p className="text-indigo-400 mt-3">SRM Institute of Science and Technology · 2026</p>
          <p className="text-slate-400 mt-5 leading-relaxed">Introduces the Cognitive Drift Index (CDI), a composite metric measuring reasoning divergence across six linguistic axes. The research reports a 4–6% F1 improvement over baselines on the LIAR-PLUS multilingual benchmark.</p>
          <div className="flex flex-wrap gap-2 mt-6">
            {["NLP", "XLM-RoBERTa", "Fake News", "CDI", "Multilingual", "LLM"].map((tag) => (
              <span key={tag} className="bg-indigo-500/10 text-indigo-300 rounded-full px-3 py-1 text-xs">{tag}</span>
            ))}
          </div>
        </motion.article>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-24 text-center scroll-mt-16">
        <p className="text-indigo-400 mb-3">06 / CONTACT</p>

        <h2 className="text-4xl md:text-6xl font-bold">
          Let's build something
          <span className="block text-indigo-400">
            great together.
          </span>
        </h2>

        <p className="text-slate-400 mt-6 max-w-xl mx-auto">
          I'm currently open to fresher opportunities in
          software development, .NET development and IT.
          Feel free to connect with me.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-10">

          <a href="mailto:dharshanrajahoffl@gmail.com"
            className="bg-indigo-600 hover:bg-indigo-500 rounded-xl px-6 py-3 flex items-center gap-2">
            <Mail size={20} /> Email Me
          </a>

          <a href="https://www.linkedin.com/feed/"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/20 rounded-xl px-6 py-3 flex items-center gap-2 hover:border-indigo-400">
            <Linkedin size={20} /> LinkedIn
          </a>

          <a href="https://github.com/dharshanrajahoffl-ship-it?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/20 rounded-xl px-6 py-3 flex items-center gap-2 hover:border-indigo-400">
            <Github size={20} /> GitHub
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} Dharshanaa Rajah.
        Built with React & Tailwind CSS.
      </footer>

    </div>
  );
}
