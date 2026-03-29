
import { Task } from './types'


export let tasks: Task[] = [
    { id: 1, title: 'Buy groceries', done: false, createdAt: new Date().toISOString() },
    { id: 2, title: 'Read a book', done: true, createdAt: new Date().toISOString() },
]