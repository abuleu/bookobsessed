import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'

const PostList = ({ onBack }) => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setPosts(data || [])
    } catch (err) {
      setError(err.message || 'Failed to fetch posts')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px', backgroundColor: '#0a1929', color: '#e8f4f8' }}>Loading posts...</div>
  }

  if (error) {
    return (
      <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px', backgroundColor: '#0a1929' }}>
        <button onClick={onBack} style={{ marginBottom: '15px', padding: '8px 16px', cursor: 'pointer', backgroundColor: '#1e3a5f', color: '#e8f4f8', border: '1px solid #4a90e2', borderRadius: '8px', fontWeight: '500' }}>← Back</button>
        <p style={{ color: '#ff6b6b' }}>{error}</p>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '800px', margin: '50px auto', padding: '20px', backgroundColor: '#0a1929' }}>
      <button onClick={onBack} style={{ marginBottom: '15px', padding: '8px 16px', cursor: 'pointer', backgroundColor: '#1e3a5f', color: '#e8f4f8', border: '1px solid #4a90e2', borderRadius: '8px', fontWeight: '500' }}>← Back</button>
      <h2 style={{ fontFamily: 'Georgia, serif', color: '#e8f4f8', fontSize: '28px', marginBottom: '20px', fontWeight: 'bold' }}>All Book Reviews</h2>
      {posts.length === 0 ? (
        <p style={{ color: '#e8f4f8', textAlign: 'center', padding: '50px' }}>No book reviews yet. Share your first book review!</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {posts.map((post) => (
            <div 
              key={post.id} 
              style={{ 
                border: '2px solid #1e3a5f', 
                borderRadius: '8px', 
                padding: '20px',
                backgroundColor: '#1e3a5f'
              }}
            >
              <h3 style={{ margin: '0 0 10px 0', color: '#e8f4f8', fontFamily: 'Georgia, serif' }}>{post.title}</h3>
              {post.content && (
                <p style={{ color: '#e8f4f8', lineHeight: '1.6', marginBottom: '15px' }}>{post.content}</p>
              )}
              {post.image_url && (
                <img 
                  src={post.image_url} 
                  alt={`${post.title} book cover`}
                  style={{ 
                    maxWidth: '100%', 
                    maxHeight: '400px', 
                    objectFit: 'contain',
                    borderRadius: '4px',
                    border: '2px solid #4a90e2'
                  }}
                />
              )}
              <p style={{ fontSize: '12px', color: '#a0aec0', marginTop: '15px', marginBottom: '0' }}>
                {new Date(post.created_at).toLocaleDateString()} at {new Date(post.created_at).toLocaleTimeString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default PostList
