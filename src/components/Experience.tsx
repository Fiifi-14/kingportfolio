import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Experience = () => {
  const experiences = [
    {
      title: "Teaching Assistant",
      company: "University of Ghana, Legon",
      period: "Oct 2024 - Sep 2025",
      location: "Accra, Ghana",
      description: "Assisting in teaching undergraduate mathematics courses, supporting students with coursework and tutorials, and contributing to academic research activities.",
      achievements: [
        "Facilitated tutorial sessions for undergraduate students",
        "Assisted professors in grading and course material preparation",
        "Provided one-on-one academic support to students"
      ],
      skills: ["Teaching", "Mathematics", "Communication", "Academic Support"]
    },
    {
      title: "IT and Social Media Manager",
      company: "University of Ghana, Legon - Mathematics Department",
      period: "Oct 2024 - Sep 2025",
      location: "Accra, Ghana",
      description: "Managed the department's IT infrastructure and social media presence, creating engaging content and maintaining digital communications.",
      achievements: [
        "Managed and grew departmental social media accounts",
        "Created visual content for department announcements and events",
        "Provided IT support and troubleshooting for staff"
      ],
      skills: ["Social Media Management", "Content Creation", "IT Support", "Microsoft Office"]
    },
    {
      title: "Graphic Designer",
      company: "Ambitious Concern",
      period: "Nov 2024 - Mar 2025",
      location: "Accra, Ghana",
      description: "Designed visual content for various clients including logos, marketing materials, and digital assets using industry-standard design tools.",
      achievements: [
        "Created brand identities and logos for multiple clients",
        "Designed marketing materials and promotional content",
        "Delivered projects within tight deadlines"
      ],
      skills: ["Graphic Design", "Figma", "Adobe XD", "Visual Design", "Branding"]
    },
    {
      title: "Verification Officer",
      company: "Electoral Commission of Ghana",
      period: "Dec 2020",
      location: "Ghana",
      description: "Assisted in the voter verification process during Ghana's general elections, ensuring data accuracy and voter eligibility.",
      achievements: [
        "Verified voter information and credentials",
        "Ensured accurate data entry and processing",
        "Contributed to smooth election operations"
      ],
      skills: ["Data Verification", "Attention to Detail", "Public Service"]
    },
    {
      title: "Banking Intern",
      company: "Birim South Rural Bank",
      period: "Jun 2019 - Aug 2019",
      location: "Akim Oda, Ghana",
      description: "Gained practical experience in banking operations, customer service, and financial data management during internship.",
      achievements: [
        "Assisted with customer account inquiries",
        "Learned banking procedures and financial systems",
        "Supported administrative tasks and documentation"
      ],
      skills: ["Customer Service", "Banking Operations", "Data Entry", "Microsoft Excel"]
    },
    {
      title: "Intern Teacher",
      company: "Sacred Hearts School",
      period: "Mar 2019 - May 2019",
      location: "Kade, Ghana",
      description: "Taught mathematics to students, developed lesson plans, and gained foundational teaching experience.",
      achievements: [
        "Delivered engaging mathematics lessons",
        "Created lesson plans and teaching materials",
        "Mentored and supported student learning"
      ],
      skills: ["Teaching", "Mathematics", "Lesson Planning", "Student Engagement"]
    },
    {
      title: "Latex Collector",
      company: "Donkor's Power Rubber Farm",
      period: "Jun 2017 - Aug 2017",
      location: "Ghana",
      description: "Collected latex from rubber trees and assisted with farm operations, gaining hands-on agricultural experience.",
      achievements: [
        "Efficiently collected and processed rubber latex",
        "Maintained collection equipment",
        "Contributed to daily farm operations"
      ],
      skills: ["Agriculture", "Physical Labor", "Time Management"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">
            Professional Experience
          </h2>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card 
                key={index}
                className="p-8 bg-card-gradient shadow-medium border-0 hover:shadow-large transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div className="flex-1 mb-4 md:mb-0">
                    <h3 className="text-2xl font-bold text-card-foreground mb-2">
                      {exp.title}
                    </h3>
                    <h4 className="text-xl font-semibold text-primary mb-1">
                      {exp.company}
                    </h4>
                    <p className="text-muted-foreground">
                      {exp.location}
                    </p>
                  </div>
                  <Badge 
                    variant="secondary"
                    className="bg-primary/10 text-primary hover:bg-primary/20 whitespace-nowrap"
                  >
                    {exp.period}
                  </Badge>
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {exp.description}
                </p>
                
                <div className="mb-6">
                  <h5 className="font-semibold text-card-foreground mb-3">Key Achievements:</h5>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, achievementIndex) => (
                      <li 
                        key={achievementIndex}
                        className="flex items-start text-muted-foreground"
                      >
                        <span className="text-primary mr-2 mt-1">•</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex}
                      variant="outline"
                      className="border-border/50"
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

export default Experience;