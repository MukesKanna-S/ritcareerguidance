"use client"

import { AppLayout } from "@/src/components/AppLayout";
import { Card } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { useCallback, useState, useEffect } from "react";
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  BackgroundVariant,
  MiniMap,
  Panel,
  NodeMouseHandler,
} from "reactflow";
import "reactflow/dist/style.css";
import CustomNode, { NodeData } from "@/src/components/roadmap/CustomNode";
import RoadmapControls from "@/src/components/roadmap/RoadmapControls";
import NodeDetailsModal from "@/src/components/roadmap/NodeDetailsModal";
import SmartSuggestions from "@/src/components/roadmap/SmartSuggestions";
import { Map, Pencil, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { frontendNodes, frontendEdges } from "@/src/data/roadmaps";

// Import Resource type from NodeDetailsModal
type Resource = {
  id: string;
  title: string;
  type: "article" | "video" | "course" | "documentation";
  url: string;
  duration?: string;
  completed?: boolean;
};

const nodeTypes = {
  custom: CustomNode,
};

export default function Roadmap() {
  const [activeTab, setActiveTab] = useState<"template" | "custom">("template");
  const [nodes, setNodes, onNodesChange] = useNodesState(frontendNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(frontendEdges);
  const [selectedNode, setSelectedNode] = useState<NodeData | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userProgress, setUserProgress] = useState<{ completedNodes: string[], nodeProgress: any }>({ completedNodes: [], nodeProgress: {} });
  const [activeRoadmapId, setActiveRoadmapId] = useState<string>("frontend-roadmap");

  // Fetch user progress on mount
  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const res = await fetch('/api/roadmaps');
        const data = await res.json();
        // In a real app, we'd pick the active roadmap. 
        // For this demo, we'll simulate finding the "Software Engineer" roadmap progress
        // or just use the first one if available.
        if (data && data.length > 0) {
          // Logic to extract progress
        }

        // For now, we'll rely on local state updates and the API response from progress updates
        // But we should try to load initial state if it exists.
        // Since we don't have a specific roadmap ID linked to the template yet, 
        // we'll assume a fresh start or use local storage/mock for the template ID.
      } catch (e) {
        console.error("Failed to fetch progress", e);
      }
    };
    fetchProgress();
  }, []);

  // Update node statuses based on completion and connections
  useEffect(() => {
    setNodes((nds) => {
      return nds.map((node) => {
        const isCompleted = userProgress.completedNodes.includes(node.data.label); // Using label as ID for simplicity in this demo template

        // Check if locked
        // A node is locked if ANY of its parents are NOT completed
        const parentIds = edges.filter(e => e.target === node.id).map(e => e.source);
        const parents = nds.filter(n => parentIds.includes(n.id));
        const allParentsCompleted = parents.every(p => userProgress.completedNodes.includes(p.data.label));

        // Root nodes (no parents) are always unlocked (not-started or in-progress/completed)
        const isLocked = parentIds.length > 0 && !allParentsCompleted;

        let status: NodeData['status'] = 'not-started';
        if (isCompleted) status = 'completed';
        else if (isLocked) status = 'locked';
        else if (userProgress.nodeProgress[node.data.label]) status = 'in-progress'; // If started resources

        return {
          ...node,
          data: {
            ...node.data,
            status
          }
        };
      });
    });
  }, [userProgress, edges, setNodes]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ ...params, animated: true }, eds)),
    [setEdges]
  );

  const handleNodeClick: NodeMouseHandler = useCallback((event, node) => {
    if (node.data.status === 'locked') {
      toast.error("Complete previous topics to unlock this one!");
      return;
    }
    setSelectedNode(node.data as NodeData);
    setModalOpen(true);
  }, []);

  const handleUpdateProgress = async (nodeLabel: string, resources: Resource[]) => {
    // Optimistic update
    const completedCount = resources.filter(r => r.completed).length;
    const isCompleted = completedCount === resources.length && resources.length > 0;

    setUserProgress(prev => {
      const newCompleted = isCompleted
        ? [...prev.completedNodes, nodeLabel]
        : prev.completedNodes.filter(l => l !== nodeLabel);

      return {
        ...prev,
        completedNodes: Array.from(new Set(newCompleted)),
        nodeProgress: {
          ...prev.nodeProgress,
          [nodeLabel]: resources
        }
      };
    });

    // API Call
    try {
      await fetch('/api/roadmaps/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roadmapId: activeRoadmapId,
          nodeId: nodeLabel, // Using label as ID for this template demo
          resources
        })
      });
    } catch (e) {
      console.error("Failed to save progress", e);
      toast.error("Failed to save progress");
    }
  };

  const handleAddNode = useCallback((label: string, category: string, status: string) => {
    const newNode: Node<NodeData> = {
      id: `${nodes.length + 1}`,
      type: "custom",
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: {
        label,
        status: status as NodeData["status"],
        category,
        resources: Math.floor(Math.random() * 10) + 3
      },
    };
    setNodes((nds) => [...nds, newNode]);
    toast.success("Topic added! Drag to position and connect it.");
  }, [nodes.length, setNodes]);

  const handleAddSuggestion = useCallback((label: string, category: string) => {
    handleAddNode(label, category, "not-started");
  }, [handleAddNode]);

  const handleClearRoadmap = useCallback(() => {
    setNodes([]);
    setEdges([]);
    toast.success("Roadmap cleared!");
  }, [setNodes, setEdges]);

  const handleExport = useCallback(() => {
    const roadmapData = {
      nodes,
      edges,
    };
    const dataStr = JSON.stringify(roadmapData, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-career-roadmap.json";
    link.click();
    toast.success("Roadmap exported!");
  }, [nodes, edges]);

  const handleImport = useCallback((data: any) => {
    if (data.nodes && data.edges) {
      setNodes(data.nodes);
      setEdges(data.edges);
      toast.success("Roadmap imported!");
    }
  }, [setNodes, setEdges]);

  const loadTemplate = useCallback((template: "frontend" | "backend" | "fullstack") => {
    if (template === "frontend") {
      setNodes(frontendNodes);
      setEdges(frontendEdges);
      setActiveRoadmapId("frontend-roadmap");
    } else if (template === "backend") {
      // Placeholder for backend roadmap
      setNodes([
        { id: "1", type: "custom", position: { x: 250, y: 0 }, data: { label: "Internet", status: "completed", category: "backend", resources: 4 } },
        { id: "2", type: "custom", position: { x: 250, y: 100 }, data: { label: "OS Concepts", status: "in-progress", category: "backend", resources: 8 } },
        { id: "3", type: "custom", position: { x: 250, y: 200 }, data: { label: "Languages", status: "not-started", category: "backend", resources: 10 } },
      ]);
      setEdges([
        { id: "e1-2", source: "1", target: "2", animated: true },
        { id: "e2-3", source: "2", target: "3" },
      ]);
      setActiveRoadmapId("backend-roadmap");
    } else {
      // Placeholder for fullstack
      setNodes(frontendNodes);
      setEdges(frontendEdges);
      setActiveRoadmapId("fullstack-roadmap");
    }
    toast.success(`${template.charAt(0).toUpperCase() + template.slice(1)} roadmap loaded!`);
  }, [setNodes, setEdges]);

  const completedNodeLabels = nodes
    .filter(node => node.data && (node.data as NodeData).status === "completed")
    .map(node => (node.data as NodeData).label);

  return (
    <AppLayout>
      <div className="h-[calc(100vh-4rem)] flex flex-col">
        <div className="p-6 border-b glass-card">
          <h1 className="text-3xl font-bold gradient-text mb-2">Interactive Career Roadmap</h1>
          <p className="text-muted-foreground">
            Drag topics, connect them, and build your personalized learning path
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="flex-1 flex flex-col">
          <div className="px-6 pt-4">
            <TabsList className="glass-card">
              <TabsTrigger value="template" className="data-[state=active]:gradient-primary data-[state=active]:text-white">
                <Map className="h-4 w-4 mr-2" />
                Templates
              </TabsTrigger>
              <TabsTrigger value="custom" className="data-[state=active]:gradient-accent data-[state=active]:text-white">
                <Pencil className="h-4 w-4 mr-2" />
                Custom Builder
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="template" className="flex-1 p-6 space-y-4 mt-0">
            <div className="grid grid-cols-3 gap-4">
              <Card className="p-4 cursor-pointer hover:border-primary transition-all hover:shadow-lg glass-card hover:glow" onClick={() => loadTemplate("frontend")}>
                <h3 className="font-semibold mb-2 gradient-text">Frontend Developer</h3>
                <p className="text-sm text-muted-foreground">HTML, CSS, JS, React path</p>
              </Card>
              <Card className="p-4 cursor-pointer hover:border-accent transition-all hover:shadow-lg glass-card hover:glow-accent" onClick={() => loadTemplate("backend")}>
                <h3 className="font-semibold mb-2 gradient-text">Backend Developer</h3>
                <p className="text-sm text-muted-foreground">Node.js, Databases, API path</p>
              </Card>
              <Card className="p-4 cursor-pointer hover:border-success transition-all hover:shadow-lg glass-card" onClick={() => loadTemplate("fullstack")}>
                <h3 className="font-semibold mb-2 gradient-text">Full Stack Developer</h3>
                <p className="text-sm text-muted-foreground">Complete web development path</p>
              </Card>
            </div>

            <Card className="flex-1 h-[calc(100vh-20rem)] glass-card">
              <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onNodeClick={handleNodeClick}
                nodeTypes={nodeTypes}
                fitView
              >
                <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
                <Controls className="glass-card" />
                <MiniMap zoomable pannable className="glass-card" />
                <Panel position="top-right" className="glass-card backdrop-blur p-3 rounded-lg border">
                  <div className="text-sm space-y-1">
                    <p className="font-medium gradient-text">Quick Tips:</p>
                    <p className="text-muted-foreground">• Click nodes for details</p>
                    <p className="text-muted-foreground">• Drag nodes to reposition</p>
                    <p className="text-muted-foreground">• Click handles to connect</p>
                    <p className="text-muted-foreground">• Scroll to zoom</p>
                  </div>
                </Panel>
              </ReactFlow>
            </Card>
          </TabsContent>

          <TabsContent value="custom" className="flex-1 flex gap-4 p-6 mt-0">
            <div className="w-80 space-y-4">
              <SmartSuggestions completedNodes={completedNodeLabels} onAddSuggestion={handleAddSuggestion} />
              <RoadmapControls
                onAddNode={handleAddNode}
                onClearRoadmap={handleClearRoadmap}
                onExport={handleExport}
                onImport={handleImport}
              />
            </div>

            <Card className="flex-1 h-[calc(100vh-12rem)] glass-card">
              <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onNodeClick={handleNodeClick}
                nodeTypes={nodeTypes}
                fitView
              >
                <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
                <Controls className="glass-card" />
                <MiniMap zoomable pannable className="glass-card" />
                <Panel position="top-right" className="glass-card backdrop-blur p-3 rounded-lg border">
                  <div className="text-sm space-y-1">
                    <p className="font-medium gradient-text">Build Your Path:</p>
                    <p className="text-muted-foreground">• Add topics from the left</p>
                    <p className="text-muted-foreground">• Click nodes for resources</p>
                    <p className="text-muted-foreground">• Drag to arrange</p>
                    <p className="text-muted-foreground">• Connect dependencies</p>
                    <p className="text-muted-foreground">• Export when done!</p>
                  </div>
                </Panel>
              </ReactFlow>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <NodeDetailsModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        nodeData={selectedNode}
        onUpdateProgress={handleUpdateProgress}
      />
    </AppLayout>
  );
}
