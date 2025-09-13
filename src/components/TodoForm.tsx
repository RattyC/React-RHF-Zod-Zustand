import React, { useState } from 'react'
import { useTodoStore } from '../store/todoStore'

export default function TodoForm() {
  const [text, setText] = useState('')
  const addTodo = useTodoStore((s) => s.addTodo)

  const onSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    addTodo(text.trim())
    setText('')
  }

  return (
    <form onSubmit={onSubmit} style={{ display: 'flex', gap: 8 }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add todo..."
      />
      <button type="submit">Add</button>
    </form>
  )
}
