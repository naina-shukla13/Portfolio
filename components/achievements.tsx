"use client"

import type React from "react"

import { useInView } from "@/hooks/use-intersection-observer"
import { Trophy, Award, Code, FileText } from "lucide-react"

interface Achievement {
  icon: React.ReactNode
  title: string
  description: string
  highlight?: boolean
}

const achievements: Achievement[] = [
  {
    icon: <Trophy size={32} />,
    title: "1st Rank - Kalpathon",
    description: "Won 1st place at Kalpathon hackathon with Scheme Seeker project",
    highlight: true,
  },
  {
    icon: <Award size={32} />,
    title: "TechXplore Presentation",
    description: "Presented Smart Traffic Management System at TechXplore conference",
  },
  {
    icon: <Code size={32} />,
    title: "350+ LeetCode Problems",
    description: "Solved 350+ problems on LeetCode demonstrating strong DSA fundamentals",
  },
  {
    icon: <FileText size={32} />,
    title: "AWS Training Certificate",
    description: "Completed AWS training and earned professional certification",
  },
]

export default function Achievements() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 gradient-text text-center">Achievements</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`glass p-6 rounded-xl text-center group hover:border-primary transition-all duration-300 ${
                achievement.highlight ? "lg:col-span-1 sm:col-span-2 border-primary/50" : ""
              } ${inView ? "animate-slide-in" : "opacity-0"}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-primary mb-4 flex justify-center group-hover:text-accent transition-colors duration-300">
                {achievement.icon}
              </div>
              <h3 className="font-bold text-lg mb-2">{achievement.title}</h3>
              <p className="text-sm text-muted-foreground">{achievement.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
