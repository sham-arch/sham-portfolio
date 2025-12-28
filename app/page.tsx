'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import { Download } from 'lucide-react';
import { FaPython, FaDatabase, FaReact, FaDocker, FaGithub } from 'react-icons/fa';
import { SiFastapi, SiPostgresql, SiNextdotjs, SiTailwindcss, SiJavascript, SiPytest } from 'react-icons/si';

export default function Page() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  return (
    <main className="bg-black text-white">
      <Navbar />
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen pt-24 flex items-center justify-center overflow-hidden"
      onMouseMove={(e) => {
        const { innerWidth, innerHeight } = window;
        setMouse({
          x: (e.clientX / innerWidth - 0.5) * 30,
          y: (e.clientY / innerHeight - 0.5) * 30,
        });
      }}
      >

        {/* Background Graphics */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"
            animate={{
              x: mouse.x,
              y: mouse.y + 20,
            }}
            transition={{ type: 'spring', stiffness: 20, damping: 20 }}
          />

          <motion.div
            className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl"
            animate={{
              x: -mouse.x,
              y: -mouse.y,
            }}
            transition={{ type: 'spring', stiffness: 20, damping: 20 }}
          />
        </div>

        <div className="relative z-10 text-center space-y-6 px-4">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8 }}
            className="text-5xl font-bold"
          >
            Sham Ganesh
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
            className="text-xl text-gray-400"
          >
            Software Engineer | AI & Data Science Graduate
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2.2 }}
            className="max-w-xl text-gray-300 mx-auto"
          >
            I build scalable backend systems, write reliable test suites,
            and enjoy solving real-world problems using clean code.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2.4 }}
            className="mt-8"
          >
            <a
              href="https://drive.google.com/file/d/1b7nPx9LX-BcLC0s_0MC2buFpkPr3N-q7/view"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-700
                        rounded-lg hover:border-gray-400 hover:-translate-y-0.5
                        transition-transform transition-colors"
            >
              <Download size={16} />
              Download Resume
            </a>
          </motion.div>
        </div>
      </section>
      {/* About Me Section */}
      <section
        id="about"
        className="py-20 px-6 max-w-6xl mx-auto"
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-14"
        >
          About Me
        </motion.h2>

        <div className="border border-gray-800 rounded-2xl p-8 grid md:grid-cols-4 gap-4">
          
          {/* Left: Image + Links */}
          <div className="flex flex-col items-center text-center gap-4">
          {/* Vertical Divider */}
          <div className="hidden md:block w-px bg-gray-800 " />

            <img
              src="/profile.jpg"
              alt="Sham Ganesh K"
              className="w-40 h-40 rounded-full object-cover border border-gray-700"
            />

            <div className="flex gap-4 text-sm text-gray-400">
              <a href="https://github.com/sham-arch" target="_blank" className="hover:text-white">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/sham-ganesh-k-26b69b204/" target="_blank" className="hover:text-white">LinkedIn ↗</a>
            </div>
          </div>

          {/* Vertical Divider */}
          <div className="hidden md:block w-px bg-gray-800"></div>

          {/* Right: About + Education */}
          <div className="md:col-span-2 tracking-[0.01em]">
            <p className="mb-5 text-[15px] leading-6 text-gray-300">
              I am a Software Engineer and B.Tech graduate in Artificial Intelligence and
              Data Science with a strong interest in backend development and applied AI.
              I enjoy building scalable microservices, designing clean REST APIs, and
              writing reliable test suites that improve system stability.
            </p>

            <p className="mb-6 text-[15px] leading-6 text-gray-300">
              Currently, I am working as a Software Engineer Trainee at Blue Yonder, where
              I contribute to production-grade backend systems, CI/CD pipelines, and UI
              automation. I’m passionate about learning how real-world software systems
              are built, tested, and scaled.
            </p>

            <hr className="border-gray-800 mb-6" />
            <h3 className="text-white font-semibold text-base tracking-wide mb-2">
              Education
            </h3>
            <p className="text-[14px] leading-6 text-gray-300 space-y-1">
            <span className="block text-white">
              Bachelor Of Technology in Artificial Intelligence & Data Science
            </span>
            <span className="block">
              Sri Ramakrishna Engineering College, Coimbatore
            </span>
            <span className="block">
              2020 – 2024
            </span>
            <span className="block">
              CGPA: 7.81/10
            </span>
          </p>
          </div>

        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold">3+</h3>
            <p className="text-gray-400 mt-2 text-sm">Projects Built</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold">1+</h3>
            <p className="text-gray-400 mt-2 text-sm">Industry Experience</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold">15+</h3>
            <p className="text-gray-400 mt-2 text-sm">Technologies Used</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold">AI + Backend</h3>
            <p className="text-gray-400 mt-2 text-sm">Primary Focus</p>
          </motion.div>

        </div>
      </section>
      {/* Achievements Section */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-12"
        >
          Achievements
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="border border-gray-800 rounded-xl p-6 hover:border-gray-600 transition"
        >
          <h3 className="text-xl font-semibold mb-2">
            🏆 First Prize – Neura: Let the Neurons Burst
          </h3>

          <p className="text-gray-400 text-sm leading-relaxed">
            Won first prize at <span className="text-white">Neura – Let the Neurons Burst</span>, 
            a 3-day state-level hackathon conducted by the Department of Information Technology 
            in association with the Computer Society of India and Revealer Global Solutions Pvt. Ltd., 
            held at Sri Ramakrishna Engineering College, Coimbatore.
          </p>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="relative py-20 px-6 max-w-7xl mx-auto overflow-hidden"
      >
        {/* Background Glow */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.08),transparent_60%)]" />

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-14"
        >
          Skills
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-gray-800 rounded-xl p-6
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:border-gray-600
                      hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]"
          >
            <h3 className="text-xl font-semibold mb-4">Languages</h3>
            <ul className="text-gray-400 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <FaPython /> Python
              </li>
              <li className="flex items-center gap-2">
                <FaDatabase /> SQL
              </li>
              <li className="flex items-center gap-2">
                <SiJavascript /> JavaScript
              </li>
            </ul>
          </motion.div>

          {/* Frameworks & Libraries */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-gray-800 rounded-xl p-6
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:border-gray-600
                      hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]"
          >
            <h3 className="text-xl font-semibold mb-4">Frameworks & Libraries</h3>
            <ul className="text-gray-400 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <SiFastapi /> FastAPI
              </li>
              <li className="flex items-center gap-2">
                <SiPostgresql /> PostgreSQL
              </li>
              <li className="flex items-center gap-2">
                <FaReact /> React.js
              </li>
              <li className="flex items-center gap-2">
                <SiNextdotjs /> Next.js
              </li>
              <li className="flex items-center gap-2">
                <SiTailwindcss /> Tailwind CSS
              </li>
              <li className="flex items-center gap-2">
                <SiPytest /> Pytest
              </li>
            </ul>
          </motion.div>

          {/* Tools */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-gray-800 rounded-xl p-6
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:border-gray-600
                      hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]"
          >
            <h3 className="text-xl font-semibold mb-4">Tools</h3>
            <ul className="text-gray-400 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <FaDocker /> Docker
              </li>
              <li className="flex items-center gap-2">
                <FaGithub /> GitHub Actions
              </li>
              <li className="flex items-center gap-2">
                🧩 Microservices Architecture
              </li>
            </ul>
          </motion.div>

          {/* Core Concepts */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-gray-800 rounded-xl p-6
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:border-gray-600
                      hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]"
          >
            <h3 className="text-xl font-semibold mb-4">Core Concepts</h3>
            <ul className="text-gray-400 space-y-2 text-sm">
              <li>🤖 Machine Learning</li>
              <li>📊 Data Science</li>
              <li>🔗 REST APIs</li>
              <li>⚙️ Backend Development</li>
            </ul>
          </motion.div>
        </div>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent my-20" />

      </section>
      {/* Projects Section */}
      <section
        id="projects"
        className="relative py-20 px-6 max-w-6xl mx-auto overflow-hidden"
      >
        {/* Background Glow */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.08),transparent_60%)]" />

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-14"
        >
          Projects
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Project 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-gray-800 rounded-xl p-6
                       transition-all duration-300
                       hover:-translate-y-1
                       hover:border-gray-600
                       hover:shadow-[0_0_24px_rgba(255,255,255,0.06)]"
          >
            <span className="inline-block mb-2 text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-white">
              Featured Project
            </span>

            <h3 className="text-xl font-semibold mb-3">
              Product Catalog Microservice
            </h3>
            <p className="text-gray-400 mb-4 text-sm leading-relaxed">
              Designed and developed a CRUD-based product catalog microservice
              using FastAPI and PostgreSQL. Implemented RESTful APIs with Swagger
              documentation, wrote unit and integration tests using Pytest, and
              automated CI/CD pipelines with GitHub Actions. Deployed the service
              using Docker and Rancher.
            </p>
            <p className="text-xs text-gray-500">
              Tech: FastAPI, Python, PostgreSQL, Pytest, Docker, GitHub Actions,
              Rancher
            </p>
            <div className="mt-4 flex gap-4 text-sm">
              <a
                href="https://github.com/sham-arch"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                View Code →
              </a>
            </div>
          </motion.div>

          {/* Project 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-gray-800 rounded-xl p-6
                       transition-all duration-300
                       hover:-translate-y-1
                       hover:border-gray-600
                       hover:shadow-[0_0_24px_rgba(255,255,255,0.06)]"
          >
            <h3 className="text-xl font-semibold mb-3">
              Eye Tracking for Communication
            </h3>
            <p className="text-gray-400 mb-4 text-sm leading-relaxed">
              Developed an assistive communication system that translates eye
              movements into text for individuals with severe motor disabilities.
              Implemented computer vision algorithms to detect eye blinks and
              gaze-based inputs, improving accessibility and independent
              communication.
            </p>
            <p className="text-xs text-gray-500">
              Tech: Python, OpenCV, Computer Vision, Machine Learning
            </p>
            <div className="mt-4 flex gap-4 text-sm">
              <a
                href="https://github.com/sham-arch"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                View Code →
              </a>
            </div>
          </motion.div>

          {/* Project 3 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-gray-800 rounded-xl p-6
                       transition-all duration-300
                       hover:-translate-y-1
                       hover:border-gray-600
                       hover:shadow-[0_0_24px_rgba(255,255,255,0.06)]"
          >
            <h3 className="text-xl font-semibold mb-3">
              Virtual Mentor
            </h3>
            <p className="text-gray-400 mb-4 text-sm leading-relaxed">
              Built a chatbot using AIML to help students access academic
              information through a user-friendly text-based interface.
              Integrated SQLite for storing and retrieving GPA and
              semester-wise performance records.
            </p>
            <p className="text-xs text-gray-500">
              Tech: AIML, Python, SQLite
            </p>
            <div className="mt-4 flex gap-4 text-sm">
              <a
                href="https://github.com/sham-arch"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                View Code →
              </a>
            </div>
          </motion.div>
        </div>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent my-20" />
      </section>
    
      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-14"
        >
          Experience
        </motion.h2>

        <div className="space-y-10">
          {/* Blue Yonder */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-gray-800 rounded-xl p-6 hover:border-gray-600 transition"
          >
            <h3 className="text-2xl font-semibold">
              Software Engineer Trainee
            </h3>
            <p className="text-gray-400 mb-3">
              Blue Yonder · Bangalore <span className="text-gray-500">| Mar 2025 – Present</span>
            </p>
            <ul className="list-disc list-inside text-gray-400 space-y-2 text-sm">
              <li>
                Built scalable microservices and REST APIs using Python, FastAPI,
                and PostgreSQL with proper CRUD operations and database integrations.
              </li>
              <li>
                Automated CI/CD pipelines using GitHub Actions and Docker to improve
                build reliability and deployment workflows.
              </li>
              <li>
                Developed React-based UI automation and currently building a full
                MFE test suite including component, integration, and E2E tests.
              </li>
            </ul>
          </motion.div>

          {/* Aegiiz Technologies */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-gray-800 rounded-xl p-6 hover:border-gray-600 transition"
          >
            <h3 className="text-2xl font-semibold">
              Web Developer Intern
            </h3>
            <p className="text-gray-400 mb-3">
              Aegiiz Technologies · Coimbatore <span className="text-gray-500">| Nov 2023 – Feb 2024</span>
            </p>
            <ul className="list-disc list-inside text-gray-400 space-y-2 text-sm">
              <li>
                Built a Bus Pass Management System enabling users to apply, renew,
                and manage bus passes online.
              </li>
              <li>
                Designed responsive and user-friendly interfaces using HTML, CSS,
                and JavaScript.
              </li>
            </ul>
          </motion.div>
        </div>
        {/* Area of Interests Section */}
        <section id="interests" className="py-20 px-6 max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-center mb-14"
          >
            Area of Interests
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              'Machine Learning',
              'Generative AI',
              'Backend Development',
              'Computer Vision',
            ].map((interest) => (
              <motion.div
                key={interest}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="border border-gray-800 rounded-xl p-6 text-center text-gray-300 hover:border-gray-600 transition"
              >
                {interest}
              </motion.div>
            ))}
          </div>
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent my-20" />
        </section>
      </section>
      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-6"
        >
          Contact
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-gray-400 mb-10"
        >
          Open to software engineering roles, AI engineer positions, data science opportunities, and potential collaborations. 
          Feel free to reach out.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="flex flex-col sm:flex-row justify-center gap-6"
        >
          <a
            href="mailto:shamg5073@gmail.com"
            className="px-6 py-3 border border-gray-700 rounded-lg hover:border-gray-400 transition"
          >
            Email
          </a>

          <a
            href="https://www.linkedin.com/in/sham-ganesh-k-26b69b204/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-gray-700 rounded-lg hover:border-gray-400 transition"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/sham-arch"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-gray-700 rounded-lg hover:border-gray-400 transition"
          >
            GitHub
          </a>
        </motion.div>
      </section>
    </main>
  );
}
