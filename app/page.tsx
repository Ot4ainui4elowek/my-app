import TaskList from '../components/TaskList'

export type Todo = {
	userId: number
	id: number
	title: string
	completed: boolean
}

async function TasksPage() {
	const res = await fetch(
		'https://jsonplaceholder.typicode.com/todos?_limit=10',
		{
			cache: 'no-store',
		},
	)
	const todos: Todo[] = await res.json()

	return <TaskList todos={todos} />
}

export default TasksPage
