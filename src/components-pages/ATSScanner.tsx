"use client";

import React, { useState } from 'react';
import { Button } from "@/src/components/ui/button";
import { Textarea } from "@/src/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/src/components/ui/alert";
import { Loader2, CheckCircle, XCircle, AlertTriangle, FileText, Briefcase } from "lucide-react";
import { toast } from "sonner";
import { AppLayout } from "@/src/components/AppLayout";

interface ATSResult {
    matchScore: number;
    missingKeywords: string[];
    strengths: string[];
    improvements: string[];
}

export default function ATSScanner() {
    const [jobDescription, setJobDescription] = useState('');
    const [resumeText, setResumeText] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<ATSResult | null>(null);

    const handleScan = async () => {
        if (!jobDescription.trim() || !resumeText.trim()) {
            toast.error("Please enter both Job Description and Resume text");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch('/api/ats-scan', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ jobDescription, resumeText }),
            });

            if (!response.ok) throw new Error('Scan failed');

            const data = await response.json();
            setResult(data);
            toast.success("Scan complete!");
        } catch (error) {
            console.error(error);
            toast.error("Failed to analyze resume. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-green-500";
        if (score >= 60) return "text-yellow-500";
        return "text-red-500";
    };

    return (
        <AppLayout>
            <div className="container mx-auto p-6 max-w-6xl space-y-8 animate-fade-in">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        Smart ATS Resume Scanner
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Beat the bots! Paste your resume and the job description to see how well you match and get AI-powered tips to improve your score.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <Card className="border-2 border-blue-100 shadow-lg hover:shadow-xl transition-all">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Briefcase className="w-5 h-5 text-blue-600" />
                                Job Description
                            </CardTitle>
                            <CardDescription>Paste the full job description here</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Textarea
                                placeholder="e.g. We are looking for a Senior React Developer..."
                                className="min-h-[300px] resize-none focus:ring-blue-500"
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                            />
                        </CardContent>
                    </Card>

                    <Card className="border-2 border-purple-100 shadow-lg hover:shadow-xl transition-all">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <FileText className="w-5 h-5 text-purple-600" />
                                Your Resume
                            </CardTitle>
                            <CardDescription>Paste your resume text here</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Textarea
                                placeholder="e.g. John Doe - Software Engineer..."
                                className="min-h-[300px] resize-none focus:ring-purple-500"
                                value={resumeText}
                                onChange={(e) => setResumeText(e.target.value)}
                            />
                        </CardContent>
                    </Card>
                </div>

                <div className="flex justify-center">
                    <Button
                        size="lg"
                        onClick={handleScan}
                        disabled={loading || !jobDescription || !resumeText}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:scale-105 transition-transform"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                Analyzing...
                            </>
                        ) : (
                            "Scan Resume"
                        )}
                    </Button>
                </div>

                {result && (
                    <div className="space-y-6 animate-in slide-in-from-bottom-10 duration-500">
                        <Card className="border-none shadow-2xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
                            <CardContent className="p-8">
                                <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
                                    <div className="text-center md:text-left">
                                        <h2 className="text-2xl font-bold mb-2">Match Score</h2>
                                        <p className="text-muted-foreground">Based on keyword matching and semantic analysis</p>
                                    </div>
                                    <div className="relative w-40 h-40 flex items-center justify-center">
                                        <svg className="w-full h-full transform -rotate-90">
                                            <circle
                                                cx="80"
                                                cy="80"
                                                r="70"
                                                stroke="currentColor"
                                                strokeWidth="10"
                                                fill="transparent"
                                                className="text-gray-200 dark:text-gray-700"
                                            />
                                            <circle
                                                cx="80"
                                                cy="80"
                                                r="70"
                                                stroke="currentColor"
                                                strokeWidth="10"
                                                fill="transparent"
                                                strokeDasharray={440}
                                                strokeDashoffset={440 - (440 * result.matchScore) / 100}
                                                className={`${getScoreColor(result.matchScore)} transition-all duration-1000 ease-out`}
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                        <span className={`absolute text-4xl font-bold ${getScoreColor(result.matchScore)}`}>
                                            {result.matchScore}%
                                        </span>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-3 gap-6">
                                    <div className="space-y-4">
                                        <h3 className="font-semibold flex items-center gap-2 text-red-500">
                                            <AlertTriangle className="w-5 h-5" />
                                            Missing Keywords
                                        </h3>
                                        <ul className="space-y-2">
                                            {result.missingKeywords.map((keyword, i) => (
                                                <li key={i} className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 px-3 py-2 rounded-md text-sm border border-red-100 dark:border-red-800">
                                                    {keyword}
                                                </li>
                                            ))}
                                            {result.missingKeywords.length === 0 && (
                                                <li className="text-muted-foreground text-sm italic">No major keywords missing!</li>
                                            )}
                                        </ul>
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="font-semibold flex items-center gap-2 text-green-500">
                                            <CheckCircle className="w-5 h-5" />
                                            Strengths
                                        </h3>
                                        <ul className="space-y-2">
                                            {result.strengths.map((strength, i) => (
                                                <li key={i} className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 px-3 py-2 rounded-md text-sm border border-green-100 dark:border-green-800">
                                                    {strength}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="font-semibold flex items-center gap-2 text-blue-500">
                                            <Loader2 className="w-5 h-5" />
                                            Improvements
                                        </h3>
                                        <ul className="space-y-2">
                                            {result.improvements.map((improvement, i) => (
                                                <li key={i} className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 px-3 py-2 rounded-md text-sm border border-blue-100 dark:border-blue-800">
                                                    {improvement}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
