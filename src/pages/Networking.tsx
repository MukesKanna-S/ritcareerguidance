import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Search, MessageSquare, Calendar, Linkedin, Award, Building2, MapPin } from "lucide-react";

const mentors = [
  {
    name: "Sarah Johnson",
    role: "Senior Software Engineer",
    company: "Google",
    location: "San Francisco, CA",
    expertise: ["System Design", "React", "Leadership"],
    sessions: 24,
    rating: 4.9,
    available: true
  },
  {
    name: "Michael Chen",
    role: "Tech Lead",
    company: "Microsoft",
    location: "Seattle, WA",
    expertise: ["Cloud Architecture", "Microservices", "DevOps"],
    sessions: 18,
    rating: 4.8,
    available: true
  },
  {
    name: "Emily Rodriguez",
    role: "Engineering Manager",
    company: "Meta",
    location: "New York, NY",
    expertise: ["Career Growth", "Team Management", "Communication"],
    sessions: 31,
    rating: 5.0,
    available: false
  },
];

const connections = [
  {
    name: "David Park",
    role: "Full Stack Developer",
    company: "Stripe",
    mutualConnections: 12,
    recent: "Commented on your post",
    tags: ["JavaScript", "Node.js"]
  },
  {
    name: "Lisa Wang",
    role: "Product Manager",
    company: "Airbnb",
    mutualConnections: 8,
    recent: "Shared an article",
    tags: ["Product", "Strategy"]
  },
  {
    name: "James Miller",
    role: "Senior Developer",
    company: "Netflix",
    mutualConnections: 15,
    recent: "Joined a group you're in",
    tags: ["React", "Performance"]
  },
];

const events = [
  {
    title: "React Advanced Conference 2024",
    date: "March 15, 2024",
    type: "Conference",
    location: "Virtual",
    attendees: 2340,
    registered: true
  },
  {
    title: "Tech Career Fair - Bay Area",
    date: "March 22, 2024",
    type: "Career Fair",
    location: "San Francisco, CA",
    attendees: 450,
    registered: false
  },
  {
    title: "System Design Workshop",
    date: "March 28, 2024",
    type: "Workshop",
    location: "Virtual",
    attendees: 120,
    registered: true
  },
];

const groups = [
  {
    name: "React Developers Network",
    members: 45230,
    activity: "Very Active",
    topics: ["React", "Frontend", "Web Development"]
  },
  {
    name: "System Design Study Group",
    members: 12400,
    activity: "Active",
    topics: ["System Design", "Architecture", "Interviews"]
  },
  {
    name: "Tech Career Advancement",
    members: 28900,
    activity: "Very Active",
    topics: ["Career", "Networking", "Mentorship"]
  },
];

export default function Networking() {
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Networking & Mentorship</h1>
            <p className="text-muted-foreground">
              Connect with professionals and grow your network
            </p>
          </div>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search people..." className="pl-9" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Connections</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">347</div>
              <p className="text-sm text-muted-foreground mt-1">In your network</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Mentors</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">3</div>
              <p className="text-sm text-muted-foreground mt-1">Active mentorships</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Events</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">2</div>
              <p className="text-sm text-muted-foreground mt-1">Upcoming events</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Messages</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">12</div>
              <p className="text-sm text-muted-foreground mt-1">Unread messages</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="mentors" className="space-y-6">
          <TabsList>
            <TabsTrigger value="mentors">Find Mentors</TabsTrigger>
            <TabsTrigger value="connections">My Network</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="groups">Groups</TabsTrigger>
          </TabsList>

          <TabsContent value="mentors" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mentors.map((mentor, idx) => (
              <Card key={idx} className="hover:bg-accent/5 transition-colors">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                        {mentor.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1">{mentor.name}</CardTitle>
                      <CardDescription className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4" />
                          <span>{mentor.role} at {mentor.company}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>{mentor.location}</span>
                        </div>
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {mentor.expertise.map((skill, i) => (
                      <Badge key={i} variant="outline">{skill}</Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{mentor.sessions} sessions completed</span>
                    <span className="flex items-center gap-1">
                      <Award className="h-4 w-4 text-primary" />
                      {mentor.rating} rating
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1" disabled={!mentor.available}>
                      <Calendar className="h-4 w-4 mr-2" />
                      {mentor.available ? "Book Session" : "Unavailable"}
                    </Button>
                    <Button variant="outline">
                      <MessageSquare className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="connections" className="space-y-4">
            {connections.map((connection, idx) => (
              <Card key={idx} className="hover:bg-accent/5 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-secondary text-secondary-foreground">
                          {connection.name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">{connection.name}</CardTitle>
                        <CardDescription>
                          {connection.role} at {connection.company}
                        </CardDescription>
                        <p className="text-sm text-muted-foreground mt-1">
                          {connection.mutualConnections} mutual connections
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Message
                      </Button>
                      <Button variant="outline" size="sm">
                        <Linkedin className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      {connection.tags.map((tag, i) => (
                        <Badge key={i} variant="outline">{tag}</Badge>
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">{connection.recent}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="events" className="space-y-4">
            {events.map((event, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-xl">{event.title}</CardTitle>
                        {event.registered && (
                          <Badge className="bg-primary/20 text-primary border-primary/30">
                            Registered
                          </Badge>
                        )}
                      </div>
                      <CardDescription className="space-y-1">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {event.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {event.location}
                          </span>
                          <Badge variant="outline">{event.type}</Badge>
                        </div>
                        <p className="text-sm">{event.attendees} attendees expected</p>
                      </CardDescription>
                    </div>
                    <Button disabled={event.registered}>
                      {event.registered ? "Registered" : "Register"}
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="groups" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {groups.map((group, idx) => (
              <Card key={idx} className="hover:bg-accent/5 transition-colors">
                <CardHeader>
                  <CardTitle className="text-lg">{group.name}</CardTitle>
                  <CardDescription>
                    {group.members.toLocaleString()} members • {group.activity}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {group.topics.map((topic, i) => (
                      <Badge key={i} variant="outline">{topic}</Badge>
                    ))}
                  </div>
                  <Button className="w-full">
                    <Users className="h-4 w-4 mr-2" />
                    Join Group
                  </Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
