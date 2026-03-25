'use client'
import { Todo } from '@/app/page'
import { useState } from 'react'
import styled, { css } from 'styled-components'

const Row = styled.div<{ $completed: boolean; $index: number }>`
	display: flex;
	align-items: baseline;
	gap: 16px;
	padding: 16px 0;
	border-bottom: 1px solid #e8e5de;
	cursor: pointer;
	transition: background 0.15s;
	margin: 0 -12px;
	padding-left: 12px;
	padding-right: 12px;
	border-radius: 4px;

	&:hover {
		background: #eceae4;
	}

	&:last-child {
		border-bottom: none;
	}
`

const Num = styled.span`
	font-family: 'Courier New', monospace;
	font-size: 11px;
	color: #bbb;
	width: 20px;
	flex-shrink: 0;
	padding-top: 2px;
`

const Check = styled.div<{ $completed: boolean }>`
	width: 16px;
	height: 16px;
	border: 1.5px solid
		${({ $completed }) => ($completed ? '#3a3a38' : '#c8c5be')};
	border-radius: 3px;
	flex-shrink: 0;
	margin-top: 2px;
	display: flex;
	align-items: center;
	justify-content: center;
	transition:
		border-color 0.2s,
		background 0.2s;
	background: ${({ $completed }) => ($completed ? '#3a3a38' : 'transparent')};

	&::after {
		content: '';
		display: ${({ $completed }) => ($completed ? 'block' : 'none')};
		width: 4px;
		height: 7px;
		border: 1.5px solid #f5f4f0;
		border-top: none;
		border-left: none;
		transform: rotate(45deg) translateY(-1px);
	}
`

const Text = styled.p<{ $completed: boolean }>`
	font-size: 15px;
	color: ${({ $completed }) => ($completed ? '#aaa' : '#2a2a28')};
	margin: 0;
	line-height: 1.55;
	flex: 1;
	text-decoration: ${({ $completed }) =>
		$completed ? 'line-through' : 'none'};
	text-decoration-color: #bbb;
	transition: color 0.2s;

	${({ $completed }) =>
		!$completed &&
		css`
			font-style: normal;
		`}
`

const Status = styled.span<{ $completed: boolean }>`
	font-family: 'Courier New', monospace;
	font-size: 10px;
	letter-spacing: 0.06em;
	text-transform: uppercase;
	color: ${({ $completed }) => ($completed ? '#999' : '#c07a30')};
	flex-shrink: 0;
	padding-top: 3px;
`

type Props = { todo: Todo; index: number }

function TaskCard({ todo, index }: Props) {
	const [isCompleted, setIsCompleted] = useState(todo.completed)

	return (
		<Row
			$completed={isCompleted}
			$index={index}
			onClick={() => setIsCompleted(p => !p)}
		>
			<Num>{String(index + 1).padStart(2, '0')}</Num>
			<Check $completed={isCompleted} />
			<Text $completed={isCompleted}>{todo.title}</Text>
			<Status $completed={isCompleted}>
				{isCompleted ? 'done' : 'pending'}
			</Status>
		</Row>
	)
}

export default TaskCard
