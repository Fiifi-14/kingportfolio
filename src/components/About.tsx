import { Card } from "@/components/ui/card";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-foreground">
                Passionate about turning ideas into reality
              </h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                I'm a full-stack developer with a keen eye for design and a passion for data-driven insights. 
                With experience spanning web development, UI/UX design, and data analysis, I bring a unique 
                perspective to every project.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                My journey in technology has been driven by curiosity and a desire to create meaningful 
                solutions. Whether it's building scalable applications, designing intuitive user interfaces, 
                or uncovering insights from complex datasets, I approach each challenge with enthusiasm and attention to detail.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I'm not coding or designing, you can find me exploring new technologies, contributing to open-source projects, 
                or analyzing interesting datasets to discover hidden patterns.
              </p>
            </div>
            
            <div className="space-y-6">
              <Card className="p-6 bg-card-gradient shadow-soft border-0">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mr-4">
                    <span className="text-2xl">💻</span>
                  </div>
                  <h4 className="text-xl font-semibold text-card-foreground">Development</h4>
                </div>
                <p className="text-muted-foreground">
                  Full-stack development with modern frameworks and technologies, 
                  building scalable and performant applications.
                </p>
              </Card>
              
              <Card className="p-6 bg-card-gradient shadow-soft border-0">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mr-4">
                    <span className="text-2xl">🎨</span>
                  </div>
                  <h4 className="text-xl font-semibold text-card-foreground">UI/UX Design</h4>
                </div>
                <p className="text-muted-foreground">
                  Creating intuitive and beautiful user experiences through thoughtful 
                  design and user-centered approach.
                </p>
              </Card>
              
              <Card className="p-6 bg-card-gradient shadow-soft border-0">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mr-4">
                    <span className="text-2xl">📊</span>
                  </div>
                  <h4 className="text-xl font-semibold text-card-foreground">Data Analysis</h4>
                </div>
                <p className="text-muted-foreground">
                  Extracting meaningful insights from complex datasets to drive 
                  informed decision-making and business growth.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;