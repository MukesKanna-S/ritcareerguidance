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
} from "lucide-react";

const Analytics = () => {
  const stats = [
    { icon: FileText, label: "Resumes Created", value: "3", change: "+1 this month", color: "from-primary to-primary/80" },
    { icon: Mail, label: "Cover Letters", value: "12", change: "+4 this week", color: "from-accent to-accent/80" },
    { icon: Briefcase, label: "Applications", value: "15", change: "+3 this week", color: "from-success to-success/80" },
    { icon: Target, label: "Interview Ready", value: "85%", change: "+15% this month", color: "from-primary to-accent" },
  ];

  const skills = [
    { name: "Technical Skills", value: 90, level: "Expert" },
    { name: "Communication", value: 85, level: "Advanced" },
    { name: "Leadership", value: 75, level: "Advanced" },
    { name: "Problem Solving", value: 88, level: "Expert" },
  ];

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
              {skills.map((skill) => (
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
              ))}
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
              {[
                { action: "Completed React interview quiz", time: "2 hours ago", type: "interview" },
                { action: "Updated resume with new skills", time: "5 hours ago", type: "resume" },
                { action: "Applied to Senior Engineer at Google", time: "1 day ago", type: "application" },
                { action: "Generated cover letter for Meta", time: "2 days ago", type: "cover-letter" },
                { action: "Bookmarked 5 new job opportunities", time: "3 days ago", type: "jobs" },
              ].map((activity, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary transition-colors">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Analytics;
