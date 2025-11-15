import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, Lock, BookOpen, Code, Briefcase, TrendingUp } from "lucide-react";

const careerPaths = {
  "Software Engineer": {
    description: "Master full-stack development and system design",
    stages: [
      {
        level: "Beginner",
        duration: "3-6 months",
        topics: [
          { name: "Programming Fundamentals", status: "completed", resources: 5 },
          { name: "Data Structures & Algorithms", status: "in-progress", resources: 8 },
          { name: "Version Control (Git)", status: "completed", resources: 3 },
          { name: "HTML, CSS, JavaScript", status: "in-progress", resources: 10 },
        ]
      },
      {
        level: "Intermediate",
        duration: "6-12 months",
        topics: [
          { name: "React/Frontend Framework", status: "not-started", resources: 7 },
          { name: "Backend Development (Node.js/Python)", status: "not-started", resources: 9 },
          { name: "Databases (SQL & NoSQL)", status: "not-started", resources: 6 },
          { name: "RESTful APIs & GraphQL", status: "not-started", resources: 5 },
          { name: "Testing & Debugging", status: "not-started", resources: 4 },
        ]
      },
      {
        level: "Advanced",
        duration: "12+ months",
        topics: [
          { name: "System Design & Architecture", status: "locked", resources: 10 },
          { name: "Cloud Services (AWS/Azure)", status: "locked", resources: 8 },
          { name: "DevOps & CI/CD", status: "locked", resources: 7 },
          { name: "Microservices", status: "locked", resources: 6 },
          { name: "Performance Optimization", status: "locked", resources: 5 },
        ]
      }
    ]
  },
  "Data Scientist": {
    description: "Analyze data and build ML models",
    stages: [
      {
        level: "Beginner",
        duration: "3-6 months",
        topics: [
          { name: "Python Programming", status: "completed", resources: 6 },
          { name: "Statistics & Mathematics", status: "in-progress", resources: 12 },
          { name: "Data Analysis (Pandas, NumPy)", status: "not-started", resources: 8 },
          { name: "Data Visualization", status: "not-started", resources: 5 },
        ]
      },
      {
        level: "Intermediate",
        duration: "6-12 months",
        topics: [
          { name: "Machine Learning Fundamentals", status: "not-started", resources: 10 },
          { name: "SQL & Database Management", status: "not-started", resources: 7 },
          { name: "Feature Engineering", status: "not-started", resources: 6 },
          { name: "Model Evaluation & Validation", status: "not-started", resources: 5 },
        ]
      },
      {
        level: "Advanced",
        duration: "12+ months",
        topics: [
          { name: "Deep Learning & Neural Networks", status: "locked", resources: 12 },
          { name: "Big Data Tools (Spark, Hadoop)", status: "locked", resources: 9 },
          { name: "MLOps & Model Deployment", status: "locked", resources: 8 },
          { name: "Natural Language Processing", status: "locked", resources: 10 },
        ]
      }
    ]
  },
  "Product Manager": {
    description: "Lead product strategy and development",
    stages: [
      {
        level: "Beginner",
        duration: "3-6 months",
        topics: [
          { name: "Product Management Basics", status: "completed", resources: 5 },
          { name: "User Research & Personas", status: "in-progress", resources: 6 },
          { name: "Agile & Scrum Methodologies", status: "not-started", resources: 4 },
          { name: "Basic Analytics Tools", status: "not-started", resources: 5 },
        ]
      },
      {
        level: "Intermediate",
        duration: "6-12 months",
        topics: [
          { name: "Product Roadmapping", status: "not-started", resources: 7 },
          { name: "Stakeholder Management", status: "not-started", resources: 6 },
          { name: "A/B Testing & Experimentation", status: "not-started", resources: 5 },
          { name: "Product Metrics & KPIs", status: "not-started", resources: 6 },
        ]
      },
      {
        level: "Advanced",
        duration: "12+ months",
        topics: [
          { name: "Product Strategy & Vision", status: "locked", resources: 8 },
          { name: "Go-to-Market Strategy", status: "locked", resources: 7 },
          { name: "P&L Management", status: "locked", resources: 6 },
          { name: "Cross-functional Leadership", status: "locked", resources: 7 },
        ]
      }
    ]
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "completed":
      return <CheckCircle2 className="h-5 w-5 text-primary" />;
    case "in-progress":
      return <Circle className="h-5 w-5 text-accent fill-accent" />;
    case "locked":
      return <Lock className="h-5 w-5 text-muted-foreground" />;
    default:
      return <Circle className="h-5 w-5 text-muted-foreground" />;
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "completed":
      return <Badge className="bg-primary/20 text-primary border-primary/30">Completed</Badge>;
    case "in-progress":
      return <Badge className="bg-accent/20 text-accent-foreground border-accent/30">In Progress</Badge>;
    case "locked":
      return <Badge variant="outline" className="text-muted-foreground">Locked</Badge>;
    default:
      return <Badge variant="outline">Not Started</Badge>;
  }
};

export default function Roadmap() {
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Career Roadmap</h1>
          <p className="text-muted-foreground">
            Follow a structured path to achieve your career goals
          </p>
        </div>

        <Tabs defaultValue="Software Engineer" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="Software Engineer">
              <Code className="h-4 w-4 mr-2" />
              Software Engineer
            </TabsTrigger>
            <TabsTrigger value="Data Scientist">
              <TrendingUp className="h-4 w-4 mr-2" />
              Data Scientist
            </TabsTrigger>
            <TabsTrigger value="Product Manager">
              <Briefcase className="h-4 w-4 mr-2" />
              Product Manager
            </TabsTrigger>
          </TabsList>

          {Object.entries(careerPaths).map(([career, data]) => (
            <TabsContent key={career} value={career} className="space-y-6">
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle>{career} Path</CardTitle>
                  <CardDescription>{data.description}</CardDescription>
                </CardHeader>
              </Card>

              {data.stages.map((stage) => (
                <Card key={stage.level}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl">{stage.level}</CardTitle>
                        <CardDescription>Estimated duration: {stage.duration}</CardDescription>
                      </div>
                      <Badge variant="outline" className="text-sm">
                        {stage.topics.filter(t => t.status === "completed").length} / {stage.topics.length} completed
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {stage.topics.map((topic, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/5 transition-colors"
                        >
                          <div className="flex items-center gap-4 flex-1">
                            {getStatusIcon(topic.status)}
                            <div className="flex-1">
                              <h4 className="font-medium text-foreground">{topic.name}</h4>
                              <p className="text-sm text-muted-foreground">
                                {topic.resources} learning resources available
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            {getStatusBadge(topic.status)}
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={topic.status === "locked"}
                            >
                              <BookOpen className="h-4 w-4 mr-2" />
                              Learn
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </AppLayout>
  );
}
