import { useState } from 'react'
import { supabase } from './supabaseClient'

const PostForm = ({ onBack, onPostCreated, darkMode }) => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!title.trim()) {
      setError('Title is required')
      setLoading(false)
      return
    }

    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      const { error } = await supabase
        .from('posts')
        .insert([
          {
            title: title.trim(),
            content: content.trim(),
            image_url: imageUrl.trim(),
            user_id: user.id,
            upvotes: 0
          }
        ])

      if (error) throw error

      // Reset form
      setTitle('')
      setContent('')
      setImageUrl('')
      
      if (onPostCreated) {
        onPostCreated()
      }
    } catch (err) {
      setError(err.message || 'Failed to create post')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '40px', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', borderRadius: '16px', border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9', boxShadow: darkMode ? '0 20px 60px rgba(0, 0, 0, 0.5)' : '0 20px 60px rgba(0, 0, 0, 0.15)', backdropFilter: 'blur(10px)' }}>
      <button 
        onClick={onBack} 
        style={{ 
          marginBottom: '20px', 
          padding: '10px 20px', 
          cursor: 'pointer', 
          backgroundColor: darkMode ? '#404040' : '#e8f5e9', 
          color: darkMode ? '#f8f9fa' : '#2d6a4f', 
          border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9', 
          borderRadius: '10px', 
          fontWeight: '600', 
          transition: 'all 0.3s',
          boxShadow: darkMode ? '0 2px 8px rgba(0, 0, 0, 0.3)' : '0 2px 8px rgba(45, 106, 79, 0.1)'
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = darkMode ? '#1a1a1a' : '#2d6a4f'
          e.target.style.color = 'white'
          e.target.style.borderColor = darkMode ? '#1a1a1a' : '#2d6a4f'
          e.target.style.transform = 'translateY(-2px)'
          e.target.style.boxShadow = darkMode ? '0 8px 24px rgba(0, 0, 0, 0.5)' : '0 8px 24px rgba(45, 106, 79, 0.3)'
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = darkMode ? '#404040' : '#e8f5e9'
          e.target.style.color = darkMode ? '#f8f9fa' : '#2d6a4f'
          e.target.style.borderColor = darkMode ? '#404040' : '#c8e6c9'
          e.target.style.transform = 'translateY(0)'
          e.target.style.boxShadow = darkMode ? '0 2px 8px rgba(0, 0, 0, 0.3)' : '0 2px 8px rgba(45, 106, 79, 0.1)'
        }}
      >
        ← Back
      </button>
      <h2 style={{ fontFamily: 'Georgia, serif', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '28px', marginBottom: '25px', fontWeight: 'bold' }}>Add Book Review</h2>
      {error && <p style={{ color: '#ff6b6b', marginBottom: '20px', padding: '12px', backgroundColor: darkMode ? 'rgba(255, 107, 107, 0.1)' : 'rgba(255, 107, 107, 0.1)', borderRadius: '8px', border: darkMode ? '1px solid rgba(255, 107, 107, 0.3)' : '1px solid rgba(255, 107, 107, 0.3)' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '15px' }}>
            Book Title <span style={{ color: '#ff6b6b' }}>*</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Enter book title"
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
            value={content}
            onChange={(e) => setContent(e.target.value)}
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
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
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
          {imageUrl && (
            <div style={{ marginTop: '15px', textAlign: 'center' }}>
              <p style={{ fontSize: '13px', color: darkMode ? '#f8f9fa' : '#2d3436', marginBottom: '10px', fontWeight: '500' }}>Preview:</p>
              <img
                src={imageUrl}
                alt="Book cover preview"
                style={{ maxWidth: '100%', maxHeight: '300px', objectFit: 'contain', borderRadius: '12px', border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9', boxShadow: darkMode ? '0 2px 8px rgba(0, 0, 0, 0.3)' : '0 2px 8px rgba(0,0,0,0.08)' }}
                onError={(e) => { e.target.style.display = 'none'; setError('Invalid image URL') }}
              />
            </div>
          )}
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '16px',
            backgroundColor: loading ? (darkMode ? '#404040' : '#95a5a6') : (darkMode ? '#666666' : '#2d6a4f'),
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '18px',
            fontWeight: '600',
            transition: 'all 0.3s',
            boxShadow: loading ? 'none' : (darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(45, 106, 79, 0.3)')
          }}
          onMouseEnter={(e) => {
            if (!loading) {
              e.target.style.backgroundColor = darkMode ? '#808080' : '#1e5a3f'
              e.target.style.transform = 'translateY(-2px)'
              e.target.style.boxShadow = darkMode ? '0 8px 24px rgba(0, 0, 0, 0.4)' : '0 8px 24px rgba(45, 106, 79, 0.4)'
            }
          }}
          onMouseLeave={(e) => {
            if (!loading) {
              e.target.style.backgroundColor = loading ? (darkMode ? '#404040' : '#95a5a6') : (darkMode ? '#666666' : '#2d6a4f')
              e.target.style.transform = 'translateY(0)'
              e.target.style.boxShadow = loading ? 'none' : (darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(45, 106, 79, 0.3)')
            }
          }}
        >
          {loading ? 'Posting...' : 'Post Review'}
        </button>
      </form>
    </div>
  )
}

export default PostForm
