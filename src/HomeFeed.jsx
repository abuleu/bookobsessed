import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import { useAuth } from './AuthContext'

const HomeFeed = ({ onPostClick, darkMode }) => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user } = useAuth()
  const [userUpvotes, setUserUpvotes] = useState(new Set())
  const [sortBy, setSortBy] = useState('created_at') // 'created_at' or 'upvotes'
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchPosts()
    if (user) {
      fetchUserUpvotes()
    }
  }, [user, sortBy])

  const fetchPosts = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order(sortBy, { ascending: false })

      if (error) throw error
      setPosts(data || [])
    } catch (err) {
      setError(err.message || 'Failed to fetch posts')
    } finally {
      setLoading(false)
    }
  }

  const fetchUserUpvotes = async () => {
    try {
      const { data, error } = await supabase
        .from('upvotes')
        .select('post_id')
        .eq('user_id', user.id)

      if (error) throw error
      const upvoteSet = new Set(data?.map(u => u.post_id) || [])
      setUserUpvotes(upvoteSet)
    } catch (err) {
      console.error('Failed to fetch upvotes:', err)
    }
  }

  const handleUpvote = async (postId, currentUpvotes) => {
    if (!user) return

    try {
      const hasUpvoted = userUpvotes.has(postId)

      if (hasUpvoted) {
        // Remove upvote
        const { error: deleteError } = await supabase
          .from('upvotes')
          .delete()
          .eq('post_id', postId)
          .eq('user_id', user.id)

        if (deleteError) throw deleteError

        // Decrement post upvotes
        const { error: updateError } = await supabase
          .from('posts')
          .update({ upvotes: Math.max(0, currentUpvotes - 1) })
          .eq('id', postId)

        if (updateError) throw updateError

        setUserUpvotes(prev => {
          const newSet = new Set(prev)
          newSet.delete(postId)
          return newSet
        })
      } else {
        // Add upvote
        const { error: insertError } = await supabase
          .from('upvotes')
          .insert([{ post_id: postId, user_id: user.id }])

        if (insertError) throw insertError

        // Increment post upvotes
        const { error: updateError } = await supabase
          .from('posts')
          .update({ upvotes: currentUpvotes + 1 })
          .eq('id', postId)

        if (updateError) throw updateError

        setUserUpvotes(prev => new Set([...prev, postId]))
      }

      // Refresh posts to get updated upvote counts
      fetchPosts()
    } catch (err) {
      console.error('Failed to toggle upvote:', err)
    }
  }

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const seconds = Math.floor((now - date) / 1000)

    if (seconds < 60) return 'just now'
    const minutes = Math.floor(seconds / 60)
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ 
          width: '100%', 
          maxWidth: '800px', 
          backgroundColor: 'rgba(232, 244, 233, 0.95)', 
          borderRadius: '20px', 
          padding: '40px', 
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          textAlign: 'center'
        }}>
          <div style={{ color: '#636e72', fontSize: '18px' }}>Loading posts...</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ 
          width: '100%', 
          maxWidth: '800px', 
          backgroundColor: 'rgba(232, 244, 233, 0.95)', 
          borderRadius: '20px', 
          padding: '40px', 
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          textAlign: 'center'
        }}>
          <div style={{ color: '#ff6b6b', fontSize: '18px' }}>{error}</div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ 
        width: '100%', 
        maxWidth: '800px', 
        backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', 
        borderRadius: '20px', 
        padding: '40px', 
        boxShadow: darkMode ? '0 20px 60px rgba(0, 0, 0, 0.5)' : '0 20px 60px rgba(0, 0, 0, 0.15)',
        backdropFilter: 'blur(10px)',
        border: darkMode ? '1px solid #404040' : '1px solid rgba(232, 244, 233, 0.8)'
      }}>
        <h2 style={{ marginBottom: '30px', fontFamily: 'Georgia, serif', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '36px', fontWeight: 'bold', textAlign: 'center' }}>Book Reviews</h2>

        {/* Search Bar */}
        <div style={{ marginBottom: '30px' }}>
          <input
            type="text"
            placeholder="Search a book title or topic"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '16px 20px',
              fontSize: '16px',
              border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9',
              borderRadius: '12px',
              boxSizing: 'border-box',
              backgroundColor: darkMode ? '#1a1a1a' : '#e8f5e9',
              color: darkMode ? '#f8f9fa' : '#2d3436',
              transition: 'all 0.3s'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = darkMode ? '#666666' : '#2d6a4f'
              e.target.style.backgroundColor = darkMode ? '#262626' : 'white'
            }}
            onBlur={(e) => {
              e.target.style.borderColor = darkMode ? '#404040' : '#c8e6c9'
              e.target.style.backgroundColor = darkMode ? '#1a1a1a' : '#e8f5e9'
            }}
          />
        </div>

        {/* Sort Options */}
        <div style={{ marginBottom: '30px', display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button
            onClick={() => setSortBy('created_at')}
            style={{
              padding: '12px 24px',
              backgroundColor: sortBy === 'created_at' ? (darkMode ? '#666666' : '#2d6a4f') : (darkMode ? '#1a1a1a' : '#e8f5e9'),
              color: sortBy === 'created_at' ? 'white' : (darkMode ? '#f8f9fa' : '#2d3436'),
              border: '2px solid ' + (darkMode ? '#404040' : '#c8e6c9'),
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.3s',
              boxShadow: sortBy === 'created_at' ? (darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(45, 106, 79, 0.4)') : 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = darkMode ? '#808080' : '#2d6a4f'
              e.currentTarget.style.color = 'white'
              e.currentTarget.style.borderColor = darkMode ? '#808080' : '#2d6a4f'
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = darkMode ? '0 8px 24px rgba(0, 0, 0, 0.4)' : '0 8px 24px rgba(45, 106, 79, 0.3)'
            }}
            onMouseLeave={(e) => {
              if (sortBy === 'created_at') {
                e.currentTarget.style.backgroundColor = darkMode ? '#666666' : '#2d6a4f'
                e.currentTarget.style.color = 'white'
                e.currentTarget.style.borderColor = darkMode ? '#666666' : '#2d6a4f'
                e.currentTarget.style.boxShadow = darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(45, 106, 79, 0.4)'
              } else {
                e.currentTarget.style.backgroundColor = darkMode ? '#1a1a1a' : '#e8f5e9'
                e.currentTarget.style.color = darkMode ? '#f8f9fa' : '#2d3436'
                e.currentTarget.style.borderColor = darkMode ? '#404040' : '#c8e6c9'
                e.currentTarget.style.boxShadow = 'none'
              }
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            Sort by Newest
          </button>
          <button
            onClick={() => setSortBy('upvotes')}
            style={{
              padding: '12px 24px',
              backgroundColor: sortBy === 'upvotes' ? (darkMode ? '#666666' : '#2d6a4f') : (darkMode ? '#1a1a1a' : '#e8f5e9'),
              color: sortBy === 'upvotes' ? 'white' : (darkMode ? '#f8f9fa' : '#2d3436'),
              border: '2px solid ' + (darkMode ? '#404040' : '#c8e6c9'),
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.3s',
              boxShadow: sortBy === 'upvotes' ? (darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(45, 106, 79, 0.4)') : 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = darkMode ? '#808080' : '#2d6a4f'
              e.currentTarget.style.color = 'white'
              e.currentTarget.style.borderColor = darkMode ? '#808080' : '#2d6a4f'
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = darkMode ? '0 8px 24px rgba(0, 0, 0, 0.4)' : '0 8px 24px rgba(45, 106, 79, 0.3)'
            }}
            onMouseLeave={(e) => {
              if (sortBy === 'upvotes') {
                e.currentTarget.style.backgroundColor = darkMode ? '#666666' : '#2d6a4f'
                e.currentTarget.style.color = 'white'
                e.currentTarget.style.borderColor = darkMode ? '#666666' : '#2d6a4f'
                e.currentTarget.style.boxShadow = darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(45, 106, 79, 0.4)'
              } else {
                e.currentTarget.style.backgroundColor = darkMode ? '#1a1a1a' : '#e8f5e9'
                e.currentTarget.style.color = darkMode ? '#f8f9fa' : '#2d3436'
                e.currentTarget.style.borderColor = darkMode ? '#404040' : '#c8e6c9'
                e.currentTarget.style.boxShadow = 'none'
              }
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            Sort by Upvotes
          </button>
        </div>

        {filteredPosts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: darkMode ? '#f8f9fa' : '#636e72', backgroundColor: darkMode ? '#1a1a1a' : '#e8f5e9', borderRadius: '16px', border: '2px dashed ' + (darkMode ? '#404040' : '#c8e6c9') }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>📚</div>
            <p style={{ fontSize: '18px', marginBottom: '8px', fontWeight: '500' }}>
              {searchQuery ? 'No books found matching your search.' : 'No book reviews yet.'}
            </p>
            <p style={{ fontSize: '14px', color: darkMode ? '#b2bec3' : '#b2bec3' }}>
              {searchQuery ? 'Try a different search term.' : 'Be the first to share a book!'}
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                onClick={() => onPostClick(post.id)}
                style={{
                  border: '2px solid ' + (darkMode ? '#404040' : '#c8e6c9'),
                  borderRadius: '16px',
                  padding: '24px',
                  backgroundColor: darkMode ? '#1a1a1a' : '#e8f5e9',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  display: 'flex',
                  gap: '20px',
                  boxShadow: darkMode ? '0 2px 8px rgba(0, 0, 0, 0.3)' : '0 2px 8px rgba(0,0,0,0.08)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = darkMode ? '#666666' : '#2d6a4f'
                  e.currentTarget.style.boxShadow = darkMode ? '0 8px 24px rgba(0, 0, 0, 0.4)' : '0 8px 24px rgba(45, 106, 79, 0.2)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = darkMode ? '#404040' : '#c8e6c9'
                  e.currentTarget.style.boxShadow = darkMode ? '0 2px 8px rgba(0, 0, 0, 0.3)' : '0 2px 8px rgba(0,0,0,0.08)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <div
                  onClick={(e) => {
                    e.stopPropagation()
                    handleUpvote(post.id, post.upvotes || 0)
                  }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    minWidth: '70px',
                    cursor: 'pointer',
                    userSelect: 'none',
                    padding: '12px',
                    backgroundColor: darkMode ? '#404040' : '#c8e6c9',
                    borderRadius: '12px',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = darkMode ? '#666666' : '#2d6a4f'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = darkMode ? '#404040' : '#c8e6c9'
                  }}
                >
                  <div
                    style={{
                      fontSize: '24px',
                      color: userUpvotes.has(post.id) ? '#ff6b6b' : (darkMode ? '#999999' : '#2d6a4f'),
                      transition: 'color 0.2s',
                      marginBottom: '4px'
                    }}
                  >
                    ▲
                  </div>
                  <div style={{ fontWeight: 'bold', fontSize: '16px', color: darkMode ? '#f8f9fa' : '#2d3436' }}>
                    {post.upvotes || 0}
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 8px 0', fontSize: '20px', color: darkMode ? '#f8f9fa' : '#2d3436', fontFamily: 'Georgia, serif', fontWeight: 'bold' }}>
                    {post.title}
                  </h3>
                  <div style={{ fontSize: '13px', color: darkMode ? '#b2bec3' : '#636e72', fontWeight: '500' }}>
                    {formatTimeAgo(post.created_at)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default HomeFeed
