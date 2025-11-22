"use client"

import { useState, useEffect } from "react";
import { AppLayout } from "@/src/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Progress } from "@/src/components/ui/progress";
import { Badge } from "@/src/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Code, Database, Cloud, Layers, TrendingUp, Award, Target, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function Skills() {
  const [skillCategories, setSkillCategories] = useState<Record<string, any[]>>({});
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const res = await fetch('/api/skills');
      if (!res.ok) throw new Error('Failed to fetch skills');
      const data = await res.json();
      setSkillCategories(data.skillCategories);
      setRecommendations(data.recommendations);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load skills data");
    } finally {
      setLoading(false);
    }
  };

  const handleTakeAssessment = async () => {
    setSubmitting(true);
    try {
      // Simulate a completed assessment with improved scores
      const mockAssessment = {
        skillCategory: "Technical Skills",
        questions: [], // In a real app, this would be the questions asked
        answers: {},   // In a real app, this would be the user's answers
        scores: [
          { name: "JavaScript/TypeScript", level: 90, trend: "up", endorsed: 12 },
          { name: "React & Next.js", level: 85, trend: "up", endorsed: 10 },
          { name: "Node.js & Express", level: 80, trend: "up", endorsed: 8 },
          { name: "Python", level: 75, trend: "up", endorsed: 7 },
          { name: "SQL & NoSQL Databases", level: 70, trend: "up", endorsed: 6 },
          { name: "Docker & Kubernetes", level: 65, trend: "up", endorsed: 4 },
          { name: "AWS/Cloud Services", level: 70, trend: "up", endorsed: 5 },
        ],
        recommendations: [
          {
            skill: "System Design",
            reason: "Critical for your next promotion",
            resources: 15,
            impact: "high"
          },
          {
            skill: "GraphQL",
            reason: "Trending in your industry",
            resources: 5,
            impact: "medium"
          }
        ]
      };

      const res = await fetch('/api/skills/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mockAssessment)
      });

      if (!res.ok) throw new Error('Failed to submit assessment');

      toast.success("Assessment completed! Skills updated.");
      fetchSkills(); // Refresh data
    } catch (error) {
      console.error(error);
      toast.error("Failed to submit assessment");
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartLearning = (skill: string) => {
    toast.success(`Starting learning path for ${skill}!`);
  };

  const getLevelColor = (level: number) => {
    if (level >= 80) return "text-primary";
    if (level >= 60) return "text-accent-foreground";
    return "text-muted-foreground";
  };

  const getTrendIcon = (trend: string) => {
    if (trend === "up") return <TrendingUp className="h-4 w-4 text-primary" />;
    return <div className="h-4 w-4" />;
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold gradient-text mb-2">Skills Assessment</h1>
            <p className="text-muted-foreground">
              Track and improve your professional skills
            </p>
          </div>
          <Button onClick={handleTakeAssessment} disabled={submitting} className="hover:glow-accent">
            {submitting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Target className="h-4 w-4 mr-2" />}
            {submitting ? "Submitting..." : "Take Assessment (Demo)"}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-primary/20 glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Code className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg gradient-text">Total Skills</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {Object.values(skillCategories).reduce((acc, curr) => acc + curr.length, 0)}
              </div>
              <p className="text-sm text-muted-foreground mt-1">Across all categories</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg gradient-text">Expert Level</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {Object.values(skillCategories).flat().filter((s: any) => s.level >= 80).length}
              </div>
              <p className="text-sm text-muted-foreground mt-1">Skills above 80%</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg gradient-text">Improving</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {Object.values(skillCategories).flat().filter((s: any) => s.trend === 'up').length}
              </div>
              <p className="text-sm text-muted-foreground mt-1">Skills trending up</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg gradient-text">Endorsements</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {Object.values(skillCategories).flat().reduce((acc: number, s: any) => acc + (s.endorsed || 0), 0)}
              </div>
              <p className="text-sm text-muted-foreground mt-1">Total received</p>
            </CardContent>
          </Card>
        </div>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="gradient-text">Recommended Skills to Develop</CardTitle>
            <CardDescription>
              Focus on these skills to advance your career
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommendations.map((rec, idx) => (
                <div key={idx} className="p-4 rounded-lg border bg-card/50 hover:bg-accent/5 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{rec.skill}</h4>
                    <Badge variant={rec.impact === "high" ? "default" : "outline"}>
                      {rec.impact} impact
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{rec.reason}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {rec.resources} resources available
                    </span>
                    <Button size="sm" variant="outline" onClick={() => handleStartLearning(rec.skill)} className="hover:glow-accent">Start Learning</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="Technical Skills" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="Technical Skills">
              <Code className="h-4 w-4 mr-2" />
              Technical
            </TabsTrigger>
            <TabsTrigger value="Soft Skills">
              <Layers className="h-4 w-4 mr-2" />
              Soft Skills
            </TabsTrigger>
            <TabsTrigger value="Domain Knowledge">
              <Database className="h-4 w-4 mr-2" />
              Domain
            </TabsTrigger>
          </TabsList>

          {Object.entries(skillCategories).map(([category, skills]) => (
            <TabsContent key={category} value={category}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="gradient-text">{category}</CardTitle>
                  <CardDescription>
                    Your proficiency across {skills.length} {category.toLowerCase()}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {skills.map((skill: any, idx: number) => {
                    const currentLevel = skill.level;
                    return (
                      <div key={idx} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="font-medium text-foreground">{skill.name}</span>
                            {getTrendIcon(skill.trend)}
                            <Badge variant="outline" className="text-xs">
                              {skill.endorsed} endorsements
                            </Badge>
                          </div>
                          <span className={`text-sm font-semibold ${getLevelColor(currentLevel)}`}>
                            {currentLevel}%
                          </span>
                        </div>
                        <Progress value={currentLevel} className="h-2" />
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </AppLayout>
  );
}
