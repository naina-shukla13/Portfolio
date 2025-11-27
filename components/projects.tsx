"use client"

import { useState } from "react"
import { useInView } from "@/hooks/use-intersection-observer"
import { Github } from "lucide-react"

interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  technologies: string[]
  image: string
  github?: string
  live?: string
}

const projects: Project[] = [
  {
    id: "1",
    title: "NirogCare",
    description: "AI Health Monitoring Platform",
    longDescription:
      "An AI-driven symptom analyzer that provides personalized health insights using Hugging Face models with real-time dashboards and Firebase authentication.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "TensorFlow", "Firebase"],
    image: "/healthcare-dashboard.jpg",
    github: "https://github.com/naina-shukla13",
  },
  {
    id: "2",
    title: "Scheme Seeker",
    description: "Hackathon Winning Project",
    longDescription:
      "MERN app matching citizens to government schemes with multilingual support. Won 1st place at Kalpathon with innovative approach to scheme discovery.",
    technologies: ["MERN", "Tailwind CSS", "Multilingual NLP"],
    image: "/government-schemes-app.jpg",
    github: "https://github.com/naina-shukla13",
  },
  {
    id: "3",
    title: "CODE001",
    description: "Real-time NLP Chatbot",
    longDescription:
      "An advanced chatbot with entity recognition and modular APIs, built with Flask and featuring REST endpoints for seamless integration.",
    technologies: ["Python", "Flask", "NLP", "REST APIs"],
    image: "/ai-chatbot-interface.png",
    github: "https://github.com/naina-shukla13",
  },
]

export default function Projects() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })
  const [selectedProject, setSelectedProject] = useState<string | null>(null)

  return (
    <section id="projects" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 gradient-text">Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`glass rounded-xl overflow-hidden group cursor-pointer transition-all duration-300 hover:border-primary ${
                inView ? "animate-slide-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
            >
              <div className="relative h-40 bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-3">{project.description}</p>

                {selectedProject === project.id && (
                  <div className="mb-4 pt-4 border-t border-border animate-slide-in">
                    <p className="text-sm text-muted-foreground mb-4">{project.longDescription}</p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-secondary/20 text-secondary text-xs rounded">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors duration-300"
                    >
                      <Github size={16} /> Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
