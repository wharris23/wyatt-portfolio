"use client"

import { useState } from "react"
import { GraduationCap, FlaskConical, Cpu, Rocket, Award, ChevronDown } from "lucide-react"

const timelineEvents = [
  {
    year: "2025",
    title: "Startup Project",
    subtitle: "Founder",
    icon: Rocket,
    description:
      "Building a startup focused on systems-level engineering challenges. Applying hardware-software integration expertise to solve real-world problems.",
    highlights: ["Coming Soon"],
    current: true,
  },
  {
    year: "2024",
    title: "Auto Sorting Trash Bin",
    subtitle: "Lead Engineer",
    icon: Cpu,
    description:
      "Designed and built an ESP32-based embedded system for automated waste classification using computer vision and mechanical actuation.",
    highlights: ["85% accuracy", "AWS IoT Core", "Real-time classification"],
  },
  {
    year: "2023–Present",
    title: "Undergraduate Researcher",
    subtitle: "University of Florida",
    icon: FlaskConical,
    description:
      "Developed Random Forest classifier for automated resume analysis. Built full-stack platform with Next.js frontend and Flask backend.",
    highlights: ["71% accuracy", "ROC-AUC 0.77", "Peer-reviewed publication"],
  },
  {
    year: "2023–Present",
    title: "B.S. Computer Engineering",
    subtitle: "University of Florida",
    icon: GraduationCap,
    description: "Pursuing degree with focus on embedded systems, machine learning, and hardware design.",
    highlights: ["Dean's List", "Engineering Honors"],
  },
  {
    year: "2022",
    title: "Eagle Scout",
    subtitle: "Boy Scouts of America",
    icon: Award,
    description: "Achieved Eagle Scout rank, demonstrating leadership, project management, and community service.",
    highlights: ["Leadership", "Project Management"],
  },
]

export function TimelineSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  return (
    <section id="timeline" className="py-24 relative">
      {/* LED section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="grid lg:grid-cols-[200px_1fr] gap-12">
        <div>
          <h2 className="text-sm uppercase tracking-wider text-purple-400 font-medium">Experience</h2>
        </div>

        <div className="relative">
          {/* Glowing vertical timeline line */}
          <div className="absolute left-[11px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-fuchsia-500 to-purple-500 rounded-full animate-led-pulse" />

          <div className="space-y-8">
            {timelineEvents.map((event, index) => {
              const Icon = event.icon
              const isExpanded = expandedIndex === index

              return (
                <div key={index} className="relative pl-10 group">
                  {/* Timeline node */}
                  <div
                    className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center timeline-node cursor-pointer
                      ${
                        event.current
                          ? "bg-gradient-to-r from-purple-500 to-fuchsia-500 animate-led-pulse"
                          : "bg-secondary border-2 border-purple-500/50 hover:border-purple-400"
                      }`}
                    onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  >
                    <Icon className="h-3 w-3 text-white" />
                  </div>

                  {/* Event card */}
                  <div
                    className={`glass-panel rounded-xl p-6 cursor-pointer transition-all duration-300 hover:border-purple-400/50 ${
                      isExpanded ? "led-border" : ""
                    }`}
                    onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm text-purple-400 font-medium">{event.year}</span>
                        <h3 className="text-xl font-semibold text-foreground mt-1">{event.title}</h3>
                        <p className="text-muted-foreground">{event.subtitle}</p>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 text-purple-400 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                      />
                    </div>

                    {/* Expanded content */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ${isExpanded ? "max-h-96 mt-4 pt-4 border-t border-purple-500/20" : "max-h-0"}`}
                    >
                      <p className="text-muted-foreground leading-relaxed mb-4">{event.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {event.highlights.map((highlight, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 text-sm rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
