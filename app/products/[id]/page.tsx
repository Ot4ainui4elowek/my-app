import BackButton from '@/components/backButton'
import { products } from '../products'

async function Product({ params }: { params: Promise<{ id: string }> }) {
	const { id } = await params
	const product = products.find(e => e.id === id)
	if (!product) return <h1>Error</h1>
	return (
		<div style={{ padding: 16 }}>
			<BackButton />
			<h1 style={{ fontSize: 32, fontWeight: 600 }}>{product.title}</h1>
			<h2 style={{ fontSize: 24 }}>Comments:</h2>
			<div>
				{product.comments.map(e => (
					<div key={e.name}>
						<h3>{e.name}</h3>
						<p>{e.comment}</p>
					</div>
				))}
			</div>
		</div>
	)
}

export default Product
