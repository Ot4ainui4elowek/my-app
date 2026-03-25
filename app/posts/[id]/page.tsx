import BackButton from '@/components/backButton'
import { Metadata } from 'next'

type Post = {
	userId: number
	id: number
	title: string
	body: string
}

type Props = {
	params: Promise<{ id: string }>
}

async function getPost(id: string): Promise<Post> {
	const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
	return res.json()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { id } = await params
	const post = await getPost(id)

	return {
		title: post.title,
		description: post.body,
	}
}

async function PostPage({ params }: Props) {
	const { id } = await params
	const post = await getPost(id)

	return (
		<div style={{ padding: 16 }}>
			<BackButton />
			<h1 style={{ fontSize: 32, fontWeight: 600 }}>{post.title}</h1>
			<p style={{ fontSize: 18 }}>{post.body}</p>
		</div>
	)
}

export default PostPage
