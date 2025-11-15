import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Target, Plus, Calendar, TrendingUp, CheckCircle2, Clock } from "lucide-react";

const goals = [
  {
    id: 1,
    title: "Complete React Advanced Course",
    description: "Master advanced React patterns including hooks, context, and performance optimization",
    category: "Learning",
    progress: 65,
    deadline: "2024-03-15",
    status: "in-progress",
    milestones: [
      { name: "Complete Hooks Module", done: true },
      { name: "Build Context API Project", done: true },
      { name: "Performance Optimization", done: false },
      { name: "Final Project", done: false },
    ]
  },
  {
    id: 2,
    title: "Land Senior Developer Role",
    description: "Secure a senior developer position at a leading tech company",
    category: "Career",
    progress: 40,
    deadline: "2024-06-30",
    status: "in-progress",
    milestones: [
      { name: "Update Resume", done: true },
      { name: "Build Portfolio Projects", done: true },
      { name: "Apply to 20 Companies", done: false },
      { name: "Attend 5 Interviews", done: false },
    ]
  },
  {
    id: 3,
    title: "Build Personal SaaS Product",
    description: "Launch a production-ready SaaS application with paying customers",
    category: "Project",
    progress: 25,
    deadline: "2024-08-01",
    status: "in-progress",
    milestones: [
      { name: "Market Research", done: true },
      { name: "MVP Development", done: false },
      { name: "Beta Testing", done: false },
      { name: "Launch", done: false },
    ]
  },
  {
    id: 4,
    title: "Master System Design",
    description: "Complete system design course and practice with mock interviews",
    category: "Skill",
    progress: 100,
    deadline: "2024-01-30",
    status: "completed",
    milestones: [
      { name: "Complete Course", done: true },
      { name: "Practice Problems", done: true },
      { name: "Mock Interviews", done: true },
      { name: "Build Real System", done: true },
    ]
  },
];

const getCategoryColor = (category: string) => {
  switch (category) {
    case "Learning":
      return "bg-primary/20 text-primary border-primary/30";
    case "Career":
      return "bg-accent/20 text-accent-foreground border-accent/30";
    case "Project":
      return "bg-secondary/20 text-secondary-foreground border-secondary/30";
    case "Skill":
      return "bg-muted text-muted-foreground border-muted/30";
    default:
      return "";
  }
};

export default function Goals() {
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Career Goals</h1>
            <p className="text-muted-foreground">
              Set, track, and achieve your career objectives
            </p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Goal
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Active Goals</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">3</div>
              <p className="text-sm text-muted-foreground mt-1">Currently working on</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Completed</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">1</div>
              <p className="text-sm text-muted-foreground mt-1">Goals achieved</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Avg Progress</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">57%</div>
              <p className="text-sm text-muted-foreground mt-1">Across active goals</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {goals.map((goal) => (
            <Card key={goal.id} className={goal.status === "completed" ? "opacity-75" : ""}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-xl">{goal.title}</CardTitle>
                      <Badge className={getCategoryColor(goal.category)}>
                        {goal.category}
                      </Badge>
                      {goal.status === "completed" && (
                        <Badge className="bg-primary/20 text-primary border-primary/30">
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          Completed
                        </Badge>
                      )}
                    </div>
                    <CardDescription>{goal.description}</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">Edit</Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium text-foreground">{goal.progress}%</span>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Deadline: {new Date(goal.deadline).toLocaleDateString()}</span>
                  <Clock className="h-4 w-4 ml-4" />
                  <span>
                    {Math.ceil((new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days remaining
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-foreground">Milestones</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {goal.milestones.map((milestone, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 p-2 rounded-md border bg-card"
                      >
                        {milestone.done ? (
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                        ) : (
                          <div className="h-4 w-4 rounded-full border-2 border-muted-foreground flex-shrink-0" />
                        )}
                        <span className={`text-sm ${milestone.done ? "text-muted-foreground line-through" : "text-foreground"}`}>
                          {milestone.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
