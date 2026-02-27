"use client";

import React, { useState, useEffect } from 'react';
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/card";
import { Loader2, Flame, Trophy, Zap, CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner";
import confetti from 'canvas-confetti';

interface Challenge {
    id: string;
    topic: string;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation?: string;
    xp: number;
}

interface UserXP {
    totalXP: number;
    streak: number;
}

export default function DailyChallenges() {
    const [loading, setLoading] = useState(true);
    const [challenge, setChallenge] = useState<Challenge | null>(null);
    const [userXP, setUserXP] = useState<UserXP>({ totalXP: 0, streak: 0 });
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [hasAttempted, setHasAttempted] = useState(false);
    const [result, setResult] = useState<any>(null);

    useEffect(() => {
        fetchChallenge();
    }, []);

    const fetchChallenge = async () => {
        try {
            const response = await fetch('/api/challenges/daily');
            const data = await response.json();
            setChallenge(data.challenge);
            setUserXP(data.userXP);
            setHasAttempted(data.hasAttempted);
        } catch (error) {
            toast.error("Failed to load challenge");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async () => {
        if (selectedAnswer === null) {
            toast.error("Please select an answer");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch('/api/challenges/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    challengeId: challenge?.id,
                    selectedAnswer
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.error || "Failed to submit");
                return;
            }

            setResult(data);
            setUserXP(data.userXP);
            setHasAttempted(true);

            if (data.isCorrect) {
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 }
                });
                toast.success(`Correct! +${data.xpGained} XP`);
            } else {
                toast.error("Incorrect. Try again tomorrow!");
            }
        } catch (error) {
            toast.error("Failed to submit answer");
        } finally {
            setLoading(false);
        }
    };

    if (loading && !challenge) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
            </div>
        );
    }

    return (
        <div className="container mx-auto p-6 max-w-4xl space-y-8 animate-fade-in">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                    Daily Skill Challenge
                </h1>
                <p className="text-muted-foreground text-lg">
                    Test your knowledge every day and keep your streak alive! 🔥
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-4">
                <Card className="glass-card border-l-4 border-l-orange-500">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="bg-orange-100 dark:bg-orange-900/30 p-3 rounded-full">
                            <Flame className="w-6 h-6 text-orange-500" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Streak</p>
                            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{userXP.streak} days</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-card border-l-4 border-l-yellow-500">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded-full">
                            <Trophy className="w-6 h-6 text-yellow-500" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Total XP</p>
                            <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{userXP.totalXP}</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-card border-l-4 border-l-purple-500">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-full">
                            <Zap className="w-6 h-6 text-purple-500" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Level</p>
                            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{Math.floor(userXP.totalXP / 100) + 1}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Challenge Card */}
            {challenge && (
                <Card className="border-none shadow-2xl">
                    <CardHeader className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-t-xl">
                        <CardTitle className="text-2xl">Today's Challenge</CardTitle>
                        <CardDescription className="text-orange-100">Topic: {challenge.topic}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-8 space-y-6">
                        <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                            <p className="text-lg font-medium">{challenge.question}</p>
                        </div>

                        <div className="space-y-3">
                            {challenge.options.map((option, index) => (
                                <button
                                    key={index}
                                    onClick={() => !hasAttempted && setSelectedAnswer(index)}
                                    disabled={hasAttempted}
                                    className={`w-full p-4 text-left rounded-lg border-2 transition-all ${hasAttempted
                                        ? index === challenge.correctAnswer
                                            ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                                            : index === selectedAnswer
                                                ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                                                : 'border-gray-200 dark:border-gray-700 opacity-50'
                                        : selectedAnswer === index
                                            ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 shadow-lg'
                                            : 'border-gray-200 dark:border-gray-700 hover:border-orange-300 hover:bg-orange-50/50'
                                        }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span>{option}</span>
                                        {hasAttempted && index === challenge.correctAnswer && (
                                            <CheckCircle className="w-5 h-5 text-green-500" />
                                        )}
                                        {hasAttempted && index === selectedAnswer && index !== challenge.correctAnswer && (
                                            <XCircle className="w-5 h-5 text-red-500" />
                                        )}
                                    </div>
                                </button>
                            ))}
                        </div>

                        {result && result.explanation && (
                            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg animate-in fade-in slide-in-from-top-2">
                                <p className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Explanation:</p>
                                <p className="text-blue-800 dark:text-blue-200">{result.explanation}</p>
                            </div>
                        )}

                        {!hasAttempted ? (
                            <Button
                                className="w-full h-14 text-lg bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                                onClick={handleSubmit}
                                disabled={loading || selectedAnswer === null}
                            >
                                {loading ? <Loader2 className="mr-2 animate-spin" /> : null}
                                Submit Answer
                            </Button>
                        ) : (
                            <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                <p className="text-muted-foreground">Come back tomorrow for a new challenge!</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
