import Link from 'next/link';

const projects = [
  { slug: 'nextjs-portfolio', title: 'Next.js Portfolio Website', description: 'A modern personal portfolio built with Next.js and Tailwind CSS.' },
  { slug: 'weather-app', title: 'Weather App', description: 'A responsive weather app using OpenWeather API.' },
  { slug: 'chatbot-ai', title: 'AI Chatbot', description: 'An intelligent chatbot powered by GPT API.' },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen px-6 py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <h1 className="text-4xl font-bold mb-10 text-center">My Projects</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map(project => (
          <Link href={`/projects/${project.slug}`} key={project.slug} className="bg-slate-700 p-6 rounded-lg hover:scale-105 transition-transform">
            <h2 className="text-2xl font-semibold mb-2 text-indigo-400">{project.title}</h2>
            <p className="text-gray-300 text-sm">{project.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
