
import { Task } from '@/lib/types'
import TaskList from '@/components/TaskList'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Task Manager',
}

async function getTasks(): Promise<Task[]> {

    const res = await fetch('http://localhost:3000/api/tasks', {
        cache: 'no-store',
    })
    return res.json()
}

export default async function TasksPage() {
    const tasks = await getTasks()

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900">My Tasks</h1>
                <p className="text-gray-500 mt-1">Stay on top of what matters</p>
            </div>


            <TaskList initialTasks={tasks} />
        </div>
    )
}