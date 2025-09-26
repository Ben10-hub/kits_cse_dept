import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { 
  User, 
  Bell, 
  Users, 
  Calendar, 
  BookOpen,
  LogOut,
  Clock,
  MapPin,
  Mail,
  Phone,
  UserPlus,
  CheckCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  const [joinedClubs, setJoinedClubs] = useState([
    { id: 1, name: "Coding Club", role: "Member", joinDate: "2023-08-15" },
    { id: 2, name: "AI/ML Club", role: "Secretary", joinDate: "2023-09-01" },
  ]);

  const [availableClubs] = useState([
    { id: 3, name: "Robotics Club", members: 32, description: "Build robots and compete" },
    { id: 4, name: "Cybersecurity Club", members: 24, description: "Learn ethical hacking" },
    { id: 5, name: "Web Dev Club", members: 41, description: "Modern web development" },
  ]);

  const [notices] = useState([
    { id: 1, title: "AI/ML Workshop Registration Open", type: "Workshop", date: "2024-01-15", urgent: true },
    { id: 2, title: "Semester Results Published", type: "Academic", date: "2024-01-10", urgent: false },
    { id: 3, title: "CodeFest 2024 Registration", type: "Event", date: "2024-01-08", urgent: false },
  ]);

  const [profile, setProfile] = useState({
    name: "Arjun Sharma",
    rollNo: "CSE2021001",
    email: "cse2021001@student.kitswarangal.ac.in",
    phone: "+91 9876543210",
    year: "3rd Year",
    section: "A",
    cgpa: "8.9",
  });

  const { toast } = useToast();
  const navigate = useNavigate();

  const handleJoinClub = (clubId: number, clubName: string) => {
    const newClub = {
      id: clubId,
      name: clubName,
      role: "Member",
      joinDate: new Date().toISOString().split('T')[0],
    };
    
    setJoinedClubs([...joinedClubs, newClub]);
    toast({
      title: "Joined Successfully!",
      description: `You are now a member of ${clubName}`,
    });
  };

  const handleLogout = () => {
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully.",
    });
    navigate("/student-login");
  };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-accent text-accent-foreground py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-12 h-12 border-2 border-accent-foreground/20">
                <AvatarImage src="/placeholder-avatar.jpg" alt={profile.name} />
                <AvatarFallback className="bg-accent-foreground/10 text-accent-foreground">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold">Student Dashboard</h1>
                <p className="opacity-90">Welcome back, {profile.name}</p>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout} className="border-accent-foreground !text-black hover:bg-accent-foreground hover:!text-black">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="animate-fade-in" style={{ boxShadow: 'var(--card-shadow)' }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">CGPA</p>
                  <p className="text-2xl font-bold text-accent">{profile.cgpa}</p>
                </div>
                <BookOpen className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in" style={{ boxShadow: 'var(--card-shadow)', animationDelay: '0.1s' }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Clubs Joined</p>
                  <p className="text-2xl font-bold text-primary">{joinedClubs.length}</p>
                </div>
                <Users className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in" style={{ boxShadow: 'var(--card-shadow)', animationDelay: '0.2s' }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">New Notices</p>
                  <p className="text-2xl font-bold text-primary">{notices.filter(n => n.urgent).length}</p>
                </div>
                <Bell className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in" style={{ boxShadow: 'var(--card-shadow)', animationDelay: '0.3s' }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Current Year</p>
                  <p className="text-2xl font-bold text-primary">{profile.year.split(' ')[0]}</p>
                </div>
                <Calendar className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="clubs">My Clubs</TabsTrigger>
            <TabsTrigger value="join-clubs">Join Clubs</TabsTrigger>
            <TabsTrigger value="notices">Notices</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card style={{ boxShadow: 'var(--card-shadow)' }}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-5 h-5 text-accent" />
                  <span>My Profile</span>
                </CardTitle>
                <CardDescription>View and update your personal information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-6">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src="/placeholder-avatar.jpg" alt={profile.name} />
                    <AvatarFallback className="text-xl">
                      {profile.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-bold">{profile.name}</h3>
                    <p className="text-muted-foreground">Roll No: {profile.rollNo}</p>
                    <Badge variant="secondary">{profile.year} - Section {profile.section}</Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" value={profile.name} readOnly />
                    </div>
                    <div>
                      <Label htmlFor="roll">Roll Number</Label>
                      <Input id="roll" value={profile.rollNo} readOnly />
                    </div>
                    <div>
                      <Label htmlFor="year">Academic Year</Label>
                      <Input id="year" value={profile.year} readOnly />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <Input id="email" value={profile.email} />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <Input id="phone" value={profile.phone} />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="cgpa">Current CGPA</Label>
                      <Input id="cgpa" value={profile.cgpa} readOnly />
                    </div>
                  </div>
                </div>

                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Update Profile
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* My Clubs Tab */}
          <TabsContent value="clubs">
            <Card style={{ boxShadow: 'var(--card-shadow)' }}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span>My Clubs</span>
                </CardTitle>
                <CardDescription>Clubs you're currently a member of</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {joinedClubs.map((club) => (
                    <div key={club.id} className="flex items-center justify-between p-4 border rounded-lg bg-accent/5">
                      <div className="flex items-center space-x-4">
                        <CheckCircle className="w-8 h-8 text-accent" />
                        <div>
                          <h3 className="font-semibold">{club.name}</h3>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>Role: {club.role}</span>
                            <span className="flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              Joined: {club.joinDate}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  ))}
                  
                  {joinedClubs.length === 0 && (
                    <div className="text-center py-8">
                      <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">You haven't joined any clubs yet.</p>
                      <Button variant="outline" className="mt-4">
                        Browse Available Clubs
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Join Clubs Tab */}
          <TabsContent value="join-clubs">
            <Card style={{ boxShadow: 'var(--card-shadow)' }}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <UserPlus className="w-5 h-5 text-accent" />
                  <span>Available Clubs</span>
                </CardTitle>
                <CardDescription>Join clubs that match your interests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {availableClubs.map((club) => (
                    <div key={club.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <h3 className="font-semibold text-lg mb-2">{club.name}</h3>
                      <p className="text-muted-foreground mb-3">{club.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          {club.members} members
                        </span>
                        <Button 
                          size="sm"
                          onClick={() => handleJoinClub(club.id, club.name)}
                          className="bg-accent hover:bg-accent/90 text-accent-foreground"
                        >
                          <UserPlus className="w-4 h-4 mr-2" />
                          Join Club
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notices Tab */}
          <TabsContent value="notices">
            <Card style={{ boxShadow: 'var(--card-shadow)' }}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="w-5 h-5 text-primary" />
                  <span>Notices & Announcements</span>
                </CardTitle>
                <CardDescription>Stay updated with department announcements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {notices.map((notice) => (
                    <div key={notice.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{notice.title}</h3>
                        <div className="flex items-center space-x-2">
                          <Badge variant={notice.urgent ? "destructive" : "secondary"}>
                            {notice.type}
                          </Badge>
                          {notice.urgent && <Bell className="w-4 h-4 text-destructive animate-pulse" />}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">Published on {notice.date}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default StudentDashboard;