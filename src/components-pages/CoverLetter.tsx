import { useState } from "react";
import { AppLayout } from "@/src/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { Sparkles, Copy, Download, Mail, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/src/components/ui/dialog";
import { toast } from "sonner";

const CoverLetter = () => {
  const [formData, setFormData] = useState({
    company: "",
    position: "",
    jobDesc: "",
    keySkills: "",
  });
  const [generated, setGenerated] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");

  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);
  const [recipientEmail, setRecipientEmail] = useState("");
  const [generating, setGenerating] = useState(false);
  const [sending, setSending] = useState(false);

  const handleGenerate = async () => {
    if (!formData.company || !formData.position) {
      toast.error("Please fill in company name and position");
      return;
    }

    setGenerating(true);
    try {
      const response = await fetch('/api/cover-letter/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company: formData.company,
          position: formData.position,
          jobDesc: formData.jobDesc,
          keySkills: formData.keySkills,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setCoverLetter(data.coverLetter);
        setGenerated(true);
        toast.success("AI-powered cover letter generated successfully!");
      } else {
        toast.error(data.error || "Failed to generate cover letter");
      }
    } catch (error) {
      console.error("Error generating cover letter:", error);
      toast.error("Failed to generate cover letter. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(coverLetter);
    toast.success("Cover letter copied to clipboard!");
  };

  const handleDownload = () => {
    const blob = new Blob([coverLetter], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `cover-letter-${formData.company || "application"}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Cover letter downloaded!");
  };

  const handleSendEmail = async () => {
    if (!recipientEmail) {
      toast.error("Please enter an email address");
      return;
    }

    setSending(true);
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: recipientEmail,
          subject: `Cover Letter for ${formData.position} at ${formData.company}`,
          text: coverLetter,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message || "Email sent successfully!");
        setIsEmailDialogOpen(false);
      } else {
        toast.error(data.error || "Failed to send email");
      }
    } catch (error) {
      console.error("Error sending email:", error);
      toast.error("Failed to send email");
    } finally {
      setSending(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Cover Letter Generator</h1>
          <p className="text-muted-foreground">AI-powered personalized cover letters</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Job Details</CardTitle>
              <CardDescription>Tell us about the position you're applying for</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="company">Company Name *</Label>
                <Input
                  id="company"
                  placeholder="Google"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="position">Position *</Label>
                <Input
                  id="position"
                  placeholder="Senior Software Engineer"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="jobDesc">Job Description (paste here)</Label>
                <Textarea
                  id="jobDesc"
                  placeholder="Paste the job description to help AI personalize your letter"
                  rows={6}
                  className="resize-none scrollbar-hide"
                  value={formData.jobDesc}
                  onChange={(e) => setFormData({ ...formData, jobDesc: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="keySkills">Key Skills to Highlight</Label>
                <Input
                  id="keySkills"
                  placeholder="React, Node.js, Leadership"
                  value={formData.keySkills}
                  onChange={(e) => setFormData({ ...formData, keySkills: e.target.value })}
                />
              </div>
              <Button onClick={handleGenerate} className="w-full gap-2 hover:glow-accent" disabled={generating}>
                {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                {generating ? "Generating with AI..." : "Generate Cover Letter"}
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Generated Cover Letter</CardTitle>
              <CardDescription>
                {generated ? "Your personalized cover letter" : "Click generate to create your letter"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {generated ? (
                <>
                  <div className="p-4 bg-secondary rounded-lg space-y-4 h-[400px] overflow-y-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap font-sans leading-relaxed">{coverLetter}</pre>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1 gap-2 hover:glow-accent" onClick={handleCopy}>
                      <Copy className="h-4 w-4" />
                      Copy
                    </Button>
                    <Button variant="outline" className="flex-1 gap-2 hover:glow-accent" onClick={handleDownload}>
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                    <Button className="flex-1 gap-2 hover:glow-accent" onClick={() => setIsEmailDialogOpen(true)}>
                      <Mail className="h-4 w-4" />
                      Email
                    </Button>
                  </div>
                </>
              ) : (
                <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                  Fill in the job details and click generate
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Dialog open={isEmailDialogOpen} onOpenChange={setIsEmailDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Send Cover Letter</DialogTitle>
              <DialogDescription>
                Enter the email address to send this cover letter to.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-2">
              <Label htmlFor="email">Recipient Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="recruiter@company.com"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEmailDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSendEmail} disabled={sending}>
                {sending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Mail className="h-4 w-4 mr-2" />}
                {sending ? "Sending..." : "Send Email"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
};

export default CoverLetter;
