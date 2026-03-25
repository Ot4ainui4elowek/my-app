'use client'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

type Post = {
	id: number
	title: string
}

function PostsPage() {
	const router = useRouter()
	const [posts, setPosts] = useState<Post[]>([])
	const path = usePathname()
	useEffect(() => {
		fetch('https://jsonplaceholder.typicode.com/posts')
			.then(res => res.json())
			.then(setPosts)
	}, [path.length, path])

	return (
		<div
			style={{ padding: 16, gap: 8, display: 'flex', flexDirection: 'column' }}
		>
			<h1>Posts</h1>
			{posts.map((post, index) => (
				<button
					key={post.id}
					onClick={() => router.push('/posts/' + post.id)}
					style={{
						display: 'flex',
						gap: 16,
						padding: 8,
						background: '#6a6a6a',
					}}
				>
					<p>{index + 1}</p>
					<h2>{post.title}</h2>
				</button>
			))}
		</div>
	)
}

export default PostsPage
