import SectionHeader from '@/components/ui/SectionHeader';
import ProjectCard from '@/components/ui/ProjectCard';
import dbConnect from '@/lib/db';
import Project, { IProject } from '@/models/Project';
import Scene from '@/components/canvas/Scene';
import HologramGrid from '@/components/canvas/HologramGrid';

// Dummy data for fallback
const dummyProjects = [
  {
    title: "Neural Vision Interface",
    description: "A computer vision dashboard that processes real-time video feeds to detect objects and anomalies using YOLOv8 and React.",
    technologies: ["Python", "React", "OpenCV", "WebSocket"],
    demoUrl: "#",
    repoUrl: "#",
    image: "/projects/vision.jpg"
  },
  {
    title: "Quantum Finance Analyzer",
    description: "AI-powered financial forecasting tool utilizing LSTM networks to predict market trends with high accuracy.",
    technologies: ["TensorFlow", "FastAPI", "Next.js", "Redis"],
    demoUrl: "#",
    repoUrl: "#",
    image: "/projects/finance.jpg"
  },
  {
    title: "Cyberpunk 3D Portfolio",
    description: "The very site you are looking at. A high-performance 3D portfolio built with Next.js, Three.js, and Tailwind CSS.",
    technologies: ["Next.js", "Three.js", "Tailwind", "Framer Motion"],
    demoUrl: "#",
    repoUrl: "#",
    image: "/projects/portfolio.jpg"
  }
];

async function getProjects() {
  try {
    await dbConnect();
    const projects = await Project.find({}).sort({ createdAt: -1 });
    // Return dummy data if no projects found (for demo purposes)
    if (projects.length === 0) return dummyProjects;
    return JSON.parse(JSON.stringify(projects));
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    return dummyProjects;
  }
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 3D Background Layer */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <Scene className="w-full h-full">
          <ambientLight intensity={0.5} />
          <HologramGrid />
        </Scene>
      </div>

      <div className="container mx-auto px-6 py-24 relative z-10">
        <SectionHeader 
          title="PROJECTS" 
          subtitle="DEPLOYED INTELLIGENCE" 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project: any, index: number) => (
            <ProjectCard
              key={index}
              index={index}
              title={project.title}
              description={project.description}
              tags={project.technologies || []}
              demoUrl={project.demoUrl}
              repoUrl={project.repoUrl}
              image={project.image}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
