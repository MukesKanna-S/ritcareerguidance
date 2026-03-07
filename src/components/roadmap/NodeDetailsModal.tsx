import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { Progress } from "@/src/components/ui/progress";
import { Badge } from "@/src/components/ui/badge";
import { BookOpen, Video, FileText, ExternalLink, CheckCircle2, CheckSquare, Square } from "lucide-react";
import { NodeData } from "./CustomNode";
import { useState, useEffect } from "react";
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
  onUpdateProgress?: (nodeId: string, resources: Resource[]) => void;
};

const defaultResources: Resource[] = [
  { id: "1", title: "Introduction to Topic", type: "article", url: "https://www.youtube.com/results?search_query=programming+basics", duration: "10m read", completed: false },
  { id: "2", title: "Deep Dive Video", type: "video", url: "https://www.youtube.com/results?search_query=programming+tutorial", duration: "20m", completed: false },
  { id: "3", title: "Practical Exercise", type: "course", url: "https://www.udemy.com/courses/search/?src=ukw&q=programming", duration: "1h", completed: false },
];

export default function NodeDetailsModal({ open, onOpenChange, nodeData, onUpdateProgress }: NodeDetailsModalProps) {
  const [resources, setResources] = useState<Resource[]>([]);

  useEffect(() => {
    if (nodeData) {
      if (nodeData.resourceLinks && nodeData.resourceLinks.length > 0) {
        setResources(nodeData.resourceLinks.map((r, index) => ({
          id: `res-${index}`,
          title: r.title,
          type: r.type as Resource["type"],
          url: r.url,
          completed: nodeData.status === 'completed'
        })));
      } else {
        setResources(defaultResources.map(r => ({ ...r, completed: nodeData.status === 'completed' })));
      }
    }
  }, [nodeData]);

  const progress = Math.round((resources.filter(r => r.completed).length / resources.length) * 100) || 0;

  const getResourceIcon = (type: Resource["type"]) => {
    switch (type) {
      case "video": return <Video className="h-4 w-4" />;
      case "course": return <BookOpen className="h-4 w-4" />;
      case "article": return <FileText className="h-4 w-4" />;
      case "documentation": return <FileText className="h-4 w-4" />;
    }
  };

  const toggleResource = (id: string) => {
    const updated = resources.map(r =>
      r.id === id ? { ...r, completed: !r.completed } : r
    );
    setResources(updated);

    if (nodeData && onUpdateProgress) {
      onUpdateProgress(nodeData.label, updated);
    }
  };

  const handleStartCourse = async () => {
    if (!nodeData) return;

    try {
      toast.loading("Enrolling in course...");

      // Generate deterministic ID
      const generateId = (str: string) => {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
          const char = str.charCodeAt(i);
          hash = ((hash << 5) - hash) + char;
          hash = hash & hash;
        }
        return `course-${Math.abs(hash)}`;
      };

      const courseId = generateId(nodeData.label);

      const response = await fetch('/api/courses/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: courseId,
          title: nodeData.label,
          category: nodeData.category || 'Roadmap',
          description: nodeData.description
        }),
      });

      if (response.ok) {
        toast.dismiss();
        toast.success(`Successfully enrolled in ${nodeData.label}! Check Learning Resources.`);
      } else {
        const errorData = await response.json();
        toast.dismiss();
        toast.error(errorData.error || "Failed to enroll. Please try again.");
      }
    } catch (error) {
      console.error("Enrollment error:", error);
      toast.dismiss();
      toast.error("Failed to enroll.");
    }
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
                <span className="text-sm font-medium">Topic Progress</span>
                <span className="text-sm text-muted-foreground">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
              <div className="flex gap-2 mt-3 justify-between items-center">
                <div className="text-xs text-muted-foreground">
                  {resources.filter(r => r.completed).length} of {resources.length} resources completed
                </div>
                {progress === 100 ? (
                  <Badge className="bg-success text-white hover:bg-success/90">
                    <CheckCircle2 className="h-3 w-3 mr-1" /> Completed
                  </Badge>
                ) : (
                  <Button size="sm" onClick={handleStartCourse} className="gradient-primary">
                    Start Course
                  </Button>
                )}
              </div>
            </div>
          </Card>

          {/* Resources List */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg">Learning Resources</h3>
            {resources.map((resource) => (
              <Card key={resource.id} className={`p-4 transition-all glass-card ${resource.completed ? 'border-success/50 bg-success/5' : 'hover:border-primary/50'}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div className={`mt-1 ${resource.completed ? 'text-success' : 'text-primary'}`}>
                      {getResourceIcon(resource.type)}
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-medium ${resource.completed ? 'text-muted-foreground line-through' : ''}`}>
                        <a href={resource.url} target="_blank" rel="noopener noreferrer" className="hover:underline decoration-primary underline-offset-4">
                          {resource.title}
                        </a>
                      </h4>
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

                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" asChild>
                      <a href={resource.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleResource(resource.id)}
                      className={resource.completed ? "text-success hover:text-success/80" : "text-muted-foreground hover:text-primary"}
                    >
                      {resource.completed ? <CheckSquare className="h-5 w-5" /> : <Square className="h-5 w-5" />}
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
