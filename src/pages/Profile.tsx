import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Edit, 
  CheckSquare, 
  Clock, 
  Shield, 
  Pencil,
  ExternalLink
} from "lucide-react";

const Profile = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-foreground">
          Personal Profile Management
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Profile Card - Left Side */}
          <Card className="lg:col-span-1 p-0 overflow-hidden">
            <div className="w-full h-48 bg-gradient-to-br from-primary/20 to-primary/5 relative">
              <img 
                src="/placeholder.svg" 
                alt="Profile background" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 text-center">
              <div className="w-24 h-24 mx-auto -mt-12 mb-4 rounded-full bg-primary/10 border-4 border-background flex items-center justify-center">
                <span className="text-3xl font-bold text-primary">NV</span>
              </div>
              <h2 className="text-xl font-bold mb-2 text-card-foreground">
                Nguyen Van B
              </h2>
              <Badge variant="secondary" className="text-sm">
                Mentee
              </Badge>
            </div>
          </Card>

          {/* Right Side Cards */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information Card */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Pencil className="h-5 w-5 text-muted-foreground" />
                  <h3 className="text-lg font-semibold text-card-foreground">
                    Personal Information
                  </h3>
                </div>
                <Button variant="ghost" size="sm" className="text-primary">
                  Edit
                </Button>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="text-card-foreground font-medium">
                    nguyenvanb@hcmut.edu.vn
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="text-card-foreground font-medium">
                    0855186450
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Birth Date:</span>
                  <span className="text-card-foreground font-medium">
                    01/01/1998
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Gender:</span>
                  <span className="text-card-foreground font-medium">
                    Male
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Address:</span>
                  <span className="text-card-foreground font-medium">
                    Thu Duc, HCMC
                  </span>
                </div>
              </div>
            </Card>

            {/* Teaching Schedule Card */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <CheckSquare className="h-5 w-5 text-muted-foreground" />
                  <h3 className="text-lg font-semibold text-card-foreground">
                    My Schedule
                  </h3>
                </div>
                <Button variant="ghost" size="sm" className="text-primary">
                  View More
                </Button>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-card-foreground font-medium">
                      Calculus 1
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Time: 7:00 - 8:50 | 05/09/2025
                  </p>
                </div>
                <Separator />
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-card-foreground font-medium">
                      Physics 1
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Time: 9:00 - 10:50 | 05/09/2025
                  </p>
                </div>
                <Separator />
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-card-foreground font-medium">
                      General Chemistry
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Time: 14:00 - 15:50 | 05/09/2025
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Bottom Row Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Login Activity Card */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <h3 className="text-lg font-semibold text-card-foreground">
                  Login Activity
                </h3>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                View All
              </Button>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-start mb-1">
                  <span className="text-card-foreground font-medium">
                    Windows Laptop
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  IP Address: 192.168.1.100
                </p>
                <p className="text-sm text-muted-foreground">
                  Time: 2 hours ago
                </p>
              </div>
              <Separator />
              <div>
                <div className="flex justify-between items-start mb-1">
                  <span className="text-card-foreground font-medium">
                    Android Phone
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  IP Address: 10.0.0.50
                </p>
                <p className="text-sm text-muted-foreground">
                  Time: Yesterday
                </p>
              </div>
              <Separator />
              <div>
                <div className="flex justify-between items-start mb-1">
                  <span className="text-card-foreground font-medium">
                    iOS Tablet
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  IP Address: 172.16.0.25
                </p>
                <p className="text-sm text-muted-foreground">
                  Time: 3 days ago
                </p>
              </div>
            </div>
          </Card>

          {/* Privacy Policy Card */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-muted-foreground" />
                <h3 className="text-lg font-semibold text-card-foreground">
                  Privacy Policy
                </h3>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                Manage
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Overview of how your personal data is stored and how we protect it.
            </p>
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Last Updated: 15/03/2024
              </p>
              <Button variant="ghost" size="sm" className="text-primary gap-1">
                Read Full Policy
                <ExternalLink className="h-3 w-3" />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;


