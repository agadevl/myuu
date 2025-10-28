'use client';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      {/* Hero Section */}
      <motion.section initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-20">
        <h1 className="text-5xl font-bold mb-4">Hi, I’m <span className="text-indigo-400">Your Name</span></h1>
        <p className="text-gray-300 max-w-lg mx-auto">
          I’m a Frontend Developer passionate about building modern web experiences using React, Next.js, and Tailwind CSS.
        </p>
      </motion.section>

      {/* Skills Section */}
      <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-20">
        <h2 className="text-3xl font-semibold mb-6">Skills</h2>
        <div className="flex flex-wrap gap-4 justify-center text-sm">
          {['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'TailwindCSS', 'Node.js'].map(skill => (
            <span key={skill} className="px-4 py-2 bg-slate-700 rounded-full">{skill}</span>
          ))}
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mb-20">
        <h2 className="text-3xl font-semibold mb-6">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-slate-700 p-4 rounded-lg hover:scale-105 transition-transform">
              <div className="h-40 bg-slate-600 mb-3 rounded-md" />
              <h3 className="text-lg font-semibold">Project {i}</h3>
              <p className="text-gray-400 text-sm mt-1">Short description of project {i}...</p>
            </div>
          ))}
        </div>
        <a href="/projects" className="mt-8 inline-block px-6 py-3 bg-indigo-500 rounded-lg hover:bg-indigo-600 transition-colors">
          View All Projects →
        </a>
      </motion.section>

      {/* Contact Section */}
      <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mb-20">
        <h2 className="text-3xl font-semibold mb-4">Contact</h2>
        <p className="text-gray-300 mb-4">Let’s build something amazing together!</p>
        <a href="mailto:yourname@email.com" className="px-6 py-3 bg-indigo-500 rounded-lg hover:bg-indigo-600 transition-colors">
          Say Hello 👋
        </a>
      </motion.section>

      {/* Footer */}
      <footer className="text-sm text-gray-500 mt-10">
        © {new Date().getFullYear()} Your Name. Built with Next.js on Vercel.
      </footer>
    </main>
  );
}
