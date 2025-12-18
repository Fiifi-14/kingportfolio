import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail, Camera } from "lucide-react";
import ProfilePic from "../assets/profile.jpg"; // Make sure this path is correct

const Hero = () => {
  const photoUrl = ProfilePic;

  return (
    <section className="min-h-screen flex items-center justify-center bg-hero-gradient relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(60_100%_50%/0.2)_0%,transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,hsl(60_100%_50%/0.1)_0%,transparent_50%)] pointer-events-none" />

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Profile Photo */}
          <div className="relative mx-auto mb-8 group">
            {/* Outer glow ring */}
            <div className="absolute inset-0 w-48 h-48 mx-auto rounded-full bg-primary/30 blur-xl group-hover:bg-primary/50 transition-all duration-500" />

            {/* Double ring border effect */}
            <div className="relative w-48 h-48 mx-auto">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-4 border-primary/60 animate-pulse" />
              {/* Inner ring with gradient */}
              <div className="absolute inset-2 rounded-full border-2 border-primary/40" />

              {/* Photo container */}
              <div className="absolute inset-4 rounded-full bg-background/80 backdrop-blur-sm overflow-hidden shadow-large border border-primary/20 group-hover:scale-105 transition-transform duration-300">
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt="Kingsford Amponsah Donkor"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                    <Camera className="w-12 h-12 text-primary/60 group-hover:text-primary transition-colors duration-300" />
                    <span className="text-3xl font-bold text-primary">KAD</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Name and Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
            Full Stack Developer
            <span className="block text-3xl md:text-4xl font-normal mt-2 text-primary">
              & UI/UX Designer
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Crafting beautiful digital experiences with code, design, and data insights.
            Passionate about creating solutions that make a difference.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="transition-all duration-300 hover:scale-105">
              View My Work
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <Mail className="mr-2 h-4 w-4" />
              Get In Touch
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-12">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:scale-110 transform"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/kingsford-fiifi-amponsah-donkor-54097625a/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:scale-110 transform"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="mailto:kingsfordamponsah14@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:scale-110 transform"
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>
        </div>

        {/* Scroll Down Arrow */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-primary animate-bounce">
          <ArrowDown className="h-6 w-6" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
