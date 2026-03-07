"use client";

import React, { useState, useEffect } from 'react';
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/src/components/ui/dialog";
import { Badge } from "@/src/components/ui/badge";
import { Loader2, Plus, ExternalLink, Github, Star, MessageSquare, Heart } from "lucide-react";
import { toast } from "sonner";
import { AppLayout } from "@/src/components/AppLayout";

interface Project {
    id: string;
    title: string;
    description: string;
    repoUrl?: string;
    demoUrl?: string;
    tags: string[];
    likes: number;
    user: {
        name: string;
        image?: string;
    };
    reviews: Review[];
    createdAt: string;
}

interface Review {
    id: string;
    rating: number;
    comment: string;
    reviewer: {
        name: string;
        image?: string;
    };
    createdAt: string;
}

export default function ProjectReview() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [reviewDialogOpen, setReviewDialogOpen] = useState(false);

    // Form states
    const [newProject, setNewProject] = useState({
        title: '',
        description: '',
        repoUrl: '',
        demoUrl: '',
        tags: ''
    });

    const [newReview, setNewReview] = useState({
        rating: 5,
        comment: ''
    });

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await fetch('/api/projects');
            const data = await response.json();
            setProjects(data);
        } catch (error) {
            toast.error("Failed to load projects");
        } finally {
            setLoading(false);
        }
    };

    const handleCreateProject = async () => {
        if (!newProject.title || !newProject.description) {
            toast.error("Title and description are required");
            return;
        }

        try {
            const response = await fetch('/api/projects', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...newProject,
                    tags: newProject.tags.split(',').map(t => t.trim()).filter(Boolean)
                }),
            });

            if (!response.ok) throw new Error('Failed to create');

            toast.success("Project posted successfully!");
            setIsDialogOpen(false);
            setNewProject({ title: '', description: '', repoUrl: '', demoUrl: '', tags: '' });
            fetchProjects();
        } catch (error) {
            toast.error("Failed to create project");
        }
    };

    const handleSubmitReview = async () => {
        if (!selectedProject || !newReview.comment) {
            toast.error("Please provide a comment");
            return;
        }

        try {
            const response = await fetch(`/api/projects/${selectedProject.id}/reviews`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newReview),
            });

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.error || "Failed to submit review");
                return;
            }

            toast.success("Review submitted!");
            setReviewDialogOpen(false);
            setNewReview({ rating: 5, comment: '' });
            fetchProjects();
        } catch (error) {
            toast.error("Failed to submit review");
        }
    };

    const getAverageRating = (reviews: Review[]) => {
        if (reviews.length === 0) return 0;
        return (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);
    };

    if (loading) {
        return (
            <AppLayout>
                <div className="flex items-center justify-center min-h-[80vh]">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <div className="container mx-auto p-6 max-w-7xl space-y-8 animate-fade-in">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                            Project Showcase
                        </h1>
                        <p className="text-muted-foreground text-lg mt-2">
                            Share your work and get feedback from the community
                        </p>
                    </div>

                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-purple-600 hover:bg-purple-700">
                                <Plus className="w-4 h-4 mr-2" />
                                Post Project
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                            <DialogHeader>
                                <DialogTitle>Share Your Project</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <Input
                                    placeholder="Project Title"
                                    value={newProject.title}
                                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                                />
                                <Textarea
                                    placeholder="Describe your project..."
                                    className="min-h-[120px]"
                                    value={newProject.description}
                                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                                />
                                <Input
                                    placeholder="GitHub Repository URL (optional)"
                                    value={newProject.repoUrl}
                                    onChange={(e) => setNewProject({ ...newProject, repoUrl: e.target.value })}
                                />
                                <Input
                                    placeholder="Live Demo URL (optional)"
                                    value={newProject.demoUrl}
                                    onChange={(e) => setNewProject({ ...newProject, demoUrl: e.target.value })}
                                />
                                <Input
                                    placeholder="Tags (comma-separated, e.g. React, Node.js, MongoDB)"
                                    value={newProject.tags}
                                    onChange={(e) => setNewProject({ ...newProject, tags: e.target.value })}
                                />
                            </div>
                            <DialogFooter>
                                <Button onClick={handleCreateProject} className="bg-purple-600 hover:bg-purple-700">
                                    Post Project
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <Card key={project.id} className="hover:shadow-xl transition-shadow border-2 border-purple-50 dark:border-purple-900/20">
                            <CardHeader>
                                <div className="flex items-start justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 font-semibold">
                                            {project.user.name?.[0]?.toUpperCase()}
                                        </div>
                                        <span className="text-sm text-muted-foreground">{project.user.name}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-yellow-500">
                                        <Star className="w-4 h-4 fill-current" />
                                        <span className="text-sm font-semibold">{getAverageRating(project.reviews)}</span>
                                    </div>
                                </div>
                                <CardTitle className="line-clamp-1">{project.title}</CardTitle>
                                <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.slice(0, 3).map((tag, i) => (
                                        <Badge key={i} variant="secondary" className="text-xs">
                                            {tag}
                                        </Badge>
                                    ))}
                                    {project.tags.length > 3 && (
                                        <Badge variant="outline" className="text-xs">
                                            +{project.tags.length - 3}
                                        </Badge>
                                    )}
                                </div>

                                <div className="flex gap-2">
                                    {project.repoUrl && (
                                        <Button variant="outline" size="sm" asChild className="flex-1">
                                            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                                                <Github className="w-4 h-4 mr-1" />
                                                Code
                                            </a>
                                        </Button>
                                    )}
                                    {project.demoUrl && (
                                        <Button variant="outline" size="sm" asChild className="flex-1">
                                            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink className="w-4 h-4 mr-1" />
                                                Demo
                                            </a>
                                        </Button>
                                    )}
                                </div>
                            </CardContent>
                            <CardFooter className="flex justify-between border-t pt-4">
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                        <MessageSquare className="w-4 h-4" />
                                        {project.reviews.length}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Heart className="w-4 h-4" />
                                        {project.likes}
                                    </span>
                                </div>
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => {
                                        setSelectedProject(project);
                                        setReviewDialogOpen(true);
                                    }}
                                >
                                    Review
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                {/* Review Dialog */}
                <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Leave a Review</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div>
                                <label className="text-sm font-medium mb-2 block">Rating</label>
                                <div className="flex gap-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            onClick={() => setNewReview({ ...newReview, rating: star })}
                                            className="focus:outline-none"
                                        >
                                            <Star
                                                className={`w-8 h-8 ${star <= newReview.rating
                                                    ? 'fill-yellow-400 text-yellow-400'
                                                    : 'text-gray-300'
                                                    }`}
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <Textarea
                                placeholder="Share your feedback..."
                                className="min-h-[120px]"
                                value={newReview.comment}
                                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                            />
                        </div>
                        <DialogFooter>
                            <Button onClick={handleSubmitReview} className="bg-purple-600 hover:bg-purple-700">
                                Submit Review
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </AppLayout>
    );
}
