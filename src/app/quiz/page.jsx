"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { questions } from "@/data/questions";

export default function QuizPage() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [lives, setLives] = useState(3);
  const [gameState, setGameState] = useState("playing");

  const handleAnswer = (option) => {
    if (answered) return;
    
    setAnswered(option);
    const correct = option === questions[current].answer;
    
    if (correct) {
      setScore(score + 10);
    } else {
      setLives(lives - 1);
      if (lives <= 1) {
        setGameState("gameover");
      }
    }

    setTimeout(() => {
      if (current + 1 < questions.length) {
        setCurrent(current + 1);
        setAnswered(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setAnswered(null);
    setLives(3);
    setShowResult(false);
    setGameState("playing");
  };

  if (gameState === "gameover") {
    return (
      <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-9xl mb-8 animate-pulse">😵</div>
          <h1 className="text-5xl font-black text-slate-800 dark:text-white mb-6">انتهت اللعبة!</h1>
          <p className="text-2xl text-slate-600 dark:text-slate-300 mb-8">لقد خسرت كل المحاولات</p>
          <div className="text-4xl font-black text-python-orange mb-8">النقاط: {score}</div>
          <button onClick={restart} className="btn-primary text-xl">
            🔄 حاول مرة أخرى
          </button>
        </div>
      </div>
    );
  }

  if (showResult) {
    const percentage = (score / (questions.length * 10)) * 100;
    let emoji, message;
    
    if (percentage >= 80) {
      emoji = "🏆";
      message = "مبارك! أنت بطل بايثون!";
    } else if (percentage >= 50) {
      emoji = "👍";
      message = "عمل جيد! استمر في التعلم!";
    } else {
      emoji = "💪";
      message = "حاول مرة أخرى لتتحسن!";
    }

    return (
      <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-12 shadow-2xl max-w-lg w-full mx-4 text-center">
          <div className="text-9xl mb-6 animate-bounce">{emoji}</div>
          <h2 className="text-4xl font-black text-slate-800 dark:text-white mb-4">انتهى الاختبار!</h2>
          <div className="text-6xl font-black text-python-blue mb-6">{score}</div>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">{message}</p>
          
          <div className="flex gap-4">
            <button onClick={restart} className="flex-1 btn-primary">
              🔄 مرة أخرى
            </button>
            <Link href="/lesson" className="flex-1 btn-secondary">
              📚 راجع الدروس
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-2xl">
        
        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-2">
            {[...Array(3)].map((_, i) => (
              <span key={i} className={`text-3xl ${i < lives ? "" : "opacity-20"}`}>❤️</span>
            ))}
          </div>
          <div className="bg-python-blue text-white px-6 py-3 rounded-full font-bold">
            السؤال {current + 1}/{questions.length}
          </div>
        </div>

        <div className="mb-6">
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-python-yellow via-python-orange to-python-green transition-all duration-500"
              style={{ width: `${((current + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-xl mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-python-yellow to-python-orange flex items-center justify-center text-3xl">
              ❓
            </div>
            <div className="flex-1">
              <span className="text-sm text-slate-500 dark:text-slate-400">السؤال الحالي</span>
              <h2 className="text-2xl font-black text-slate-800 dark:text-white">{q.question}</h2>
            </div>
          </div>

          <div className="space-y-4">
            {q.options.map((option, i) => {
              let style = "bg-slate-50 dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 text-slate-700 dark:text-white";
              
              if (answered) {
                if (option === q.answer) {
                  style = "bg-python-green/20 border-2 border-python-green text-python-green font-bold";
                } else if (option === answered) {
                  style = "bg-playful-red/20 border-2 border-playful-red text-playful-red";
                }
              }

              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(option)}
                  disabled={!!answered}
                  className={`w-full p-5 rounded-2xl text-right text-lg font-bold transition-all hover:scale-[1.02] ${style}`}
                >
                  <span className="inline-flex items-center gap-4">
                    <span className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-600 flex items-center justify-center text-sm">
                      {i + 1}
                    </span>
                    {option}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {answered && (
          <div className={`p-6 rounded-2xl text-center ${answered === q.answer ? "bg-python-green/20 text-python-green" : "bg-playful-red/20 text-playful-red"}`}>
            <p className="text-xl font-bold">
              {answered === q.answer ? "🎉 إجابة صحيحة!" : "😅 حاول مرة قادمة!"}
            </p>
          </div>
        )}

        <div className="mt-8 text-center">
          <div className="inline-block bg-python-yellow/20 px-8 py-4 rounded-2xl">
            <span className="text-3xl font-black text-python-orange">{score}</span>
            <span className="text-slate-500 mr-2">نقطة</span>
          </div>
        </div>
      </div>
    </div>
  );
}