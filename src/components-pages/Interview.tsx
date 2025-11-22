"use client"

import { useState } from "react";
import { AppLayout } from "@/src/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group";
import { Label } from "@/src/components/ui/label";
import { Progress } from "@/src/components/ui/progress";
import { MessageSquare, Video, CheckCircle2, ChevronRight } from "lucide-react";

const Interview = () => {
  const [mode, setMode] = useState<"quiz" | "mock" | null>(null);
  const [quizStep, setQuizStep] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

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

  if (!mode) {
    return (
      <AppLayout>
        <div className="max-w-4xl mx-auto space-y-6">
          <div>
            <h1 className="text-3xl font-bold gradient-text">Interview Practice</h1>
            <p className="text-muted-foreground">Prepare for your next interview with AI-powered practice</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card
              className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 glass-card hover:glow-accent hover:border-accent/50"
              onClick={() => setMode("quiz")}
            >
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-4">
                  <MessageSquare className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Interview Quiz</CardTitle>
                <CardDescription>
                  Test your knowledge with common interview questions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    Multiple choice questions
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    Instant feedback
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    Track your progress
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 glass-card hover:glow-accent hover:border-accent/50"
              onClick={() => setMode("mock")}
            >
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center mb-4">
                  <Video className="h-6 w-6 text-accent-foreground" />
                </div>
                <CardTitle>Mock Interview</CardTitle>
                <CardDescription>
                  Practice with an AI interviewer in real-time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    AI-powered conversation
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    Realistic interview experience
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    Detailed performance feedback
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </AppLayout>
    );
  }

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) {
      return;
    }

    const newAnswers = [...quizAnswers, selectedAnswer];
    setQuizAnswers(newAnswers);

    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(quizStep + 1);
      setSelectedAnswer(null);
    } else {
      // Calculate score
      const correctAnswers = newAnswers.filter((answer, index) => answer === quizQuestions[index].correct).length;
      const finalScore = Math.round((correctAnswers / quizQuestions.length) * 100);
      setScore(finalScore);
      setShowResult(true);
    }
  };

  const handleResetQuiz = () => {
    setQuizStep(0);
    setSelectedAnswer(null);
    setQuizAnswers([]);
    setShowResult(false);
    setScore(0);
  };

  if (mode === "quiz") {
    const currentQuestion = quizQuestions[quizStep];
    const progress = ((quizStep + 1) / quizQuestions.length) * 100;

    if (showResult) {
      const correctAnswers = quizAnswers.filter((answer, index) => answer === quizQuestions[index].correct).length;

      return (
        <AppLayout>
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <Button variant="ghost" onClick={() => {
                setMode(null);
                handleResetQuiz();
              }}>
                ← Back
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-center">Quiz Results</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center space-y-4">
                  <div className="text-6xl font-bold text-primary">{score}%</div>
                  <p className="text-lg text-muted-foreground">
                    You got {correctAnswers} out of {quizQuestions.length} questions correct!
                  </p>
                  <Progress value={score} className="w-full" />
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">Review Your Answers:</h3>
                  {quizQuestions.map((question, index) => {
                    const userAnswer = quizAnswers[index];
                    const isCorrect = userAnswer === question.correct;
                    return (
                      <div key={index} className={`p-4 rounded-lg border ${isCorrect ? "bg-success/10 border-success" : "bg-destructive/10 border-destructive"}`}>
                        <div className="flex items-start justify-between mb-2">
                          <p className="font-medium">{question.question}</p>
                          {isCorrect ? (
                            <CheckCircle2 className="h-5 w-5 text-success" />
                          ) : (
                            <div className="h-5 w-5 rounded-full border-2 border-destructive" />
                          )}
                        </div>
                        <div className="space-y-1">
                          {question.options.map((option, optIndex) => (
                            <div
                              key={optIndex}
                              className={`text-sm p-2 rounded ${optIndex === question.correct
                                ? "bg-success/20 text-success font-medium"
                                : optIndex === userAnswer && !isCorrect
                                  ? "bg-destructive/20 text-destructive"
                                  : "bg-secondary"
                                }`}
                            >
                              {optIndex === question.correct && "✓ "}
                              {option}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <Button onClick={handleResetQuiz} className="w-full">
                  Take Quiz Again
                </Button>
              </CardContent>
            </Card>
          </div>
        </AppLayout>
      );
    }

    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={() => {
              setMode(null);
              handleResetQuiz();
            }}>
              ← Back
            </Button>
            <Badge variant="secondary">
              Question {quizStep + 1} of {quizQuestions.length}
            </Badge>
          </div>

          <Card>
            <CardHeader>
              <Progress value={progress} className="mb-4" />
              <CardTitle className="text-2xl">{currentQuestion.question}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <RadioGroup
                value={selectedAnswer?.toString()}
                onValueChange={(value) => handleAnswerSelect(parseInt(value))}
                className="space-y-3"
              >
                {currentQuestion.options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-secondary transition-colors cursor-pointer">
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              <Button
                onClick={handleNextQuestion}
                disabled={selectedAnswer === null}
                className="w-full gap-2"
              >
                {quizStep < quizQuestions.length - 1 ? "Next Question" : "Finish Quiz"}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setMode(null)}>
            ← Back
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Mock Interview Session</CardTitle>
            <CardDescription>Practice with our AI interviewer</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="aspect-video bg-secondary rounded-lg flex items-center justify-center">
              <div className="text-center space-y-4">
                <Video className="h-16 w-16 mx-auto text-muted-foreground" />
                <p className="text-muted-foreground">Mock interview interface would appear here</p>
                <Button>Start Interview</Button>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Duration</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">30 min</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Questions</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">5-7</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Difficulty</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">Medium</p>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Interview;
