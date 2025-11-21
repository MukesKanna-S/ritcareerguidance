import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Progress } from "@/src/components/ui/progress";
import { ArrowRight, Briefcase, Target, Sparkles } from "lucide-react";
import { toast } from "sonner";

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    currentRole: "",
    targetRole: "",
    experience: "",
  });
  const navigate = useRouter();

  // Pre-fill name from profile if available
  useEffect(() => {
    const profileData = localStorage.getItem("profileData");
    if (profileData) {
      try {
        const profile = JSON.parse(profileData);
        const fullName = profile.firstName 
          ? `${profile.firstName} ${profile.lastName || ""}`.trim()
          : profile.name || "";
        if (fullName) {
          setFormData(prev => ({ ...prev, name: fullName }));
        }
      } catch (e) {
        // Ignore errors
      }
    }
  }, []);

  const handleNext = async () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      try {
        // Save profile data when onboarding completes
        const nameParts = formData.name.split(" ");
        const userId = localStorage.getItem("currentUserId");
        const userEmail = localStorage.getItem("userEmail") || "";
        
        const profileData = {
          firstName: nameParts[0] || formData.name || "User",
          lastName: nameParts.slice(1).join(" ") || "",
          email: userEmail,
          phone: "",
          bio: `Current Role: ${formData.currentRole || "Not specified"}. Target Role: ${formData.targetRole || "Not specified"}. Experience: ${formData.experience || "0"} years.`,
          currentRole: formData.currentRole,
          targetRole: formData.targetRole,
          experience: formData.experience,
        };
        
        // Save to localStorage
        localStorage.setItem("profileData", JSON.stringify(profileData));
        if (userId) {
          localStorage.setItem(`profile_${userId}`, JSON.stringify(profileData));
        }
        localStorage.setItem("onboardingCompleted", "true");
        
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
            console.log("Profile synced with database");
          }
        } catch (error) {
          console.error("Failed to sync profile:", error);
          // Continue anyway - localStorage is saved
        }
        
        // Trigger profile update event
        window.dispatchEvent(new CustomEvent("profileUpdated", { detail: profileData }));
        
        toast.success("Profile saved! Welcome to AI Career Coach! 🎉");
        router.push("/dashboard");
      } catch (error) {
        toast.error("Failed to save profile. Please try again.");
      }
    }
  };

  const progress = (step / 3) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <CardTitle className="text-2xl">Welcome to AI Career Coach</CardTitle>
          </div>
          <CardDescription>Let's personalize your experience</CardDescription>
          <Progress value={progress} className="w-full" />
        </CardHeader>
        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center gap-2 text-primary mb-4">
                <Briefcase className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Tell us about yourself</h3>
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currentRole">Current Role</Label>
                <Input
                  id="currentRole"
                  placeholder="Software Engineer"
                  value={formData.currentRole}
                  onChange={(e) => setFormData({ ...formData, currentRole: e.target.value })}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center gap-2 text-primary mb-4">
                <Target className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Your career goals</h3>
              </div>
              <div className="space-y-2">
                <Label htmlFor="targetRole">Target Role</Label>
                <Input
                  id="targetRole"
                  placeholder="Senior Software Engineer"
                  value={formData.targetRole}
                  onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">Years of Experience</Label>
                <Input
                  id="experience"
                  type="number"
                  placeholder="5"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in fade-in duration-300 text-center py-8">
              <div className="flex justify-center">
                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Sparkles className="h-10 w-10 text-primary-foreground" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">You're all set!</h3>
                <p className="text-muted-foreground">
                  Let's start building your career with AI-powered tools
                </p>
              </div>
            </div>
          )}

          <div className="flex justify-between pt-4">
            <Button
              variant="outline"
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
            >
              Back
            </Button>
            <Button onClick={handleNext} className="gap-2">
              {step === 3 ? "Get Started" : "Next"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Onboarding;
