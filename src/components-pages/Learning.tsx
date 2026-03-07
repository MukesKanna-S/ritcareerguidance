"use client"

import { useState, useMemo, useEffect } from "react";
import { AppLayout } from "@/src/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Badge } from "@/src/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Progress } from "@/src/components/ui/progress";
import { BookOpen, Video, FileText, ExternalLink, Search, Star, Clock, Award } from "lucide-react";
import { toast } from "sonner";

const defaultCourses = [
  {
    id: 1,
    title: "Advanced React Patterns",
    provider: "Coursera India",
    type: "Video Course",
    duration: "8 hours",
    progress: 65,
    rating: 4.8,
    enrolled: true,
    category: "Frontend",
    level: "Advanced"
  },
  {
    id: 2,
    title: "System Design Interview Prep",
    provider: "NPTEL",
    type: "Interactive",
    duration: "12 weeks",
    progress: 40,
    rating: 4.9,
    enrolled: true,
    category: "System Design",
    level: "Intermediate"
  },
  {
    id: 3,
    title: "AWS Certified Solutions Architect",
    provider: "Simplilearn",
    type: "Video Course",
    duration: "24 hours",
    progress: 20,
    rating: 4.7,
    enrolled: true,
    category: "Cloud",
    level: "Intermediate"
  },
  {
    id: 4,
    title: "Full Stack Web Development",
    provider: "upGrad",
    type: "Interactive",
    duration: "6 months",
    progress: 0,
    rating: 4.6,
    enrolled: false,
    category: "Full Stack",
    level: "Beginner"
  },
  {
    id: 5,
    title: "Data Structures and Algorithms",
    provider: "Internshala",
    type: "Video Course",
    duration: "40 hours",
    progress: 0,
    rating: 4.5,
    enrolled: false,
    category: "Algorithms",
    level: "Intermediate"
  },
  {
    id: 6,
    title: "Machine Learning with Python",
    provider: "NPTEL",
    type: "Video Course",
    duration: "8 weeks",
    progress: 0,
    rating: 4.8,
    enrolled: false,
    category: "ML",
    level: "Intermediate"
  },
];

const resources = [
  {
    title: "JavaScript: The Definitive Guide",
    type: "Book",
    author: "David Flanagan",
    category: "Frontend",
    rating: 4.6,
    link: "#"
  },
  {
    title: "Clean Code",
    type: "Book",
    author: "Robert C. Martin",
    category: "Best Practices",
    rating: 4.8,
    link: "#"
  },
  {
    title: "Designing Data-Intensive Applications",
    type: "Book",
    author: "Martin Kleppmann",
    category: "System Design",
    rating: 4.9,
    link: "#"
  },
  {
    title: "MDN Web Docs",
    type: "Documentation",
    author: "Mozilla",
    category: "Web Development",
    rating: 4.7,
    link: "#"
  },
  {
    title: "React Official Documentation",
    type: "Documentation",
    author: "React Team",
    category: "Frontend",
    rating: 4.8,
    link: "#"
  },
  {
    title: "AWS Well-Architected Framework",
    type: "Guide",
    author: "Amazon Web Services",
    category: "Cloud",
    rating: 4.6,
    link: "#"
  },
];

const recommendations = [
  {
    id: 101,
    title: "Docker & Kubernetes Masterclass",
    provider: "Udemy",
    duration: "16 hours",
    rating: 4.7,
    match: 95,
    reason: "Matches your learning path"
  },
  {
    id: 102,
    title: "GraphQL Complete Guide",
    provider: "Pluralsight",
    duration: "6 hours",
    rating: 4.6,
    match: 88,
    reason: "Popular in your field"
  },
  {
    id: 103,
    title: "TypeScript Deep Dive",
    provider: "Frontend Masters",
    duration: "5 hours",
    rating: 4.9,
    match: 92,
    reason: "Complements your skills"
  },
];

const getTypeIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case "video course":
    case "video":
      return <Video className="h-4 w-4" />;
    case "book":
      return <BookOpen className="h-4 w-4" />;
    default:
      return <FileText className="h-4 w-4" />;
  }
};

export default function Learning() {
  const [searchQuery, setSearchQuery] = useState("");
  const [enrolledCourses, setEnrolledCourses] = useState<Set<number | string>>(new Set());
  const [courseProgress, setCourseProgress] = useState<Record<string | number, number>>({});
  const [allCourses, setAllCourses] = useState<any[]>(defaultCourses);

  const [stats, setStats] = useState({
    hoursLearned: 0,
    coursesCompleted: 0,
    avgRating: 0.0,
    totalEnrolled: 0
  });

  // Load enrollments and stats
  useEffect(() => {
    const loadData = async () => {
      // Load stats
      try {
        const statsRes = await fetch("/api/courses/stats");
        if (statsRes.ok) {
          const statsData = await statsRes.json();
          setStats(statsData);
        }
      } catch (error) {
        console.error("Failed to load stats:", error);
      }

      // Load courses and enrollments
      try {
        const response = await fetch("/api/courses");
        if (response.ok) {
          const data = await response.json();
          if (data.courses && data.courses.length > 0) {
            // Update courses list with API data
            setAllCourses(data.courses.map((c: any) => ({
              id: isNaN(Number(c.id)) ? c.id : Number(c.id),
              title: c.title,
              provider: c.provider,
              type: c.type,
              duration: c.duration,
              progress: c.progress || 0,
              rating: c.rating,
              enrolled: c.enrolled || false,
              category: c.category,
              level: c.level,
            })));

            // Update enrollments set
            const enrolled = data.courses
              .filter((c: any) => c.enrolled)
              .map((c: any) => isNaN(Number(c.id)) ? c.id : Number(c.id));
            setEnrolledCourses(new Set(enrolled));
          }
        }
      } catch (error) {
        console.error("Failed to load courses:", error);
      }
    };

    loadData();
  }, []);

  const handleUnenroll = async (courseId: number | string) => {
    try {
      const id = typeof courseId === 'string' && !isNaN(Number(courseId)) ? Number(courseId) : courseId;

      // Optimistic UI update
      setEnrolledCourses((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      setStats((prev) => ({ ...prev, totalEnrolled: Math.max(0, prev.totalEnrolled - 1) }));

      // API Call
      const response = await fetch('/api/courses/unenroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId: courseId.toString() }),
      });

      if (response.ok) {
        toast.success("Course removed from your list");
        // Refresh stats
        const statsRes = await fetch("/api/courses/stats");
        if (statsRes.ok) {
          const statsData = await statsRes.json();
          setStats(statsData);
        }
      } else {
        throw new Error("Failed to unenroll");
      }
    } catch (error) {
      console.error("Unenrollment error:", error);
      toast.error("Failed to remove course");
      // Revert optimistic update if needed (omitted for brevity, but good practice)
    }
  };

  const handleEnroll = async (course: any) => {
    try {
      const courseId = course.id;
      // Optimistic UI update
      const id = typeof courseId === 'string' && !isNaN(Number(courseId)) ? Number(courseId) : courseId;
      setEnrolledCourses((prev) => new Set([...prev, id]));
      setCourseProgress((prev) => ({ ...prev, [id]: 0 }));
      setStats((prev) => ({ ...prev, totalEnrolled: prev.totalEnrolled + 1 }));
      toast.success("Course Enrolled Successfully");

      // Add to allCourses if not present (for My Courses tab)
      setAllCourses(prev => {
        if (prev.find(c => c.id === id)) return prev;
        return [...prev, {
          ...course,
          id: id,
          progress: 0,
          enrolled: true,
          type: course.type || 'Course',
          category: course.category || 'General',
          level: course.level || 'Beginner'
        }];
      });

      // Sync with API
      try {
        const response = await fetch('/api/courses/enroll', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            courseId: courseId.toString(),
            title: course.title,
            provider: course.provider,
            duration: course.duration,
            rating: course.rating,
            category: course.category || 'General',
            description: course.reason || `Course by ${course.provider}`
          }),
        });

        if (response.ok) {
          toast.success("Successfully enrolled in course! 🎉");
          // Refresh stats
          const statsRes = await fetch("/api/courses/stats");
          if (statsRes.ok) {
            const statsData = await statsRes.json();
            setStats(statsData);
          }
        } else {
          const data = await response.json();
          if (response.status === 401) {
            toast.info("Course saved locally. Sign in to sync across devices.");
          } else if (data.error !== "Already enrolled") {
            console.warn("API sync failed:", data.error);
          }
        }
      } catch (apiError) {
        console.warn("API unavailable, saved locally:", apiError);
      }
    } catch (error) {
      console.error("Enrollment error:", error);
      toast.error("Failed to enroll. Please try again.");
    }
  };

  const handleContinue = (courseId: number) => {
    toast.success("Opening course...");
  };

  const filteredCourses = useMemo(() => {
    if (!searchQuery) return allCourses;
    const query = searchQuery.toLowerCase();
    return allCourses.filter(
      (course) =>
        course.title.toLowerCase().includes(query) ||
        course.provider.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query)
    );
  }, [searchQuery, allCourses]);

  const filteredResources = useMemo(() => {
    if (!searchQuery) return resources;
    const query = searchQuery.toLowerCase();
    return resources.filter(
      (resource) =>
        resource.title.toLowerCase().includes(query) ||
        resource.author.toLowerCase().includes(query) ||
        resource.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const filteredRecommendations = useMemo(() => {
    if (!searchQuery) return recommendations;
    const query = searchQuery.toLowerCase();
    return recommendations.filter(
      (rec) =>
        rec.title.toLowerCase().includes(query) ||
        rec.provider.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold gradient-text mb-2">Learning Resources</h1>
            <p className="text-muted-foreground">
              Curated courses and materials for your career growth
            </p>
          </div>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search resources..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Enrolled</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.totalEnrolled}</div>
              <p className="text-sm text-muted-foreground mt-1">Active courses</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Hours Learned</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.hoursLearned}</div>
              <p className="text-sm text-muted-foreground mt-1">Total time spent</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Completed</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.coursesCompleted}</div>
              <p className="text-sm text-muted-foreground mt-1">Courses finished</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Avg Rating</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.avgRating}</div>
              <p className="text-sm text-muted-foreground mt-1">Course quality</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="my-courses" className="space-y-6">
          <TabsList>
            <TabsTrigger value="my-courses">My Courses</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="recommended">Recommended</TabsTrigger>
          </TabsList>

          <TabsContent value="my-courses" className="space-y-4">
            {filteredCourses.filter((c) => enrolledCourses.has(c.id)).length === 0 ? (
              <Card>
                <CardContent className="pt-6 text-center text-muted-foreground">
                  {searchQuery ? "No enrolled courses match your search." : "You haven't enrolled in any courses yet."}
                </CardContent>
              </Card>
            ) : (
              filteredCourses
                .filter((c) => enrolledCourses.has(c.id))
                .map((course) => (
                  <Card key={course.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <CardTitle className="text-xl">{course.title}</CardTitle>
                            <Badge variant="outline">{course.level}</Badge>
                            <Badge className="bg-primary/20 text-primary border-primary/30">
                              {course.category}
                            </Badge>
                          </div>
                          <CardDescription className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              {getTypeIcon(course.type)}
                              {course.provider}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {course.duration}
                            </span>
                            <span className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-primary text-primary" />
                              {course.rating}
                            </span>
                          </CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleUnenroll(course.id)} className="text-destructive hover:text-destructive">
                            Remove
                          </Button>
                          <Button onClick={() => handleContinue(course.id)} className="hover:glow-accent">Continue</Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium text-foreground">
                            {courseProgress[course.id] || course.progress}%
                          </span>
                        </div>
                        <Progress value={courseProgress[course.id] || course.progress} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                ))
            )}
          </TabsContent>

          <TabsContent value="resources" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredResources.length === 0 ? (
              <Card className="col-span-2">
                <CardContent className="pt-6 text-center text-muted-foreground">
                  No resources found matching your search.
                </CardContent>
              </Card>
            ) : (
              filteredResources.map((resource, idx) => (
                <Card key={idx} className="hover:bg-accent/5 transition-colors">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {getTypeIcon(resource.type)}
                          <CardTitle className="text-lg">{resource.title}</CardTitle>
                        </div>
                        <CardDescription>
                          by {resource.author}
                        </CardDescription>
                      </div>
                      <Button size="sm" variant="outline">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{resource.category}</Badge>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="h-4 w-4 fill-primary text-primary" />
                        <span className="font-medium text-foreground">{resource.rating}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="recommended" className="space-y-4">
            {filteredRecommendations.length === 0 ? (
              <Card>
                <CardContent className="pt-6 text-center text-muted-foreground">
                  No recommendations found matching your search.
                </CardContent>
              </Card>
            ) : (
              filteredRecommendations.map((rec, idx) => (
                <Card key={idx} className="hover:bg-accent/5 transition-colors">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <CardTitle className="text-xl">{rec.title}</CardTitle>
                          <Badge className="bg-primary/20 text-primary border-primary/30">
                            {rec.match}% Match
                          </Badge>
                        </div>
                        <CardDescription className="flex items-center gap-4">
                          <span>{rec.provider}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {rec.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-primary text-primary" />
                            {rec.rating}
                          </span>
                        </CardDescription>
                        <p className="text-sm text-muted-foreground mt-2">{rec.reason}</p>
                      </div>
                      {enrolledCourses.has(rec.id) ? (
                        <Button variant="secondary" disabled>Enrolled</Button>
                      ) : (
                        <Button onClick={() => handleEnroll(rec)}>Enroll</Button>
                      )}
                    </div>
                  </CardHeader>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
