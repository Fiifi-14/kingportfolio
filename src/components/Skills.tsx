import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming & Development",
      icon: "⚡",
      color: "primary",
      skills: [
        "JavaScript", "TypeScript", "Python", "React", "Node.js", 
        "Next.js", "Vue.js", "Express", "FastAPI", "PostgreSQL", 
        "MongoDB", "Docker", "AWS", "Git"
      ]
    },
    {
      title: "UI/UX Design",
      icon: "🎨",
      color: "accent",
      skills: [
        "Figma", "Adobe XD", "Sketch", "Photoshop", "Illustrator",
        "Prototyping", "User Research", "Wireframing", "Design Systems",
        "Responsive Design", "Accessibility", "Usability Testing"
      ]
    },
    {
      title: "Data Analysis",
      icon: "📊",
      color: "primary",
      skills: [
        "Python", "R", "SQL", "Pandas", "NumPy", "Matplotlib",
        "Seaborn", "Tableau", "Power BI", "Excel", "Statistical Analysis",
        "Machine Learning", "Data Visualization"
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">
            Skills & Expertise
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <Card 
                key={index} 
                className="p-8 bg-card-gradient shadow-medium border-0 hover:shadow-large transition-all duration-300 hover:-translate-y-2"
              >
                <div className="text-center mb-8">
                  <div className="w-16 h-16 rounded-full bg-skill-gradient mx-auto mb-4 flex items-center justify-center text-3xl">
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-card-foreground mb-2">
                    {category.title}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex}
                      variant="secondary"
                      className="bg-secondary/50 hover:bg-secondary text-secondary-foreground transition-colors duration-200"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;