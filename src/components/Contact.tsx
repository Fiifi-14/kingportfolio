import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">
            Let's Work Together
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Get in touch
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  I'm always interested in new opportunities and collaborations. 
                  Whether you need a Teaching Assistant, Graphic Designer, or UI/UX support, 
                  feel free to reach out!
                </p>
              </div>
              
              <div className="space-y-6">
                <Card className="p-6 bg-card-gradient shadow-soft border-0 hover:shadow-medium transition-all duration-300">
                  <a href="mailto:kingsfordamponsah14@gmail.com" className="flex items-center">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mr-4">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-card-foreground">Email</h4>
                      <p className="text-muted-foreground">kingsfordamponsah14@gmail.com</p>
                    </div>
                  </a>
                </Card>
                
                <Card className="p-6 bg-card-gradient shadow-soft border-0 hover:shadow-medium transition-all duration-300">
                  <a href="tel:+233535803051" className="flex items-center">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mr-4">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-card-foreground">Phone</h4>
                      <p className="text-muted-foreground">+233 535 803 051</p>
                    </div>
                  </a>
                </Card>
                
                <Card className="p-6 bg-card-gradient shadow-soft border-0 hover:shadow-medium transition-all duration-300">
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mr-4">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-card-foreground">Location</h4>
                      <p className="text-muted-foreground">Accra, Ghana</p>
                    </div>
                  </div>
                </Card>
              </div>
              
              <div>
                <h4 className="font-semibold text-foreground mb-4">Follow me</h4>
                <div className="flex space-x-4">
                  <a 
                    href="https://www.linkedin.com/in/kingsford-fiifi-amponsah-donkor-54097625a/" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors duration-300"
                  >
                    <Linkedin className="h-5 w-5 text-primary" />
                  </a>
                  <a 
                    href="mailto:kingsfordamponsah14@gmail.com" 
                    className="w-12 h-12 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors duration-300"
                  >
                    <Mail className="h-5 w-5 text-primary" />
                  </a>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <Card className="p-8 bg-card-gradient shadow-medium border-0">
              <h3 className="text-2xl font-bold text-card-foreground mb-6">
                Send me a message
              </h3>
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      First name
                    </label>
                    <Input 
                      placeholder="John"
                      className="bg-background/50 border-border/50 focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Last name
                    </label>
                    <Input 
                      placeholder="Doe"
                      className="bg-background/50 border-border/50 focus:border-primary"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    Email
                  </label>
                  <Input 
                    type="email"
                    placeholder="john@example.com"
                    className="bg-background/50 border-border/50 focus:border-primary"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    Subject
                  </label>
                  <Input 
                    placeholder="Project collaboration"
                    className="bg-background/50 border-border/50 focus:border-primary"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    Message
                  </label>
                  <Textarea 
                    placeholder="Tell me about your project..."
                    rows={5}
                    className="bg-background/50 border-border/50 focus:border-primary resize-none"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full transition-all duration-300 hover:scale-105"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;