"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp, ExternalLink, Github } from "lucide-react"

interface ProjectCardProps {
  project: {
    title: string
    description: string
    problem: string
    approach: string
    stack: string[]
    outcomes: string[]
    period: string
  }
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <Card
      className={`glass-panel border-purple-500/20 hover:border-purple-400/50 transition-all duration-300 ${expanded ? "led-border" : ""}`}
    >
      <CardHeader>
        <CardTitle className="text-2xl bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
          {project.title}
        </CardTitle>
        <p className="text-sm text-purple-400/80 font-medium mb-1">{project.period}</p>
        <CardDescription className="text-base text-muted-foreground">{project.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full border border-purple-500/30 hover:bg-purple-500/30 hover:border-purple-400/50 transition-all cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>

        {expanded && (
          <div className="space-y-6 mt-6 pt-6 border-t border-purple-500/20">
            <div>
              <h4 className="text-sm font-semibold mb-2 text-purple-300">Problem</h4>
              <p className="text-muted-foreground leading-relaxed">{project.problem}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-2 text-purple-300">Technical Approach</h4>
              <p className="text-muted-foreground leading-relaxed">{project.approach}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-2 text-purple-300">Key Outcomes</h4>
              <ul className="space-y-2">
                {project.outcomes.map((outcome, index) => (
                  <li key={index} className="text-muted-foreground leading-relaxed flex items-start">
                    <span className="text-fuchsia-400 mr-2">→</span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                size="sm"
                className="border-purple-500/50 hover:bg-purple-500/10 bg-transparent"
              >
                <Github className="mr-2 h-4 w-4" />
                View Code
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-purple-500/50 hover:bg-purple-500/10 bg-transparent"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Live Demo
              </Button>
            </div>
          </div>
        )}

        <Button
          variant="ghost"
          onClick={() => setExpanded(!expanded)}
          className="mt-4 w-full group hover:bg-purple-500/10"
        >
          {expanded ? (
            <>
              Show Less
              <ChevronUp className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-1" />
            </>
          ) : (
            <>
              Show More
              <ChevronDown className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-1" />
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
