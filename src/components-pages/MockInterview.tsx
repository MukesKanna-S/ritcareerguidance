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
import { AppLayout } from "@/src/components/AppLayout";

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
    const [showReport, setShowReport] = useState(false);
    const [isReviewing, setIsReviewing] = useState(false); // New state to hold the user on the current question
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

    // Cleanup hook for voice calls when unmounting
    useEffect(() => {
        return () => {
            if (synthRef.current) {
                synthRef.current.cancel();
            }
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, []);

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
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            synthRef.current = window.speechSynthesis;
        }
    }, []);

    const speakText = (text: string, shouldCancel = true) => {
        if (synthRef.current) {
            if (shouldCancel) synthRef.current.cancel();

            // Expand technical symbols so the TTS engine reads them correctly
            const parsedText = text
                .replace(/===/g, " strict equals ")
                .replace(/==/g, " double equals ")
                .replace(/!==/g, " strict not equals ")
                .replace(/!=/g, " not equals ")
                .replace(/&&/g, " logical and ")
                .replace(/\|\|/g, " logical or ")
                .replace(/\(\)/g, " method ")
                .replace(/->/g, " arrow ");

            const utterance = new SpeechSynthesisUtterance(parsedText);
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

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            mediaRecorder.onstop = async () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                await processAudio(audioBlob);
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorder.start();
            setIsListening(true);
            toast.success("Listening...");
        } catch (error) {
            console.error('Error accessing microphone:', error);
            toast.error("Microphone access denied.");
            setIsListening(false);
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
            mediaRecorderRef.current.stop();
            setIsListening(false);
        }
    };

    const processAudio = async (audioBlob: Blob) => {
        setCurrentInput("Transcribing audio...");
        try {
            const formData = new FormData();
            formData.append('audio', audioBlob, 'audio.webm');

            const response = await fetch('/api/interview/transcribe', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) throw new Error("Transcription failed");

            const data = await response.json();
            const transcript = data.text;

            setCurrentInput(transcript);

            if (transcript.trim().length > 0) {
                await handleSend(transcript);
            } else {
                setCurrentInput("Could not hear anything. Tap to try again.");
                setTimeout(() => setCurrentInput(""), 3000);
            }
        } catch (error) {
            console.error("Transcription error:", error);
            toast.error("Failed to transcribe audio.");
            setCurrentInput("");
        }
    };

    const toggleListening = () => {
        if (isListening) {
            stopRecording();
        } else {
            stopSpeaking();
            startRecording();
        }
    };

    const startInterview = async (selectedMode: 'mcq' | 'voice') => {
        if (!role) {
            toast.error("Please enter a target role");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch('/api/interview/start', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ role, type, mode: selectedMode }),
            });

            if (!response.ok) throw new Error('Failed to start');

            const data = await response.json();
            setSessionId(data.id);
            setQuestions(data.questions);

            if (selectedMode === 'voice') {
                setIsStarted(true);
                setShowReport(false);
                setIsReviewing(false);
                setMode('voice');
                const introText = `Hello! I'm your AI interviewer. Let's start your ${type} interview for the ${role} position. Here is your first question: ${data.questions[0].question}`;
                setMessages([{ role: 'ai', content: introText }]);
                speakText(introText);
            } else {
                setQuizStep(0);
                setQuizAnswers([]);
                setSelectedAnswer(null);
                setShowQuizResult(false);
                setMode('mcq');
            }
        } catch (error) {
            toast.error("Failed to start interview.");
        } finally {
            setLoading(false);
        }
    };

    const handleSend = async (answerText: string) => {
        if (!answerText.trim()) return;

        const userMessage: Message = { role: 'user', content: answerText };
        setMessages(prev => [...prev, userMessage]);
        setCurrentInput("");
        setLoading(true);

        try {
            const response = await fetch('/api/interview/feedback', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sessionId,
                    questionIndex: currentQuestionIndex,
                    userAnswer: answerText,
                    mode: 'voice'
                }),
            });

            const feedbackData = await response.json();

            setQuestions(prev => {
                const newQ = [...prev];
                newQ[currentQuestionIndex] = {
                    ...newQ[currentQuestionIndex],
                    userAnswer: answerText,
                    feedback: feedbackData.feedback,
                    score: feedbackData.score,
                    idealAnswer: feedbackData.idealAnswer
                };
                return newQ;
            });

            const feedbackMessage: Message = {
                role: 'ai',
                content: feedbackData.reply || "Thank you. Let's look at your feedback.",
                feedback: feedbackData
            };
            setMessages(prev => [...prev, feedbackMessage]);

            speakText(feedbackData.reply || "Thank you. Let's look at your feedback.", true);

            // Enter the review state instead of auto-advancing
            setIsReviewing(true);

        } catch (error) {
            toast.error("Failed to process answer");
        } finally {
            setLoading(false);
        }
    };

    // --- RENDER ---

    if (mode === 'setup') {
        return (
            <AppLayout>
                <div className="container mx-auto p-6 max-w-5xl animate-fade-in space-y-8">
                    <div className="text-center space-y-4">
                        <h1 className="text-4xl font-bold gradient-text">Interview Practice Hub</h1>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Master your interview skills with our dual-mode practice system.
                        </p>
                    </div>

                    <Card className="glass-card mb-8">
                        <CardHeader>
                            <CardTitle>Configure Your Interview</CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-6 md:grid-cols-2">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Target Role</label>
                                <Input placeholder="e.g. Frontend Developer" value={role} onChange={(e) => setRole(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Interview Type</label>
                                <Select value={type} onValueChange={setType}>
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="behavioral">Behavioral</SelectItem>
                                        <SelectItem value="technical">Technical</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid gap-8 md:grid-cols-2">
                        <Card
                            className="cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 glass-card hover:glow-accent border-2 border-transparent hover:border-primary/20 group"
                            onClick={() => startInterview('mcq')}
                        >
                            <CardHeader>
                                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                                    <MessageSquare className="h-7 w-7 text-primary-foreground" />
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
                            className="cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 glass-card hover:glow-accent border-2 border-transparent hover:border-primary/20 group"
                            onClick={() => startInterview('voice')}
                        >
                            <CardHeader>
                                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                                    <Mic className="h-7 w-7 text-primary-foreground" />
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
            </AppLayout>
        );
    }

    if (mode === 'mcq') {
        const currentQuestion = questions[quizStep] || { question: "Loading...", options: ["Loading..."], correct: 0 };
        const progress = ((quizStep + 1) / questions.length) * 100;

        if (showQuizResult) {
            const correctAnswers = quizAnswers.filter((answer, index) => answer === questions[index]?.correct).length;
            return (
                <AppLayout>
                    <div className="container mx-auto p-6 max-w-3xl animate-fade-in">
                        <Button variant="ghost" onClick={handleResetQuiz} className="mb-4">← Back to Menu</Button>
                        <Card className="glass-card">
                            <CardHeader>
                                <CardTitle className="text-2xl text-center">Quiz Results</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="text-center space-y-4">
                                    <div className="text-6xl font-bold gradient-text">{quizScore}%</div>
                                    <p className="text-lg text-muted-foreground">You got {correctAnswers} out of {questions.length} correct!</p>
                                    <Progress value={quizScore} className="w-full h-3" />
                                </div>
                                <Button onClick={handleResetQuiz} className="w-full">Back to Menu</Button>
                            </CardContent>
                        </Card>
                    </div>
                </AppLayout>
            );
        }

        return (
            <AppLayout>
                <div className="container mx-auto p-6 max-w-3xl animate-fade-in">
                    <div className="flex items-center justify-between mb-6">
                        <Button variant="ghost" onClick={() => setMode('setup')}>← Back</Button>
                        <Badge variant="secondary">Question {quizStep + 1}/{questions.length}</Badge>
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
                                {quizStep < questions.length - 1 ? "Next Question" : "Finish Quiz"} <ChevronRight />
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </AppLayout>
        );
    }

    if (mode === 'voice' && showReport && !isStarted) {
        return (
            <AppLayout>
                <div className="container mx-auto p-6 max-w-4xl animate-fade-in space-y-8">
                    <Button variant="ghost" onClick={() => { setShowReport(false); setMode('setup'); }} className="mb-2">
                        ← Back to Menu
                    </Button>
                    <div className="text-center space-y-4">
                        <h1 className="text-3xl font-bold gradient-text">Interview Report</h1>
                        <p className="text-muted-foreground">Review your performance and AI feedback</p>
                    </div>

                    <div className="space-y-6">
                        {questions.filter(q => q.score !== undefined || q.userAnswer).map((q, idx) => (
                            <Card key={idx} className="glass-card">
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <CardTitle className="text-xl leading-tight">Q{idx + 1}: {q.question}</CardTitle>
                                        {q.score !== undefined && (
                                            <Badge variant={q.score >= 7 ? "default" : "secondary"} className="text-lg ml-4 whitespace-nowrap">
                                                Score: {q.score}/10
                                            </Badge>
                                        )}
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4 text-sm mt-2">
                                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                                        <p className="font-semibold text-primary mb-2">Your Answer:</p>
                                        <p className="text-foreground leading-relaxed">{q.userAnswer || "No answer provided"}</p>
                                    </div>
                                    <div className="bg-green-500/5 p-4 rounded-lg border border-green-500/20">
                                        <p className="font-semibold text-green-500 mb-2">Feedback:</p>
                                        <p className="text-foreground leading-relaxed">{q.feedback || "No feedback available"}</p>
                                    </div>
                                    <div className="bg-blue-500/5 p-4 rounded-lg border border-blue-500/20">
                                        <p className="font-semibold text-blue-500 mb-2">Ideal Answer:</p>
                                        <p className="text-foreground leading-relaxed">{q.idealAnswer || "No ideal answer available"}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </AppLayout>
        );
    }

    // Active Voice Call UI
    return (
        <AppLayout>
            <div className="container mx-auto p-6 max-w-4xl animate-fade-in flex flex-col items-center justify-center min-h-[80vh] relative space-y-12">
                {/* Header */}
                <div className="absolute top-0 left-0 right-0 flex justify-between items-center w-full">
                    <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                        <span className="font-mono text-sm text-muted-foreground font-semibold tracking-wider uppercase">LIVE CALL • {role} Interview</span>
                    </div>
                    <Button variant="destructive" size="sm" onClick={() => { setIsStarted(false); stopSpeaking(); setShowReport(true); }} className="rounded-full px-6 shadow-md shadow-red-500/20">
                        <PhoneOff className="w-4 h-4 mr-2" /> End Call
                    </Button>
                </div>

                {/* Main Visual */}
                <div className="flex flex-col items-center justify-center w-full space-y-12 pt-16">

                    {/* AI Avatar */}
                    <div className="relative">
                        <div className={`w-48 h-48 rounded-full flex items-center justify-center transition-all duration-500 ${isSpeaking ? 'bg-primary/20 scale-110 shadow-[0_0_50px_rgba(var(--primary),0.4)]' : 'bg-secondary'}`}>
                            <div className={`w-32 h-32 rounded-full flex items-center justify-center bg-gradient-to-br from-primary to-accent shadow-xl z-10`}>
                                <Bot className="w-16 h-16 text-primary-foreground" />
                            </div>
                        </div>
                        {/* Ripple effects when speaking */}
                        {isSpeaking && (
                            <>
                                <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-ping"></div>
                                <div className="absolute -inset-4 rounded-full border border-primary/20 animate-pulse"></div>
                            </>
                        )}
                    </div>

                    {/* Status Text & Live Question */}
                    <div className="text-center space-y-4">
                        <div className="max-w-3xl mx-auto bg-primary/5 border border-primary/20 p-5 rounded-xl shadow-sm">
                            <p className="text-lg md:text-xl font-medium tracking-wide text-primary break-words">
                                {questions[currentQuestionIndex]?.question || "Loading question..."}
                            </p>
                        </div>
                        <h2 className="text-xl font-light tracking-wide text-foreground mt-4">
                            {isSpeaking ? "AI is speaking..." : isListening ? "Listening to your answer..." : "Tap microphone to answer"}
                        </h2>
                        {isListening && (
                            <p className="text-muted-foreground animate-pulse text-lg max-w-2xl mx-auto break-words">{currentInput || "..."}</p>
                        )}
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-6 mt-8">
                        {isReviewing ? (
                            <div className="flex flex-wrap justify-center gap-4 animate-fade-in">
                                <Button
                                    variant="secondary"
                                    onClick={() => {
                                        if (isSpeaking) {
                                            stopSpeaking();
                                        } else {
                                            const currentQ = questions[currentQuestionIndex];
                                            if (currentQ?.idealAnswer) {
                                                speakText("Here is an ideal approach: " + currentQ.idealAnswer, true);
                                            } else {
                                                toast.error("No ideal answer available for this question.");
                                            }
                                        }
                                    }}
                                    className="gap-2"
                                >
                                    {isSpeaking ? <StopCircle className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
                                    {isSpeaking ? "Stop AI" : "Ask AI"}
                                </Button>

                                <Button
                                    variant="secondary"
                                    onClick={() => {
                                        stopSpeaking();
                                        setIsReviewing(false);
                                        // Reset feedback for this question visually (optional, backend will overwrite)
                                        // Start recording again
                                        startRecording();
                                    }}
                                    className="gap-2"
                                >
                                    <Mic className="w-4 h-4" /> Answer Again
                                </Button>

                                <Button
                                    className="gap-2"
                                    onClick={() => {
                                        stopSpeaking();
                                        setIsReviewing(false);

                                        if (currentQuestionIndex < questions.length - 1) {
                                            setCurrentQuestionIndex(prev => prev + 1);
                                            const nextQuestion = questions[currentQuestionIndex + 1].question;
                                            speakText(nextQuestion, true);
                                        } else {
                                            speakText("That concludes our interview. Thank you for your time.", true);
                                            toast.success("Interview completed!");
                                            setIsStarted(false);
                                            setShowReport(true);
                                        }
                                    }}
                                >
                                    {currentQuestionIndex < questions.length - 1 ? "Next Question" : "Finish Interview"} <ChevronRight className="w-4 h-4" />
                                </Button>
                            </div>
                        ) : (
                            <Button
                                variant={isListening ? "destructive" : "default"}
                                size="lg"
                                onClick={toggleListening}
                                disabled={loading}
                                className={`w-28 h-28 rounded-full shadow-2xl transition-all duration-300 ${isListening ? "scale-110 ring-4 ring-red-500/30" : "hover:scale-105"}`}
                            >
                                {loading ? <Loader2 className="w-12 h-12 animate-spin" /> : (isListening ? <StopCircle className="w-12 h-12" /> : <Mic className="w-12 h-12" />)}
                            </Button>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="absolute bottom-0 text-muted-foreground text-sm tracking-widest uppercase font-medium">
                    Question {currentQuestionIndex + 1} of {questions.length}
                </div>
            </div>
        </AppLayout>
    );
}
