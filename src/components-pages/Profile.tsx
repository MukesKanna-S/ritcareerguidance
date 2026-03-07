"use client"

import { useState, useEffect } from "react";
import { AppLayout } from "@/src/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Switch } from "@/src/components/ui/switch";
import { User, Settings, Bell, Lock } from "lucide-react";
import { toast } from "sonner";
import { useSession } from "next-auth/react";

type ProfileData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
};

type SettingsData = {
  emailNotifications: boolean;
  jobAlerts: boolean;
  weeklyReports: boolean;
};

type NotificationData = {
  pushNotifications: boolean;
  applicationUpdates: boolean;
  interviewReminders: boolean;
};

const Profile = () => {
  const { data: session, update } = useSession();
  const [profileData, setProfileData] = useState<ProfileData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    bio: "",
  });

  // Initialize from session
  useEffect(() => {
    if (session?.user) {
      const nameParts = session.user.name?.split(" ") || ["", ""];
      setProfileData(prev => ({
        ...prev,
        firstName: prev.firstName || nameParts[0] || "",
        lastName: prev.lastName || nameParts.slice(1).join(" ") || "",
        email: prev.email || session.user.email || "",
      }));
    }
  }, [session]);

  const [settings, setSettings] = useState<SettingsData>({
    emailNotifications: true,
    jobAlerts: true,
    weeklyReports: false,
  });

  const [notifications, setNotifications] = useState<NotificationData>({
    pushNotifications: false,
    applicationUpdates: true,
    interviewReminders: true,
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Load data from localStorage and API
  useEffect(() => {
    const loadProfile = async () => {
      // Load from localStorage first (fast)
      const savedProfile = localStorage.getItem("profileData");
      const savedSettings = localStorage.getItem("settingsData");
      const savedNotifications = localStorage.getItem("notificationData");

      // Clear stale "John Doe" data from localStorage
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        if (parsed.firstName === "John" && parsed.lastName === "Doe" && parsed.email === "john@example.com") {
          localStorage.removeItem("profileData");
        } else {
          setProfileData(parsed);
        }
      }

      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }
      if (savedNotifications) {
        setNotifications(JSON.parse(savedNotifications));
      }

      // Try to load from API and merge
      try {
        const response = await fetch("/api/me");
        if (response.ok) {
          const apiProfile = await response.json();
          if (apiProfile) {
            // If firstName/lastName are missing from DB, use session.user.name
            let firstName = apiProfile.firstName || "";
            let lastName = apiProfile.lastName || "";

            if (!firstName && !lastName && session?.user?.name) {
              const nameParts = session.user.name.split(" ");
              firstName = nameParts[0] || "";
              lastName = nameParts.slice(1).join(" ") || "";
            }

            setProfileData((prev) => ({
              firstName: firstName || prev.firstName || "",
              lastName: lastName || prev.lastName || "",
              email: apiProfile.email || prev.email || "",
              phone: apiProfile.phone || prev.phone || "",
              bio: apiProfile.bio || prev.bio || "",
            }));

            // Update localStorage with API data
            const updatedProfile = {
              firstName: firstName,
              lastName: lastName,
              email: apiProfile.email || profileData.email,
              phone: apiProfile.phone || profileData.phone,
              bio: apiProfile.bio || profileData.bio,
            };
            localStorage.setItem("profileData", JSON.stringify(updatedProfile));
          }
        }
      } catch (error) {
        console.error("Failed to load profile from API:", error);
      }
    };

    loadProfile();
  }, [session]);

  const handleProfileChange = (field: keyof ProfileData, value: string) => {
    setProfileData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = async () => {
    try {
      // Save to localStorage immediately
      localStorage.setItem("profileData", JSON.stringify(profileData));

      // Get current user ID
      const userId = localStorage.getItem("currentUserId");
      if (userId) {
        localStorage.setItem(`profile_${userId}`, JSON.stringify(profileData));
      }

      // Sync with backend API
      try {
        const response = await fetch("/api/me", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            firstName: profileData.firstName,
            lastName: profileData.lastName,
            phone: profileData.phone,
            bio: profileData.bio,
          }),
        });

        if (response.ok) {
          toast.success("Profile updated and synced with database! ✅");
          try {
            await update({ name: `${profileData.firstName} ${profileData.lastName}`.trim() });
          } catch (e) {
            console.error("Session update failed:", e);
          }
        } else {
          const errorData = await response.json();
          console.error("Profile sync error details:", errorData);
          toast.error(`Database sync failed: ${errorData.error || 'Unknown error'}`);
        }
      } catch (error: any) {
        console.error("Failed to sync with API:", error);
        toast.error(`Database sync failed: ${error.message || 'Network error'}`);
      }

      // Trigger storage event to update Dashboard
      window.dispatchEvent(new Event("storage"));
      // Also trigger a custom event for same-tab updates
      window.dispatchEvent(new CustomEvent("profileUpdated", { detail: profileData }));
    } catch (error) {
      toast.error("Failed to update profile. Please try again.");
    }
  };

  const handleSettingsChange = (field: keyof SettingsData, value: boolean) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
    localStorage.setItem("settingsData", JSON.stringify({ ...settings, [field]: value }));
    toast.success("Settings updated!");
  };

  const handleNotificationChange = (field: keyof NotificationData, value: boolean) => {
    setNotifications((prev) => ({ ...prev, [field]: value }));
    localStorage.setItem("notificationData", JSON.stringify({ ...notifications, [field]: value }));
    toast.success("Notification settings updated!");
  };

  const handlePasswordChange = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("New passwords do not match!");
      return;
    }
    if (passwordData.newPassword.length < 8) {
      toast.error("Password must be at least 8 characters long!");
      return;
    }

    try {
      const res = await fetch("/api/settings/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        })
      });
      const data = await res.json();

      if (res.ok) {
        toast.success("Password updated successfully!");
        setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      } else {
        toast.error(data.error || "Failed to update password");
      }
    } catch (err) {
      toast.error("An error occurred while updating the password");
    }
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Profile & Settings</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-4 glass-card p-1">
            <TabsTrigger value="profile" className="gap-2 data-[state=active]:gradient-primary data-[state=active]:text-white">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2 data-[state=active]:gradient-primary data-[state=active]:text-white">
              <Settings className="h-4 w-4" />
              Settings
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2 data-[state=active]:gradient-primary data-[state=active]:text-white">
              <Bell className="h-4 w-4" />
              Alerts
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2 data-[state=active]:gradient-primary data-[state=active]:text-white">
              <Lock className="h-4 w-4" />
              Security
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6 mt-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="gradient-text">Personal Information</CardTitle>
                <CardDescription>Update your personal details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20 border-2 border-primary/20">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground text-2xl">
                      {profileData.firstName ? profileData.firstName[0] : "U"}
                      {profileData.lastName ? profileData.lastName[0] : ""}
                    </AvatarFallback>
                  </Avatar>
                  <Button variant="outline" className="hover:glow-accent hover:border-accent/50">Change Photo</Button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={profileData.firstName}
                      onChange={(e) => handleProfileChange("firstName", e.target.value)}
                      className="bg-background/50 border-primary/20 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={profileData.lastName}
                      onChange={(e) => handleProfileChange("lastName", e.target.value)}
                      className="bg-background/50 border-primary/20 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleProfileChange("email", e.target.value)}
                      className="bg-background/50 border-primary/20 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={profileData.phone}
                      onChange={(e) => handleProfileChange("phone", e.target.value)}
                      className="bg-background/50 border-primary/20 focus:border-primary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={profileData.bio}
                    onChange={(e) => handleProfileChange("bio", e.target.value)}
                    rows={4}
                    className="bg-background/50 border-primary/20 focus:border-primary"
                  />
                </div>

                <Button onClick={handleSaveProfile} className="hover:glow-accent">Save Changes</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6 mt-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="gradient-text">Preferences</CardTitle>
                <CardDescription>Customize your experience</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="space-y-0.5">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive updates via email</p>
                  </div>
                  <Switch
                    checked={settings.emailNotifications}
                    onCheckedChange={(checked) => handleSettingsChange("emailNotifications", checked)}
                  />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="space-y-0.5">
                    <Label>Job Alerts</Label>
                    <p className="text-sm text-muted-foreground">Get notified about new job matches</p>
                  </div>
                  <Switch
                    checked={settings.jobAlerts}
                    onCheckedChange={(checked) => handleSettingsChange("jobAlerts", checked)}
                  />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="space-y-0.5">
                    <Label>Weekly Reports</Label>
                    <p className="text-sm text-muted-foreground">Receive weekly progress reports</p>
                  </div>
                  <Switch
                    checked={settings.weeklyReports}
                    onCheckedChange={(checked) => handleSettingsChange("weeklyReports", checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6 mt-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="gradient-text">Notification Settings</CardTitle>
                <CardDescription>Manage how you receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="space-y-0.5">
                    <Label>Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive push notifications in browser</p>
                  </div>
                  <Switch
                    checked={notifications.pushNotifications}
                    onCheckedChange={(checked) => handleNotificationChange("pushNotifications", checked)}
                  />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="space-y-0.5">
                    <Label>Application Updates</Label>
                    <p className="text-sm text-muted-foreground">Updates on your job applications</p>
                  </div>
                  <Switch
                    checked={notifications.applicationUpdates}
                    onCheckedChange={(checked) => handleNotificationChange("applicationUpdates", checked)}
                  />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="space-y-0.5">
                    <Label>Interview Reminders</Label>
                    <p className="text-sm text-muted-foreground">Reminders before scheduled interviews</p>
                  </div>
                  <Switch
                    checked={notifications.interviewReminders}
                    onCheckedChange={(checked) => handleNotificationChange("interviewReminders", checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6 mt-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="gradient-text">Security Settings</CardTitle>
                <CardDescription>Keep your account secure</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    className="bg-background/50 border-primary/20 focus:border-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    className="bg-background/50 border-primary/20 focus:border-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    className="bg-background/50 border-primary/20 focus:border-primary"
                  />
                </div>
                <Button onClick={handlePasswordChange} className="hover:glow-accent">Update Password</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default Profile;
