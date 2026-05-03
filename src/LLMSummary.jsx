import { useState, useEffect } from 'react'
import { generatePostSummary } from './llmService'

const LLMSummary = ({ post, darkMode }) => {
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [expanded, setExpanded] = useState(false)

  const generateSummary = async () => {
    if (!post) return
    
    setLoading(true)
    setError('')
    
    try {
      const summaryData = await generatePostSummary(post)
      setSummary(summaryData)
    } catch (err) {
      setError('Failed to generate summary')
    } finally {
      setLoading(false)
    }
  }

  const getSentimentEmoji = (sentiment) => {
    switch(sentiment) {
      case 'positive': return '😊'
      case 'negative': return '😕'
      default: return '😐'
    }
  }

  const getSentimentColor = (sentiment) => {
    switch(sentiment) {
      case 'positive': return '#27ae60'
      case 'negative': return '#e74c3c'
      default: return '#95a5a6'
    }
  }

  useEffect(() => {
    if (post && expanded) {
      generateSummary()
    }
  }, [post, expanded])

  if (!post) return null

  return (
    <div style={{
      marginTop: '30px',
      border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9',
      borderRadius: '16px',
      padding: '30px',
      backgroundColor: darkMode ? '#1a1a1a' : '#e8f5e9',
      boxShadow: darkMode ? '0 20px 60px rgba(0, 0, 0, 0.5)' : '0 20px 60px rgba(0, 0, 0, 0.15)',
      backdropFilter: 'blur(10px)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h3 style={{ 
          fontFamily: 'Georgia, serif', 
          color: darkMode ? '#f8f9fa' : '#2d3436', 
          fontSize: '24px', 
          fontWeight: 'bold',
          margin: 0,
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          🤖 AI Summary
        </h3>
        <button
          onClick={() => setExpanded(!expanded)}
          style={{
            padding: '8px 16px',
            backgroundColor: darkMode ? '#666666' : '#2d6a4f',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500',
            transition: 'all 0.3s'
          }}
        >
          {expanded ? 'Hide' : 'Show'} Summary
        </button>
      </div>

      {expanded && (
        <div>
          {loading && (
            <div style={{ textAlign: 'center', padding: '40px', color: darkMode ? '#f8f9fa' : '#636e72' }}>
              <div style={{ fontSize: '16px', marginBottom: '10px' }}>🤖 Generating AI summary...</div>
              <div style={{ fontSize: '14px' }}>Analyzing content and engagement</div>
            </div>
          )}

          {error && (
            <div style={{ 
              color: '#ff6b6b', 
              padding: '16px', 
              backgroundColor: darkMode ? 'rgba(255, 107, 107, 0.1)' : 'rgba(255, 107, 107, 0.1)', 
              borderRadius: '8px',
              border: darkMode ? '1px solid rgba(255, 107, 107, 0.3)' : '1px solid rgba(255, 107, 107, 0.3)',
              textAlign: 'center'
            }}>
              {error}
            </div>
          )}

          {summary && !loading && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Title and Description */}
              <div>
                <h4 style={{ 
                  color: darkMode ? '#f8f9fa' : '#2d3436', 
                  fontSize: '18px', 
                  fontWeight: '600',
                  marginBottom: '10px'
                }}>
                  {summary.title}
                </h4>
                <p style={{ 
                  color: darkMode ? '#f8f9fa' : '#636e72', 
                  lineHeight: '1.6',
                  fontSize: '15px'
                }}>
                  {summary.description}
                </p>
              </div>

              {/* Key Points */}
              <div>
                <h5 style={{ 
                  color: darkMode ? '#f8f9fa' : '#2d3436', 
                  fontSize: '16px', 
                  fontWeight: '600',
                  marginBottom: '12px'
                }}>
                  🔑 Key Points
                </h5>
                <ul style={{ 
                  margin: 0, 
                  paddingLeft: '20px',
                  color: darkMode ? '#f8f9fa' : '#636e72',
                  lineHeight: '1.6'
                }}>
                  {summary.keyPoints.map((point, index) => (
                    <li key={index} style={{ marginBottom: '8px' }}>{point}</li>
                  ))}
                </ul>
              </div>

              {/* Engagement Stats */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '15px'
              }}>
                <div style={{
                  padding: '15px',
                  backgroundColor: darkMode ? 'rgba(102, 102, 102, 0.2)' : 'rgba(45, 106, 79, 0.1)',
                  borderRadius: '10px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: darkMode ? '#f8f9fa' : '#2d6a4f' }}>
                    {summary.engagement.upvotes}
                  </div>
                  <div style={{ fontSize: '14px', color: darkMode ? '#f8f9fa' : '#636e72' }}>
                    Upvotes
                  </div>
                </div>
                
                <div style={{
                  padding: '15px',
                  backgroundColor: darkMode ? 'rgba(102, 102, 102, 0.2)' : 'rgba(45, 106, 79, 0.1)',
                  borderRadius: '10px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: darkMode ? '#f8f9fa' : '#2d6a4f' }}>
                    {summary.engagement.comments}
                  </div>
                  <div style={{ fontSize: '14px', color: darkMode ? '#f8f9fa' : '#636e72' }}>
                    Comments
                  </div>
                </div>
                
                <div style={{
                  padding: '15px',
                  backgroundColor: darkMode ? 'rgba(102, 102, 102, 0.2)' : 'rgba(45, 106, 79, 0.1)',
                  borderRadius: '10px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: darkMode ? '#f8f9fa' : '#2d6a4f' }}>
                    {summary.engagement.engagementScore}
                  </div>
                  <div style={{ fontSize: '14px', color: darkMode ? '#f8f9fa' : '#636e72' }}>
                    Engagement Score
                  </div>
                </div>
              </div>

              {/* Sentiment and Tags */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: darkMode ? '#f8f9fa' : '#636e72', fontSize: '14px' }}>Sentiment:</span>
                  <span style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '5px',
                    fontSize: '16px',
                    fontWeight: '500',
                    color: getSentimentColor(summary.sentiment)
                  }}>
                    {getSentimentEmoji(summary.sentiment)} {summary.sentiment.charAt(0).toUpperCase() + summary.sentiment.slice(1)}
                  </span>
                </div>
                
                <div style={{ display: 'flex', gap: '8px' }}>
                  {summary.tags.map((tag, index) => (
                    <span key={index} style={{
                      padding: '4px 12px',
                      backgroundColor: darkMode ? '#404040' : '#c8e6c9',
                      color: darkMode ? '#f8f9fa' : '#2d3436',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '500'
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default LLMSummary
