import dynamic from "next/dynamic";
import Image from "next/image";
import profile from "@/../data/profile.json";
import '@/styles/custom.css'

const UniverseCanvas = dynamic(
  () => import("@/components/UniverseCanvas"),
);

export default function Home() {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen bg-black p-8 overflow-hidden">
      <UniverseCanvas />
      <div className="absolute inset-0 bg-black/70 z-5 pointer-events-none" />
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-5xl font-bold mb-6 text-blue-400 drop-shadow-lg">
          Hi, I am {profile.name}
        </h1>
        <p className="text-lg text-gray-300 max-w-xl text-center mb-8">
          {profile.bio}
        </p>
        <div className="flex gap-6 mb-8">
          <a href={profile.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="text-gray-300 hover:text-blue-400 transition" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.477 2 2 6.484 2 12.012c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.013-1.703-2.782.605-3.37-1.342-3.37-1.342-.454-1.154-1.11-1.461-1.11-1.461-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.091-.647.35-1.088.636-1.339-2.221-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.254-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.747-1.025 2.747-1.025.546 1.378.202 2.396.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.847-2.337 4.695-4.566 4.944.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.579.688.481C19.138 20.19 22 16.436 22 12.012 22 6.484 17.523 2 12 2z" fill="currentColor"/>
            </svg>
          </a>
          <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="text-gray-300 hover:text-blue-400 transition" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.268h-3v-5.604c0-1.337-.026-3.063-1.868-3.063-1.868 0-2.156 1.459-2.156 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.381-1.563 2.841-1.563 3.039 0 3.601 2.001 3.601 4.601v5.595z" fill="currentColor"/>
            </svg>
          </a>
        </div>
        <div className="flex gap-4">
          <a
            href="/projects"
            className="bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700 transition"
          >
            View Projects
          </a>
          <a
            href="/contact"
            className="bg-gray-800 text-blue-400 px-6 py-2 rounded shadow hover:bg-gray-700 transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </main>
  );
}
