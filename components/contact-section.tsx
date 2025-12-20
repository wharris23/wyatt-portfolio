"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Linkedin, Github, FileText, Send, Sparkles } from "lucide-react"

export function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formState)
  }

  return (
    <section id="contact" className="py-24 relative">
      {/* LED section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="grid lg:grid-cols-[200px_1fr] gap-12">
        <div>
          <h2 className="text-sm uppercase tracking-wider text-purple-400 font-medium">Contact</h2>
        </div>

        <div className="max-w-3xl">
          {/* Glass panel with LED border */}
          <div className="glass-panel-strong rounded-2xl p-8 lg:p-12 led-border">
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="h-6 w-6 text-purple-400 animate-glow-pulse" />
              <h3 className="text-3xl font-bold text-balance bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                Let's Build Something Together
              </h3>
            </div>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              I'm actively seeking summer 2025 internships in embedded systems, robotics, hardware, and chip design.
              Open to discussing research opportunities and technical projects.
            </p>

            {/* Contact form */}
            <form onSubmit={handleSubmit} className="space-y-6 mb-8">
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  placeholder="Your Name"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="bg-secondary/50 border-purple-500/30 focus:border-purple-400 placeholder:text-muted-foreground"
                />
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="bg-secondary/50 border-purple-500/30 focus:border-purple-400 placeholder:text-muted-foreground"
                />
              </div>
              <Textarea
                placeholder="Your Message"
                rows={4}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="bg-secondary/50 border-purple-500/30 focus:border-purple-400 placeholder:text-muted-foreground resize-none"
              />
              <Button
                type="submit"
                size="lg"
                className="w-full md:w-auto bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 border-0 shadow-lg shadow-purple-500/25"
              >
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </Button>
            </form>

            {/* Social links */}
            <div className="pt-8 border-t border-purple-500/20">
              <p className="text-sm text-muted-foreground mb-4">Or connect with me directly:</p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-purple-500/50 hover:bg-purple-500/10 hover:border-purple-400/70 bg-transparent"
                  asChild
                >
                  <a href="mailto:wyatt.harris@example.com">
                    <Mail className="mr-2 h-4 w-4" />
                    Email Me
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-purple-500/50 hover:bg-purple-500/10 hover:border-purple-400/70 bg-transparent"
                  asChild
                >
                  <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="mr-2 h-4 w-4" />
                    LinkedIn
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-purple-500/50 hover:bg-purple-500/10 hover:border-purple-400/70 bg-transparent"
                  asChild
                >
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-purple-500/50 hover:bg-purple-500/10 hover:border-purple-400/70 bg-transparent"
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Resume
                </Button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 text-center text-sm text-muted-foreground">
            <p>© 2025 Wyatt Harris. Built with Next.js and deployed on Vercel.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
