import { unstable_cacheLife as cacheLife } from 'next/cache'

export type Todo = {
	userId: number
	id: number
	title: string
	completed: boolean
}

async function getTasks(): Promise<Todo[]> {
	'use cache'
	cacheLife('hours')

	const res = await fetch(
		'https://jsonplaceholder.typicode.com/todos?_limit=10',
	)
	return res.json()
}

export default getTasks
