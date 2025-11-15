import { useState, useEffect, useMemo } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Search, MapPin, Briefcase, DollarSign, Clock, Bookmark, BookmarkCheck, Filter } from "lucide-react";
import { toast } from "sonner";

type Job = {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  posted: string;
  match: number;
  tags: string[];
  description?: string;
};

const Jobs = () => {
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: 1,
      title: "Senior Software Engineer",
      company: "Google",
      location: "Mountain View, CA",
      type: "Full-time",
      salary: "$150k - $200k",
      posted: "2 days ago",
      match: 95,
      tags: ["React", "Node.js", "AWS"],
      description: "We are looking for a Senior Software Engineer to join our team. You'll work on cutting-edge projects using React, Node.js, and AWS. This role requires 5+ years of experience and strong problem-solving skills.",
    },
    {
      id: 2,
      title: "Full Stack Developer",
      company: "Meta",
      location: "Menlo Park, CA",
      type: "Full-time",
      salary: "$140k - $180k",
      posted: "1 week ago",
      match: 90,
      tags: ["JavaScript", "Python", "Docker"],
      description: "Join Meta as a Full Stack Developer. You'll build scalable applications using JavaScript and Python, with experience in Docker and containerization.",
    },
    {
      id: 3,
      title: "Frontend Engineer",
      company: "Apple",
      location: "Cupertino, CA",
      type: "Full-time",
      salary: "$130k - $170k",
      posted: "3 days ago",
      match: 88,
      tags: ["React", "TypeScript", "CSS"],
      description: "Apple is seeking a Frontend Engineer with expertise in React, TypeScript, and modern CSS. You'll work on user-facing features for millions of users.",
    },
    {
      id: 4,
      title: "Backend Developer",
      company: "Amazon",
      location: "Seattle, WA",
      type: "Full-time",
      salary: "$135k - $175k",
      posted: "5 days ago",
      match: 85,
      tags: ["Java", "Spring", "Kubernetes"],
      description: "Amazon is hiring a Backend Developer. Experience with Java, Spring framework, and Kubernetes is required. You'll work on high-scale distributed systems.",
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [bookmarkedJobs, setBookmarkedJobs] = useState<Set<number>>(new Set());
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Load bookmarks from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("bookmarkedJobs");
    if (saved) {
      setBookmarkedJobs(new Set(JSON.parse(saved)));
    }
  }, []);

  // Save bookmarks to localStorage
  useEffect(() => {
    localStorage.setItem("bookmarkedJobs", JSON.stringify(Array.from(bookmarkedJobs)));
  }, [bookmarkedJobs]);

  const toggleBookmark = (jobId: number) => {
    setBookmarkedJobs((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(jobId)) {
        newSet.delete(jobId);
        toast.success("Job removed from bookmarks");
      } else {
        newSet.add(jobId);
        toast.success("Job bookmarked");
      }
      return newSet;
    });
  };

  const handleApply = (job: Job) => {
    toast.success(`Application submitted for ${job.title} at ${job.company}!`);
    // In a real app, this would make an API call
  };

  const handleViewDetails = (job: Job) => {
    setSelectedJob(job);
    setIsDialogOpen(true);
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch = 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesLocation = locationFilter === "all" || job.location.includes(locationFilter);
      const matchesType = typeFilter === "all" || job.type === typeFilter;

      return matchesSearch && matchesLocation && matchesType;
    });
  }, [jobs, searchQuery, locationFilter, typeFilter]);

  const uniqueLocations = useMemo(() => {
    const locations = new Set(jobs.map((job) => job.location.split(",")[0]));
    return Array.from(locations);
  }, [jobs]);

  const uniqueTypes = useMemo(() => {
    return Array.from(new Set(jobs.map((job) => job.type)));
  }, [jobs]);

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Job Recommendations</h1>
          <p className="text-muted-foreground">Personalized opportunities based on your profile</p>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search by title, company, or skill" 
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger className="w-[180px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    {uniqueLocations.map((loc) => (
                      <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Job Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {uniqueTypes.map((type) => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {filteredJobs.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center text-muted-foreground">
                No jobs found matching your criteria. Try adjusting your filters.
              </CardContent>
            </Card>
          ) : (
            filteredJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <CardTitle className="text-xl">{job.title}</CardTitle>
                        <Badge
                          variant="secondary"
                          className={
                            job.match >= 90
                              ? "bg-success/10 text-success"
                              : "bg-primary/10 text-primary"
                          }
                        >
                          {job.match}% Match
                        </Badge>
                      </div>
                      <CardDescription className="text-base">{job.company}</CardDescription>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => toggleBookmark(job.id)}
                    >
                      {bookmarkedJobs.has(job.id) ? (
                        <BookmarkCheck className="h-5 w-5 text-primary fill-primary" />
                      ) : (
                        <Bookmark className="h-5 w-5" />
                      )}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4" />
                      {job.type}
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      {job.salary}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {job.posted}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button className="flex-1" onClick={() => handleApply(job)}>Apply Now</Button>
                    <Button variant="outline" className="flex-1" onClick={() => handleViewDetails(job)}>
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedJob?.title}</DialogTitle>
              <DialogDescription>{selectedJob?.company} • {selectedJob?.location}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {selectedJob?.tags.map((tag) => (
                  <Badge key={tag} variant="outline">{tag}</Badge>
                ))}
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">Job Description</h4>
                <p className="text-sm text-muted-foreground">
                  {selectedJob?.description || "No description available."}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Location:</span> {selectedJob?.location}
                </div>
                <div>
                  <span className="font-medium">Type:</span> {selectedJob?.type}
                </div>
                <div>
                  <span className="font-medium">Salary:</span> {selectedJob?.salary}
                </div>
                <div>
                  <span className="font-medium">Match:</span> {selectedJob?.match}%
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Close</Button>
              <Button onClick={() => {
                if (selectedJob) {
                  handleApply(selectedJob);
                  setIsDialogOpen(false);
                }
              }}>Apply Now</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
};

export default Jobs;
