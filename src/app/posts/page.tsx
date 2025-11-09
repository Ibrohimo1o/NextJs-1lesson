import { Post } from '@/types/post.type'
import axios from 'axios'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import PostsComponent from '@/components/posts'

async function getData() {
	const { data } = await axios.get(
		'https://jsonplaceholder.typicode.com/posts?_limit=10'
	)

	await new Promise(resolve => 
		setTimeout(() => {
			resolve('')
		}, 3000)
	)
	return data
}

const PostsPage = async () => {
	const data: Post[] = await getData()

	if(!data.length) notFound()

	return <div>
		<PostsComponent data={data}/>
	</div>
}

export default PostsPage
