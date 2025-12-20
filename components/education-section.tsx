"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, Calendar, BookOpen } from "lucide-react"

const coursework = [
  "Data Structures & Algorithms",
  "Computer Organization",
  "Digital Logic",
  "Circuits I",
  "Discrete Structures",
  "Computational Linear Algebra",
  "Software Engineering",
  "IoT Development",
]

export function EducationSection() {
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

  return (
    <section id="education" ref={sectionRef} className="py-24 relative">
      {/* LED section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="grid lg:grid-cols-[200px_1fr] gap-12">
        <div>
          <h2 className="text-sm uppercase tracking-wider text-purple-400 font-medium">Education</h2>
        </div>

        <div
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Main education card */}
          <div className="glass-panel rounded-xl p-8 relative overflow-hidden group">
            {/* LED border effect */}
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute inset-0 rounded-xl border border-purple-500/50" />
              <div className="absolute -inset-px rounded-xl bg-gradient-to-r from-purple-500/20 via-fuchsia-500/20 to-purple-500/20 blur-sm" />
            </div>

            <div className="relative z-10">
              {/* University header with animated underline */}
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-lg bg-purple-500/20 border border-purple-500/30">
                  <GraduationCap className="w-6 h-6 text-purple-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground relative inline-block">
                    University of Florida
                    {/* Animated LED underline */}
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-purple-500 rounded-full animate-led-pulse" />
                  </h3>
                  <p className="text-lg text-purple-300 mt-2">Bachelor of Science in Computer Engineering</p>
                </div>
              </div>

              {/* Details row */}
              <div className="flex flex-wrap gap-6 mb-8 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-purple-400" />
                  <span>August 2023 - May 2027</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30">
                  <span className="text-purple-300 font-medium">GPA: 3.3 / 4.0</span>
                </div>
              </div>

              {/* Coursework section */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-4 h-4 text-purple-400" />
                  <h4 className="text-sm uppercase tracking-wider text-purple-400 font-medium">Relevant Coursework</h4>
                </div>

                {/* LED separator */}
                <div className="h-px bg-gradient-to-r from-purple-500/30 via-purple-500/50 to-purple-500/30 mb-4" />

                <div className="flex flex-wrap gap-2">
                  {coursework.map((course, index) => (
                    <span
                      key={course}
                      className={`px-3 py-1.5 text-sm rounded-lg bg-secondary/50 border border-purple-500/20 
                        text-muted-foreground hover:text-foreground hover:border-purple-500/50 
                        hover:bg-purple-500/10 transition-all duration-300 cursor-default
                        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                      style={{ transitionDelay: `${index * 50 + 300}ms` }}
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
