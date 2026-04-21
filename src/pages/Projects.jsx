import PageWrapper from '../components/PageWrapper';
import ProjectCard from '../components/ProjectCard';

const mockProjects = [
  {
    id: 1,
    title: "Shop By Sport",
    description: "A comprehensive e-commerce website for selling sports products.",
    image: "sbrdila.png",
    tags: ["React", "Tailwind", "Framer Motion"],
    demoUrl: "https://shop-by-sport.vercel.app/",
    githubUrl: "https://github.com/ayoub-ed-darkaoui/shop-by-sport"
  },
  {
    id: 2,
    title: "Social Media App",
    description: "A fully responsive social media application allowing users to share posts, like, comment, and connect with friends.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop",
    tags: ["React", "Firebase", "Zustand", "Tailwind"],
    demoUrl: "#",
    githubUrl: "#"
  },
  {
    id: 3,
    title: "Task Management Tool",
    description: "A drag-and-drop Kanban board for team productivity and task tracking, featuring customizable workflows.",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=800&auto=format&fit=crop",
    tags: ["React", "DnD", "Redux", "Styled Components"],
    demoUrl: "#",
    githubUrl: "#"
  }
];

const Projects = () => {
  const projectsVariants = {
    initial: { opacity: 0, y: 100 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    exit: { opacity: 0, y: -100, transition: { duration: 0.4 } },
  };

  return (
    <PageWrapper variants={projectsVariants} className="min-h-[calc(100vh-5rem)] py-12 md:py-20">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Featured <span className="text-indigo-400">Projects</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            A selection of my recent work. Hover over the cards to see the interactions and click to view the live demos or source code.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </PageWrapper>
  );
};

export default Projects;
