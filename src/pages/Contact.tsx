import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl font-bold text-primary mb-4">Contact Us</h1>
          <p className="text-xl text-muted-foreground">
            Get in touch with the CSE Department
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="animate-slide-up" style={{ boxShadow: 'var(--card-shadow)' }}>
            <CardHeader>
              <CardTitle className="text-2xl">Department Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-accent mt-1" />
                <div>
                  <h3 className="font-semibold">Address</h3>
                  <p className="text-muted-foreground">
                    Computer Science & Engineering Department<br />
                    KITS Akshar Institute of Technology<br />
                    Guntur,Andhra Pradesh<br />
                    India
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-accent mt-1" />
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <p className="text-muted-foreground">+91 8099 456789</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-accent mt-1" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-muted-foreground">cse@kitsaksharl.ac.in</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-accent mt-1" />
                <div>
                  <h3 className="font-semibold">Office Hours</h3>
                  <p className="text-muted-foreground">
                    Monday - Friday: 9:00 AM - 5:00 PM<br />
                    Saturday: 9:00 AM - 1:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="animate-slide-up" style={{ boxShadow: 'var(--card-shadow)', animationDelay: '0.2s' }}>
            <CardHeader>
              <CardTitle className="text-2xl">Key Personnel</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold">Dr GURUKESAVADASU GOPISEt</h3>
                <p className="text-sm text-muted-foreground mb-2">Head of Department</p>
                <p className="text-sm text-muted-foreground">gurukesavdasu@kitsAkshar.ac.in</p>
                <p className="text-sm text-muted-foreground">+91949166288</p>
              </div>

              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold">K.B.v. Rama Narasimham</h3>
                <p className="text-sm text-muted-foreground mb-2">Associate Professor & Club Coordinator</p>
                <p className="text-sm text-muted-foreground">priya.sharma@kitsakshar.ac.in</p>
                <p className="text-sm text-muted-foreground">+91 8099 456791</p>
              </div>

              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold">Prof. Rajesh Kumar</h3>
                <p className="text-sm text-muted-foreground mb-2">Assistant Professor & Placement Coordinator</p>
                <p className="text-sm text-muted-foreground">rajesh.kumar@kitsakshar.ac.in</p>
                <p className="text-sm text-muted-foreground">+91 8099 456792</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;