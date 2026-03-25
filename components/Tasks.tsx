import getTasks from '@/lib/getTasks'
import { connection } from 'next/server'
import TaskList from './TaskList'

async function Tasks() {
	await connection()
	const todos = await getTasks()
	const date = new Date().toLocaleDateString('en-GB')

	return <TaskList todos={todos} date={date} />
}

export default Tasks
