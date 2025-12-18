import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with React, Node.js, and PostgreSQL. Features include user authentication, payment processing, and admin dashboard.",
      image: "🛒",
      tags: ["React", "Node.js", "PostgreSQL", "Stripe", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
      category: "Web Development"
    },
    {
      title: "Data Analytics Dashboard",
      description: "Interactive dashboard for visualizing sales and customer data. Built with Python, Streamlit, and integrated with multiple data sources.",
      image: "📈",
      tags: ["Python", "Streamlit", "Pandas", "Plotly", "SQL"],
      liveUrl: "#",
      githubUrl: "#",
      category: "Data Analysis"
    },
    {
      title: "Mobile Banking App UI",
      description: "Complete UI/UX design for a mobile banking application. Focused on accessibility, security, and seamless user experience.",
      image: "📱",
      tags: ["Figma", "UI Design", "UX Research", "Prototyping"],
      liveUrl: "#",
      githubUrl: "#",
      category: "UI/UX Design"
    },
    {
      title: "Task Management System",
      description: "Collaborative task management tool with real-time updates, file sharing, and team communication features.",
      image: "✅",
      tags: ["Vue.js", "Firebase", "Socket.io", "PWA"],
      liveUrl: "#",
      githubUrl: "#",
      category: "Web Development"
    },
    {
      title: "Customer Behavior Analysis",
      description: "Machine learning project analyzing customer behavior patterns to predict churn and optimize marketing strategies.",
      image: "🔍",
      tags: ["Python", "Scikit-learn", "Jupyter", "Tableau"],
      liveUrl: "#",
      githubUrl: "#",
      category: "Data Analysis"
    },
    {
      title: "Design System Library",
      description: "Comprehensive design system and component library for consistent UI across multiple products and platforms.",
      image: "🎨",
      tags: ["Design System", "Storybook", "React", "TypeScript"],
      liveUrl: "#",
      githubUrl: "#",
      category: "UI/UX Design"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">
            Featured Projects
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="group overflow-hidden bg-card-gradient shadow-soft border-0 hover:shadow-large transition-all duration-300 hover:-translate-y-2"
              >
                <div className="p-8">
                  <div className="w-16 h-16 rounded-lg bg-skill-gradient mb-6 flex items-center justify-center text-3xl">
                    {project.image}
                  </div>
                  
                  <div className="mb-4">
                    <Badge 
                      variant="secondary" 
                      className="mb-3 bg-primary/10 text-primary hover:bg-primary/20"
                    >
                      {project.category}
                    </Badge>
                    <h3 className="text-xl font-bold text-card-foreground mb-3">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge 
                        key={tagIndex}
                        variant="outline"
                        className="text-xs border-border/50"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-3">
                    <Button 
                      size="sm" 
                      className="flex-1"
                      asChild
                    >
                      <a href={project.liveUrl}>
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      asChild
                    >
                      <a href={project.githubUrl}>
                        <Github className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;