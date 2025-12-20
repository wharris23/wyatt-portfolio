"use client"

import { useEffect, useRef, useState } from "react"

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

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
    <section id="about" className="py-24 relative" ref={sectionRef}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="grid lg:grid-cols-[200px_1fr] gap-12">
        <div>
          <h2 className="text-sm uppercase tracking-wider text-purple-400 font-medium">About</h2>
        </div>
        <div
          className={`max-w-3xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="glass-panel rounded-xl p-8 led-border">
            <p className="text-lg leading-relaxed text-foreground mb-6">
              I'm a junior Computer Engineering student at the{" "}
              <span className="text-purple-300 font-medium">University of Florida</span> with a focus on systems-level
              engineering. My interests span embedded software, machine learning, robotics, XR technologies, and chip
              design.
            </p>
            <p className="text-lg leading-relaxed text-foreground mb-6">
              My experience ranges from low-level embedded firmware development to full-stack application design and
              machine learning research. I've brought up hardware systems from scratch, debugged complex firmware issues
              over UART and I2C, and optimized ML models for production deployment.
            </p>
            <p className="text-lg leading-relaxed text-foreground">
              I approach engineering with a hands-on, systems-first mindset—understanding performance trade-offs,
              hardware constraints, and the full integration picture from sensors to cloud infrastructure.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
