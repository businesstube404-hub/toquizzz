"use client"

import { useState, useEffect, useCallback } from "react"

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key)
      if (item) {
        setStoredValue(JSON.parse(item))
      }
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error)
    }
    setIsLoaded(true)
  }, [key])

  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }, [key, storedValue])

  return [storedValue, setValue, isLoaded] as const
}

export interface UserProgress {
  completedLessons: string[]
  mistakes: Array<{
    questionId: string
    lessonId: string
    question: string
    selectedAnswer: number
    correctAnswer: number
  }>
  points: number
  streak: number
  lastActiveDate: string
  quizHistory: Array<{
    lessonId: string
    score: number
    total: number
    date: string
  }>
  dailyQuizCompleted: string | null
}

export const defaultProgress: UserProgress = {
  completedLessons: [],
  mistakes: [],
  points: 0,
  streak: 0,
  lastActiveDate: "",
  quizHistory: [],
  dailyQuizCompleted: null,
}

export function useUserProgress() {
  const [progress, setProgress, isLoaded] = useLocalStorage<UserProgress>(
    "toquiz-progress",
    defaultProgress
  )

  const updateStreak = useCallback(() => {
    const today = new Date().toDateString()
    const lastActive = progress.lastActiveDate

    if (lastActive === today) return

    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)

    if (lastActive === yesterday.toDateString()) {
      setProgress((prev) => ({
        ...prev,
        streak: prev.streak + 1,
        lastActiveDate: today,
      }))
    } else if (lastActive !== today) {
      setProgress((prev) => ({
        ...prev,
        streak: 1,
        lastActiveDate: today,
      }))
    }
  }, [progress.lastActiveDate, setProgress])

  const addPoints = useCallback((points: number) => {
    setProgress((prev) => ({
      ...prev,
      points: prev.points + points,
    }))
  }, [setProgress])

  const completeLesson = useCallback((lessonId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedLessons: prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId],
    }))
  }, [setProgress])

  const addMistake = useCallback((mistake: UserProgress["mistakes"][0]) => {
    setProgress((prev) => ({
      ...prev,
      mistakes: [...prev.mistakes.filter(m => m.questionId !== mistake.questionId), mistake],
    }))
  }, [setProgress])

  const removeMistake = useCallback((questionId: string) => {
    setProgress((prev) => ({
      ...prev,
      mistakes: prev.mistakes.filter((m) => m.questionId !== questionId),
    }))
  }, [setProgress])

  const addQuizHistory = useCallback((quiz: UserProgress["quizHistory"][0]) => {
    setProgress((prev) => ({
      ...prev,
      quizHistory: [...prev.quizHistory, quiz],
    }))
  }, [setProgress])

  const completeDailyQuiz = useCallback(() => {
    const today = new Date().toDateString()
    setProgress((prev) => ({
      ...prev,
      dailyQuizCompleted: today,
    }))
  }, [setProgress])

  return {
    progress,
    isLoaded,
    updateStreak,
    addPoints,
    completeLesson,
    addMistake,
    removeMistake,
    addQuizHistory,
    completeDailyQuiz,
  }
}
