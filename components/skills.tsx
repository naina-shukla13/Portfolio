"use client"

import { useInView } from "@/hooks/use-intersection-observer"

interface Skill {
  category: string
  items: string[]
}

const skills: Skill[] = [
  {
    category: "Languages",
    items: ["C++", "JavaScript", "Python"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "MongoDB", "Flask"],
  },
  {
    category: "Core CS",
    items: ["DSA", "OS", "DBMS", "OOP"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git", "Firebase", "AWS", "Vercel"],
  },
  {
    category: "Soft Skills",
    items: ["Communication", "Teamwork", "Problem Solving", "Leadership"],
  },
]

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section id="skills" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 gradient-text">Skills</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skillGroup, index) => (
            <div
              key={skillGroup.category}
              className={`glass p-6 rounded-xl ${inView ? "animate-slide-in" : "opacity-0"}`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <h3 className="text-lg font-bold text-primary mb-4">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 text-foreground text-sm rounded-lg hover:from-primary/40 hover:to-secondary/40 transition-all duration-300 cursor-default"
                  >
                    {skill}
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
