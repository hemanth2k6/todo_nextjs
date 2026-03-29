
'use client'

import { useState } from 'react'
import { Task } from '@/lib/types'

type Props = {
    onTaskAdded: (task: Task) => void
}

export default function TaskForm({ onTaskAdded }: Props) {
    const [title, setTitle] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!title.trim()) return

        setLoading(true)
        setError('')

        try {
            const res = await fetch('/api/tasks', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title }),
            })

            if (!res.ok) {
                const data = await res.json()
                throw new Error(data.error || 'Failed to create task')
            }

            const newTask: Task = await res.json()
            onTaskAdded(newTask)
            setTitle('')
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong')
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
            <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="What needs to be done?"
                className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                disabled={loading}
            />
            <button
                type="submit"
                disabled={loading || !title.trim()}
                className="bg-gray-900 text-white px-5 py-2 rounded-lg font-medium hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                {loading ? 'Adding...' : 'Add task'}
            </button>
            {error && (
                <p className="text-red-500 text-sm mt-1 absolute">{error}</p>
            )}
        </form>
    )
}