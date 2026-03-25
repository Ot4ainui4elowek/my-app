'use client'
import { Todo } from '@/app/page'
import styled from 'styled-components'
import TaskCard from './TaskCard'

const Wrapper = styled.main`
	min-height: 100vh;
	background: #f5f4f0;
	padding: 80px 24px;
	font-family: 'Georgia', serif;
`

const Inner = styled.div`
	max-width: 640px;
	margin: 0 auto;
`

const Header = styled.div`
	margin-bottom: 40px;
	padding-bottom: 32px;
	border-bottom: 1px solid #d8d5ce;
`

const Meta = styled.p`
	font-family: 'Courier New', monospace;
	font-size: 12px;
	color: #999;
	margin: 0 0 20px;
	letter-spacing: 0.05em;
`

const Title = styled.h1`
	font-size: 38px;
	font-weight: 400;
	color: #1a1a18;
	margin: 0 0 12px;
	line-height: 1.15;
	letter-spacing: -0.02em;
`

const Subtitle = styled.p`
	font-size: 15px;
	color: #7a7870;
	margin: 0;
	line-height: 1.7;
	font-style: italic;
`

const List = styled.div`
	display: flex;
	flex-direction: column;
`

type Props = { todos: Todo[] }

function TaskList({ todos }: Props) {
	const completed = todos.filter(t => t.completed).length

	return (
		<Wrapper>
			<Inner>
				<Header>
					<Meta>
						tasks / personal — {new Date().toLocaleDateString('en-GB')}
					</Meta>
					<Title>Things to do</Title>
					<Subtitle>
						{completed} of {todos.length} done. Click any row to toggle status.
					</Subtitle>
				</Header>

				<List>
					{todos.map((todo, i) => (
						<TaskCard key={todo.id} todo={todo} index={i} />
					))}
				</List>
			</Inner>
		</Wrapper>
	)
}

export default TaskList
