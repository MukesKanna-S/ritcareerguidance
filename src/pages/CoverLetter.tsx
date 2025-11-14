import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Copy, Download } from "lucide-react";

const CoverLetter = () => {
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setGenerated(true);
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
                <Label htmlFor="company">Company Name</Label>
                <Input id="company" placeholder="Google" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <Input id="position" placeholder="Senior Software Engineer" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="jobDesc">Job Description (paste here)</Label>
                <Textarea
                  id="jobDesc"
                  placeholder="Paste the job description to help AI personalize your letter"
                  rows={6}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="keySkills">Key Skills to Highlight</Label>
                <Input id="keySkills" placeholder="React, Node.js, Leadership" />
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
                    <p className="text-sm text-foreground">Dear Hiring Manager,</p>
                    <p className="text-sm text-foreground">
                      I am writing to express my strong interest in the Senior Software Engineer position at Google. 
                      With over 5 years of experience in full-stack development and a proven track record of delivering 
                      scalable solutions, I am excited about the opportunity to contribute to your innovative team.
                    </p>
                    <p className="text-sm text-foreground">
                      Throughout my career, I have developed extensive expertise in React and Node.js, technologies that 
                      align perfectly with your technical requirements. In my current role at Tech Company Inc., I led 
                      the development of a platform that serves over 1 million users daily, demonstrating my ability to 
                      work on large-scale applications.
                    </p>
                    <p className="text-sm text-foreground">
                      My leadership experience includes mentoring a team of 5 junior developers and implementing best 
                      practices that improved our code quality and development velocity by 40%. I am particularly drawn 
                      to Google's commitment to innovation and would be thrilled to bring my technical skills and 
                      collaborative approach to your team.
                    </p>
                    <p className="text-sm text-foreground">
                      Thank you for considering my application. I look forward to the opportunity to discuss how my 
                      background, skills, and enthusiasms align with Google's needs.
                    </p>
                    <p className="text-sm text-foreground">Sincerely,<br />John Doe</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1 gap-2">
                      <Copy className="h-4 w-4" />
                      Copy
                    </Button>
                    <Button variant="outline" className="flex-1 gap-2">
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
