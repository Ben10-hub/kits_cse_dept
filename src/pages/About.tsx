import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Target, 
  Eye, 
  Award, 
  Users, 
  Computer, 
  Microscope,
  BookOpen,
  Trophy
} from "lucide-react";

const About = () => {
  const labs = [
    {
      name: "Advanced Programming Lab",
      description: "State-of-the-art computers with latest IDEs for programming practice",
      capacity: "60 systems",
      icon: Computer,
    },
    {
      name: "Network & Security Lab",
      description: "Cisco equipment and security tools for hands-on networking experience",
      capacity: "40 systems",
      icon: Microscope,
    },
    {
      name: "AI/ML Research Lab", 
      description: "High-performance workstations with GPU clusters for AI/ML research",
      capacity: "25 systems",
      icon: Award,
    },
    {
      name: "Project Development Lab",
      description: "Collaborative space for final year projects and research work",
      capacity: "30 systems",
      icon: Trophy,
    },
  ];

  const achievements = [
    "NAAC A+ Accredited Department",
    "NBA Accreditation for B.Tech CSE",
    "95% Placement Record",
    "50+ Research Publications annually",
    "Industry Partnerships with Top MNCs",
    "International Faculty Exchange Programs",
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl font-bold text-primary mb-4">About CSE Department</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Pioneering excellence in Computer Science Education at KITS Akshar Institute of Technology
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card className="animate-slide-up" style={{ boxShadow: 'var(--card-shadow)' }}>
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="bg-accent/10 p-3 rounded-full">
                  <Target className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                To provide world-class education in Computer Science and Engineering, 
                fostering innovation, critical thinking, and technical excellence. 
                We aim to develop skilled professionals who can contribute meaningfully 
                to the rapidly evolving technology landscape and society at large.
              </p>
            </CardContent>
          </Card>

          <Card className="animate-slide-up" style={{ boxShadow: 'var(--card-shadow)', animationDelay: '0.2s' }}>
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="bg-accent/10 p-3 rounded-full">
                  <Eye className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                To be a globally recognized center of excellence in Computer Science 
                education and research, producing innovative leaders and entrepreneurs 
                who drive technological advancement and create solutions for global challenges.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Department Overview */}
        <Card className="mb-16 animate-fade-in" style={{ boxShadow: 'var(--card-shadow)' }}>
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Department Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              The Computer Science and Engineering Department at KITS Akshar Institute of Technology 
              has been at the forefront of technology education since its establishment. With a strong 
              emphasis on both theoretical foundations and practical applications, we prepare students 
              for successful careers in the dynamic field of computing.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our comprehensive curriculum covers core areas including Programming, Data Structures, 
              Algorithms, Database Systems, Computer Networks, Software Engineering, Artificial Intelligence, 
              Machine Learning, and Cybersecurity. Students engage in hands-on projects, research activities, 
              and industry collaborations that enhance their learning experience.
            </p>
          </CardContent>
        </Card>

        {/* Laboratories */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-primary text-center mb-8">Our Laboratories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {labs.map((lab, index) => (
              <Card 
                key={lab.name} 
                className="hover:shadow-lg transition-all duration-300 animate-fade-in"
                style={{ 
                  boxShadow: 'var(--card-shadow)',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="bg-accent/10 p-2 rounded-lg">
                      <lab.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{lab.name}</CardTitle>
                      <Badge variant="secondary">{lab.capacity}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{lab.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <Card className="animate-fade-in" style={{ boxShadow: 'var(--card-shadow)' }}>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="bg-accent/10 p-3 rounded-full">
                <Trophy className="w-6 h-6 text-accent" />
              </div>
              <CardTitle className="text-2xl">Key Achievements</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div 
                  key={index}
                  className="flex items-center space-x-3 p-3 rounded-lg bg-accent/5 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Award className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-muted-foreground">{achievement}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Faculty Section */}
        <div className="mt-16 text-center animate-fade-in">
          <Card style={{ boxShadow: 'var(--card-shadow)' }}>
            <CardHeader>
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-2xl">Our Faculty</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Our department boasts a team of highly qualified and experienced faculty members 
                with Ph.D. degrees from prestigious institutions. They are actively involved in 
                cutting-edge research and maintain strong connections with industry leaders, 
                ensuring our curriculum remains relevant and up-to-date.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">25+</div>
                  <div className="text-muted-foreground">Faculty Members</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">15+</div>
                  <div className="text-muted-foreground">Ph.D. Holders</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">100+</div>
                  <div className="text-muted-foreground">Research Papers</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;