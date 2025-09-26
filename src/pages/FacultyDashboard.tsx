import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  PlusCircle, 
  Bell, 
  Users, 
  Calendar, 
  Settings,
  BookOpen,
  LogOut,
  Edit,
  Trash2
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const FacultyDashboard = () => {
  const [notices, setNotices] = useState([
    { id: 1, title: "AI/ML Workshop Registration", type: "Workshop", date: "2024-01-15", urgent: true },
    { id: 2, title: "Semester Results Published", type: "Academic", date: "2024-01-10", urgent: false },
  ]);
  
  const [clubs, setClubs] = useState([
    { id: 1, name: "Coding Club", members: 45, status: "Active" },
    { id: 2, name: "Robotics Club", members: 32, status: "Active" },
    { id: 3, name: "AI/ML Club", members: 28, status: "Active" },
  ]);

  const [newNotice, setNewNotice] = useState({
    title: "",
    content: "",
    type: "",
    urgent: false,
  });

  const { toast } = useToast();
  const navigate = useNavigate();

  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNotice.title || !newNotice.content || !newNotice.type) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const notice = {
      id: notices.length + 1,
      title: newNotice.title,
      type: newNotice.type,
      date: new Date().toISOString().split('T')[0],
      urgent: newNotice.urgent,
    };

    setNotices([notice, ...notices]);
    setNewNotice({ title: "", content: "", type: "", urgent: false });
    
    toast({
      title: "Success",
      description: "Notice published successfully!",
    });
  };

  const handleLogout = () => {
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully.",
    });
    navigate("/faculty-login");
  };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Faculty Dashboard</h1>
              <p className="opacity-90">Welcome, Dr. Rajesh Kumar</p>
            </div>
            <Button variant="outline" onClick={handleLogout} className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <LogOut className="w-4 h-4 mr-2" />
              <span className="!text-black">Logout</span>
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
                  <p className="text-sm text-muted-foreground">Total Notices</p>
                  <p className="text-2xl font-bold text-primary">{notices.length}</p>
                </div>
                <Bell className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in" style={{ boxShadow: 'var(--card-shadow)', animationDelay: '0.1s' }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Clubs</p>
                  <p className="text-2xl font-bold text-primary">{clubs.length}</p>
                </div>
                <Users className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in" style={{ boxShadow: 'var(--card-shadow)', animationDelay: '0.2s' }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Members</p>
                  <p className="text-2xl font-bold text-primary">
                    {clubs.reduce((sum, club) => sum + club.members, 0)}
                  </p>
                </div>
                <BookOpen className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in" style={{ boxShadow: 'var(--card-shadow)', animationDelay: '0.3s' }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold text-primary">8</p>
                </div>
                <Calendar className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="notices" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="notices">Manage Notices</TabsTrigger>
            <TabsTrigger value="clubs">Manage Clubs</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Notices Tab */}
          <TabsContent value="notices" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Add Notice Form */}
              <Card style={{ boxShadow: 'var(--card-shadow)' }}>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <PlusCircle className="w-5 h-5 text-accent" />
                    <span>Post New Notice</span>
                  </CardTitle>
                  <CardDescription>
                    Create announcements and notices for students
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddNotice} className="space-y-4">
                    <div>
                      <Label htmlFor="title">Notice Title</Label>
                      <Input
                        id="title"
                        placeholder="Enter notice title"
                        value={newNotice.title}
                        onChange={(e) => setNewNotice({...newNotice, title: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="type">Notice Type</Label>
                      <Select value={newNotice.type} onValueChange={(value) => setNewNotice({...newNotice, type: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Academic">Academic</SelectItem>
                          <SelectItem value="Event">Event</SelectItem>
                          <SelectItem value="Workshop">Workshop</SelectItem>
                          <SelectItem value="Exam">Exam</SelectItem>
                          <SelectItem value="General">General</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="content">Notice Content</Label>
                      <Textarea
                        id="content"
                        placeholder="Enter detailed notice content"
                        value={newNotice.content}
                        onChange={(e) => setNewNotice({...newNotice, content: e.target.value})}
                        rows={4}
                        required
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="urgent"
                        checked={newNotice.urgent}
                        onChange={(e) => setNewNotice({...newNotice, urgent: e.target.checked})}
                        className="rounded"
                      />
                      <Label htmlFor="urgent" className="text-sm">Mark as urgent</Label>
                    </div>
                    <Button type="submit" className="w-full">
                      Publish Notice
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Recent Notices */}
              <Card style={{ boxShadow: 'var(--card-shadow)' }}>
                <CardHeader>
                  <CardTitle>Recent Notices</CardTitle>
                  <CardDescription>Your published notices</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {notices.map((notice) => (
                      <div key={notice.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-medium">{notice.title}</h4>
                            <Badge variant={notice.urgent ? "destructive" : "secondary"}>
                              {notice.type}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{notice.date}</p>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Clubs Tab */}
          <TabsContent value="clubs">
            <Card style={{ boxShadow: 'var(--card-shadow)' }}>
              <CardHeader>
                <CardTitle>Club Management</CardTitle>
                <CardDescription>Manage student clubs and activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {clubs.map((club) => (
                    <div key={club.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-semibold">{club.name}</h3>
                        <p className="text-sm text-muted-foreground">{club.members} members</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge variant="secondary">{club.status}</Badge>
                        <Button variant="outline" size="sm">
                          <Settings className="w-4 h-4 mr-2" />
                          Manage
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card style={{ boxShadow: 'var(--card-shadow)' }}>
              <CardHeader>
                <CardTitle>Account Settings</CardTitle>
                <CardDescription>Manage your account preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue="Dr. Rajesh Kumar" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="rajesh.kumar@kitswarangal.ac.in" />
                  </div>
                  <div>
                    <Label htmlFor="department">Department</Label>
                    <Input id="department" defaultValue="Computer Science & Engineering" disabled />
                  </div>
                  <Button>Update Profile</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default FacultyDashboard;