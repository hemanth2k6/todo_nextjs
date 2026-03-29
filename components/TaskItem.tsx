
'use client'

import { useState } from 'react'
import { Task } from '@/lib/types'

type Props = {
    task: Task
    onToggle: (id: number, done: boolean) => void
    onDelete: (id: number) => void
}

export default function TaskItem({ task, onToggle, onDelete }: Props) {
    const [loading, setLoading] = useState(false)

    async function handleToggle() {
        setLoading(true)
        try {
            await fetch(`/api/tasks/${task.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ done: !task.done }),
            })
            onToggle(task.id, !task.done)
        } finally {
            setLoading(false)
        }
    }

    async function handleDelete() {
        setLoading(true)
        try {
            await fetch(`/api/tasks/${task.id}`, { method: 'DELETE' })
            onDelete(task.id)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={`flex items-center gap-4 p-4 border rounded-xl transition-colors ${task.done ? 'bg-gray-50 border-gray-100' : 'bg-white border-gray-200'
            }`}>
            {/* Checkbox */}
            <button
                onClick={handleToggle}
                disabled={loading}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${task.done
                    ? 'bg-green-500 border-green-500 text-white'
                    : 'border-gray-300 hover:border-gray-500'
                    }`}
            >
                {task.done && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                )}
            </button>

            {/* Title */}
            <span className={`flex-1 ${task.done ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                {task.title}
            </span>

            {/* Date */}
            <span className="text-xs text-gray-400 hidden sm:block">
                {new Date(task.createdAt).toLocaleDateString()}
            </span>

            {/* Delete */}
            <button
                onClick={handleDelete}
                disabled={loading}
                className="text-gray-300 hover:text-red-500 transition-colors disabled:opacity-50"
                aria-label="Delete task"
            >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 4h10M6 4V3h4v1M5 4l.5 9h5L11 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
        </div>
    )
}