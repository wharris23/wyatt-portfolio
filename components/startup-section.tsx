"use client"

import { useEffect, useRef, useState } from "react"
import { Rocket, Lock } from "lucide-react"

export function StartupSection() {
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
    <section id="startup" ref={sectionRef} className="py-24 relative">
      {/* LED section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="grid lg:grid-cols-[200px_1fr] gap-12">
        <div>
          <h2 className="text-sm uppercase tracking-wider text-purple-400 font-medium">Startup</h2>
        </div>

        <div
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="glass-panel rounded-xl p-8 relative overflow-hidden group">
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.3),transparent_70%)]" />
            </div>

            <div className="relative z-10 text-center py-8">
              <div className="inline-flex items-center justify-center p-4 rounded-full bg-purple-500/20 border border-purple-500/30 mb-6">
                <Rocket className="w-8 h-8 text-purple-400" />
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-3">Something Big is Coming</h3>

              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                Currently building something exciting in stealth mode. Stay tuned for updates on an innovative project
                at the intersection of hardware and AI.
              </p>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm">
                <Lock className="w-4 h-4" />
                <span>Coming Soon</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
