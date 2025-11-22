"use client"

import { AppLayout } from "@/src/components/AppLayout";
import { Card } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { useCallback, useState } from "react";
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
import { Map, Pencil } from "lucide-react";
import { toast } from "sonner";

const nodeTypes = {
  custom: CustomNode,
};

// Initial predefined roadmap templates
const initialSoftwareEngineerNodes: Node<NodeData>[] = [
  { id: "1", type: "custom", position: { x: 250, y: 0 }, data: { label: "Programming Fundamentals", status: "completed", category: "frontend", resources: 5 } },
  { id: "2", type: "custom", position: { x: 100, y: 100 }, data: { label: "HTML & CSS", status: "completed", category: "frontend", resources: 8 } },
  { id: "3", type: "custom", position: { x: 400, y: 100 }, data: { label: "JavaScript", status: "in-progress", category: "frontend", resources: 10 } },
  { id: "4", type: "custom", position: { x: 100, y: 200 }, data: { label: "React", status: "not-started", category: "frontend", resources: 12 } },
  { id: "5", type: "custom", position: { x: 400, y: 200 }, data: { label: "Node.js", status: "not-started", category: "backend", resources: 9 } },
  { id: "6", type: "custom", position: { x: 250, y: 300 }, data: { label: "Databases", status: "not-started", category: "database", resources: 7 } },
  { id: "7", type: "custom", position: { x: 250, y: 400 }, data: { label: "System Design", status: "locked", category: "backend", resources: 10 } },
];

const initialSoftwareEngineerEdges: Edge[] = [
  { id: "e1-2", source: "1", target: "2", animated: true },
  { id: "e1-3", source: "1", target: "3", animated: true },
  { id: "e2-4", source: "2", target: "4" },
  { id: "e3-4", source: "3", target: "4" },
  { id: "e3-5", source: "3", target: "5" },
  { id: "e4-6", source: "4", target: "6" },
  { id: "e5-6", source: "5", target: "6" },
  { id: "e6-7", source: "6", target: "7" },
];

export default function Roadmap() {
  const [activeTab, setActiveTab] = useState<"template" | "custom">("template");
  const [nodes, setNodes, onNodesChange] = useNodesState(initialSoftwareEngineerNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialSoftwareEngineerEdges);
  const [selectedNode, setSelectedNode] = useState<NodeData | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ ...params, animated: true }, eds)),
    [setEdges]
  );

  const handleNodeClick: NodeMouseHandler = useCallback((event, node) => {
    setSelectedNode(node.data as NodeData);
    setModalOpen(true);
  }, []);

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

  const loadTemplate = useCallback((template: "software" | "data" | "product") => {
    if (template === "software") {
      setNodes(initialSoftwareEngineerNodes);
      setEdges(initialSoftwareEngineerEdges);
    } else if (template === "data") {
      setNodes([
        { id: "1", type: "custom", position: { x: 250, y: 0 }, data: { label: "Python Basics", status: "completed", category: "backend", resources: 6 } },
        { id: "2", type: "custom", position: { x: 250, y: 100 }, data: { label: "Statistics", status: "in-progress", category: "tools", resources: 12 } },
        { id: "3", type: "custom", position: { x: 100, y: 200 }, data: { label: "Pandas & NumPy", status: "not-started", category: "tools", resources: 8 } },
        { id: "4", type: "custom", position: { x: 400, y: 200 }, data: { label: "Machine Learning", status: "not-started", category: "backend", resources: 15 } },
        { id: "5", type: "custom", position: { x: 250, y: 300 }, data: { label: "Deep Learning", status: "locked", category: "backend", resources: 18 } },
      ]);
      setEdges([
        { id: "e1-2", source: "1", target: "2", animated: true },
        { id: "e2-3", source: "2", target: "3" },
        { id: "e2-4", source: "2", target: "4" },
        { id: "e3-5", source: "3", target: "5" },
        { id: "e4-5", source: "4", target: "5" },
      ]);
    } else {
      setNodes([
        { id: "1", type: "custom", position: { x: 250, y: 0 }, data: { label: "Product Basics", status: "completed", category: "soft-skills", resources: 5 } },
        { id: "2", type: "custom", position: { x: 100, y: 100 }, data: { label: "User Research", status: "in-progress", category: "soft-skills", resources: 6 } },
        { id: "3", type: "custom", position: { x: 400, y: 100 }, data: { label: "Agile Methods", status: "not-started", category: "soft-skills", resources: 4 } },
        { id: "4", type: "custom", position: { x: 250, y: 200 }, data: { label: "Product Strategy", status: "locked", category: "soft-skills", resources: 8 } },
      ]);
      setEdges([
        { id: "e1-2", source: "1", target: "2", animated: true },
        { id: "e1-3", source: "1", target: "3", animated: true },
        { id: "e2-4", source: "2", target: "4" },
        { id: "e3-4", source: "3", target: "4" },
      ]);
    }
    toast.success("Template loaded!");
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
              <Card className="p-4 cursor-pointer hover:border-primary transition-all hover:shadow-lg glass-card hover:glow" onClick={() => loadTemplate("software")}>
                <h3 className="font-semibold mb-2 gradient-text">Software Engineer</h3>
                <p className="text-sm text-muted-foreground">Frontend to Backend path</p>
              </Card>
              <Card className="p-4 cursor-pointer hover:border-accent transition-all hover:shadow-lg glass-card hover:glow-accent" onClick={() => loadTemplate("data")}>
                <h3 className="font-semibold mb-2 gradient-text">Data Scientist</h3>
                <p className="text-sm text-muted-foreground">Python to ML path</p>
              </Card>
              <Card className="p-4 cursor-pointer hover:border-success transition-all hover:shadow-lg glass-card" onClick={() => loadTemplate("product")}>
                <h3 className="font-semibold mb-2 gradient-text">Product Manager</h3>
                <p className="text-sm text-muted-foreground">Research to Strategy path</p>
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
      />
    </AppLayout>
  );
}
