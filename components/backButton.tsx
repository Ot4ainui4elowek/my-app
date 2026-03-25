'use client'

import { useRouter } from 'next/navigation'

function BackButton() {
	const { back } = useRouter()
	return <button onClick={back}>{'<'} Back</button>
}
export default BackButton
