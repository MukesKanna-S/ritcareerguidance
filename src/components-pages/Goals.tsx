"use client"

import { useState, useEffect, useMemo } from "react";
import { AppLayout } from "@/src/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Badge } from "@/src/components/ui/badge";
import { Progress } from "@/src/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/src/components/ui/dialog";
import { Label } from "@/src/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Target, Plus, Calendar, TrendingUp, CheckCircle2, Clock, Trash2, Edit, X, ListChecks } from "lucide-react";
import { toast } from "sonner";
import { addActivity } from "@/src/lib/activity";

type Milestone = {
  name: string;
  done: boolean;
};

type Goal = {
  id: string;
  title: string;
  description: string;
  category: string;
  progress: number;
  deadline: string;
  status: "in-progress" | "completed";
  milestones: Milestone[];
};

const getFutureDate = (monthsAhead: number) => {
  const date = new Date();
  date.setMonth(date.getMonth() + monthsAhead);
  return date.toISOString().split('T')[0];
};

const initialGoals: Omit<Goal, 'id' | 'progress' | 'status'>[] = [
  {
    title: "Land Senior Developer Role",
    description: "Secure a senior developer position at a leading tech company",
    category: "Career",
    deadline: getFutureDate(6),
    milestones: [
      { name: "Update Resume", done: false },
      { name: "Build Portfolio Projects", done: false },
      { name: "Apply to 20 Companies", done: false },
      { name: "Attend 5 Interviews", done: false },
    ]
  },
  {
    title: "Master System Design",
    description: "Complete system design course and practice with mock interviews",
    category: "Skill",
    deadline: getFutureDate(3),
    milestones: [
      { name: "Complete Course", done: false },
      { name: "Practice Problems", done: false },
      { name: "Mock Interviews", done: false },
      { name: "Build Real System", done: false },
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
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Learning",
    deadline: "",
  });
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [newMilestone, setNewMilestone] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadGoals = async () => {
      // Try to load from API
      try {
        const response = await fetch("/api/goals");

        if (response.ok) {
          const data = await response.json();
          if (data.goals && data.goals.length > 0) {
            // Convert API goals to local format
            const apiGoals = data.goals.map((g: any) => ({
              id: g.id,
              title: g.title,
              description: g.description,
              category: g.category,
              progress: g.progress,
              deadline: g.deadline,
              status: g.status,
              milestones: g.milestones?.map((m: any) => ({
                name: m.name,
                done: m.done,
              })) || [],
            }));
            setGoals(apiGoals);
          } else {
            // If no goals exist in DB, create initial default goals
            const createdGoals: Goal[] = [];
            for (const goal of initialGoals) {
              const res = await fetch("/api/goals", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  title: goal.title,
                  description: goal.description,
                  category: goal.category,
                  deadline: new Date(goal.deadline).toISOString(),
                  milestones: goal.milestones.map((m, idx) => ({
                    name: m.name,
                    done: false,
                    order: idx,
                  })),
                }),
              });
              if (res.ok) {
                const data = await res.json();
                if (data.goal) {
                  createdGoals.push({
                    id: data.goal.id,
                    title: data.goal.title,
                    description: data.goal.description,
                    category: data.goal.category,
                    deadline: data.goal.deadline,
                    progress: data.goal.progress,
                    status: data.goal.status,
                    milestones: data.goal.milestones?.map((m: any) => ({
                      name: m.name,
                      done: m.done,
                    })) || [],
                  });
                }
              }
            }
            if (createdGoals.length > 0) {
              setGoals(createdGoals);
              toast.success("Initialized sample career goals!");
            }
          }
        }
      } catch (error) {
        console.error("Failed to load goals from API:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadGoals();
  }, []); // Only run once on mount



  const stats = useMemo(() => {
    const active = goals.filter((g) => g.status === "in-progress").length;
    const completed = goals.filter((g) => g.status === "completed").length;
    const avgProgress = active > 0
      ? Math.round(goals.filter((g) => g.status === "in-progress").reduce((sum, g) => sum + g.progress, 0) / active)
      : 0;
    return { active, completed, avgProgress };
  }, [goals]);

  const updateProgress = (goalId: string) => {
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

  const toggleMilestone = async (goalId: string, milestoneIndex: number) => {
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return;

    const milestone = goal.milestones[milestoneIndex];
    const newDoneState = !milestone.done;

    // Optimistically update UI
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id === goalId) {
          const updatedMilestones = [...g.milestones];
          updatedMilestones[milestoneIndex] = {
            ...updatedMilestones[milestoneIndex],
            done: newDoneState,
          };

          const doneCount = updatedMilestones.filter(m => m.done).length;
          const totalCount = updatedMilestones.length;
          const newProgress = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
          const newStatus = newProgress === 100 ? "completed" : "in-progress";

          return {
            ...g,
            milestones: updatedMilestones,
            progress: newProgress,
            status: newStatus as "in-progress" | "completed"
          };
        }
        return g;
      })
    );

    if (newDoneState) {
      addActivity(`Completed milestone: ${milestone.name}`, 'CheckCircle2');
    }

    // Sync with API
    try {
      const response = await fetch(`/api/goals/${goalId}/milestones`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          milestoneIndex: milestoneIndex,
          done: newDoneState,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        // Update goal with server response (includes recalculated progress)
        if (data.goal) {
          setGoals((prev) =>
            prev.map((g) =>
              g.id === goalId
                ? {
                  ...g,
                  progress: data.goal.progress,
                  status: data.goal.status,
                  milestones: data.goal.milestones?.map((m: any) => ({
                    name: m.name,
                    done: m.done,
                  })) || g.milestones,
                }
                : g
            )
          );
        } else {
          // Fallback: recalculate progress locally
          setTimeout(() => updateProgress(goalId), 100);
        }
      } else {
        // Revert on error
        setGoals((prev) =>
          prev.map((g) => {
            if (g.id === goalId) {
              const revertedMilestones = [...g.milestones];
              revertedMilestones[milestoneIndex] = {
                ...revertedMilestones[milestoneIndex],
                done: !newDoneState,
              };
              return { ...g, milestones: revertedMilestones };
            }
            return g;
          })
        );
        toast.error("Failed to update milestone");
      }
    } catch (error) {
      console.error("Failed to sync milestone:", error);
      // Revert on error
      setGoals((prev) =>
        prev.map((g) => {
          if (g.id === goalId) {
            const revertedMilestones = [...g.milestones];
            revertedMilestones[milestoneIndex] = {
              ...revertedMilestones[milestoneIndex],
              done: !newDoneState,
            };
            return { ...g, milestones: revertedMilestones };
          }
          return g;
        })
      );
      toast.error("Failed to update milestone");
    }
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
      setMilestones(goal.milestones || []);
    } else {
      setEditingGoal(null);
      setFormData({
        title: "",
        description: "",
        category: "Learning",
        deadline: "",
      });
      setMilestones([]);
    }
    setIsDialogOpen(true);
  };

  const handleAddMilestone = () => {
    if (newMilestone.trim()) {
      setMilestones([...milestones, { name: newMilestone.trim(), done: false }]);
      setNewMilestone("");
    }
  };

  const handleRemoveMilestone = (index: number) => {
    setMilestones(milestones.filter((_, i) => i !== index));
  };

  const handleSaveGoal = async () => {
    if (!formData.title || !formData.description || !formData.deadline) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      if (editingGoal) {
        // Update existing goal
        const updatedGoal = {
          ...editingGoal,
          ...formData,
          milestones: milestones,
        };

        setGoals((prev) =>
          prev.map((goal) =>
            goal.id === editingGoal.id ? updatedGoal : goal
          )
        );

        // Sync with API
        try {
          await fetch(`/api/goals/${editingGoal.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              title: formData.title,
              description: formData.description,
              category: formData.category,
              deadline: formData.deadline,
              milestones: milestones.map((m, idx) => ({
                name: m.name,
                done: m.done,
                order: idx,
              })),
            }),
          });
        } catch (error) {
          console.error("Failed to sync goal:", error);
        }

        toast.success("Goal updated! ✅");
      } else {
        // Create new goal
        const newGoal: Goal = {
          id: `temp-${Date.now()}`,
          ...formData,
          progress: 0,
          status: "in-progress",
          milestones: milestones,
        };

        setGoals((prev) => [...prev, newGoal]);

        // Sync with API
        try {
          const response = await fetch("/api/goals", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              title: formData.title,
              description: formData.description,
              category: formData.category,
              deadline: formData.deadline,
              milestones: milestones.map((m, idx) => ({
                name: m.name,
                done: false,
                order: idx,
              })),
            }),
          });

          if (response.ok) {
            const data = await response.json();
            if (data.goal) {
              // Replace the temp goal with the real server goal
              const serverGoal: Goal = {
                id: data.goal.id,
                title: data.goal.title,
                description: data.goal.description,
                category: data.goal.category,
                progress: data.goal.progress,
                deadline: data.goal.deadline,
                status: data.goal.status,
                milestones: data.goal.milestones?.map((m: any) => ({
                  name: m.name,
                  done: m.done,
                })) || [],
              };
              setGoals((prev) =>
                prev.map((g) => (g.id === newGoal.id ? serverGoal : g))
              );
            }
          } else {
            const errorData = await response.json();
            console.error("Server creation error:", errorData);
            toast.error(errorData.error || "Problem saving goal to database");
          }
        } catch (error) {
          console.error("Failed to sync goal:", error);
        }

        toast.success("Goal created! ✅");
        addActivity(`Set new goal: ${formData.title}`, 'TrendingUp');
      }

      setIsDialogOpen(false);
      setMilestones([]);
      setNewMilestone("");
    } catch (error) {
      toast.error("Failed to save goal. Please try again.");
    }
  };

  const handleDeleteGoal = async (goalId: string) => {
    try {
      setGoals((prev) => prev.filter((goal) => goal.id !== goalId));

      // Sync with API
      try {
        await fetch(`/api/goals/${goalId}`, {
          method: "DELETE",
        });
      } catch (error) {
        console.error("Failed to sync deletion:", error);
      }

      toast.success("Goal deleted! ✅");
    } catch (error) {
      toast.error("Failed to delete goal. Please try again.");
    }
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold gradient-text mb-2">Career Goals</h1>
            <p className="text-muted-foreground">
              Set, track, and achieve your career objectives
            </p>
          </div>
          <Button onClick={() => handleOpenDialog()} className="hover:glow-accent">
            <Plus className="h-4 w-4 mr-2" />
            New Goal
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="glass-card border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg gradient-text">Active Goals</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.active}</div>
              <p className="text-sm text-muted-foreground mt-1">Currently working on</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg gradient-text">Completed</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.completed}</div>
              <p className="text-sm text-muted-foreground mt-1">Goals achieved</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg gradient-text">Avg Progress</CardTitle>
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
            <Card key={goal.id} className={`glass-card transition-all hover:border-accent/50 ${goal.status === "completed" ? "opacity-75" : "hover:glow-accent"}`}>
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
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingGoal ? "Edit Goal" : "Create New Goal"}</DialogTitle>
              <DialogDescription>
                {editingGoal ? "Update your goal details" : "Set a new career goal to track your progress"}
              </DialogDescription>
            </DialogHeader>
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="details">Goal Details</TabsTrigger>
                <TabsTrigger value="milestones" className="gap-2">
                  <ListChecks className="h-4 w-4" />
                  Milestones ({milestones.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-4 mt-4">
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
              </TabsContent>

              <TabsContent value="milestones" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label>Add Milestone</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="e.g., Complete Hooks Module"
                      value={newMilestone}
                      onChange={(e) => setNewMilestone(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          handleAddMilestone();
                        }
                      }}
                    />
                    <Button type="button" onClick={handleAddMilestone} size="icon">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Milestones ({milestones.length})</Label>
                  {milestones.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No milestones added yet. Add milestones to break down your goal into manageable steps.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {milestones.map((milestone, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 p-2 rounded-md border bg-card"
                        >
                          <div className="flex-1 flex items-center gap-2">
                            <div className="h-4 w-4 rounded-full border-2 border-muted-foreground" />
                            <span className="text-sm">{milestone.name}</span>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => handleRemoveMilestone(index)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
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
