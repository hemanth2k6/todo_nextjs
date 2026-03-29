
'use client'

import { useState } from 'react'
import { Task } from '@/lib/types'
import TaskForm from './TaskForm'
import TaskItem from './TaskItem'

type Props = {
    initialTasks: Task[]
}

export default function TaskList({ initialTasks }: Props) {
    const [tasks, setTasks] = useState<Task[]>(initialTasks)
    const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all')

    function handleTaskAdded(task: Task) {
        setTasks(prev => [task, ...prev])
    }

    function handleToggle(id: number, done: boolean) {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, done } : t))
    }

    function handleDelete(id: number) {
        setTasks(prev => prev.filter(t => t.id !== id))
    }

    const filtered = tasks.filter(task => {
        if (filter === 'active') return !task.done
        if (filter === 'done') return task.done
        return true
    })

    const doneCount = tasks.filter(t => t.done).length

    return (
        <div>
            <TaskForm onTaskAdded={handleTaskAdded} />

            {/* Filter tabs */}
            <div className="flex gap-1 mb-4 bg-gray-100 p-1 rounded-lg w-fit">
                {(['all', 'active', 'done'] as const).map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium capitalize transition-colors ${filter === f
                                ? 'bg-white text-gray-900 shadow-sm'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {/* Stats */}
            <p className="text-sm text-gray-400 mb-4">
                {doneCount} of {tasks.length} tasks completed
            </p>

            {/* Task list */}
            <div className="space-y-2">
                {filtered.length === 0 ? (
                    <div className="text-center py-12 text-gray-400">
                        {filter === 'done' ? 'No completed tasks yet' : 'No tasks — add one above!'}
                    </div>
                ) : (
                    filtered.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onToggle={handleToggle}
                            onDelete={handleDelete}
                        />
                    ))
                )}
            </div>
        </div>
    )
}