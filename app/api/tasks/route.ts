
import { NextResponse } from 'next/server'
import { Task } from '@/lib/types'


let tasks: Task[] = [
    { id: 1, title: 'Buy groceries', done: false, createdAt: new Date().toISOString() },
    { id: 2, title: 'Read a book', done: true, createdAt: new Date().toISOString() },
]

export async function GET() {
    return NextResponse.json(tasks)
}

export async function POST(request: Request) {
    const body = await request.json()

    if (!body.title || typeof body.title !== 'string') {
        return NextResponse.json({ error: 'Title is required' }, { status: 400 })
    }

    const newTask: Task = {
        id: Date.now(),
        title: body.title.trim(),
        done: false,
        createdAt: new Date().toISOString(),
    }

    tasks.push(newTask)
    return NextResponse.json(newTask, { status: 201 })
}