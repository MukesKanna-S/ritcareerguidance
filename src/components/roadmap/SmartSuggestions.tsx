import { Card } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { Sparkles, TrendingUp, Zap } from "lucide-react";
import { NodeData } from "./CustomNode";

type Suggestion = {
  label: string;
  category: string;
  reason: string;
  priority: "high" | "medium" | "low";
};

type SmartSuggestionsProps = {
  completedNodes: string[];
  onAddSuggestion: (label: string, category: string) => void;
};

export default function SmartSuggestions({ completedNodes, onAddSuggestion }: SmartSuggestionsProps) {
  // Smart logic to suggest next topics based on completed nodes
  const generateSuggestions = (): Suggestion[] => {
    const suggestions: Suggestion[] = [];
    
    if (completedNodes.includes("Programming Fundamentals")) {
      if (!completedNodes.includes("HTML & CSS")) {
        suggestions.push({
          label: "HTML & CSS",
          category: "frontend",
          reason: "Essential for web development",
          priority: "high"
        });
      }
      if (!completedNodes.includes("JavaScript")) {
        suggestions.push({
          label: "JavaScript",
          category: "frontend",
          reason: "Core language for web apps",
          priority: "high"
        });
      }
    }
    
    if (completedNodes.includes("HTML & CSS") && completedNodes.includes("JavaScript")) {
      if (!completedNodes.includes("React")) {
        suggestions.push({
          label: "React",
          category: "frontend",
          reason: "Popular frontend framework",
          priority: "high"
        });
      }
      if (!completedNodes.includes("TypeScript")) {
        suggestions.push({
          label: "TypeScript",
          category: "frontend",
          reason: "Type-safe JavaScript",
          priority: "medium"
        });
      }
    }
    
    if (completedNodes.includes("JavaScript")) {
      if (!completedNodes.includes("Node.js")) {
        suggestions.push({
          label: "Node.js",
          category: "backend",
          reason: "Backend JavaScript runtime",
          priority: "medium"
        });
      }
    }
    
    if (completedNodes.includes("React") || completedNodes.includes("Node.js")) {
      if (!completedNodes.includes("Databases")) {
        suggestions.push({
          label: "Databases",
          category: "database",
          reason: "Store and manage data",
          priority: "medium"
        });
      }
    }

    if (completedNodes.includes("Databases") && completedNodes.includes("Node.js")) {
      if (!completedNodes.includes("REST APIs")) {
        suggestions.push({
          label: "REST APIs",
          category: "backend",
          reason: "Connect frontend to backend",
          priority: "high"
        });
      }
    }

    // Career path specific suggestions
    if (completedNodes.length >= 3 && !completedNodes.includes("Git & Version Control")) {
      suggestions.push({
        label: "Git & Version Control",
        category: "tools",
        reason: "Essential developer skill",
        priority: "high"
      });
    }

    if (completedNodes.length >= 5 && !completedNodes.includes("Testing")) {
      suggestions.push({
        label: "Testing",
        category: "tools",
        reason: "Write reliable code",
        priority: "medium"
      });
    }

    return suggestions.slice(0, 5); // Return top 5 suggestions
  };

  const suggestions = generateSuggestions();

  if (suggestions.length === 0) {
    return (
      <Card className="p-6 glass-card border-primary/20 text-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold mb-1">Complete topics to get suggestions</h3>
            <p className="text-sm text-muted-foreground">
              Mark topics as completed to receive personalized recommendations
            </p>
          </div>
        </div>
      </Card>
    );
  }

  const getPriorityIcon = (priority: Suggestion["priority"]) => {
    switch (priority) {
      case "high": return <Zap className="h-4 w-4 text-warning" />;
      case "medium": return <TrendingUp className="h-4 w-4 text-primary" />;
      case "low": return <Sparkles className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getPriorityColor = (priority: Suggestion["priority"]) => {
    switch (priority) {
      case "high": return "border-warning/50 bg-warning/5";
      case "medium": return "border-primary/50 bg-primary/5";
      case "low": return "border-muted/50 bg-muted/5";
    }
  };

  return (
    <Card className="p-4 glass-card border-primary/20">
      <div className="flex items-center gap-2 mb-4">
        <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center">
          <Sparkles className="h-4 w-4 text-white" />
        </div>
        <div>
          <h3 className="font-semibold">Smart Suggestions</h3>
          <p className="text-xs text-muted-foreground">Based on your progress</p>
        </div>
      </div>

      <div className="space-y-3">
        {suggestions.map((suggestion, index) => (
          <Card
            key={index}
            className={`p-3 transition-all hover:shadow-md cursor-pointer ${getPriorityColor(suggestion.priority)}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2 flex-1">
                {getPriorityIcon(suggestion.priority)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-sm">{suggestion.label}</h4>
                    <Badge variant="outline" className="text-xs capitalize">
                      {suggestion.category}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{suggestion.reason}</p>
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="shrink-0 hover:bg-primary hover:text-primary-foreground"
                onClick={() => onAddSuggestion(suggestion.label, suggestion.category)}
              >
                Add
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </Card>
  );
}
