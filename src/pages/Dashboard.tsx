import { useMemo, useEffect, useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  FileText, 
  Mail, 
  Briefcase, 
  MessageSquare, 
  TrendingUp,
  Clock,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import AIRecommendations from "@/components/dashboard/AIRecommendations";

const Dashboard = () => {
  const navigate = useNavigate();
  const [refreshKey, setRefreshKey] = useState(0);

  // Calculate dynamic stats from localStorage - updates on refreshKey change
  const stats = useMemo(() => {
    const resumeData = localStorage.getItem("resumeData");
    const profileData = localStorage.getItem("profileData");
    const goals = JSON.parse(localStorage.getItem("goals") || "[]");
    const bookmarkedJobs = JSON.parse(localStorage.getItem("bookmarkedJobs") || "[]");
    
    const activeGoals = goals.filter((g: any) => g.status === "in-progress").length;
    const completedGoals = goals.filter((g: any) => g.status === "completed").length;
    const avgGoalProgress = activeGoals > 0
      ? Math.round(goals.filter((g: any) => g.status === "in-progress").reduce((sum: number, g: any) => sum + g.progress, 0) / activeGoals)
      : 0;

    // Calculate profile completion based on actual data
    let profileCompletion = 20; // Base score
    if (resumeData) profileCompletion += 30;
    if (profileData) {
      const profile = JSON.parse(profileData);
      if (profile.firstName) profileCompletion += 10;
      if (profile.email) profileCompletion += 10;
      if (profile.phone) profileCompletion += 10;
      if (profile.location) profileCompletion += 10;
      if (profile.linkedin) profileCompletion += 10;
    }

    const applicationsSent = bookmarkedJobs.length;
    const interviewReady = avgGoalProgress;

    return {
      profileCompletion: Math.min(profileCompletion, 100),
      applicationsSent,
      interviewReady,
      activeGoals,
      completedGoals,
    };
  }, [refreshKey]);

  // Get user name from localStorage - updates when profile changes
  const userName = useMemo(() => {
    try {
      const profileData = localStorage.getItem("profileData");
      if (profileData) {
        const profile = JSON.parse(profileData);
        return profile.firstName || profile.name?.split(" ")[0] || "User";
      }
    } catch (e) {
      // Ignore errors
    }
    return "User";
  }, [refreshKey]);

  // Listen for profile updates
  useEffect(() => {
    const handleProfileUpdate = () => {
      setRefreshKey(prev => prev + 1);
    };
    
    // Listen for storage events (from other tabs)
    window.addEventListener("storage", handleProfileUpdate);
    // Listen for custom events (from same tab)
    window.addEventListener("profileUpdated", handleProfileUpdate);
    
    // Also check periodically
    const interval = setInterval(() => {
      setRefreshKey(prev => prev + 1);
    }, 2000);
    
    return () => {
      window.removeEventListener("storage", handleProfileUpdate);
      window.removeEventListener("profileUpdated", handleProfileUpdate);
      clearInterval(interval);
    };
  }, []);

  const quickActions = [
    { icon: FileText, title: "Build Resume", description: "Create or update your resume", path: "/resume", color: "from-primary to-primary/80" },
    { icon: Mail, title: "Generate Cover Letter", description: "AI-powered personalized letters", path: "/cover-letter", color: "from-accent to-accent/80" },
    { icon: Briefcase, title: "Find Jobs", description: "Discover matching opportunities", path: "/jobs", color: "from-success to-success/80" },
    { icon: MessageSquare, title: "Practice Interview", description: "Prepare with mock interviews", path: "/interview", color: "from-primary to-accent" },
  ];

  // Helper function to calculate time ago (moved before useMemo)
  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffMins < 60) return `${diffMins} min${diffMins !== 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
    return "Recently";
  };

  // Dynamic recent activity from localStorage
  const recentActivity = useMemo(() => {
    const activities: any[] = [];
    
    // Check resume updates
    const resumeData = localStorage.getItem("resumeData");
    const resumeTimestamp = localStorage.getItem("resumeUpdatedAt");
    if (resumeData && resumeTimestamp) {
      const timeAgo = getTimeAgo(new Date(resumeTimestamp));
      activities.push({ action: "Updated resume", time: timeAgo, icon: FileText });
    }
    
    // Check goals
    const goals = JSON.parse(localStorage.getItem("goals") || "[]");
    const completedGoals = goals.filter((g: any) => g.status === "completed");
    if (completedGoals.length > 0) {
      activities.push({ action: `Completed ${completedGoals.length} goal${completedGoals.length > 1 ? 's' : ''}`, time: "Recently", icon: CheckCircle2 });
    }
    
    // Check bookmarked jobs
    const bookmarkedJobs = JSON.parse(localStorage.getItem("bookmarkedJobs") || "[]");
    if (bookmarkedJobs.length > 0) {
      activities.push({ action: `Bookmarked ${bookmarkedJobs.length} job${bookmarkedJobs.length > 1 ? 's' : ''}`, time: "Recently", icon: Briefcase });
    }

    // Show placeholder if no activities
    if (activities.length === 0) {
      activities.push({ action: "Start by building your resume", time: "Get started", icon: FileText });
      activities.push({ action: "Set your career goals", time: "Recommended", icon: CheckCircle2 });
    }
    
    return activities.slice(0, 3); // Show max 3 activities
  }, [refreshKey]);

  return (
    <AppLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {userName}!</h1>
          <p className="text-muted-foreground">Here's your career progress overview</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => (
            <Card
              key={action.title}
              className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              onClick={() => navigate(action.path)}
            >
              <CardHeader className="space-y-0 pb-4">
                <div className={`h-12 w-12 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center mb-4`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-lg">{action.title}</CardTitle>
                <CardDescription>{action.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" className="w-full justify-between group">
                  Get Started
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Career Progress
              </CardTitle>
              <CardDescription>Your journey to landing your dream job</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Profile Completion</span>
                  <span className="font-medium">{stats.profileCompletion}%</span>
                </div>
                <Progress value={stats.profileCompletion} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Applications Sent</span>
                  <span className="font-medium">{stats.applicationsSent}/20</span>
                </div>
                <Progress value={Math.min((stats.applicationsSent / 20) * 100, 100)} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Interview Ready</span>
                  <span className="font-medium">{stats.interviewReady}%</span>
                </div>
                <Progress value={stats.interviewReady} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Recent Activity
              </CardTitle>
              <CardDescription>Your latest career actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary transition-colors">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <activity.icon className="h-5 w-5 text-primary" />
                    </div>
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

        {/* AI Recommendations Section */}
        <AIRecommendations 
          userProfile={{
            name: userName,
            skills: ['JavaScript', 'React', 'TypeScript', 'Node.js'],
            experience: '2-3 years',
            goals: ['Career growth', 'Learn new technologies', 'Increase salary'],
            currentRole: 'Software Developer'
          }}
        />
      </div>
    </AppLayout>
  );
};

export default Dashboard;
