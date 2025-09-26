import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Calendar, Trophy, Code, Cpu, Brain, Shield } from "lucide-react";

const Clubs = () => {
  const clubs = [
    // {
    //   id: 1,
    //   name: "Coding Club",
    //   description: "Learn programming languages and participate in competitive coding",
    //   members: 45,
    //   faculty: "Dr. Priya Sharma",
    //   icon: Code,
    //   events: ["Weekly Coding Contest", "Hackathon 2024", "Algorithm Workshop"],
    // },
    {
      id: 2,
      name: "Tech Hoizon Club", 
      description: "educate and inspire students in indemand tech skills",
      members: 32,
      faculty: "Prof. Rama Narasimham",
      icon: Cpu,
      events: ["sessions with industrial experts", " Tech Talks", "technical contests "],
    },
    // {
    //   id: 3,
    //   name: "AI/ML Club",
    //   description: "Explore artificial intelligence and machine learning technologies",
    //   members: 28,
    //   faculty: "Dr. Rajesh Verma",
    //   icon: Brain,
    //   events: ["ML Model Training", "AI Ethics Seminar", "Data Science Bootcamp"],
    // },
    // {
    //   id: 4,
    //   name: "Cybersecurity Club",
    //   description: "Learn ethical hacking and cybersecurity best practices",
    //   members: 24,
    //   faculty: "Dr. Sarah Khan",
    //   icon: Shield,
    //   events: ["CTF Competition", "Penetration Testing Workshop", "Security Audit"],
    // },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl font-bold text-primary mb-4">Student Clubs</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join our vibrant student clubs and enhance your skills beyond academics
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {clubs.map((club, index) => (
            <Card 
              key={club.id}
              className="hover:shadow-lg transition-all duration-300 animate-fade-in"
              style={{ 
                boxShadow: 'var(--card-shadow)',
                animationDelay: `${index * 0.1}s`
              }}
            >
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="bg-accent/10 p-3 rounded-full">
                    <club.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{club.name}</CardTitle>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="secondary">
                        <Users className="w-3 h-3 mr-1" />
                        {club.members} members
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{club.description}</p>
                <div>
                  <p className="text-sm font-medium">Faculty In-Charge:</p>
                  <p className="text-sm text-muted-foreground">{club.faculty}</p>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Recent Events:</p>
                  <div className="space-y-1">
                    {club.events.map((event, idx) => (
                      <div key={idx} className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="w-3 h-3 mr-2 text-accent" />
                        {event}
                      </div>
                    ))}
                  </div>
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Clubs;