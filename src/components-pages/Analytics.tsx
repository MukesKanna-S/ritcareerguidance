import { AppLayout } from "@/src/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Progress } from "@/src/components/ui/progress";
import { Badge } from "@/src/components/ui/badge";
import {
  TrendingUp,
  FileText,
  Mail,
  Briefcase,
  Target,
  Clock,
  Award,
  Calendar,
  Loader2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";

const Analytics = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/analytics');
        if (!res.ok) throw new Error('Failed to fetch analytics');
        const json = await res.json();
        setData(json);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load analytics");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  const stats = [
    { icon: FileText, label: "Resumes Created", value: data?.stats?.resumes || 0, change: "Total resumes", color: "from-primary to-primary/80" },
    { icon: Mail, label: "Cover Letters", value: data?.stats?.coverLetters || 0, change: "Total generated", color: "from-accent to-accent/80" },
    { icon: Briefcase, label: "Applications", value: data?.stats?.applications || 0, change: "Tracked applications", color: "from-success to-success/80" },
    { icon: Target, label: "Interview Ready", value: `${data?.stats?.interviewReadiness || 0}%`, change: "Avg. Score", color: "from-primary to-accent" },
  ];

  // Transform backend skills format to UI format if needed
  // Backend sends: [{ name, level, trend, endorsed }]
  // UI expects: [{ name, value, level }]
  // We'll map it.
  const skills = (data?.skills || []).map((s: any) => ({
    name: s.name,
    value: s.level,
    level: s.level >= 80 ? "Expert" : s.level >= 60 ? "Advanced" : "Intermediate"
  })).slice(0, 5); // Show top 5

  const recentAchievements = [
    { title: "First Resume", description: "Created your first professional resume", date: "2 weeks ago", icon: Award },
    { title: "Interview Pro", description: "Completed 10 interview practice sessions", date: "1 week ago", icon: Target },
    { title: "Active Applicant", description: "Applied to 10 jobs", date: "3 days ago", icon: Briefcase },
  ];

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Analytics</h1>
          <p className="text-muted-foreground">Track your career development progress</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="glass-card hover:glow-accent hover:border-accent/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Skill Assessment
              </CardTitle>
              <CardDescription>Your current skill levels</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {skills.length > 0 ? skills.map((skill: any) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">{skill.name}</p>
                      <Badge variant="secondary" className="text-xs">
                        {skill.level}
                      </Badge>
                    </div>
                    <span className="text-sm font-medium">{skill.value}%</span>
                  </div>
                  <Progress value={skill.value} className="h-2" />
                </div>
              )) : (
                <div className="text-center py-8 text-muted-foreground">
                  No skill assessments taken yet.
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Recent Achievements
              </CardTitle>
              <CardDescription>Your latest milestones</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Dynamic achievements would require more complex logic, keeping static for now or could infer from stats */}
              {recentAchievements.map((achievement, i) => (
                <div key={i} className="flex gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <achievement.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium">{achievement.title}</p>
                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {achievement.date}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Activity Timeline
            </CardTitle>
            <CardDescription>Your recent career development activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data?.activities && data.activities.length > 0 ? data.activities.map((activity: any, i: number) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary transition-colors">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              )) : (
                <div className="text-center py-4 text-muted-foreground">
                  No recent activity.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Analytics;
