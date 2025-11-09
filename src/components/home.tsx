'use client'
import { Post } from '@/types/post.type'
import axios from 'axios'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const Home = () => {
const [posts,setPosts] = useState<Post[]>([])
	const [loading, setLoading] = useState(false) 

	useEffect(() => {
		const getData = async () => {
			try {
				const {data} = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=10');
				setPosts(data)
			} catch (error) {
				console.log(error);
			} finally{
				setLoading(false)
			}
		}
		getData()
	},[])

	console.log(posts);
	
	return (
		<>
		{loading ? "Loading..." : (
			posts.map(p => (
				<div key={p.id}>
					<Link href={`/posts/${p.id}`}>{p.title}</Link>
				</div>
			))
		)}
		</>
	)
}

export default Home