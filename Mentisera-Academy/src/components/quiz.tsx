
"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { Subject, Question } from "@/lib/mcqs";
import { CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";

type QuizProps = {
  subject: Subject;
  questions: Question[];
};

export function Quiz({ subject, questions }: QuizProps) {
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleSelectAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return; 

    setSelectedAnswer(answerIndex);
    const correct = questions[activeQuestion].correctAnswer === answerIndex;
    setIsCorrect(correct);
    if (correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (activeQuestion < questions.length - 1) {
      setActiveQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
    } else {
      setShowResult(true);
    }
  };
  
  const handleRestart = () => {
    setActiveQuestion(0);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setScore(0);
    setShowResult(false);
  }

  const progress = ((activeQuestion + 1) / questions.length) * 100;
  const currentQuestion = questions[activeQuestion];

  if (showResult) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Quiz Completed!</CardTitle>
          <CardDescription>Subject: {subject.name}</CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-4xl font-bold">Your Score: {score} / {questions.length}</p>
          <div className="flex justify-center gap-4">
            <Button onClick={handleRestart}>Try Again</Button>
            <Button asChild variant="outline">
              <Link href="/fpsc-prep/mcqs">Choose Another Subject</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-center text-2xl font-bold font-headline">{subject.name} MCQ Practice</CardTitle>
        <CardDescription className="text-center">Question {activeQuestion + 1} of {questions.length}</CardDescription>
        <Progress value={progress} className="mt-4" />
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="font-semibold text-lg text-center">{currentQuestion.question}</p>
        <div className="grid grid-cols-1 gap-4">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrectAnswer = currentQuestion.correctAnswer === index;
            
            return (
              <Button
                key={index}
                variant="outline"
                className={cn("h-auto min-h-12 whitespace-normal justify-start text-left",
                  selectedAnswer !== null && isCorrectAnswer && 'bg-green-100 border-green-400 text-green-800 hover:bg-green-200',
                  isSelected && !isCorrectAnswer && 'bg-red-100 border-red-400 text-red-800 hover:bg-red-200'
                )}
                onClick={() => handleSelectAnswer(index)}
                disabled={selectedAnswer !== null}
              >
                {option}
              </Button>
            )
          })}
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-center">
        {selectedAnswer !== null && (
          <div className="mb-4 text-center p-4 rounded-md w-full flex items-center justify-center gap-2"
            style={{ backgroundColor: isCorrect ? 'hsl(var(--primary) / 0.1)' : 'hsl(var(--destructive) / 0.1)' }}
          >
            {isCorrect ? <CheckCircle className="text-primary"/> : <XCircle className="text-destructive"/>}
            <span className={cn('font-bold', isCorrect ? 'text-primary' : 'text-destructive')}>
              {isCorrect ? "Correct!" : "Incorrect."}
            </span>
          </div>
        )}
        <Button 
            onClick={handleNextQuestion} 
            disabled={selectedAnswer === null}
            className="w-full"
        >
          {activeQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
        </Button>
      </CardFooter>
    </Card>
  );
}
