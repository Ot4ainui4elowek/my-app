'use client'

import {
	Button,
	Card,
	ErrorMsg,
	FieldGroup,
	Input,
	Label,
	PageWrapper,
	Subtitle,
	Tag,
	Textarea,
	Title,
} from '@/lib/ui'
import { yupResolver } from '@hookform/resolvers/yup'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import styled from 'styled-components'
import * as yup from 'yup'

/* ---------- Schema ---------- */

const schema = yup.object({
	title: yup
		.string()
		.min(3, 'Минимум 3 символа')
		.max(100, 'Максимум 100 символов')
		.required('Обязательное поле'),
	body: yup
		.string()
		.min(10, 'Минимум 10 символов')
		.required('Обязательное поле'),
})

type FormData = yup.InferType<typeof schema>

/* ---------- Styled ---------- */

const BackLink = styled.button`
	background: none;
	border: none;
	color: var(--text-muted);
	font-family: var(--font-mono);
	font-size: 11px;
	letter-spacing: 0.1em;
	text-transform: uppercase;
	cursor: pointer;
	margin-bottom: 24px;
	padding: 0;
	transition: color 0.2s;
	margin-right: 0.5rem;

	&:hover {
		color: var(--text);
	}
`

const StatusMsg = styled.p<{ $type: 'error' | 'success' }>`
	margin-top: 14px;
	font-size: 12px;
	text-align: center;
	color: ${({ $type }) =>
		$type === 'error' ? 'var(--error)' : 'var(--success)'};
`

/* ---------- Component ---------- */

export default function CreatePostPage() {
	const router = useRouter()

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
		setError,
	} = useForm<FormData>({
		resolver: yupResolver(schema),
	})

	const onSubmit = async (data: FormData) => {
		try {
			const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ ...data, userId: 1 }),
			})

			if (!res.ok) throw new Error('Ошибка сервера')

			router.push('/posts')
		} catch {
			setError('root', {
				message: 'Не удалось отправить пост. Попробуйте снова.',
			})
		}
	}

	return (
		<PageWrapper>
			<Card>
				<BackLink onClick={() => router.back()}>Вернуться</BackLink>

				<Tag>Новый пост</Tag>
				<Title>Создание</Title>
				<Subtitle>Заполните поля и отправьте</Subtitle>

				<form onSubmit={handleSubmit(onSubmit)} noValidate>
					<FieldGroup>
						<Label htmlFor='title'>Заголовок</Label>
						<Input
							id='title'
							placeholder='Введите заголовок...'
							$error={!!errors.title}
							{...register('title')}
						/>
						{errors.title && (
							<ErrorMsg role='alert'>{errors.title.message}</ErrorMsg>
						)}
					</FieldGroup>

					<FieldGroup>
						<Label htmlFor='body'>Содержание</Label>
						<Textarea
							id='body'
							placeholder='Напишите текст поста...'
							$error={!!errors.body}
							{...register('body')}
						/>
						{errors.body && (
							<ErrorMsg role='alert'>{errors.body.message}</ErrorMsg>
						)}
					</FieldGroup>

					<Button type='submit' $loading={isSubmitting} disabled={isSubmitting}>
						{isSubmitting ? 'Отправка...' : 'Опубликовать →'}
					</Button>

					{errors.root && (
						<StatusMsg $type='error' role='alert'>
							{errors.root.message}
						</StatusMsg>
					)}
				</form>
			</Card>
		</PageWrapper>
	)
}
