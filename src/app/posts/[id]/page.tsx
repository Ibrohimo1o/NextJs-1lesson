import { notFound } from 'next/navigation'
import {Post} from '@/types/post.type'
import styles from '@/app/posts/post.module.css'

async function getDetailedData(id: string): Promise<Post | null> {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)

    if (!response.ok) {
      if (response.status === 404) {
        return null
      }
      throw new Error('Failed to fetch post')
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching post:', error)
    return null
  }
}

// ✅ PARAMS NI AWAIT BILAN OLISH KERAK
const PostsDetailsPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  // ✅ params ni await bilan unwrap qilish
  const { id } = await params
  
  

  const data = await getDetailedData(id)
  
  if (!data) {
    notFound()
  }
  
  return (
    <div>
      <h1 className={styles.title}>{data.title}</h1>
      <p>{data.body}</p>
    </div>
  )
}

export default PostsDetailsPage