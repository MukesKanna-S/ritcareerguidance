import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Download, Eye } from "lucide-react";

const Resume = () => {
  const [activeTab, setActiveTab] = useState("edit");

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Resume Builder</h1>
            <p className="text-muted-foreground">Create a professional resume in minutes</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Eye className="h-4 w-4" />
              Preview
            </Button>
            <Button className="gap-2">
              <Download className="h-4 w-4" />
              Download PDF
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="edit">Edit</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>

          <TabsContent value="edit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Basic details about yourself</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" placeholder="+1 234 567 8900" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" placeholder="New York, NY" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="summary">Professional Summary</Label>
                  <Textarea
                    id="summary"
                    placeholder="Brief overview of your professional experience and goals"
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Work Experience</CardTitle>
                    <CardDescription>Add your professional experience</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Experience
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border rounded-lg space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Job Title</Label>
                      <Input placeholder="Senior Software Engineer" />
                    </div>
                    <div className="space-y-2">
                      <Label>Company</Label>
                      <Input placeholder="Tech Company Inc." />
                    </div>
                    <div className="space-y-2">
                      <Label>Start Date</Label>
                      <Input type="month" />
                    </div>
                    <div className="space-y-2">
                      <Label>End Date</Label>
                      <Input type="month" placeholder="Present" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea placeholder="Describe your responsibilities and achievements" rows={3} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Education</CardTitle>
                    <CardDescription>Add your educational background</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Education
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border rounded-lg space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Degree</Label>
                      <Input placeholder="Bachelor of Science" />
                    </div>
                    <div className="space-y-2">
                      <Label>Field of Study</Label>
                      <Input placeholder="Computer Science" />
                    </div>
                    <div className="space-y-2">
                      <Label>School</Label>
                      <Input placeholder="University Name" />
                    </div>
                    <div className="space-y-2">
                      <Label>Graduation Year</Label>
                      <Input type="number" placeholder="2020" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Skills</CardTitle>
                <CardDescription>List your professional skills</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="JavaScript, React, Node.js, Python, AWS..."
                  rows={3}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preview">
            <Card className="p-8">
              <div className="max-w-3xl mx-auto space-y-6 bg-white text-gray-900">
                <div className="text-center border-b pb-6">
                  <h2 className="text-3xl font-bold">John Doe</h2>
                  <p className="text-gray-600 mt-2">john@example.com • +1 234 567 8900 • New York, NY</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Professional Summary</h3>
                  <p className="text-gray-700">
                    Experienced software engineer with a passion for building scalable applications...
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4">Work Experience</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold">Senior Software Engineer</h4>
                          <p className="text-gray-600">Tech Company Inc.</p>
                        </div>
                        <span className="text-gray-500 text-sm">Jan 2020 - Present</span>
                      </div>
                      <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
                        <li>Led development of key features</li>
                        <li>Mentored junior developers</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default Resume;
