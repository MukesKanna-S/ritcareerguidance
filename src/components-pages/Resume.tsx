import { useState, useEffect } from "react";
import { AppLayout } from "@/src/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Plus, Download, Eye, Trash2 } from "lucide-react";
import { toast } from "sonner";

type Experience = {
  id: number;
  jobTitle: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
};

type Education = {
  id: number;
  degree: string;
  field: string;
  school: string;
  graduationYear: string;
};

const Resume = () => {
  const [activeTab, setActiveTab] = useState("edit");
  const [personalInfo, setPersonalInfo] = useState({
    fullName: "John Doe",
    email: "john@example.com",
    phone: "+1 234 567 8900",
    location: "New York, NY",
    summary: "Experienced software engineer with a passion for building scalable applications...",
  });
  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: 1,
      jobTitle: "Senior Software Engineer",
      company: "Tech Company Inc.",
      startDate: "2020-01",
      endDate: "",
      description: "Led development of key features\nMentored junior developers",
    },
  ]);
  const [educations, setEducations] = useState<Education[]>([
    {
      id: 1,
      degree: "Bachelor of Science",
      field: "Computer Science",
      school: "University Name",
      graduationYear: "2020",
    },
  ]);
  const [skills, setSkills] = useState("JavaScript, React, Node.js, Python, AWS");

  useEffect(() => {
    const saved = localStorage.getItem("resumeData");
    if (saved) {
      const data = JSON.parse(saved);
      setPersonalInfo(data.personalInfo || personalInfo);
      setExperiences(data.experiences || experiences);
      setEducations(data.educations || educations);
      setSkills(data.skills || skills);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify({
      personalInfo,
      experiences,
      educations,
      skills,
    }));
    // Store timestamp for activity tracking
    localStorage.setItem("resumeUpdatedAt", new Date().toISOString());
  }, [personalInfo, experiences, educations, skills]);

  const handleDownload = () => {
    toast.success("Resume downloaded! (In a real app, this would generate a PDF)");
  };

  const addExperience = () => {
    setExperiences([...experiences, {
      id: Date.now(),
      jobTitle: "",
      company: "",
      startDate: "",
      endDate: "",
      description: "",
    }]);
  };

  const removeExperience = (id: number) => {
    setExperiences(experiences.filter((exp) => exp.id !== id));
    toast.success("Experience removed");
  };

  const updateExperience = (id: number, field: keyof Experience, value: string) => {
    setExperiences(experiences.map((exp) =>
      exp.id === id ? { ...exp, [field]: value } : exp
    ));
  };

  const addEducation = () => {
    setEducations([...educations, {
      id: Date.now(),
      degree: "",
      field: "",
      school: "",
      graduationYear: "",
    }]);
  };

  const removeEducation = (id: number) => {
    setEducations(educations.filter((edu) => edu.id !== id));
    toast.success("Education removed");
  };

  const updateEducation = (id: number, field: keyof Education, value: string) => {
    setEducations(educations.map((edu) =>
      edu.id === id ? { ...edu, [field]: value } : edu
    ));
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Resume Builder</h1>
            <p className="text-muted-foreground">Create a professional resume in minutes</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" onClick={() => setActiveTab(activeTab === "edit" ? "preview" : "edit")}>
              <Eye className="h-4 w-4" />
              {activeTab === "edit" ? "Preview" : "Edit"}
            </Button>
            <Button className="gap-2" onClick={handleDownload}>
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
                    <Input 
                      id="fullName" 
                      placeholder="John Doe"
                      value={personalInfo.fullName}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, fullName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="john@example.com"
                      value={personalInfo.email}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input 
                      id="phone" 
                      placeholder="+1 234 567 8900"
                      value={personalInfo.phone}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input 
                      id="location" 
                      placeholder="New York, NY"
                      value={personalInfo.location}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, location: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="summary">Professional Summary</Label>
                  <Textarea
                    id="summary"
                    placeholder="Brief overview of your professional experience and goals"
                    rows={4}
                    value={personalInfo.summary}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, summary: e.target.value })}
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
                  <Button variant="outline" size="sm" className="gap-2" onClick={addExperience}>
                    <Plus className="h-4 w-4" />
                    Add Experience
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {experiences.map((exp) => (
                  <div key={exp.id} className="p-4 border rounded-lg space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="font-semibold">Experience {experiences.indexOf(exp) + 1}</h4>
                      {experiences.length > 1 && (
                        <Button variant="ghost" size="sm" onClick={() => removeExperience(exp.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Job Title</Label>
                        <Input 
                          placeholder="Senior Software Engineer"
                          value={exp.jobTitle}
                          onChange={(e) => updateExperience(exp.id, "jobTitle", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Company</Label>
                        <Input 
                          placeholder="Tech Company Inc."
                          value={exp.company}
                          onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Start Date</Label>
                        <Input 
                          type="month"
                          value={exp.startDate}
                          onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>End Date</Label>
                        <Input 
                          type="month" 
                          placeholder="Present"
                          value={exp.endDate}
                          onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea 
                        placeholder="Describe your responsibilities and achievements" 
                        rows={3}
                        value={exp.description}
                        onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Education</CardTitle>
                    <CardDescription>Add your educational background</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2" onClick={addEducation}>
                    <Plus className="h-4 w-4" />
                    Add Education
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {educations.map((edu) => (
                  <div key={edu.id} className="p-4 border rounded-lg space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="font-semibold">Education {educations.indexOf(edu) + 1}</h4>
                      {educations.length > 1 && (
                        <Button variant="ghost" size="sm" onClick={() => removeEducation(edu.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Degree</Label>
                        <Input 
                          placeholder="Bachelor of Science"
                          value={edu.degree}
                          onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Field of Study</Label>
                        <Input 
                          placeholder="Computer Science"
                          value={edu.field}
                          onChange={(e) => updateEducation(edu.id, "field", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>School</Label>
                        <Input 
                          placeholder="University Name"
                          value={edu.school}
                          onChange={(e) => updateEducation(edu.id, "school", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Graduation Year</Label>
                        <Input 
                          type="number" 
                          placeholder="2020"
                          value={edu.graduationYear}
                          onChange={(e) => updateEducation(edu.id, "graduationYear", e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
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
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preview">
            <Card className="p-8">
              <div className="max-w-3xl mx-auto space-y-6 bg-white text-gray-900">
                <div className="text-center border-b pb-6">
                  <h2 className="text-3xl font-bold">{personalInfo.fullName || "Your Name"}</h2>
                  <p className="text-gray-600 mt-2">
                    {personalInfo.email} • {personalInfo.phone} • {personalInfo.location}
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Professional Summary</h3>
                  <p className="text-gray-700 whitespace-pre-line">
                    {personalInfo.summary || "Your professional summary will appear here..."}
                  </p>
                </div>
                {experiences.length > 0 && (
                  <div>
                    <h3 className="text-xl font-bold mb-4">Work Experience</h3>
                    <div className="space-y-4">
                      {experiences.map((exp) => (
                        <div key={exp.id}>
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-semibold">{exp.jobTitle || "Job Title"}</h4>
                              <p className="text-gray-600">{exp.company || "Company Name"}</p>
                            </div>
                            <span className="text-gray-500 text-sm">
                              {exp.startDate ? new Date(exp.startDate + "-01").toLocaleDateString("en-US", { month: "short", year: "numeric" }) : ""} - {exp.endDate ? new Date(exp.endDate + "-01").toLocaleDateString("en-US", { month: "short", year: "numeric" }) : "Present"}
                            </span>
                          </div>
                          {exp.description && (
                            <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
                              {exp.description.split("\n").map((line, i) => (
                                <li key={i}>{line}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {educations.length > 0 && (
                  <div>
                    <h3 className="text-xl font-bold mb-4">Education</h3>
                    <div className="space-y-4">
                      {educations.map((edu) => (
                        <div key={edu.id}>
                          <h4 className="font-semibold">{edu.degree} in {edu.field}</h4>
                          <p className="text-gray-600">{edu.school}</p>
                          <p className="text-gray-500 text-sm">{edu.graduationYear}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {skills && (
                  <div>
                    <h3 className="text-xl font-bold mb-2">Skills</h3>
                    <p className="text-gray-700">{skills}</p>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default Resume;
