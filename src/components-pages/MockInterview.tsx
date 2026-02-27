"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/components/ui/select";
import { Loader2, Mic, User, Bot, Play, Award, Volume2, MicOff, StopCircle, CheckCircle2, ChevronRight, MessageSquare, Video, PhoneOff } from "lucide-react";
import { toast } from "sonner";
import { Progress } from "@/src/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group";
import { Label } from "@/src/components/ui/label";
import { Badge } from "@/src/components/ui/badge";

interface Message {
    role: 'user' | 'ai';
    content: string;
    feedback?: {
        score: number;
        feedback: string;
        idealAnswer: string;
    };
}

export default function MockInterview() {
    // Global State
    const [mode, setMode] = useState<'setup' | 'mcq' | 'voice'>('setup');
    const [role, setRole] = useState('');
    const [type, setType] = useState('behavioral');

    // MCQ State
    const [quizStep, setQuizStep] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
    const [showQuizResult, setShowQuizResult] = useState(false);
    const [quizScore, setQuizScore] = useState(0);

    // Voice State
    const [isStarted, setIsStarted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [currentInput, setCurrentInput] = useState('');
    const [sessionId, setSessionId] = useState('');
    const [questions, setQuestions] = useState<any[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);

    const recognitionRef = useRef<any>(null);
    const synthRef = useRef<SpeechSynthesis | null>(null);

    // --- MCQ Logic ---
    const quizQuestions = [
        {
            question: "Tell me about yourself",
            options: [
                "Focus on recent work experience and relevant skills",
                "Share your entire life story",
                "Discuss personal hobbies only",
                "Remain silent",
            ],
            correct: 0,
        },
        {
            question: "Why do you want to work here?",
            options: [
                "For the salary",
                "It's close to home",
                "I admire the company's mission and products",
                "I need any job",
            ],
            correct: 2,
        },
        {
            question: "What's your greatest weakness?",
            options: [
                "I work too hard",
                "I'm a perfectionist",
                "Share a real weakness with how you're improving it",
                "I don't have any weaknesses",
            ],
            correct: 2,
        },
    ];

    const handleAnswerSelect = (answerIndex: number) => {
        setSelectedAnswer(answerIndex);
    };

    const handleNextQuestion = () => {
        if (selectedAnswer === null) return;

        const newAnswers = [...quizAnswers, selectedAnswer];
        setQuizAnswers(newAnswers);

        if (quizStep < quizQuestions.length - 1) {
            setQuizStep(quizStep + 1);
            setSelectedAnswer(null);
        } else {
            const correctAnswers = newAnswers.filter((answer, index) => answer === quizQuestions[index].correct).length;
            const finalScore = Math.round((correctAnswers / quizQuestions.length) * 100);
            setQuizScore(finalScore);
            setShowQuizResult(true);
        }
    };

    const handleResetQuiz = () => {
        setQuizStep(0);
        setSelectedAnswer(null);
        setQuizAnswers([]);
        setShowQuizResult(false);
        setQuizScore(0);
        setMode('setup');
    };

    // --- Voice Logic ---
    useEffect(() => {
        if (typeof window !== 'undefined') {
            synthRef.current = window.speechSynthesis;
        }
    }, []);

    useEffect(() => {
        if (typeof window !== 'undefined' && (window as any).webkitSpeechRecognition) {
            const SpeechRecognition = (window as any).webkitSpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;
            recognitionRef.current.lang = 'en-US';

            recognitionRef.current.onresult = (event: any) => {
                let finalTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    }
                }
                if (finalTranscript) {
                    setCurrentInput(prev => prev + (prev ? ' ' : '') + finalTranscript);
                }
            };

            recognitionRef.current.onerror = (event: any) => {
                console.error('Speech recognition error', event.error);
                if (event.error === 'not-allowed') {
                    toast.error("Microphone access denied.");
                    setIsListening(false);
                }
            };

            recognitionRef.current.onend = () => {
                if (isListening) setIsListening(false);
            };
        }
    }, []);

    const speakText = (text: string) => {
        if (synthRef.current) {
            synthRef.current.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.onstart = () => setIsSpeaking(true);
            utterance.onend = () => setIsSpeaking(false);
            utterance.onerror = () => setIsSpeaking(false);
            synthRef.current.speak(utterance);
        }
    };

    const stopSpeaking = () => {
        if (synthRef.current) {
            synthRef.current.cancel();
            setIsSpeaking(false);
        }
    };

    const toggleListening = () => {
        if (isListening) {
            recognitionRef.current?.stop();
            setIsListening(false);
        } else {
            if (recognitionRef.current) {
                try {
                    recognitionRef.current.start();
                    setIsListening(true);
                    toast.success("Listening...");
                } catch (e) {
                    console.error(e);
                }
            } else {
                toast.error("Speech recognition not supported.");
            }
        }
    };

    const startInterview = async () => {
        if (!role) {
            toast.error("Please enter a target role");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch('/api/interview/start', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ role, type, mode: 'voice' }),
            });

            if (!response.ok) throw new Error('Failed to start');

            const data = await response.json();
            setSessionId(data.id);
            setQuestions(data.questions);
            setIsStarted(true);

            const introText = `Hello! I'm your AI interviewer. Let's start your ${type} interview for the ${role} position. Here is your first question: ${data.questions[0].question}`;

            setMessages([{ role: 'ai', content: introText }]);
            speakText(introText);

        } catch (error) {
            toast.error("Failed to start interview.");
        } finally {
            setLoading(false);
        }
    };

    const handleSend = async () => {
        if (!currentInput.trim()) return;

        const userAnswer = currentInput;
        setCurrentInput('');
        stopSpeaking();
        if (isListening) toggleListening();

        const newMessages = [...messages, { role: 'user', content: userAnswer } as Message];
        setMessages(newMessages);
        setLoading(true);

        try {
            const response = await fetch('/api/interview/feedback', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sessionId,
                    questionIndex: currentQuestionIndex,
                    userAnswer,
                    mode: 'voice'
                }),
            });

            const feedbackData = await response.json();

            // Store feedback but don't show text in voice mode
            const feedbackMessage: Message = {
                role: 'ai',
                content: "Feedback received.",
                feedback: feedbackData
            };
            setMessages(prev => [...prev, feedbackMessage]);

            speakText("Thank you. I've recorded your answer. Moving to the next question.");

            setTimeout(() => {
                if (currentQuestionIndex < questions.length - 1) {
                    const nextIndex = currentQuestionIndex + 1;
                    setCurrentQuestionIndex(nextIndex);
                    const nextQuestion = questions[nextIndex].question;
                    const nextMsg = `Next Question: ${nextQuestion}`;

                    setMessages(prev => [...prev, { role: 'ai', content: nextMsg }]);
                    speakText(nextMsg);
                } else {
                    const closingMsg = "That concludes our interview! Great job. You can review your feedback in the dashboard.";
                    setMessages(prev => [...prev, { role: 'ai', content: closingMsg }]);
                    speakText(closingMsg);
                    // Optionally end session here or show summary
                }
            }, 3000);

        } catch (error) {
            toast.error("Failed to process answer");
        } finally {
            setLoading(false);
        }
    };

    // --- RENDER ---

    if (mode === 'setup') {
        return (
            <div className="container mx-auto p-6 max-w-5xl animate-fade-in space-y-8">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold gradient-text">Interview Practice Hub</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Master your interview skills with our dual-mode practice system.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                    <Card
                        className="cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 glass-card hover:glow-accent border-2 border-transparent hover:border-primary/20 group"
                        onClick={() => setMode('mcq')}
                    >
                        <CardHeader>
                            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                                <MessageSquare className="h-7 w-7 text-white" />
                            </div>
                            <CardTitle className="text-2xl">Interview Quiz</CardTitle>
                            <CardDescription className="text-base">
                                Test your knowledge with common interview questions in a stress-free MCQ format.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3 text-sm text-muted-foreground">
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Multiple choice questions</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Instant scoring & feedback</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Best for quick practice</li>
                            </ul>
                        </CardContent>
                    </Card>

                    <Card
                        className="cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 glass-card hover:glow-accent border-2 border-transparent hover:border-purple-500/20 group"
                        onClick={() => setMode('voice')}
                    >
                        <CardHeader>
                            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                                <Mic className="h-7 w-7 text-white" />
                            </div>
                            <CardTitle className="text-2xl">AI Voice Interview</CardTitle>
                            <CardDescription className="text-base">
                                Experience a realistic voice call with an AI interviewer. No typing, just talking.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3 text-sm text-muted-foreground">
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Real-time voice interaction</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Speech-to-text analysis</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Realistic interview pressure</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    if (mode === 'mcq') {
        const currentQuestion = quizQuestions[quizStep];
        const progress = ((quizStep + 1) / quizQuestions.length) * 100;

        if (showQuizResult) {
            const correctAnswers = quizAnswers.filter((answer, index) => answer === quizQuestions[index].correct).length;
            return (
                <div className="container mx-auto p-6 max-w-3xl animate-fade-in">
                    <Button variant="ghost" onClick={handleResetQuiz} className="mb-4">← Back to Menu</Button>
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle className="text-2xl text-center">Quiz Results</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="text-center space-y-4">
                                <div className="text-6xl font-bold gradient-text">{quizScore}%</div>
                                <p className="text-lg text-muted-foreground">You got {correctAnswers} out of {quizQuestions.length} correct!</p>
                                <Progress value={quizScore} className="w-full h-3" />
                            </div>
                            <Button onClick={handleResetQuiz} className="w-full">Take Quiz Again</Button>
                        </CardContent>
                    </Card>
                </div>
            );
        }

        return (
            <div className="container mx-auto p-6 max-w-3xl animate-fade-in">
                <div className="flex items-center justify-between mb-6">
                    <Button variant="ghost" onClick={() => setMode('setup')}>← Back</Button>
                    <Badge variant="secondary">Question {quizStep + 1}/{quizQuestions.length}</Badge>
                </div>
                <Card className="glass-card">
                    <CardHeader>
                        <Progress value={progress} className="mb-4 h-2" />
                        <CardTitle className="text-2xl">{currentQuestion.question}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <RadioGroup value={selectedAnswer?.toString()} onValueChange={(v) => handleAnswerSelect(parseInt(v))} className="space-y-3">
                            {currentQuestion.options.map((option, index) => (
                                <div key={index} className={`flex items-center space-x-3 p-4 rounded-lg border transition-all cursor-pointer ${selectedAnswer === index ? 'border-primary bg-primary/5' : 'hover:bg-secondary/50'}`}>
                                    <RadioGroupItem value={index.toString()} id={`opt-${index}`} />
                                    <Label htmlFor={`opt-${index}`} className="flex-1 cursor-pointer text-base">{option}</Label>
                                </div>
                            ))}
                        </RadioGroup>
                        <Button onClick={handleNextQuestion} disabled={selectedAnswer === null} className="w-full gap-2 text-lg h-12">
                            {quizStep < quizQuestions.length - 1 ? "Next Question" : "Finish Quiz"} <ChevronRight />
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    // Voice Mode
    if (!isStarted) {
        return (
            <div className="container mx-auto p-6 max-w-2xl animate-fade-in">
                <Button variant="ghost" onClick={() => setMode('setup')} className="mb-4">← Back</Button>
                <Card className="glass-card border-2 border-purple-500/20">
                    <CardHeader className="text-center">
                        <div className="mx-auto bg-purple-100 dark:bg-purple-900/30 p-4 rounded-full w-20 h-20 flex items-center justify-center mb-4">
                            <Mic className="w-10 h-10 text-purple-600 dark:text-purple-400" />
                        </div>
                        <CardTitle className="text-3xl font-bold">Setup Voice Interview</CardTitle>
                        <CardDescription>Configure your AI interviewer</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 p-8">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Target Role</label>
                            <Input placeholder="e.g. Product Manager" value={role} onChange={(e) => setRole(e.target.value)} className="h-12" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Interview Type</label>
                            <Select value={type} onValueChange={setType}>
                                <SelectTrigger className="h-12"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="behavioral">Behavioral</SelectItem>
                                    <SelectItem value="technical">Technical</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full h-14 text-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700" onClick={startInterview} disabled={loading}>
                            {loading ? <Loader2 className="mr-2 animate-spin" /> : <PhoneOff className="mr-2 rotate-135" />}
                            Start Call
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        );
    }

    // Active Voice Call UI
    return (
        <div className="fixed inset-0 bg-gradient-to-b from-gray-900 to-gray-800 z-50 flex flex-col items-center justify-center text-white">
            {/* Header */}
            <div className="absolute top-8 left-8 right-8 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                    <span className="font-mono text-sm opacity-70">LIVE CALL • {role} Interview</span>
                </div>
                <Button variant="destructive" size="sm" onClick={() => { setIsStarted(false); stopSpeaking(); }} className="rounded-full px-6">
                    <PhoneOff className="w-4 h-4 mr-2" /> End Call
                </Button>
            </div>

            {/* Main Visual */}
            <div className="flex-1 flex flex-col items-center justify-center w-full max-w-4xl space-y-12">

                {/* AI Avatar */}
                <div className="relative">
                    <div className={`w-48 h-48 rounded-full flex items-center justify-center transition-all duration-500 ${isSpeaking ? 'bg-purple-500/20 scale-110 shadow-[0_0_50px_rgba(168,85,247,0.4)]' : 'bg-gray-700/50'}`}>
                        <div className={`w-32 h-32 rounded-full flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600 shadow-xl z-10`}>
                            <Bot className="w-16 h-16 text-white" />
                        </div>
                    </div>
                    {/* Ripple effects when speaking */}
                    {isSpeaking && (
                        <>
                            <div className="absolute inset-0 rounded-full border-2 border-purple-500/30 animate-ping"></div>
                            <div className="absolute -inset-4 rounded-full border border-purple-500/20 animate-pulse"></div>
                        </>
                    )}
                </div>

                {/* Status Text */}
                <div className="text-center space-y-2 h-20">
                    <h2 className="text-2xl font-light tracking-wide">
                        {isSpeaking ? "AI is speaking..." : isListening ? "Listening to you..." : "Tap microphone to answer"}
                    </h2>
                    {isListening && (
                        <p className="text-white/50 animate-pulse">{currentInput || "..."}</p>
                    )}
                </div>

                {/* Controls */}
                <div className="flex items-center gap-8">
                    <Button
                        variant={isListening ? "destructive" : "secondary"}
                        size="lg"
                        onClick={toggleListening}
                        className={`w-24 h-24 rounded-full shadow-2xl transition-all duration-300 ${isListening ? "scale-110 ring-4 ring-red-500/30" : "hover:scale-105 hover:bg-white hover:text-purple-600"}`}
                    >
                        {isListening ? <MicOff className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
                    </Button>

                    {currentInput.trim().length > 0 && !isListening && (
                        <Button
                            onClick={handleSend}
                            className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg animate-in zoom-in"
                        >
                            <ChevronRight className="w-8 h-8" />
                        </Button>
                    )}
                </div>
            </div>

            {/* Footer */}
            <div className="absolute bottom-8 text-white/30 text-sm">
                Question {currentQuestionIndex + 1} of {questions.length}
            </div>
        </div>
    );
}
