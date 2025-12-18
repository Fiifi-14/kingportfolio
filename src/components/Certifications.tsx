import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, ExternalLink } from "lucide-react";

const Certifications = () => {
  const certifications = [
    {
      title: "Data Analysis",
      issuer: "Udemy",
      date: "2025",
      description: "Comprehensive certification covering data analysis techniques, tools, and methodologies for extracting insights from datasets.",
      skills: ["Data Analysis", "Python", "Excel", "Data Visualization", "Statistical Analysis"]
    }
  ];

  return (
    <section id="certifications" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">
            Certifications
          </h2>
          
          <div className="grid gap-6">
            {certifications.map((cert, index) => (
              <Card 
                key={index}
                className="p-8 bg-card-gradient shadow-medium border-0 hover:shadow-large transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-full bg-skill-gradient flex items-center justify-center flex-shrink-0">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-card-foreground mb-1">
                          {cert.title}
                        </h3>
                        <p className="text-primary font-semibold">{cert.issuer}</p>
                      </div>
                      <Badge 
                        variant="secondary"
                        className="bg-primary/10 text-primary hover:bg-primary/20 mt-2 md:mt-0 w-fit"
                      >
                        {cert.date}
                      </Badge>
                    </div>
                    
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {cert.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, skillIndex) => (
                        <Badge 
                          key={skillIndex}
                          variant="outline"
                          className="border-border/50"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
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

export default Certifications;
