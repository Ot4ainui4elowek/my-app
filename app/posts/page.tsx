'use client'

import { Card, PageWrapper, Subtitle, Tag, Title } from '@/lib/ui'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import styled from 'styled-components'

/* ---------- Styled ---------- */

const DateDisplay = styled.div`
	background: var(--surface-2);
	border: 1px solid var(--border);
	border-radius: var(--radius);
	padding: 16px 20px;
	margin: 28px 0;
	display: flex;
	flex-direction: column;
	gap: 4px;
`

const DateLabel = styled.span`
	font-size: 10px;
	letter-spacing: 0.12em;
	text-transform: uppercase;
	color: var(--text-muted);
`

const DateValue = styled.span`
	font-size: 13px;
	color: var(--accent);
	font-family: var(--font-mono);
`

const NavRow = styled.div`
	display: flex;
	gap: 12px;
	margin-top: 4px;
`

const LinkButton = styled(Link)`
	flex: 1;
	display: block;
	text-align: center;
	padding: 11px 20px;
	background: var(--accent);
	color: #0d0d0d;
	text-decoration: none;
	font-family: var(--font-mono);
	font-size: 12px;
	font-weight: 500;
	letter-spacing: 0.12em;
	text-transform: uppercase;
	border-radius: var(--radius);
	transition:
		opacity 0.2s,
		transform 0.1s;

	&:hover {
		opacity: 0.88;
		transform: translateY(-1px);
	}
`

const BackBtn = styled.button`
	padding: 11px 16px;
	background: transparent;
	color: var(--text-muted);
	border: 1px solid var(--border);
	font-family: var(--font-mono);
	font-size: 12px;
	letter-spacing: 0.1em;
	text-transform: uppercase;
	border-radius: var(--radius);
	cursor: pointer;
	transition:
		color 0.2s,
		border-color 0.2s;

	&:hover {
		color: var(--text);
		border-color: var(--text-muted);
	}
`

/* ---------- Component ---------- */

export default function PostsPage() {
	// useState ensures the date is client-rendered and always fresh
	// (re-mounts on back navigation since this is a client component)
	const [date, setDate] = useState<string>('')
	const router = useRouter()

	useEffect(() => {
		setDate(new Date().toISOString())
	}, [])

	return (
		<PageWrapper>
			<Card>
				<Tag>Посты</Tag>
				<Title>Лента</Title>
				<Subtitle>Управление публикациями</Subtitle>

				<DateDisplay>
					<DateLabel>Текущая дата и время</DateLabel>
					<DateValue>{date || '—'}</DateValue>
				</DateDisplay>

				<NavRow>
					<BackBtn onClick={() => router.back()}>Назад</BackBtn>
					<LinkButton href='/posts/create'>Создать пост →</LinkButton>
				</NavRow>
			</Card>
		</PageWrapper>
	)
}
