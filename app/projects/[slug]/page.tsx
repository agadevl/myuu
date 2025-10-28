import { notFound } from 'next/navigation';

const projects = [
  { slug: 'nextjs-portfolio', title: 'Next.js Portfolio Website', description: 'A modern personal portfolio built with Next.js and Tailwind CSS.', content: 'This project showcases a clean and minimalistic personal portfolio built with Next.js 14 and Tailwind CSS. It includes sections for skills, projects, and contact, all optimized for Vercel deployment.' },
  { slug: 'weather-app', title: 'Weather App', description: 'A responsive weather app using OpenWeather API.', content: 'The Weather App fetches live weather data using the OpenWeatherMap API. It includes responsive design, dark mode, and real-time location updates.' },
  { slug: 'chatbot-ai', title: 'AI Chatbot', description: 'An intelligent chatbot powered by GPT API.', content: 'A conversational chatbot built with OpenAI GPT API. It supports context retention, multiple chat modes, and a clean UI using Tailwind CSS.' },
];

export async function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find(p => p.slug === params.slug);
  if (!project) return notFound();

  return (
    <main className="min-h-screen px-6 py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-indigo-400">{project.title}</h1>
        <p className="text-gray-300 mb-8">{project.description}</p>
        <
