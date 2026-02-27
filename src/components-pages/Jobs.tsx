import { useState, useEffect, useMemo } from "react";
import { AppLayout } from "@/src/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Badge } from "@/src/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/src/components/ui/dialog";
import { Search, MapPin, Briefcase, DollarSign, Clock, Bookmark, BookmarkCheck, Filter } from "lucide-react";
import { toast } from "sonner";
import { formatSalaryRange, INDIAN_COMPANIES, INDIAN_CITIES } from "@/src/lib/india-localization";
import { addActivity } from "@/src/lib/activity";

type Job = {
  id: string;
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
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [bookmarkedJobs, setBookmarkedJobs] = useState<Set<string>>(new Set());
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Fetch jobs from API
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('/api/jobs');
        if (response.ok) {
          const data = await response.json();
          setJobs(data);
        } else {
          toast.error("Failed to load jobs");
        }
      } catch (error) {
        console.error("Error loading jobs:", error);
        toast.error("Error loading jobs");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Fetch bookmarks from API
  useEffect(() => {
    const fetchBookmarks = async () => {
      try {
        const response = await fetch('/api/bookmarks');
        if (response.ok) {
          const data = await response.json();
          setBookmarkedJobs(new Set(data));
        }
      } catch (error) {
        console.error("Error loading bookmarks:", error);
      }
    };

    fetchBookmarks();
  }, []);

  const toggleBookmark = async (jobId: string) => {
    const isBookmarked = bookmarkedJobs.has(jobId);

    // Optimistic update
    setBookmarkedJobs((prev) => {
      const newSet = new Set(prev);
      if (isBookmarked) {
        newSet.delete(jobId);
      } else {
        newSet.add(jobId);
      }
      return newSet;
    });

    try {
      const response = await fetch('/api/bookmarks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId }),
      });

      if (response.ok) {
        const data = await response.json();
        toast.success(data.message);
        if (!isBookmarked) {
          const job = jobs.find(j => j.id === jobId);
          if (job) {
            addActivity(`Bookmarked ${job.title}`, 'Briefcase');
          }
        }
      } else {
        // Revert on failure
        setBookmarkedJobs((prev) => {
          const newSet = new Set(prev);
          if (isBookmarked) {
            newSet.add(jobId);
          } else {
            newSet.delete(jobId);
          }
          return newSet;
        });
        toast.error("Failed to update bookmark");
      }
    } catch (error) {
      console.error("Error toggling bookmark:", error);
      // Revert on error
      setBookmarkedJobs((prev) => {
        const newSet = new Set(prev);
        if (isBookmarked) {
          newSet.add(jobId);
        } else {
          newSet.delete(jobId);
        }
        return newSet;
      });
      toast.error("Failed to update bookmark");
    }
  };

  const handleApply = async (job: Job & { link?: string }) => {
    if (job.link) {
      window.open(job.link, '_blank');
      return;
    }

    try {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: job.id }),
      });

      if (response.ok) {
        const data = await response.json();
        toast.success(data.message || `Application submitted for ${job.title} at ${job.company}! ✅`);
        addActivity(`Applied to ${job.title} at ${job.company}`, 'Briefcase');
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to submit application");
      }
    } catch (error) {
      console.error("Failed to submit application:", error);
      toast.error("Failed to submit application. Please try again.");
    }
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
          <h1 className="text-3xl font-bold gradient-text">Job Recommendations</h1>
          <p className="text-muted-foreground">Personalized opportunities based on your profile</p>
        </div>

        <Card className="glass-card">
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
              <Card key={job.id} className="glass-card hover:shadow-lg transition-all duration-300 hover:glow-accent hover:border-accent/50">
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
                        {/* @ts-ignore */}
                        {job.isScraped && (
                          <Badge variant="outline" className="border-accent text-accent">
                            Aggregated
                          </Badge>
                        )}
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
                    <Button className="flex-1 hover:glow-accent" onClick={() => handleApply(job)}>Apply Now</Button>
                    <Button variant="outline" className="flex-1 hover:glow-accent" onClick={() => handleViewDetails(job)}>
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
