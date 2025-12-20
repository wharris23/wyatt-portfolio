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
    period: "Aug 2024 - Dec 2024",
    outcomes: [
      "Successfully classified 4 waste categories with 85% accuracy",
      "Reduced system latency to under 2 seconds per classification",
      "Implemented secure cloud communication with TLS encryption",
      "Debugged complex timing issues in interrupt-driven firmware",
    ],
  },
  {
    title: "AI Resume Analysis Website",
    description: "An intelligent platform for real-time resume optimization and feedback using advanced LLM integration.",
    problem: "Job seekers often struggle to align their resumes with specific job descriptions effectively.",
    approach: "Developed a full-stack application that parses PDF resumes and compares them against job requirements using NLP techniques. Implemented a responsive dashboard for visual feedback.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI API", "PDF.js"],
    period: "Jan 2025 - Present",
    outcomes: [
      "Implemented automated keyword extraction and matching",
      "Designed a premium dark-themed UI for better user engagement",
      "Optimized PDF parsing logic for high accuracy",
      "Integrated real-time feedback loops using streaming LLM responses",
    ],
  },
  {
    title: "ML Algorithm Comparison Research",
    description: "Comparative study of various machine learning models for predictive analytics in embedded environments.",
    problem: "Selecting the optimal ML model for resource-constrained hardware is often a trial-and-error process.",
    approach: "Benchmarked multiple algorithms including Random Forests, SVMs, and Neural Networks on accuracy and latency. Optimized models for deployment on low-power microcontrollers.",
    stack: ["Python", "PyTorch", "Scikit-Learn", "TinyML", "NumPy", "Matplotlib"],
    period: "Oct 2024 - Dec 2024",
    outcomes: [
      "Achieved 92% accuracy on benchmark datasets while maintaining low latency",
      "Reduced model memory footprint by 40% through quantization",
      "Developed a custom testing framework for embedded ML performance",
      "Documented trade-offs between model complexity and power consumption",
    ],
  },
  {
    title: "Prompt Engineering Website",
    description: "A collaborative workspace for designing, testing, and optimizing LLM prompts for production use.",
    problem: "Scaling prompt management across teams often leads to versioning issues and inconsistent outputs.",
    approach: "Built a centralized hub for prompt version control and collaborative experimentation. Integrated multi-model testing for simultaneous output comparison.",
    stack: ["React", "FastAPI", "PostgreSQL", "OpenAI/Claude API", "Redux"],
    period: "Sep 2024 - Nov 2024",
    outcomes: [
      "Increased prompt iteration speed by 50% for development teams",
      "Implemented a structured template system for reusable prompt components",
      "Added support for batch testing across dozens of model variants",
      "Integrated analytics for tracking prompt performance over time",
    ],
  },
  {
    title: "Artist Marketplace",
    description: "A hybrid platform blending discovery and commerce for independent digital and physical artists.",
    problem: "Current platforms often separate the 'discovery' (Pinterest) and 'buying' (Etsy) experiences.",
    approach: "Engineered a seamless user experience that combines high-fidelity visual discovery with a robust e-commerce backend. Focused on aesthetics and creator growth.",
    stack: ["Next.js", "Stripe API", "Supabase", "Tailwind CSS", "Framer Motion"],
    period: "Feb 2025 - Present",
    outcomes: [
      "Built a highly interactive gallery with smooth animations",
      "Implemented secure marketplace transactions via Stripe",
      "Designed a custom artist dashboard for collection management",
      "Leveraged real-time database updates for live auction features",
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
