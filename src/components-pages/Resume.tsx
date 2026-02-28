"use client"

import { useState, useEffect } from "react";
import { AppLayout } from "@/src/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Plus, Download, Eye, Trash2, Mail } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { toast } from "sonner";
import { addActivity } from "@/src/lib/activity";

type PersonalInfo = {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  summary: string;
};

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
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    fullName: "Rahul Kumar",
    email: "rahul@example.com",
    phone: "+91 98765 43210",
    location: "Chennai, India",
    linkedin: "",
    website: "",
    summary: "Experienced software engineer with a passion for building scalable applications...",
  });
  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: 1,
      jobTitle: "Senior Software Engineer",
      company: "Tech Solutions Pvt Ltd",
      startDate: "2020-01",
      endDate: "",
      description: "Led development of key features\nMentored junior developers",
    },
  ]);
  const [educations, setEducations] = useState<Education[]>([
    {
      id: 1,
      degree: "B.Tech",
      field: "Computer Science",
      school: "Anna University",
      graduationYear: "2020",
    },
  ]);
  const [skills, setSkills] = useState("JavaScript, React, Node.js, Python, AWS");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch("/api/me");
        if (response.ok) {
          const userData = await response.json();
          setPersonalInfo(prev => ({
            ...prev,
            fullName: `${userData.firstName || ''} ${userData.lastName || ''}`.trim() || userData.name || prev.fullName,
            email: userData.email || prev.email,
            phone: userData.phone || prev.phone,
            location: userData.location || prev.location,
            linkedin: userData.linkedinUrl || prev.linkedin,
            summary: userData.bio || prev.summary,
          }));
        }
      } catch (error) {
        console.error("Failed to fetch user data for resume:", error);
      }
    };
    fetchUserData();

    const fetchResumeData = async () => {
      try {
        const res = await fetch("/api/resume");
        if (res.ok) {
          const data = await res.json();
          if (data) {
            if (data.personalInfo) setPersonalInfo(data.personalInfo);
            if (data.experiences) setExperiences(data.experiences);
            if (data.educations) setEducations(data.educations);
            if (data.skills) {
              setSkills(Array.isArray(data.skills) ? data.skills.join(", ") : data.skills);
            }
          }
        }
      } catch (err) {
        console.error("Failed to fetch resume data", err);
      }
    };
    fetchResumeData();
  }, []);

  const handleSave = async () => {
    try {
      const res = await fetch("/api/resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          personalInfo,
          experiences,
          educations,
          skills
        })
      });

      if (res.ok) {
        addActivity("Updated resume", "FileText");
        toast.success("Resume saved successfully!");
      } else {
        toast.error("Failed to save resume");
      }
    } catch (err) {
      toast.error("Error saving resume");
      console.error(err);
    }
  };

  const handleDownload = () => {
    setActiveTab("preview");
    // Small timeout to allow the tab to switch and render the preview
    setTimeout(() => {
      window.print();
      toast.success("Resume print dialog opened!");
    }, 100);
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
      <div className="max-w-7xl mx-auto space-y-6 print:m-0 print:space-y-0 print:max-w-none">
        <div className="flex items-center justify-between print:hidden">
          <div>
            <h1 className="text-3xl font-bold gradient-text">Resume Builder</h1>
            <p className="text-muted-foreground">Create a professional resume in minutes</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 hover:glow-accent" onClick={() => setActiveTab(activeTab === "edit" ? "preview" : "edit")}>
              <Eye className="h-4 w-4" />
              {activeTab === "edit" ? "Preview" : "Edit"}
            </Button>
            <Button className="gap-2 hover:glow-accent" onClick={handleDownload}>
              <Download className="h-4 w-4" />
              Download / Print PDF
            </Button>
            <Button className="gap-2 hover:glow-accent" onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="print:block">
          <TabsList className="grid w-full max-w-md grid-cols-2 print:hidden">
            <TabsTrigger value="edit">Edit</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>

          <TabsContent value="edit" className="space-y-6 print:hidden">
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

          <TabsContent value="preview" className="print:m-0">
            <div className="bg-white text-black shadow-lg rounded-none print:shadow-none print:w-full print:max-w-none max-w-[850px] mx-auto overflow-hidden">
              <div className="p-10 sm:p-14 md:p-16 space-y-8 print:p-0 print:space-y-6 bg-white shrink-0">
                {/* Header Section */}
                <div className="text-center pb-6 border-b border-gray-300">
                  <h2 className="text-4xl font-serif font-bold text-gray-900 mb-2 uppercase tracking-wide">
                    {personalInfo.fullName || "Your Name"}
                  </h2>
                  <div className="flex flex-wrap justify-center gap-2 text-sm text-gray-600 font-medium">
                    <span className="flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      {personalInfo.email || "email@example.com"}
                    </span>
                    <span className="text-gray-400">•</span>
                    <span>{personalInfo.phone || "+91 98765 43210"}</span>
                    <span className="text-gray-400">•</span>
                    <span>{personalInfo.location || "Location"}</span>
                    {personalInfo.website && (
                      <>
                        <span className="text-gray-400">•</span>
                        <a href={personalInfo.website} className="text-blue-600 hover:underline">{personalInfo.website}</a>
                      </>
                    )}
                    {personalInfo.linkedin && (
                      <>
                        <span className="text-gray-400">•</span>
                        <a href={personalInfo.linkedin} className="text-blue-600 hover:underline">LinkedIn</a>
                      </>
                    )}
                  </div>
                </div>

                {/* Professional Summary */}
                {personalInfo.summary && (
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b-2 border-gray-900 pb-1 inline-block w-full">
                      Professional Summary
                    </h3>
                    <p className="text-gray-800 whitespace-pre-line leading-relaxed text-sm">
                      {personalInfo.summary}
                    </p>
                  </div>
                )}

                {/* Work Experience */}
                {experiences.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b-2 border-gray-900 pb-1 inline-block w-full">
                      Experience
                    </h3>
                    <div className="space-y-6">
                      {experiences.map((exp) => (
                        <div key={exp.id} className="space-y-2">
                          <div className="flex justify-between items-baseline flex-wrap gap-2">
                            <div>
                              <h4 className="font-bold text-gray-900 text-base">{exp.jobTitle || "Job Title"}</h4>
                              <p className="text-gray-700 italic text-sm">{exp.company || "Company Name"}</p>
                            </div>
                            <span className="text-sm font-medium text-gray-600">
                              {exp.startDate ? new Date(exp.startDate + "-01").toLocaleDateString("en-US", { month: "short", year: "numeric" }) : "Start"}
                              {" – "}
                              {exp.endDate ? new Date(exp.endDate + "-01").toLocaleDateString("en-US", { month: "short", year: "numeric" }) : "Present"}
                            </span>
                          </div>
                          {exp.description && (
                            <ul className="list-disc list-outside ml-5 space-y-1 text-gray-800 text-sm">
                              {exp.description.split("\n").filter(line => line.trim()).map((line, i) => (
                                <li key={i} className="leading-relaxed pl-1">{line}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Education */}
                {educations.length > 0 && (
                  <div className="space-y-4 print:break-inside-avoid">
                    <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b-2 border-gray-900 pb-1 inline-block w-full">
                      Education
                    </h3>
                    <div className="space-y-4">
                      {educations.map((edu) => (
                        <div key={edu.id} className="flex justify-between items-baseline flex-wrap gap-2">
                          <div>
                            <h4 className="font-bold text-gray-900 text-base">{edu.school || "University Name"}</h4>
                            <p className="text-gray-700 italic text-sm">{edu.degree} in {edu.field}</p>
                          </div>
                          <span className="text-sm font-medium text-gray-600">
                            {edu.graduationYear}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skills */}
                {skills && (
                  <div className="space-y-2 print:break-inside-avoid">
                    <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b-2 border-gray-900 pb-1 inline-block w-full">
                      Skills
                    </h3>
                    <p className="text-gray-800 text-sm leading-relaxed">
                      {skills}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default Resume;
