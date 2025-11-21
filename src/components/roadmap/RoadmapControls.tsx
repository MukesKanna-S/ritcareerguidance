import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/components/ui/select";
import { Plus, Download, Upload, Trash2 } from "lucide-react";
import { useState } from "react";

type RoadmapControlsProps = {
  onAddNode: (label: string, category: string, status: string) => void;
  onClearRoadmap: () => void;
  onExport: () => void;
  onImport: (data: any) => void;
};

export default function RoadmapControls({ 
  onAddNode, 
  onClearRoadmap, 
  onExport,
  onImport 
}: RoadmapControlsProps) {
  const [newNodeLabel, setNewNodeLabel] = useState("");
  const [category, setCategory] = useState("frontend");
  const [status, setStatus] = useState("not-started");

  const handleAddNode = () => {
    if (newNodeLabel.trim()) {
      onAddNode(newNodeLabel, category, status);
      setNewNodeLabel("");
    }
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target?.result as string);
          onImport(data);
        } catch (error) {
          console.error("Failed to import roadmap:", error);
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <Card className="p-4 space-y-4">
      <h3 className="font-semibold text-foreground">Add Topic</h3>
      
      <div className="space-y-3">
        <div>
          <Label htmlFor="topic-name">Topic Name</Label>
          <Input
            id="topic-name"
            value={newNodeLabel}
            onChange={(e) => setNewNodeLabel(e.target.value)}
            placeholder="e.g., React Hooks"
            onKeyDown={(e) => e.key === "Enter" && handleAddNode()}
          />
        </div>

        <div>
          <Label htmlFor="category">Category</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger id="category">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="frontend">Frontend</SelectItem>
              <SelectItem value="backend">Backend</SelectItem>
              <SelectItem value="database">Database</SelectItem>
              <SelectItem value="devops">DevOps</SelectItem>
              <SelectItem value="soft-skills">Soft Skills</SelectItem>
              <SelectItem value="tools">Tools</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="status">Status</Label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger id="status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="not-started">Not Started</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button onClick={handleAddNode} className="w-full">
          <Plus className="h-4 w-4 mr-2" />
          Add Topic
        </Button>
      </div>

      <div className="border-t pt-4 space-y-2">
        <Button variant="outline" onClick={onExport} className="w-full">
          <Download className="h-4 w-4 mr-2" />
          Export Roadmap
        </Button>
        
        <Button variant="outline" className="w-full" asChild>
          <label htmlFor="import-file" className="cursor-pointer">
            <Upload className="h-4 w-4 mr-2" />
            Import Roadmap
            <input
              id="import-file"
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleImportFile}
            />
          </label>
        </Button>

        <Button variant="outline" onClick={onClearRoadmap} className="w-full text-destructive">
          <Trash2 className="h-4 w-4 mr-2" />
          Clear All
        </Button>
      </div>
    </Card>
  );
}
