"use client"

import { useEffect, useState } from "react"
import { ChevronDown, Github, Linkedin, Mail } from "lucide-react"

export default function Hero() {
  const [wave, setWave] = useState(false)

  useEffect(() => {
    setWave(true)
  }, [])

  const handleResumeDownload = () => {
    // Create a simple resume download
    const link = document.createElement("a")
    link.href = "/resume.pdf"
    link.download = "Naina_Shukla_Resume.pdf"
    link.click()
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient orbs */}
      <div className="absolute top-20 -left-40 w-80 h-80 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-40 -right-40 w-80 h-80 bg-secondary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-80 h-80 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl sm:text-7xl font-bold mb-6 gradient-text animate-slide-in">Naina Shukla</h1>

        <p
          className="text-xl sm:text-2xl text-muted-foreground mb-2 animate-slide-in"
          style={{ animationDelay: "0.1s" }}
        >
          Software Developer | AI & Web Enthusiast
        </p>

        <p
          className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-in"
          style={{ animationDelay: "0.2s" }}
        >
          B.Tech CSE (AI) | Building impactful tech solutions with React, Node.js, and AI
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-10 animate-slide-in" style={{ animationDelay: "0.3s" }}>
          <button
            onClick={handleResumeDownload}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 font-medium"
          >
            View Resume
          </button>
          <a
            href="#contact"
            className="px-8 py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-all duration-300 font-medium"
          >
            Contact Me
          </a>
        </div>

        <div className="flex gap-6 justify-center mb-16 animate-slide-in" style={{ animationDelay: "0.4s" }}>
          <a
            href="https://github.com/naina-shukla13"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 glass rounded-lg hover:bg-primary/20 transition-all duration-300"
          >
            <Github size={24} />
          </a>
          <a
            href="https://linkedin.com/in/nainashukla13"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 glass rounded-lg hover:bg-secondary/20 transition-all duration-300"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="mailto:shuklanaina1111@gmail.com"
            className="p-3 glass rounded-lg hover:bg-accent/20 transition-all duration-300"
          >
            <Mail size={24} />
          </a>
        </div>

        <a href="#about" className="inline-block animate-bounce">
          <ChevronDown size={32} className="text-primary" />
        </a>
      </div>
    </section>
  )
}
