import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Bell } from "lucide-react";

const Events = () => {
  const events = [
    {
      id: 1,
      title: "AI/ML Workshop Registration Open",
      type: "Workshop",
      date: "2025-01-15",
      time: "10:00 AM",
      location: "AI Lab",
      urgent: true,
      description: "Learn the fundamentals of machine learning and AI applications."
    },
    {
      id: 2,
      title: "Semester Results Published", 
      type: "Academic",
      date: "2025-01-10",
      time: "2:00 PM",
      location: "Online Portal",
      urgent: false,
      description: "Check your semester results on the student portal."
    },
    {
      id: 3,
      title: "CodeFest 2025- Coding Competition",
      type: "Competition", 
      date: "2024-01-08",
      time: "9:00 AM",
      location: "Programming Lab",
      urgent: false,
      description: "Annual inter-college coding competition with exciting prizes."
    },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl font-bold text-primary mb-4">Events & Notices</h1>
          <p className="text-xl text-muted-foreground">
            Stay updated with latest department events and announcements
          </p>
        </div>

        <div className="space-y-6">
          {events.map((event, index) => (
            <Card 
              key={event.id}
              className="hover:shadow-lg transition-all duration-300 animate-fade-in"
              style={{ 
                boxShadow: 'var(--card-shadow)',
                animationDelay: `${index * 0.1}s`
              }}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Badge variant={event.urgent ? "destructive" : "secondary"}>
                      {event.type}
                    </Badge>
                    {event.urgent && <Bell className="w-4 h-4 text-destructive animate-pulse" />}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {event.date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {event.time}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {event.location}
                    </div>
                  </div>
                </div>
                <CardTitle className="text-xl">{event.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{event.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;