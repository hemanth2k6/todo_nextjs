
import { NextResponse } from 'next/server'
import { tasks } from '@/lib/store'

export async function PATCH(
    request: Request,
    { params }: { params: { id: string } }
) {
    const id = Number(params.id)
    const body = await request.json()

    const task = tasks.find(t => t.id === id)
    if (!task) {
        return NextResponse.json({ error: 'Task not found' }, { status: 404 })
    }


    if (typeof body.done === 'boolean') task.done = body.done
    if (typeof body.title === 'string') task.title = body.title.trim()

    return NextResponse.json(task)
}

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    const id = Number(params.id)
    const index = tasks.findIndex(t => t.id === id)

    if (index === -1) {
        return NextResponse.json({ error: 'Task not found' }, { status: 404 })
    }

    tasks.splice(index, 1)
    return NextResponse.json({ success: true })
}