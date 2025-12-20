"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronDown } from "lucide-react"

const skillsData = [
  {
    category: "Languages",
    skills: ["C/C++", "Python", "JavaScript/TypeScript", "VHDL", "ARM Assembly"],
  },
  {
    category: "Embedded & Hardware",
    skills: ["ESP32", "UART/I2C/SPI", "FreeRTOS", "Circuit Design", "Sensor Integration"],
  },
  {
    category: "ML & Data",
    skills: ["TensorFlow", "PyTorch", "scikit-learn", "Random Forest", "Data Pipelines"],
  },
  {
    category: "Frameworks",
    skills: ["Next.js", "React", "Flask", "Node.js", "Tailwind CSS"],
  },
  {
    category: "Developer Tools",
    skills: ["Git", "Docker", "AWS IoT", "Linux", "VS Code"],
  },
]

export function SkillsSection() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const toggleCategory = (category: string) => {
    setExpandedCategory(expandedCategory === category ? null : category)
  }

  return (
    <section id="skills" ref={sectionRef} className="py-24 relative">
      {/* LED section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="grid lg:grid-cols-[200px_1fr] gap-12">
        <div>
          <h2 className="text-sm uppercase tracking-wider text-purple-400 font-medium">Skills</h2>
          <p className="text-sm text-muted-foreground mt-2">Technologies demonstrated in the projects above</p>
        </div>

        <div className="space-y-4">
          {skillsData.map((group, groupIndex) => (
            <div
              key={group.category}
              className={`glass-panel rounded-xl overflow-hidden transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${groupIndex * 100}ms` }}
            >
              {/* Category header - clickable to expand */}
              <button
                onClick={() => toggleCategory(group.category)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-purple-500/5 transition-colors"
              >
                <h3 className="text-lg font-semibold text-purple-300">{group.category}</h3>
                <ChevronDown
                  className={`w-5 h-5 text-purple-400 transition-transform duration-300 ${
                    expandedCategory === group.category ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* LED separator */}
              <div className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

              {/* Skills - always visible, expands for more detail */}
              <div className="p-5">
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className={`px-4 py-2 text-sm rounded-lg border transition-all duration-300 cursor-default
                        ${
                          hoveredSkill === skill
                            ? "bg-purple-500/20 border-purple-500/50 text-foreground shadow-[0_0_15px_rgba(168,85,247,0.3)] scale-105"
                            : "bg-secondary/50 border-purple-500/20 text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Expanded details */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    expandedCategory === group.category ? "max-h-24 opacity-100 mt-4" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-sm text-muted-foreground">
                    {group.category === "Languages" &&
                      "Core programming languages used across embedded systems, ML projects, and web development."}
                    {group.category === "Embedded & Hardware" &&
                      "Hardware interfaces and protocols for IoT and embedded system development."}
                    {group.category === "ML & Data" &&
                      "Machine learning frameworks and data processing tools for intelligent systems."}
                    {group.category === "Frameworks" &&
                      "Modern web and backend frameworks for full-stack application development."}
                    {group.category === "Developer Tools" &&
                      "Essential tools for version control, containerization, and cloud deployment."}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
