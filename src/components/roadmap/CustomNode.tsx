import { memo } from "react";
import { Handle, Position, NodeProps } from "reactflow";
import { Badge } from "@/src/components/ui/badge";
import { CheckCircle2, Circle, Lock } from "lucide-react";

export interface NodeData {
  label: string;
  status: "locked" | "not-started" | "in-progress" | "completed";
  category: string;
  resources: number;
  link?: string;
  description?: string;
  resourceLinks?: {
    title: string;
    url: string;
    type: "article" | "video" | "course" | "documentation" | "interactive" | "book";
  }[];
}

const CustomNode = memo(({ data }: NodeProps<NodeData>) => {
  const getStatusIcon = () => {
    switch (data.status) {
      case "completed":
        return <CheckCircle2 className="h-4 w-4 text-primary" />;
      case "in-progress":
        return <Circle className="h-4 w-4 text-accent fill-accent" />;
      case "locked":
        return <Lock className="h-4 w-4 text-muted-foreground" />;
      default:
        return <Circle className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getBorderColor = () => {
    switch (data.status) {
      case "completed":
        return "border-primary";
      case "in-progress":
        return "border-accent";
      default:
        return "border-border";
    }
  };

  return (
    <div className={`px-4 py-3 rounded-lg border-2 bg-card shadow-md min-w-[200px] ${getBorderColor()}`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 !bg-primary" />

      <div className="flex items-start gap-2">
        {getStatusIcon()}
        <div className="flex-1">
          <div className="font-medium text-sm text-foreground">{data.label}</div>
          <div className="flex gap-2 mt-1">
            <Badge variant="outline" className="text-xs">{data.category}</Badge>
            {data.resources && (
              <span className="text-xs text-muted-foreground">{data.resources} resources</span>
            )}
          </div>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3 !bg-primary" />
    </div>
  );
});

CustomNode.displayName = "CustomNode";

export default CustomNode;
