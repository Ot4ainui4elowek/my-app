export type ProductItem = {
	title: string
	id: string
	comments: IComment[]
}
export interface IComment {
	name: string
	comment: string
}

export const products: ProductItem[] = [
	{
		id: 'a1b2c3d4e5f6',
		title: 'React 19 is finally here',
		comments: [
			{ name: 'Alice', comment: 'Been waiting for this!' },
			{ name: 'Bob', comment: 'useActionState is a game changer' },
		],
	},
	{
		id: 'z9x8y7w6v5u4',
		title: 'Next.js 15 breaks everything again',
		comments: [
			{ name: 'Charlie', comment: 'params as Promise... seriously?' },
			{ name: 'Dave', comment: 'Just update your types bro' },
		],
	},
	{
		id: 'q1w2e3r4t5y6',
		title: 'TypeScript 5.8 is out',
		comments: [{ name: 'Eve', comment: 'The new inference is insane' }],
	},
	{
		id: 'm7n8o9p0l1k2',
		title: 'Tailwind v4 dropped utility-first approach',
		comments: [
			{ name: 'Frank', comment: 'CSS variables everywhere now' },
			{ name: 'Grace', comment: 'Actually love the new config' },
			{ name: 'Hank', comment: 'Migrating is painful though' },
		],
	},
	{
		id: 'j3h4g5f6d7s8',
		title: 'Bun vs Node.js — the war continues',
		comments: [
			{ name: 'Ivy', comment: 'Bun is just faster, deal with it' },
			{ name: 'Jack', comment: 'Node has the ecosystem though' },
		],
	},
]
