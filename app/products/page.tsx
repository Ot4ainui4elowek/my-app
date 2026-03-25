'use client'
import { useRouter } from 'next/navigation'
import { products } from './products'

function ProductsPage() {
	const router = useRouter()
	const onRedirect = (id: string) => router.push('/products/' + id)
	return (
		<div
			style={{ padding: 16, gap: 8, display: 'flex', flexDirection: 'column' }}
		>
			<h1>Products</h1>
			{products.map((e, index) => (
				<button
					key={e.title}
					onClick={() => onRedirect(e.id)}
					style={{
						display: 'flex',
						gap: 16,
						padding: 8,
						background: '#6a6a6a',
					}}
				>
					<p>{index + 1}</p>
					<h2>{e.title}</h2>
				</button>
			))}
		</div>
	)
}

export default ProductsPage
