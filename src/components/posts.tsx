import { Post } from '@/types/post.type'
import Link from 'next/link'
import { FC } from 'react'

const Posts: FC<{ data: Post[] }> = ({ data }) => {
	return (
		<>
			{data.map(post => (
				<div key={post.id}>
					<Link href={`/posts/${post.id}`}>{post.title}</Link>
				</div>
			))}
		</>
	)
}

export default Posts
