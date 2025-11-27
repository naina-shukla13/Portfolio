"use client"

import { useInView } from "@/hooks/use-intersection-observer"

interface ExperienceItem {
  title: string
  company: string
  period: string
  description: string[]
  technologies: string[]
}

const experiences: ExperienceItem[] = [
  {
    title: "Software Development Engineer Intern",
    company: "Bluestock Fintech",
    period: "Mar 2025 – May 2025",
    description: [
      "Developed and optimized web features for a fintech platform",
      "Assisted in database design & query optimization",
      "Created reusable front-end components for smoother UX",
    ],
    technologies: ["React", "Node.js", "MongoDB", "Express"],
  },
]

export default function Experience() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section id="experience" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 gradient-text">Experience</h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`glass p-8 rounded-xl border-l-4 border-primary transition-all duration-500 hover:border-accent ${
                inView ? "animate-slide-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-primary">{exp.title}</h3>
                  <p className="text-secondary">{exp.company}</p>
                </div>
                <span className="text-muted-foreground text-sm mt-2 sm:mt-0">{exp.period}</span>
              </div>

              <ul className="space-y-2 mb-4">
                {exp.description.map((desc, i) => (
                  <li key={i} className="text-muted-foreground flex items-start gap-3">
                    <span className="text-primary mt-1">→</span>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
