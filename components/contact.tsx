"use client"

import type React from "react"

import { useState } from "react"
import { useInView } from "@/hooks/use-intersection-observer"
import { Mail, Phone, Github, Linkedin } from "lucide-react"

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setEmail("")
      setMessage("")
    }, 3000)
  }

  return (
    <section id="contact" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 gradient-text text-center">Get In Touch</h2>

        <div className={`glass p-8 rounded-xl ${inView ? "animate-slide-in" : "opacity-0"}`}>
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-primary mb-6">Contact Information</h3>

              <a
                href="mailto:shuklanaina1111@gmail.com"
                className="flex items-center gap-4 p-4 rounded-lg hover:bg-card/50 transition-colors duration-300"
              >
                <Mail className="text-secondary flex-shrink-0" size={24} />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">shuklanaina1111@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:8467026782"
                className="flex items-center gap-4 p-4 rounded-lg hover:bg-card/50 transition-colors duration-300"
              >
                <Phone className="text-secondary flex-shrink-0" size={24} />
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium">+91 8467026782</p>
                </div>
              </a>

              <div className="flex gap-4 pt-4">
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
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 resize-none"
                    placeholder="Your message here..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:opacity-90 transition-all duration-300 font-medium"
                >
                  {submitted ? "✓ Message Sent!" : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
