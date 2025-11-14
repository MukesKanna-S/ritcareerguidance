import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { MessageSquare, Video, CheckCircle2, ChevronRight } from "lucide-react";

const Interview = () => {
  const [mode, setMode] = useState<"quiz" | "mock" | null>(null);
  const [quizStep, setQuizStep] = useState(0);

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
            <h1 className="text-3xl font-bold text-foreground">Interview Practice</h1>
            <p className="text-muted-foreground">Prepare for your next interview with AI-powered practice</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card
              className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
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
              className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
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

  if (mode === "quiz") {
    const currentQuestion = quizQuestions[quizStep];
    const progress = ((quizStep + 1) / quizQuestions.length) * 100;

    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={() => setMode(null)}>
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
              <RadioGroup className="space-y-3">
                {currentQuestion.options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-secondary transition-colors">
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              <Button
                onClick={() => {
                  if (quizStep < quizQuestions.length - 1) {
                    setQuizStep(quizStep + 1);
                  } else {
                    setMode(null);
                    setQuizStep(0);
                  }
                }}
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
