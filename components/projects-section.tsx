import { ProjectCard } from "@/components/project-card"

const projects = [
  {
    title: "Auto Sorting Trash Bin",
    description:
      "Embedded system for automated waste classification and sorting using computer vision and mechanical actuation.",
    problem: "Manual waste sorting is time-consuming and error-prone, leading to contamination in recycling streams.",
    approach:
      "Built an ESP32-based embedded system with integrated camera module and multiple sensors. Implemented firmware in C/C++ with UART/I2C communication protocols. Connected to AWS IoT Core using MQTT over TLS for remote monitoring and data collection.",
    stack: ["ESP32", "C/C++", "UART/I2C", "AWS IoT Core", "MQTT/TLS", "Computer Vision"],
    outcomes: [
      "Successfully classified 4 waste categories with 85% accuracy",
      "Reduced system latency to under 2 seconds per classification",
      "Implemented secure cloud communication with TLS encryption",
      "Debugged complex timing issues in interrupt-driven firmware",
    ],
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="grid lg:grid-cols-[200px_1fr] gap-12">
        <div>
          <h2 className="text-sm uppercase tracking-wider text-purple-400 font-medium">Projects</h2>
        </div>
        <div className="space-y-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
