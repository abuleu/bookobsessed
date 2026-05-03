import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import { useAuth } from './AuthContext'
import LLMSummary from './LLMSummary'

const PostDetail = ({ postId, onBack, darkMode }) => {
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user } = useAuth()
  const [hasUpvoted, setHasUpvoted] = useState(false)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [commentLoading, setCommentLoading] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')
  const [editImageUrl, setEditImageUrl] = useState('')
  const [editLoading, setEditLoading] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  useEffect(() => {
    fetchPost()
    fetchComments()
  }, [postId, user])

  const fetchPost = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('id', postId)
        .single()

      if (error) throw error
      setPost(data)
    } catch (err) {
      setError(err.message || 'Failed to fetch post')
    } finally {
      setLoading(false)
    }
  }

  const fetchComments = async () => {
    try {
      const { data, error } = await supabase
        .from('comments')
        .select('*')
        .eq('post_id', postId)
        .order('created_at', { ascending: true })

      if (error) throw error
      setComments(data || [])
    } catch (err) {
      console.error('Failed to fetch comments:', err)
    }
  }

  
  const handleUpvote = async () => {
    if (!user) return
    
    try {
      // Always increment post upvotes without checking user upvotes
      const { error: updateError } = await supabase
        .from('posts')
        .update({ upvotes: (post.upvotes || 0) + 1 })
        .eq('id', postId)

      if (updateError) throw updateError

      // Update local state immediately
      setPost(prev => ({ ...prev, upvotes: (prev.upvotes || 0) + 1 }))
      setHasUpvoted(true)
      
    } catch (err) {
      console.error('Failed to upvote:', err)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString() + ' at ' + date.toLocaleTimeString()
  }

  const handleAddComment = async (e) => {
    e.preventDefault()
    if (!user || !newComment.trim()) return

    try {
      setCommentLoading(true)
      const { error } = await supabase
        .from('comments')
        .insert([{
          post_id: postId,
          user_id: user.id,
          content: newComment.trim()
        }])

      if (error) throw error

      setNewComment('')
      fetchComments()
    } catch (err) {
      console.error('Failed to add comment:', err)
    } finally {
      setCommentLoading(false)
    }
  }

  const handleEditClick = () => {
    setIsEditing(true)
    setEditTitle(post.title)
    setEditContent(post.content || '')
    setEditImageUrl(post.image_url || '')
  }

  const handleSaveEdit = async (e) => {
    e.preventDefault()
    if (!editTitle.trim()) return

    try {
      setEditLoading(true)
      const { error } = await supabase
        .from('posts')
        .update({
          title: editTitle.trim(),
          content: editContent.trim(),
          image_url: editImageUrl.trim()
        })
        .eq('id', postId)

      if (error) throw error

      setPost(prev => ({
        ...prev,
        title: editTitle.trim(),
        content: editContent.trim(),
        image_url: editImageUrl.trim()
      }))
      setIsEditing(false)
    } catch (err) {
      console.error('Failed to update post:', err)
      setError('Failed to update post')
    } finally {
      setEditLoading(false)
    }
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setEditTitle('')
    setEditContent('')
    setEditImageUrl('')
  }

  const handleDeletePost = async () => {
    try {
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', postId)

      if (error) throw error

      onBack()
    } catch (err) {
      console.error('Failed to delete post:', err)
      setError('Failed to delete post')
    }
  }

  if (loading) {
    return (
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '30px', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', minHeight: '100vh' }}>
        <button onClick={onBack} style={{ marginBottom: '20px', padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#e8f5e9', color: darkMode ? '#f8f9fa' : '#2d6a4f', border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>← Back</button>
        <div style={{ textAlign: 'center', padding: '60px', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '18px' }}>Loading post...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '30px', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', minHeight: '100vh' }}>
        <button onClick={onBack} style={{ marginBottom: '20px', padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#e8f5e9', color: darkMode ? '#f8f9fa' : '#2d6a4f', border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>← Back</button>
        <div style={{ color: '#ff6b6b', padding: '16px', backgroundColor: darkMode ? 'rgba(255, 107, 107, 0.1)' : 'rgba(255, 107, 107, 0.1)', borderRadius: '8px', border: darkMode ? '1px solid rgba(255, 107, 107, 0.3)' : '1px solid rgba(255, 107, 107, 0.3)' }}>{error}</div>
      </div>
    )
  }

  if (!post) {
    return (
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '30px', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', minHeight: '100vh' }}>
        <button onClick={onBack} style={{ marginBottom: '20px', padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#e8f5e9', color: darkMode ? '#f8f9fa' : '#2d6a4f', border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>← Back</button>
        <div style={{ textAlign: 'center', padding: '60px', color: darkMode ? '#f8f9fa' : '#2d3436' }}>Post not found</div>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '30px', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', minHeight: '100vh' }}>
      <button onClick={onBack} style={{ marginBottom: '20px', padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#e8f5e9', color: darkMode ? '#f8f9fa' : '#2d6a4f', border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>← Back</button>
      
      <div style={{ border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9', borderRadius: '16px', padding: '40px', backgroundColor: darkMode ? '#1a1a1a' : '#e8f5e9', boxShadow: darkMode ? '0 20px 60px rgba(0, 0, 0, 0.5)' : '0 20px 60px rgba(0, 0, 0, 0.15)', backdropFilter: 'blur(10px)' }}>
        {/* Edit/Delete buttons for post owner */}
        {user && post.user_id === user.id && !isEditing && (
          <div style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
            <button
              onClick={handleEditClick}
              style={{
                padding: '8px 20px',
                backgroundColor: darkMode ? '#666666' : '#6c5ce7',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '15px',
                fontWeight: '500',
                transition: 'all 0.3s',
                boxShadow: darkMode ? '0 2px 8px rgba(0, 0, 0, 0.3)' : '0 2px 8px rgba(108, 92, 231, 0.4)'
              }}
            >
              Edit
            </button>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              style={{
                padding: '8px 20px',
                backgroundColor: '#ff6b6b',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '15px',
                fontWeight: '500',
                transition: 'all 0.3s',
                boxShadow: darkMode ? '0 2px 8px rgba(0, 0, 0, 0.3)' : '0 2px 8px rgba(255, 107, 107, 0.4)'
              }}
            >
              Delete
            </button>
          </div>
        )}

        {/* Delete confirmation dialog */}
        {showDeleteConfirm && (
          <div style={{
            position: 'fixed',
            top: '0',
            left: '0',
            right: '0',
            bottom: '0',
            backgroundColor: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: '1000'
          }}>
            <div style={{
              backgroundColor: darkMode ? '#1a1a1a' : '#e8f5e9',
              padding: '40px',
              borderRadius: '16px',
              maxWidth: '450px',
              width: '90%',
              boxShadow: darkMode ? '0 8px 32px rgba(0, 0, 0, 0.5)' : '0 8px 32px rgba(0, 0, 0, 0.15)',
              border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9'
            }}>
              <h3 style={{ marginTop: '0', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '24px', fontFamily: 'Georgia, serif' }}>Delete Review</h3>
              <p style={{ color: darkMode ? '#f8f9fa' : '#636e72', marginBottom: '25px', fontSize: '16px', lineHeight: '1.6' }}>
                Are you sure you want to delete this book review? This action cannot be undone.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  style={{
                    padding: '10px 24px',
                    backgroundColor: darkMode ? '#404040' : '#4a5568',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '15px',
                    fontWeight: '500',
                    transition: 'all 0.3s'
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeletePost}
                  style={{
                    padding: '10px 24px',
                    backgroundColor: '#ff6b6b',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '15px',
                    fontWeight: '500',
                    transition: 'all 0.3s',
                    boxShadow: darkMode ? '0 2px 8px rgba(0, 0, 0, 0.3)' : '0 2px 8px rgba(255, 107, 107, 0.4)'
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Edit form */}
        {isEditing ? (
          <form onSubmit={handleSaveEdit}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '15px' }}>
                Book Title <span style={{ color: '#ff6b6b' }}>*</span>
              </label>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  boxSizing: 'border-box',
                  border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9',
                  borderRadius: '10px',
                  fontSize: '16px',
                  transition: 'all 0.3s',
                  backgroundColor: darkMode ? '#1a1a1a' : '#e8f5e9',
                  color: darkMode ? '#f8f9fa' : '#2d3436'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = darkMode ? '#666666' : '#2d6a4f'
                  e.target.style.backgroundColor = darkMode ? '#262626' : 'white'
                  e.target.style.boxShadow = darkMode ? '0 0 0 4px rgba(102, 102, 102, 0.1)' : '0 0 0 4px rgba(45, 106, 79, 0.1)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = darkMode ? '#404040' : '#c8e6c9'
                  e.target.style.backgroundColor = darkMode ? '#1a1a1a' : '#e8f5e9'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '15px' }}>Review</label>
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                placeholder="Share your thoughts about this book (optional)"
                rows={6}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  boxSizing: 'border-box',
                  border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9',
                  borderRadius: '10px',
                  resize: 'vertical',
                  fontSize: '16px',
                  transition: 'all 0.3s',
                  backgroundColor: darkMode ? '#1a1a1a' : '#e8f5e9',
                  color: darkMode ? '#f8f9fa' : '#2d3436'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = darkMode ? '#666666' : '#2d6a4f'
                  e.target.style.backgroundColor = darkMode ? '#262626' : 'white'
                  e.target.style.boxShadow = darkMode ? '0 0 0 4px rgba(102, 102, 102, 0.1)' : '0 0 0 4px rgba(45, 106, 79, 0.1)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = darkMode ? '#404040' : '#c8e6c9'
                  e.target.style.backgroundColor = darkMode ? '#1a1a1a' : '#e8f5e9'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>
            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '15px' }}>Book Cover Image URL</label>
              <input
                type="url"
                value={editImageUrl}
                onChange={(e) => setEditImageUrl(e.target.value)}
                placeholder="https://example.com/book-cover.jpg (optional)"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  boxSizing: 'border-box',
                  border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9',
                  borderRadius: '10px',
                  fontSize: '16px',
                  transition: 'all 0.3s',
                  backgroundColor: darkMode ? '#1a1a1a' : '#e8f5e9',
                  color: darkMode ? '#f8f9fa' : '#2d3436'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = darkMode ? '#666666' : '#2d6a4f'
                  e.target.style.backgroundColor = darkMode ? '#262626' : 'white'
                  e.target.style.boxShadow = darkMode ? '0 0 0 4px rgba(102, 102, 102, 0.1)' : '0 0 0 4px rgba(45, 106, 79, 0.1)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = darkMode ? '#404040' : '#c8e6c9'
                  e.target.style.backgroundColor = darkMode ? '#1a1a1a' : '#e8f5e9'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                type="submit"
                disabled={editLoading}
                style={{
                  padding: '12px 28px',
                  backgroundColor: editLoading ? (darkMode ? '#404040' : '#4a5568') : (darkMode ? '#666666' : '#6c5ce7'),
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  cursor: editLoading ? 'not-allowed' : 'pointer',
                  fontSize: '16px',
                  fontWeight: '600',
                  transition: 'all 0.3s',
                  boxShadow: editLoading ? 'none' : (darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(108, 92, 231, 0.4)')
                }}
              >
                {editLoading ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                onClick={handleCancelEdit}
                style={{
                  padding: '12px 28px',
                  backgroundColor: darkMode ? '#404040' : '#4a5568',
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '600',
                  transition: 'all 0.3s'
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '24px', marginBottom: '25px' }}>
              <div
                onClick={handleUpvote}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  minWidth: '70px',
                  cursor: user ? 'pointer' : 'default',
                  userSelect: 'none',
                  padding: '12px',
                  backgroundColor: darkMode ? '#1a1a1a' : '#e8f5e9',
                  borderRadius: '12px',
                  transition: 'all 0.3s',
                  border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9'
                }}
                onMouseEnter={(e) => {
                  if (user) e.currentTarget.style.backgroundColor = darkMode ? '#666666' : '#2d6a4f'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = darkMode ? '#1a1a1a' : '#e8f5e9'
                }}
              >
                <div
                  style={{
                    fontSize: '36px',
                    color: hasUpvoted ? '#ff6b6b' : (darkMode ? '#666666' : '#2d6a4f'),
                    transition: 'color 0.2s',
                    marginBottom: '6px'
                  }}
                >
                  ▲
                </div>
                <div style={{ fontWeight: 'bold', fontSize: '20px', color: darkMode ? '#f8f9fa' : '#2d3436' }}>
                  {post.upvotes || 0}
                </div>
                <div style={{ fontSize: '12px', color: darkMode ? '#f8f9fa' : '#636e72', marginTop: '4px' }}>
                  {hasUpvoted ? 'Upvoted!' : 'Click to upvote'}
                </div>
              </div>

              <div style={{ flex: 1 }}>
                <h1 style={{ margin: '0 0 20px 0', fontSize: '32px', color: darkMode ? '#f8f9fa' : '#2d3436', fontFamily: 'Georgia, serif', fontWeight: 'bold' }}>
                  {post.title}
                </h1>
                <div style={{ fontSize: '14px', color: darkMode ? '#f8f9fa' : '#636e72', marginBottom: '25px', fontWeight: '500' }}>
                  Review posted {formatDate(post.created_at)}
                </div>

                {post.content && (
                  <div style={{ fontSize: '17px', lineHeight: '1.8', color: darkMode ? '#f8f9fa' : '#2d3436', marginBottom: '25px', whiteSpace: 'pre-wrap' }}>
                    {post.content}
                  </div>
                )}

                {post.image_url && (
                  <img
                    src={post.image_url}
                    alt={`${post.title} book cover`}
                    style={{
                      maxWidth: '100%',
                      maxHeight: '500px',
                      objectFit: 'contain',
                      borderRadius: '12px',
                      border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9',
                      boxShadow: darkMode ? '0 2px 8px rgba(0, 0, 0, 0.3)' : '0 2px 8px rgba(0,0,0,0.08)'
                    }}
                  />
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Comments Section */}
      <div style={{ marginTop: '30px', border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9', borderRadius: '16px', padding: '30px', backgroundColor: darkMode ? '#1a1a1a' : '#e8f5e9', boxShadow: darkMode ? '0 20px 60px rgba(0, 0, 0, 0.5)' : '0 20px 60px rgba(0, 0, 0, 0.15)', backdropFilter: 'blur(10px)' }}>
        <h3 style={{ fontFamily: 'Georgia, serif', color: darkMode ? '#f8f9fa' : '#2d3436', marginBottom: '25px', fontSize: '24px', fontWeight: 'bold' }}>
          Comments ({comments.length})
        </h3>

        {/* Add Comment Form */}
        {user ? (
          <form onSubmit={handleAddComment} style={{ marginBottom: '25px' }}>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Share your thoughts about this book review..."
              rows={4}
              style={{
                width: '100%',
                padding: '14px 16px',
                boxSizing: 'border-box',
                border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9',
                borderRadius: '10px',
                resize: 'vertical',
                marginBottom: '15px',
                fontSize: '16px',
                transition: 'all 0.3s',
                backgroundColor: darkMode ? '#1a1a1a' : '#e8f5e9',
                color: darkMode ? '#f8f9fa' : '#2d3436'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = darkMode ? '#666666' : '#2d6a4f'
                e.target.style.backgroundColor = darkMode ? '#262626' : 'white'
                e.target.style.boxShadow = darkMode ? '0 0 0 4px rgba(102, 102, 102, 0.1)' : '0 0 0 4px rgba(45, 106, 79, 0.1)'
              }}
              onBlur={(e) => {
                e.target.style.borderColor = darkMode ? '#404040' : '#c8e6c9'
                e.target.style.backgroundColor = darkMode ? '#1a1a1a' : '#e8f5e9'
                e.target.style.boxShadow = 'none'
              }}
            />
            <button
              type="submit"
              disabled={commentLoading || !newComment.trim()}
              style={{
                padding: '12px 28px',
                backgroundColor: commentLoading || !newComment.trim() ? (darkMode ? '#404040' : '#4a5568') : (darkMode ? '#666666' : '#2d6a4f'),
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                cursor: commentLoading || !newComment.trim() ? 'not-allowed' : 'pointer',
                fontSize: '16px',
                fontWeight: '600',
                transition: 'all 0.3s',
                boxShadow: commentLoading || !newComment.trim() ? 'none' : (darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(45, 106, 79, 0.3)')
              }}
            >
              {commentLoading ? 'Posting...' : 'Post Comment'}
            </button>
          </form>
        ) : (
          <p style={{ color: darkMode ? '#f8f9fa' : '#2d3436', marginBottom: '25px', fontSize: '15px', fontWeight: '500' }}>
            Please login to leave a comment
          </p>
        )}

        {/* Comments List */}
        {comments.length === 0 ? (
          <p style={{ color: darkMode ? '#f8f9fa' : '#2d3436', textAlign: 'center', padding: '40px', backgroundColor: darkMode ? '#1a1a1a' : '#e8f5e9', borderRadius: '12px', fontSize: '16px', border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9' }}>
            No comments yet. Be the first to share your thoughts!
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {comments.map((comment) => (
              <div
                key={comment.id}
                style={{
                  padding: '20px',
                  backgroundColor: darkMode ? '#1a1a1a' : '#e8f5e9',
                  borderRadius: '12px',
                  border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9'
                }}
              >
                <div style={{ fontSize: '13px', color: darkMode ? '#f8f9fa' : '#636e72', marginBottom: '10px', fontWeight: '500' }}>
                  {comment.user_id === user?.id ? 'You' : 'User'} • {formatDate(comment.created_at)}
                </div>
                <div style={{ fontSize: '15px', lineHeight: '1.7', color: darkMode ? '#f8f9fa' : '#2d3436', whiteSpace: 'pre-wrap' }}>
                  {comment.content}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* AI Summary */}
      <LLMSummary post={post} darkMode={darkMode} />
    </div>
  )
}

export default PostDetail
