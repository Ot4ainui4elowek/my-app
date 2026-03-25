import Tasks from '@/components/Tasks'
import { Suspense } from 'react'

export type Todo = {
	userId: number
	id: number
	title: string
	completed: boolean
}

function TasksPage() {
	return (
		<Suspense
			fallback={
				<div style={{ padding: 80, fontFamily: 'Georgia' }}>Loading...</div>
			}
		>
			<Tasks />
		</Suspense>
	)
}
export default TasksPage
