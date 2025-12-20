"use client"

import { useState, useEffect } from "react"

export function InteractiveBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      <div 
        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[100px] transition-transform duration-700 ease-out"
        style={{ 
          transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
        }}
      />
      <div 
        className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-fuchsia-600/15 rounded-full blur-[100px] transition-transform duration-1000 ease-out"
        style={{ 
          transform: `translate(${-mousePos.x * 1.5}px, ${-mousePos.y * 1.5}px)`,
        }}
      />
      <div 
        className="absolute top-1/2 right-1/3 w-[300px] h-[300px] bg-violet-500/10 rounded-full blur-[100px] transition-transform duration-500 ease-out"
        style={{ 
          transform: `translate(${mousePos.x * 2}px, ${-mousePos.y * 2}px)`,
        }}
      />
    </div>
  )
}
