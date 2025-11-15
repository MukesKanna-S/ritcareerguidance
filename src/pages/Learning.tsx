import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Video, FileText, ExternalLink, Search, Star, Clock, Award } from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Advanced React Patterns",
    provider: "Frontend Masters",
    type: "Video Course",
    duration: "8 hours",
    progress: 65,
    rating: 4.8,
    enrolled: true,
    category: "Frontend",
    level: "Advanced"
  },
  {
    id: 2,
    title: "System Design Interview Prep",
    provider: "educative.io",
    type: "Interactive",
    duration: "12 hours",
    progress: 40,
    rating: 4.9,
    enrolled: true,
    category: "System Design",
    level: "Intermediate"
  },
  {
    id: 3,
    title: "AWS Certified Solutions Architect",
    provider: "A Cloud Guru",
    type: "Video Course",
    duration: "24 hours",
    progress: 20,
    rating: 4.7,
    enrolled: true,
    category: "Cloud",
    level: "Intermediate"
  },
];

const resources = [
  {
    title: "JavaScript: The Definitive Guide",
    type: "Book",
    author: "David Flanagan",
    category: "Frontend",
    rating: 4.6,
    link: "#"
  },
  {
    title: "Clean Code",
    type: "Book",
    author: "Robert C. Martin",
    category: "Best Practices",
    rating: 4.8,
    link: "#"
  },
  {
    title: "Designing Data-Intensive Applications",
    type: "Book",
    author: "Martin Kleppmann",
    category: "System Design",
    rating: 4.9,
    link: "#"
  },
  {
    title: "MDN Web Docs",
    type: "Documentation",
    author: "Mozilla",
    category: "Web Development",
    rating: 4.7,
    link: "#"
  },
  {
    title: "React Official Documentation",
    type: "Documentation",
    author: "React Team",
    category: "Frontend",
    rating: 4.8,
    link: "#"
  },
  {
    title: "AWS Well-Architected Framework",
    type: "Guide",
    author: "Amazon Web Services",
    category: "Cloud",
    rating: 4.6,
    link: "#"
  },
];

const recommendations = [
  {
    title: "Docker & Kubernetes Masterclass",
    provider: "Udemy",
    duration: "16 hours",
    rating: 4.7,
    match: 95,
    reason: "Matches your learning path"
  },
  {
    title: "GraphQL Complete Guide",
    provider: "Pluralsight",
    duration: "6 hours",
    rating: 4.6,
    match: 88,
    reason: "Popular in your field"
  },
  {
    title: "TypeScript Deep Dive",
    provider: "Frontend Masters",
    duration: "5 hours",
    rating: 4.9,
    match: 92,
    reason: "Complements your skills"
  },
];

const getTypeIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case "video course":
    case "video":
      return <Video className="h-4 w-4" />;
    case "book":
      return <BookOpen className="h-4 w-4" />;
    default:
      return <FileText className="h-4 w-4" />;
  }
};

export default function Learning() {
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Learning Resources</h1>
            <p className="text-muted-foreground">
              Curated courses and materials for your career growth
            </p>
          </div>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search resources..." className="pl-9" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Enrolled</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">3</div>
              <p className="text-sm text-muted-foreground mt-1">Active courses</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Hours Learned</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">47</div>
              <p className="text-sm text-muted-foreground mt-1">This month</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Completed</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">12</div>
              <p className="text-sm text-muted-foreground mt-1">Courses finished</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Avg Rating</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">4.8</div>
              <p className="text-sm text-muted-foreground mt-1">Course quality</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="my-courses" className="space-y-6">
          <TabsList>
            <TabsTrigger value="my-courses">My Courses</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="recommended">Recommended</TabsTrigger>
          </TabsList>

          <TabsContent value="my-courses" className="space-y-4">
            {courses.map((course) => (
              <Card key={course.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-xl">{course.title}</CardTitle>
                        <Badge variant="outline">{course.level}</Badge>
                        <Badge className="bg-primary/20 text-primary border-primary/30">
                          {course.category}
                        </Badge>
                      </div>
                      <CardDescription className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          {getTypeIcon(course.type)}
                          {course.provider}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-primary text-primary" />
                          {course.rating}
                        </span>
                      </CardDescription>
                    </div>
                    <Button>Continue</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium text-foreground">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="resources" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resources.map((resource, idx) => (
              <Card key={idx} className="hover:bg-accent/5 transition-colors">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getTypeIcon(resource.type)}
                        <CardTitle className="text-lg">{resource.title}</CardTitle>
                      </div>
                      <CardDescription>
                        by {resource.author}
                      </CardDescription>
                    </div>
                    <Button size="sm" variant="outline">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{resource.category}</Badge>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="font-medium text-foreground">{resource.rating}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="recommended" className="space-y-4">
            {recommendations.map((rec, idx) => (
              <Card key={idx} className="hover:bg-accent/5 transition-colors">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-xl">{rec.title}</CardTitle>
                        <Badge className="bg-primary/20 text-primary border-primary/30">
                          {rec.match}% Match
                        </Badge>
                      </div>
                      <CardDescription className="flex items-center gap-4">
                        <span>{rec.provider}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {rec.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-primary text-primary" />
                          {rec.rating}
                        </span>
                      </CardDescription>
                      <p className="text-sm text-muted-foreground mt-2">{rec.reason}</p>
                    </div>
                    <Button>Enroll</Button>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
