import { create } from 'zustand'

export type Course = {
  id: number
  code: string
  nameTH: string
  nameEN: string
  credits: number
  instructor: string
  grade: string
}

type CourseState = {
  courses: Course[]
  dropped: Course[]
  addCourse: (course: Partial<Omit<Course, 'id'>>) => void
  dropCourse: (id: number) => void
  restoreCourse: (id: number) => void
  gpa: () => { gpa: number; credits: number }
}

const gradeToPoint = (grade: unknown) => {
  if (!grade) return null
  const g = String(grade).toUpperCase().trim()
  const map = {
    A: 4.0,
    'B+': 3.5,
    B: 3.0,
    'C+': 2.5,
    C: 2.0,
    'D+': 1.5,
    D: 1.0,
    F: 0,
  } as const
  return (map as Record<string, number | undefined>)[g] ?? null
}

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [],
  dropped: [],

  addCourse: (course) =>
    set((state) => ({
      courses: [
        ...state.courses,
        {
          id: Date.now() + Math.random(),
          code: course.code?.toString().trim() || '',
          nameTH: course.nameTH?.toString().trim() || '',
          nameEN: course.nameEN?.toString().trim() || '',
          credits: Number(course.credits) || 0,
          instructor: course.instructor?.toString().trim() || '',
          grade: course.grade?.toString().trim() || '',
        },
      ],
    })),

  dropCourse: (id) =>
    set((state) => {
      const c = state.courses.find((x) => x.id === id)
      if (!c) return {}
      return {
        courses: state.courses.filter((x) => x.id !== id),
        dropped: [c, ...state.dropped],
      }
    }),

  restoreCourse: (id) =>
    set((state) => {
      const c = state.dropped.find((x) => x.id === id)
      if (!c) return {}
      return {
        dropped: state.dropped.filter((x) => x.id !== id),
        courses: [c, ...state.courses],
      }
    }),

  gpa: () => {
    const { courses } = get()
    let totalCredits = 0
    let totalPoints = 0
    for (const c of courses) {
      const p = gradeToPoint(c.grade)
      if (p === null) continue
      totalCredits += c.credits
      totalPoints += p * c.credits
    }
    if (totalCredits === 0) return { gpa: 0, credits: 0 }
    return { gpa: +(totalPoints / totalCredits).toFixed(2), credits: totalCredits }
  },
}))
