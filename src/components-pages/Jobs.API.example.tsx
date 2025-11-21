/**
 * EXAMPLE: Jobs Page with API Integration
 * 
 * This shows how to wire the existing Jobs page to use the new API endpoints
 * while maintaining localStorage as a fallback.
 * 
 * To use: Replace the existing Jobs.tsx with this pattern
 */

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
import { formatSalaryRange, formatDateIST } from "@/src/lib/india-localization";

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salaryMin: number;
  salaryMax: number;
  postedAt: string;
  tags: string[];
  description?: string;
  isBookmarked?: boolean;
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

  // Load jobs from API
  useEffect(() => {
    loadJobs();
    loadBookmarks();
  }, []);

  const loadJobs = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (searchQuery) params.set('search', searchQuery);
      if (locationFilter !== 'all') params.set('location', locationFilter);
      if (typeFilter !== 'all') params.set('type', typeFilter);

      const response = await fetch(`/api/jobs?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to load jobs');
      
      const data = await response.json();
      setJobs(data.jobs || []);
    } catch (error) {
      console.error('Failed to load jobs:', error);
      toast.error('Failed to load jobs. Using fallback data.');
      // Fallback to localStorage or default data
      const fallback = JSON.parse(localStorage.getItem('jobsFallback') || '[]');
      if (fallback.length > 0) {
        setJobs(fallback);
      }
    } finally {
      setLoading(false);
    }
  };

  const loadBookmarks = async () => {
    try {
      const response = await fetch('/api/jobs?bookmarked=true');
      if (response.ok) {
        const data = await response.json();
        setBookmarkedJobs(new Set(data.jobs?.map((j: Job) => j.id) || []));
      }
    } catch {
      // Fallback to localStorage
      const saved = localStorage.getItem("bookmarkedJobs");
      if (saved) {
        setBookmarkedJobs(new Set(JSON.parse(saved)));
      }
    }
  };

  // Reload when filters change
  useEffect(() => {
    loadJobs();
  }, [searchQuery, locationFilter, typeFilter]);

  const toggleBookmark = async (jobId: string) => {
    try {
      const response = await fetch('/api/jobs/bookmark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId }),
      });

      if (!response.ok) throw new Error('Failed to update bookmark');

      const data = await response.json();
      
      if (data.bookmarked) {
        setBookmarkedJobs(prev => new Set([...prev, jobId]));
        toast.success('Job bookmarked');
      } else {
        setBookmarkedJobs(prev => {
          const newSet = new Set(prev);
          newSet.delete(jobId);
          return newSet;
        });
        toast.success('Bookmark removed');
      }

      // Fallback to localStorage
      localStorage.setItem("bookmarkedJobs", JSON.stringify(Array.from(bookmarkedJobs)));
    } catch (error) {
      toast.error('Failed to update bookmark. Using local storage.');
      // Fallback to localStorage
      const newSet = new Set(bookmarkedJobs);
      if (newSet.has(jobId)) {
        newSet.delete(jobId);
      } else {
        newSet.add(jobId);
      }
      setBookmarkedJobs(newSet);
      localStorage.setItem("bookmarkedJobs", JSON.stringify(Array.from(newSet)));
    }
  };

  const handleApply = async (job: Job) => {
    try {
      const response = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId: job.id }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Application failed');
      }

      const data = await response.json();
      toast.success(data.message || `Application submitted for ${job.title} at ${job.company}!`);
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit application');
    }
  };

  const handleViewDetails = async (jobId: string) => {
    try {
      const response = await fetch(`/api/jobs/${jobId}`);
      if (!response.ok) throw new Error('Failed to load job details');
      
      const data = await response.json();
      setSelectedJob(data);
      setIsDialogOpen(true);
    } catch (error) {
      toast.error('Failed to load job details');
    }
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
          <p className="text-muted-foreground">Personalised opportunities based on your profile</p>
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

        {loading ? (
          <div className="text-center py-8 text-muted-foreground">Loading jobs...</div>
        ) : filteredJobs.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center text-muted-foreground">
              No jobs found matching your criteria. Try adjusting your filters.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <CardTitle className="text-xl">{job.title}</CardTitle>
                        <Badge variant="secondary">New</Badge>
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
                      {formatSalaryRange(job.salaryMin, job.salaryMax)}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {formatDateIST(job.postedAt)}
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
                    <Button variant="outline" className="flex-1" onClick={() => handleViewDetails(job.id)}>
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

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
                  <span className="font-medium">Salary:</span> {selectedJob && formatSalaryRange(selectedJob.salaryMin, selectedJob.salaryMax)}
                </div>
                <div>
                  <span className="font-medium">Posted:</span> {selectedJob && formatDateIST(selectedJob.postedAt)}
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

