import React from 'react'
import { useTodoStore } from '../store/todoStore'
import { useShallow } from 'zustand/react/shallow'

export default function TodoList() {
  const [todos, removeTodo, toggleTodo, clearTodos] = useTodoStore(
    useShallow((s) => [s.todos, s.removeTodo, s.toggleTodo, s.clearTodos] as const)
  )

  if (todos.length === 0) {
    return (
      <div>
        <p>No todos</p>
      </div>
    )
  }

  return (
    <div>
      <ul style={{ padding: 0, listStyle: 'none' }}>
        {todos.map((t) => (
          <li key={t.id} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
            <input type="checkbox" checked={t.done} onChange={() => toggleTodo(t.id)} />
            <span style={{ textDecoration: t.done ? 'line-through' : 'none' }}>{t.text}</span>
            <button onClick={() => removeTodo(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
      <button onClick={clearTodos}>Clear all</button>
    </div>
  )
}
