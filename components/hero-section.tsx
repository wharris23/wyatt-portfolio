"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, FileText, Linkedin, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section id="hero" className="min-h-[90vh] flex items-center py-20 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-led-pulse" />

      <div className="w-full">
        <div className="glass-panel-strong rounded-2xl p-8 lg:p-12 led-border">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 text-sm text-purple-300">
              <Sparkles className="h-4 w-4 animate-glow-pulse" />
              <span>Open to Summer 2026 Internships</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight text-balance bg-gradient-to-r from-white via-purple-200 to-fuchsia-200 bg-clip-text text-transparent">
              Wyatt Harris
            </h1>
            <p className="text-xl lg:text-2xl text-purple-200/80 mb-6 leading-relaxed text-balance">
              Junior Computer Engineering Student
            </p>
            <p className="text-lg text-muted-foreground mb-12 max-w-3xl leading-relaxed">
              Building hardware-software systems from silicon to application. Experienced in embedded firmware, machine
              learning research, and full-stack development. Interested in{" "}
              <span className="text-purple-300">embedded systems</span>,{" "}
              <span className="text-fuchsia-300">robotics</span>, <span className="text-violet-300">XR</span>, and{" "}
              <span className="text-purple-300">chip design</span>.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="group bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 border-0 shadow-lg shadow-purple-500/25"
                asChild
              >
                <a href="/Wyatt_Harris_Resume.pdf" target="_blank" rel="noopener noreferrer">
                  View Resume
                  <FileText className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-purple-500/50 hover:bg-purple-500/10 hover:border-purple-400/70 bg-transparent"
                onClick={() => {
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                View Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-purple-500/50 hover:bg-purple-500/10 hover:border-purple-400/70 bg-transparent"
                asChild
              >
                <a href="https://www.linkedin.com/in/wyatt-harris-2123swe" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                  <Linkedin className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
