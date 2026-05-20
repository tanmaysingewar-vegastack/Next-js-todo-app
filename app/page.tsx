'use client'

import { useState } from 'react'

type Todo = { id: number; text: string; done: boolean }

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState('')

  function addTodo() {
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos((prev) => [...prev, { id: Date.now(), text: trimmed, done: false }])
    setText('')
  }

  function toggleTodo(id: number) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    )
  }

  function removeTodo(id: number) {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black min-h-screen py-16 px-4">
      <main className="w-full max-w-md flex flex-col gap-6">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Todos
        </h1>

        <div className="flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') addTodo()
            }}
            placeholder="What needs doing?"
            className="flex-1 rounded-md border border-black/10 dark:border-white/15 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-black dark:text-zinc-50 outline-none focus:border-black/40 dark:focus:border-white/40"
          />
          <button
            onClick={addTodo}
            className="rounded-md bg-black dark:bg-white px-4 py-2 text-sm font-medium text-white dark:text-black hover:opacity-90"
          >
            Add
          </button>
        </div>

        <ul className="flex flex-col gap-2">
          {todos.length === 0 && (
            <li className="text-sm text-zinc-500 dark:text-zinc-400">
              No todos yet.
            </li>
          )}
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-3 rounded-md border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-900 px-3 py-2"
            >
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
                className="size-4 cursor-pointer"
              />
              <span
                className={`flex-1 text-sm ${
                  todo.done
                    ? 'line-through text-zinc-400 dark:text-zinc-500'
                    : 'text-black dark:text-zinc-50'
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => removeTodo(todo.id)}
                className="text-xs text-zinc-500 hover:text-red-600 dark:text-zinc-400"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
