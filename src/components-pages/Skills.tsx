import { useState } from "react";
import { AppLayout } from "@/src/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Progress } from "@/src/components/ui/progress";
import { Badge } from "@/src/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Code, Database, Cloud, Layers, TrendingUp, Award, Target } from "lucide-react";
import { toast } from "sonner";

const skillCategories = {
  "Technical Skills": [
    { name: "JavaScript/TypeScript", level: 85, trend: "up", endorsed: 12 },
    { name: "React & Next.js", level: 80, trend: "up", endorsed: 10 },
    { name: "Node.js & Express", level: 75, trend: "stable", endorsed: 8 },
    { name: "Python", level: 70, trend: "up", endorsed: 7 },
    { name: "SQL & NoSQL Databases", level: 65, trend: "up", endorsed: 6 },
    { name: "Docker & Kubernetes", level: 55, trend: "up", endorsed: 4 },
    { name: "AWS/Cloud Services", level: 60, trend: "stable", endorsed: 5 },
  ],
  "Soft Skills": [
    { name: "Communication", level: 90, trend: "up", endorsed: 15 },
    { name: "Team Collaboration", level: 85, trend: "stable", endorsed: 13 },
    { name: "Problem Solving", level: 88, trend: "up", endorsed: 14 },
    { name: "Leadership", level: 70, trend: "up", endorsed: 8 },
    { name: "Time Management", level: 75, trend: "stable", endorsed: 9 },
    { name: "Adaptability", level: 82, trend: "up", endorsed: 11 },
  ],
  "Domain Knowledge": [
    { name: "System Design", level: 72, trend: "up", endorsed: 6 },
    { name: "Agile/Scrum", level: 78, trend: "stable", endorsed: 9 },
    { name: "CI/CD Pipelines", level: 68, trend: "up", endorsed: 5 },
    { name: "API Design", level: 80, trend: "up", endorsed: 10 },
    { name: "Security Best Practices", level: 65, trend: "up", endorsed: 4 },
    { name: "Performance Optimization", level: 70, trend: "stable", endorsed: 6 },
  ]
};

const recommendations = [
  {
    skill: "Docker & Kubernetes",
    reason: "High demand in job market",
    resources: 8,
    impact: "high"
  },
  {
    skill: "System Design",
    reason: "Required for senior roles",
    resources: 12,
    impact: "high"
  },
  {
    skill: "Leadership",
    reason: "Career progression",
    resources: 6,
    impact: "medium"
  },
  {
    skill: "Security Best Practices",
    reason: "Industry standard requirement",
    resources: 7,
    impact: "medium"
  },
];

const getLevelColor = (level: number) => {
  if (level >= 80) return "text-primary";
  if (level >= 60) return "text-accent-foreground";
  return "text-muted-foreground";
};

const getTrendIcon = (trend: string) => {
  if (trend === "up") return <TrendingUp className="h-4 w-4 text-primary" />;
  return <div className="h-4 w-4" />;
};

export default function Skills() {
  const [skillLevels, setSkillLevels] = useState<Record<string, number>>({});

  const handleTakeAssessment = () => {
    toast.success("Assessment started! (In a real app, this would open an assessment flow)");
  };

  const handleStartLearning = (skill: string) => {
    toast.success(`Starting learning path for ${skill}!`);
  };

  const updateSkillLevel = (skillName: string, newLevel: number) => {
    setSkillLevels((prev) => ({ ...prev, [skillName]: newLevel }));
  };

  const getSkillLevel = (skillName: string, defaultLevel: number) => {
    return skillLevels[skillName] ?? defaultLevel;
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Skills Assessment</h1>
            <p className="text-muted-foreground">
              Track and improve your professional skills
            </p>
          </div>
          <Button onClick={handleTakeAssessment}>
            <Target className="h-4 w-4 mr-2" />
            Take Assessment
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Code className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Total Skills</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">20</div>
              <p className="text-sm text-muted-foreground mt-1">Across all categories</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Expert Level</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">5</div>
              <p className="text-sm text-muted-foreground mt-1">Skills above 80%</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Improving</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">13</div>
              <p className="text-sm text-muted-foreground mt-1">Skills trending up</p>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Endorsements</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">167</div>
              <p className="text-sm text-muted-foreground mt-1">Total received</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recommended Skills to Develop</CardTitle>
            <CardDescription>
              Focus on these skills to advance your career
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommendations.map((rec, idx) => (
                <div key={idx} className="p-4 rounded-lg border bg-card hover:bg-accent/5 transition-colors">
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
                    <Button size="sm" variant="outline" onClick={() => handleStartLearning(rec.skill)}>Start Learning</Button>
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
              <Card>
                <CardHeader>
                  <CardTitle>{category}</CardTitle>
                  <CardDescription>
                    Your proficiency across {skills.length} {category.toLowerCase()}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {skills.map((skill, idx) => {
                    const currentLevel = getSkillLevel(skill.name, skill.level);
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
