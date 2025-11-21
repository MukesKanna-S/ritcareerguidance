import { useState } from "react";
import { AppLayout } from "@/src/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { Sparkles, Copy, Download } from "lucide-react";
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

  const handleGenerate = () => {
    if (!formData.company || !formData.position) {
      toast.error("Please fill in company name and position");
      return;
    }
    
    // Generate a personalized cover letter based on the form data
    const letter = `Dear Hiring Manager,

I am writing to express my strong interest in the ${formData.position} position at ${formData.company}. ${formData.jobDesc ? `After reviewing the job description, I am excited about the opportunity to contribute to your team.` : `I am excited about the opportunity to contribute to your innovative team.`}

Throughout my career, I have developed extensive expertise in ${formData.keySkills || "relevant technologies"}, which align perfectly with your technical requirements. In my current role, I have led the development of scalable solutions and demonstrated my ability to work on large-scale applications.

${formData.keySkills ? `My experience with ${formData.keySkills} has allowed me to deliver high-quality solutions that drive business value. ` : ""}I am particularly drawn to ${formData.company}'s commitment to innovation and would be thrilled to bring my technical skills and collaborative approach to your team.

Thank you for considering my application. I look forward to the opportunity to discuss how my background, skills, and enthusiasm align with ${formData.company}'s needs.

Sincerely,
[Your Name]`;

    setCoverLetter(letter);
    setGenerated(true);
    toast.success("Cover letter generated successfully!");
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

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Cover Letter Generator</h1>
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
              <Button onClick={handleGenerate} className="w-full gap-2">
                <Sparkles className="h-4 w-4" />
                Generate Cover Letter
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Generated Cover Letter</CardTitle>
              <CardDescription>
                {generated ? "Your personalized cover letter" : "Click generate to create your letter"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {generated ? (
                <>
                  <div className="p-4 bg-secondary rounded-lg space-y-4 max-h-[500px] overflow-y-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap font-sans">{coverLetter}</pre>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1 gap-2" onClick={handleCopy}>
                      <Copy className="h-4 w-4" />
                      Copy
                    </Button>
                    <Button variant="outline" className="flex-1 gap-2" onClick={handleDownload}>
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </>
              ) : (
                <div className="h-[500px] flex items-center justify-center text-muted-foreground">
                  Fill in the job details and click generate
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
};

export default CoverLetter;
