"use client"

import { useInView } from "@/hooks/use-intersection-observer"

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section id="about" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 gradient-text">About Me</h2>

        <div className={`glass p-8 rounded-xl ${inView ? "animate-slide-in" : "opacity-0"}`}>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            I'm a Software Developer passionate about AI, full-stack development, and building impactful tech solutions.
            Currently pursuing B.Tech in Computer Science (AI) at BBD University with a strong foundation in DSA, system
            design basics, and scalable web development.
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            I love transforming complex problems into elegant, user-friendly solutions. My journey in tech has been
            driven by curiosity and a desire to create products that make a real difference.
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed">
            When I'm not coding, you'll find me exploring new AI advancements, contributing to open source, or sharing
            knowledge with the community.
          </p>
        </div>
      </div>
    </section>
  )
}
