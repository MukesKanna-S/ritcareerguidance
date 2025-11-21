import { AppLayout } from "@/src/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Badge } from "@/src/components/ui/badge";
import { Search, MapPin, Briefcase, DollarSign, Clock, Bookmark } from "lucide-react";

const Jobs = () => {
  const jobs = [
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
    },
  ];

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Job Recommendations</h1>
          <p className="text-muted-foreground">Personalized opportunities based on your profile</p>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by title, company, or skill" className="pl-10" />
              </div>
              <Button>Search</Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {jobs.map((job) => (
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
                  <Button variant="ghost" size="icon">
                    <Bookmark className="h-5 w-5" />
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
                  <Button className="flex-1">Apply Now</Button>
                  <Button variant="outline" className="flex-1">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default Jobs;
