import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { Progress } from "@/src/components/ui/progress";
import { Badge } from "@/src/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { BookOpen, Video, FileText, ExternalLink, CheckCircle2, Circle } from "lucide-react";
import { NodeData } from "./CustomNode";
import { useState } from "react";
import { toast } from "sonner";

type Resource = {
  id: string;
  title: string;
  type: "article" | "video" | "course" | "documentation";
  url: string;
  duration?: string;
  completed?: boolean;
};

type NodeDetailsModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  nodeData: NodeData | null;
};

const mockResources: Record<string, Resource[]> = {
  "Programming Fundamentals": [
    { id: "1", title: "Introduction to Programming", type: "course", url: "#", duration: "4 weeks" },
    { id: "2", title: "Data Structures Basics", type: "video", url: "#", duration: "2h 30m" },
    { id: "3", title: "Algorithm Fundamentals", type: "article", url: "#", duration: "30m read" },
  ],
  "HTML & CSS": [
    { id: "1", title: "HTML5 Complete Guide", type: "documentation", url: "#", duration: "1h read" },
    { id: "2", title: "CSS Flexbox & Grid", type: "course", url: "#", duration: "2 weeks" },
    { id: "3", title: "Responsive Design Principles", type: "video", url: "#", duration: "1h 45m" },
  ],
  "JavaScript": [
    { id: "1", title: "Modern JavaScript ES6+", type: "course", url: "#", duration: "6 weeks" },
    { id: "2", title: "Async Programming", type: "video", url: "#", duration: "3h" },
    { id: "3", title: "JavaScript Design Patterns", type: "article", url: "#", duration: "45m read" },
  ],
  "React": [
    { id: "1", title: "React Official Tutorial", type: "documentation", url: "#", duration: "2h" },
    { id: "2", title: "React Hooks Masterclass", type: "course", url: "#", duration: "4 weeks" },
    { id: "3", title: "State Management with Redux", type: "video", url: "#", duration: "2h 30m" },
  ],
};

export default function NodeDetailsModal({ open, onOpenChange, nodeData }: NodeDetailsModalProps) {
  const [progress, setProgress] = useState(nodeData?.status === "completed" ? 100 : nodeData?.status === "in-progress" ? 45 : 0);
  const resources = nodeData ? (mockResources[nodeData.label] || []) : [];

  const getResourceIcon = (type: Resource["type"]) => {
    switch (type) {
      case "video": return <Video className="h-4 w-4" />;
      case "course": return <BookOpen className="h-4 w-4" />;
      case "article": return <FileText className="h-4 w-4" />;
      case "documentation": return <FileText className="h-4 w-4" />;
    }
  };

  const handleMarkComplete = () => {
    setProgress(100);
    toast.success("Topic marked as completed!");
  };

  const handleStartLearning = () => {
    setProgress(10);
    toast.success("Learning journey started!");
  };

  if (!nodeData) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto glass-card">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <DialogTitle className="text-2xl gradient-text">{nodeData.label}</DialogTitle>
            <Badge variant="outline" className="capitalize">{nodeData.category}</Badge>
          </div>
          <DialogDescription>
            Master this topic to advance in your career roadmap
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress Section */}
          <Card className="p-4 glass-card border-primary/20">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Your Progress</span>
                <span className="text-sm text-muted-foreground">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
              <div className="flex gap-2 mt-3">
                {progress === 0 && (
                  <Button onClick={handleStartLearning} className="gradient-primary">
                    Start Learning
                  </Button>
                )}
                {progress > 0 && progress < 100 && (
                  <Button onClick={handleMarkComplete} className="gradient-accent">
                    Mark as Complete
                  </Button>
                )}
                {progress === 100 && (
                  <div className="flex items-center gap-2 text-success">
                    <CheckCircle2 className="h-5 w-5" />
                    <span className="font-medium">Completed!</span>
                  </div>
                )}
              </div>
            </div>
          </Card>

          {/* Resources Tabs */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All ({resources.length})</TabsTrigger>
              <TabsTrigger value="courses">Courses</TabsTrigger>
              <TabsTrigger value="videos">Videos</TabsTrigger>
              <TabsTrigger value="articles">Articles</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-3 mt-4">
              {resources.map((resource) => (
                <Card key={resource.id} className="p-4 hover:border-primary/50 transition-colors cursor-pointer glass-card">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="mt-1 text-primary">
                        {getResourceIcon(resource.type)}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{resource.title}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary" className="text-xs capitalize">
                            {resource.type}
                          </Badge>
                          {resource.duration && (
                            <span className="text-xs text-muted-foreground">{resource.duration}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="courses" className="space-y-3 mt-4">
              {resources.filter(r => r.type === "course").map((resource) => (
                <Card key={resource.id} className="p-4 hover:border-primary/50 transition-colors cursor-pointer glass-card">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="mt-1 text-primary">
                        {getResourceIcon(resource.type)}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{resource.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{resource.duration}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="videos" className="space-y-3 mt-4">
              {resources.filter(r => r.type === "video").map((resource) => (
                <Card key={resource.id} className="p-4 hover:border-primary/50 transition-colors cursor-pointer glass-card">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="mt-1 text-primary">
                        {getResourceIcon(resource.type)}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{resource.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{resource.duration}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="articles" className="space-y-3 mt-4">
              {resources.filter(r => r.type === "article" || r.type === "documentation").map((resource) => (
                <Card key={resource.id} className="p-4 hover:border-primary/50 transition-colors cursor-pointer glass-card">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="mt-1 text-primary">
                        {getResourceIcon(resource.type)}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{resource.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{resource.duration}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
