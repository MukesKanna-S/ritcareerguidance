"use client"

import { useMemo, useEffect, useState } from "react";
import { AppLayout } from "@/src/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Progress } from "@/src/components/ui/progress";
import {
  FileText,
  Mail,
  Briefcase,
  MessageSquare,
  TrendingUp,
  Clock,
  CheckCircle2,
  ArrowRight,
  Zap
} from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { useRouter } from "next/navigation";
import AIRecommendations from "@/src/components/dashboard/AIRecommendations";
import { getRecentActivities } from "@/src/lib/activity";

import { useSession } from "next-auth/react";

const Dashboard = () => {
  const router = useRouter();
  const { data: session } = useSession();
  const [refreshKey, setRefreshKey] = useState(0);
  const [userName, setUserName] = useState("User");

  // Update username from session
  useEffect(() => {
    if (session?.user?.name) {
      setUserName(session.user.name);
    }
  }, [session]);

  // Helper function for time ago
  const getTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return Math.floor(seconds) + " seconds ago";
  };

  const handleProfileUpdate = () => {
    setRefreshKey(prev => prev + 1);
  };

  // Effect for initial load and subscriptions
  useEffect(() => {
    if (typeof window !== 'undefined') {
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
    }
  }, []);

  const [stats, setStats] = useState({
    profileCompletion: 0,
    applicationsSent: 0,
    interviewReady: 0,
    activeGoals: 0,
    completedGoals: 0
  });

  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [feeds, setFeeds] = useState<any[]>([]);

  // Fetch feeds
  useEffect(() => {
    const fetchFeeds = async () => {
      try {
        const res = await fetch('/api/feeds');
        if (res.ok) {
          const data = await res.json();
          setFeeds(data.feeds);
        }
      } catch (e) {
        console.error("Failed to fetch feeds", e);
      }
    };
    fetchFeeds();
  }, []);

  // Calculate dynamic stats from localStorage - updates on refreshKey change
  useEffect(() => {
    if (typeof window === 'undefined') return;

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
      try {
        const profile = JSON.parse(profileData);
        if (profile.firstName) profileCompletion += 10;
        if (profile.email) profileCompletion += 10;
        if (profile.phone) profileCompletion += 10;
        if (profile.location) profileCompletion += 10;
        if (profile.linkedin) profileCompletion += 10;
      } catch (e) {
        console.error("Error parsing profile data for stats", e);
      }
    }

    const applicationsSent = bookmarkedJobs.length;
    const interviewReady = avgGoalProgress;

    setStats({
      profileCompletion: Math.min(profileCompletion, 100),
      applicationsSent,
      interviewReady,
      activeGoals,
      completedGoals
    });

    // Calculate recent activity
    const updateActivities = () => {
      const allActivities = getRecentActivities();
      const twentyFourHoursAgo = Date.now() - 24 * 60 * 60 * 1000;
      const activities = allActivities.filter(a => a.timestamp > twentyFourHoursAgo);

      if (activities.length === 0) {
        setRecentActivity([
          { action: "Start by building your resume", time: "Get started", icon: FileText },
          { action: "Set your career goals", time: "Recommended", icon: CheckCircle2 }
        ]);
      } else {
        // Format time ago for each activity
        const formattedActivities = activities.map(activity => ({
          ...activity,
          time: getTimeAgo(new Date(activity.timestamp))
        }));
        setRecentActivity(formattedActivities);
      }
    };

    updateActivities();

    // Listen for activity updates
    window.addEventListener('activityUpdated', updateActivities);

    return () => {
      window.removeEventListener('activityUpdated', updateActivities);
    };
  }, [refreshKey]);

  const quickActions = [
    { icon: FileText, title: "Build Resume", description: "Create or update your resume", path: "/resume", color: "from-primary to-primary/80" },
    { icon: Mail, title: "Generate Cover Letter", description: "AI-powered personalized letters", path: "/cover-letter", color: "from-primary to-primary/80" },
    { icon: Briefcase, title: "Find Jobs", description: "Discover matching opportunities", path: "/jobs", color: "from-primary to-primary/80" },
    { icon: MessageSquare, title: "Practice Interview", description: "Prepare with mock interviews", path: "/mock-interview", color: "from-primary to-accent" },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold gradient-text mb-2">Welcome back, {userName}!</h1>
          <p className="text-muted-foreground">Here's your career progress overview</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => (
            <Card
              key={action.title}
              className="glass-card cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:glow-accent"
              onClick={() => router.push(action.path)}
            >
              <CardHeader className="space-y-0 pb-4">
                <div className={`h-12 w-12 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-lg">{action.title}</CardTitle>
                <CardDescription>{action.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" className="w-full justify-between group hover:bg-primary/10">
                  Get Started
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 text-primary" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span className="gradient-text">Career Progress</span>
              </CardTitle>
              <CardDescription>Your journey to landing your dream job</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Profile Completion</span>
                  <span className="font-medium text-primary">{stats.profileCompletion}%</span>
                </div>
                <Progress value={stats.profileCompletion} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Applications Sent</span>
                  <span className="font-medium text-primary">{stats.applicationsSent}/20</span>
                </div>
                <Progress value={Math.min((stats.applicationsSent / 20) * 100, 100)} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Interview Ready</span>
                  <span className="font-medium text-primary">{stats.interviewReady}%</span>
                </div>
                <Progress value={stats.interviewReady} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                <span className="gradient-text">Daily Tech Pulse</span>
              </CardTitle>
              <CardDescription>Latest news curated for you</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                {feeds.length === 0 ? (
                  <div className="text-center py-8">
                    <Zap className="h-8 w-8 text-muted-foreground mx-auto mb-2 opacity-50" />
                    <p className="text-sm text-muted-foreground">No news yet.</p>
                    <p className="text-xs text-muted-foreground mt-1">Run the n8n workflow!</p>
                  </div>
                ) : (
                  feeds.map((feed) => (
                    <div key={feed.id} className="flex flex-col gap-2 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5 group">
                      <a href={feed.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-foreground hover:text-primary transition-colors line-clamp-2">
                        {feed.title}
                      </a>
                      <p className="text-xs text-muted-foreground line-clamp-2">{feed.summary}</p>
                      <div className="flex items-center justify-between mt-1">
                        <Badge variant="secondary" className="text-[10px] h-5">{feed.source}</Badge>
                        <span className="text-[10px] text-muted-foreground">{new Date(feed.publishedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <span className="gradient-text">Recent Activity</span>
              </CardTitle>
              <CardDescription>Your latest career actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                {recentActivity.map((activity, i) => {
                  // Map string icon names to actual components
                  const iconMap: Record<string, any> = {
                    FileText,
                    Briefcase,
                    CheckCircle2,
                    TrendingUp,
                    Mail
                  };

                  // Get the component or fallback to FileText
                  const IconComponent = typeof activity.icon === 'string'
                    ? iconMap[activity.icon] || FileText
                    : activity.icon || FileText;

                  return (
                    <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                        <IconComponent className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  );
                })}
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
