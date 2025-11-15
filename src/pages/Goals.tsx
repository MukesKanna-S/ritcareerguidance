import { useState, useEffect, useMemo } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Target, Plus, Calendar, TrendingUp, CheckCircle2, Clock, Trash2, Edit } from "lucide-react";
import { toast } from "sonner";

type Milestone = {
  name: string;
  done: boolean;
};

type Goal = {
  id: number;
  title: string;
  description: string;
  category: string;
  progress: number;
  deadline: string;
  status: "in-progress" | "completed";
  milestones: Milestone[];
};

const initialGoals: Goal[] = [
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
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Learning",
    deadline: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("goals");
    if (saved) {
      setGoals(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  const stats = useMemo(() => {
    const active = goals.filter((g) => g.status === "in-progress").length;
    const completed = goals.filter((g) => g.status === "completed").length;
    const avgProgress = active > 0
      ? Math.round(goals.filter((g) => g.status === "in-progress").reduce((sum, g) => sum + g.progress, 0) / active)
      : 0;
    return { active, completed, avgProgress };
  }, [goals]);

  const updateProgress = (goalId: number) => {
    setGoals((prev) =>
      prev.map((goal) => {
        if (goal.id === goalId) {
          const doneMilestones = goal.milestones.filter((m) => m.done).length;
          const totalMilestones = goal.milestones.length;
          const newProgress = totalMilestones > 0 ? Math.round((doneMilestones / totalMilestones) * 100) : 0;
          const newStatus = newProgress === 100 ? "completed" : "in-progress";
          return { ...goal, progress: newProgress, status: newStatus };
        }
        return goal;
      })
    );
    toast.success("Progress updated!");
  };

  const toggleMilestone = (goalId: number, milestoneIndex: number) => {
    setGoals((prev) =>
      prev.map((goal) => {
        if (goal.id === goalId) {
          const updatedMilestones = [...goal.milestones];
          updatedMilestones[milestoneIndex] = {
            ...updatedMilestones[milestoneIndex],
            done: !updatedMilestones[milestoneIndex].done,
          };
          return { ...goal, milestones: updatedMilestones };
        }
        return goal;
      })
    );
    setTimeout(() => updateProgress(goalId), 100);
  };

  const handleOpenDialog = (goal?: Goal) => {
    if (goal) {
      setEditingGoal(goal);
      setFormData({
        title: goal.title,
        description: goal.description,
        category: goal.category,
        deadline: goal.deadline,
      });
    } else {
      setEditingGoal(null);
      setFormData({
        title: "",
        description: "",
        category: "Learning",
        deadline: "",
      });
    }
    setIsDialogOpen(true);
  };

  const handleSaveGoal = () => {
    if (!formData.title || !formData.description || !formData.deadline) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (editingGoal) {
      setGoals((prev) =>
        prev.map((goal) =>
          goal.id === editingGoal.id
            ? { ...goal, ...formData, progress: goal.progress }
            : goal
        )
      );
      toast.success("Goal updated!");
    } else {
      const newGoal: Goal = {
        id: Date.now(),
        ...formData,
        progress: 0,
        status: "in-progress",
        milestones: [],
      };
      setGoals((prev) => [...prev, newGoal]);
      toast.success("Goal created!");
    }
    setIsDialogOpen(false);
  };

  const handleDeleteGoal = (goalId: number) => {
    setGoals((prev) => prev.filter((goal) => goal.id !== goalId));
    toast.success("Goal deleted!");
  };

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
          <Button onClick={() => handleOpenDialog()}>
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
              <div className="text-3xl font-bold text-foreground">{stats.active}</div>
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
              <div className="text-3xl font-bold text-foreground">{stats.completed}</div>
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
              <div className="text-3xl font-bold text-foreground">{stats.avgProgress}%</div>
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
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleOpenDialog(goal)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDeleteGoal(goal.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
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
                        className="flex items-center gap-2 p-2 rounded-md border bg-card cursor-pointer hover:bg-accent/5 transition-colors"
                        onClick={() => toggleMilestone(goal.id, idx)}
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

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingGoal ? "Edit Goal" : "Create New Goal"}</DialogTitle>
              <DialogDescription>
                {editingGoal ? "Update your goal details" : "Set a new career goal to track your progress"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Complete React Advanced Course"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe your goal..."
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Learning">Learning</SelectItem>
                      <SelectItem value="Career">Career</SelectItem>
                      <SelectItem value="Project">Project</SelectItem>
                      <SelectItem value="Skill">Skill</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deadline">Deadline *</Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSaveGoal}>Save Goal</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
}
