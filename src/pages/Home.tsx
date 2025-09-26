import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Calendar, 
  BookOpen, 
  Trophy, 
  ArrowRight, 
  Bell,
  Code,
  Cpu,
  Brain
} from "lucide-react";
import heroImage from "@/assets/cse-hero.jpg";

const Home = () => {
  const notices = [
    {
      id: 1,
      title: "AI/ML Workshop Registration Open",
      date: "2024-01-15",
      type: "Workshop",
      urgent: true,
    },
    {
      id: 2,
      title: "Semester Results Published",
      date: "2024-01-10",
      type: "Academic",
      urgent: false,
    },
    {
      id: 3,
      title: "Coding Competition - CodeFest 2024",
      date: "2024-01-08",
      type: "Event",
      urgent: false,
    },
  ];

  const quickStats = [
    { label: "Active Students", value: "850+", icon: Users },
    { label: "Faculty Members", value: "25+", icon: BookOpen },
    { label: "Research Projects", value: "15+", icon: Brain },
    { label: "Industry Partners", value: "40+", icon: Trophy },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center text-center text-primary-foreground"
        style={{
          background: `linear-gradient(135deg, rgba(26, 35, 126, 0.9), rgba(26, 35, 126, 0.7)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="container mx-auto px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
            CSE Department
          </h1>
          <p className="text-xl md:text-2xl mb-4 opacity-90 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            KITS Akshar Institute of Technology
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-lg md:text-xl mb-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <span className="bg-accent/20 px-4 py-2 rounded-full backdrop-blur-sm">Innovation</span>
            <span className="bg-accent/20 px-4 py-2 rounded-full backdrop-blur-sm">Knowledge</span>
            <span className="bg-accent/20 px-4 py-2 rounded-full backdrop-blur-sm">Excellence</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <Button size="lg" variant="secondary" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link to="/faculty-login">
                Faculty Portal <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/student-login" className="!text-black">
                Student Portal <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {quickStats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-accent" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-primary">Quick Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-all duration-300 group cursor-pointer" style={{ boxShadow: 'var(--card-shadow)' }}>
              <Link to="/clubs">
                <CardHeader>
                  <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Code className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="group-hover:text-accent transition-colors">Student Clubs</CardTitle>
                  <CardDescription>
                    Join coding clubs, robotics teams, and AI/ML communities
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="p-0 text-accent hover:text-accent/80">
                    Explore Clubs <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Link>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 group cursor-pointer" style={{ boxShadow: 'var(--card-shadow)' }}>
              <Link to="/events">
                <CardHeader>
                  <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Calendar className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="group-hover:text-accent transition-colors">Events & Notices</CardTitle>
                  <CardDescription>
                    Stay updated with department events and announcements
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="p-0 text-accent hover:text-accent/80">
                    View All <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Link>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 group cursor-pointer" style={{ boxShadow: 'var(--card-shadow)' }}>
              <Link to="/about">
                <CardHeader>
                  <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Cpu className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="group-hover:text-accent transition-colors">About Department</CardTitle>
                  <CardDescription>
                    Learn about our mission, labs, and academic programs
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="p-0 text-accent hover:text-accent/80">
                    Learn More <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Latest Notices */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-primary">Latest Notices</h2>
            <Button variant="outline" asChild>
              <Link to="/events">
                View All <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {notices.map((notice, index) => (
              <Card
                key={notice.id}
                className="hover:shadow-lg transition-all duration-300 animate-fade-in"
                style={{ 
                  boxShadow: 'var(--card-shadow)',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant={notice.urgent ? "destructive" : "secondary"}>
                      {notice.type}
                    </Badge>
                    {notice.urgent && <Bell className="w-4 h-4 text-destructive animate-pulse" />}
                  </div>
                  <CardTitle className="text-lg">{notice.title}</CardTitle>
                  <CardDescription>Published on {notice.date}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;