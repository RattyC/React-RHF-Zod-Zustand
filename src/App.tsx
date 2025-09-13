import React from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import CourseForm from './components/CourseForm'
import CourseList from './components/CourseList'
import CourseDrop from './components/CourseDrop'
import CourseGPA from './components/CourseGPA'

export default function App() {
  return (
    <div className="container">
      <section>
        <h2>Todo List (Zustand)</h2>
        <TodoForm />
        <TodoList />
      </section>

      <section>
        <h2>ระบบการถอนรายวิชา</h2>
        <CourseForm />
        <div style={{ display: 'grid', gap: 16, marginTop: 12 }}>
          <CourseGPA />
          <CourseList />
          <CourseDrop />
        </div>
      </section>
    </div>
  )
}
