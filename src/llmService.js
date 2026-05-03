// LLM Service for generating post summaries
// You can replace this with your preferred LLM API (OpenAI, Claude, etc.)

export const generatePostSummary = async (post) => {
  try {
    // Option 1: OpenAI API (requires API key)
    // const response = await fetch('https://api.openai.com/v1/chat/completions', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`
    //   },
    //   body: JSON.stringify({
    //     model: 'gpt-3.5-turbo',
    //     messages: [
    //       {
    //         role: 'system',
    //         content: 'You are a helpful assistant that summarizes book reviews. Provide concise, insightful summaries including title, description, key points, sentiment, and engagement metrics.'
    //       },
    //       {
    //         role: 'user',
    //         content: `Please summarize this book review: 
    //         Title: ${post.title}
    //         Content: ${post.content || 'No content provided'}
    //         Upvotes: ${post.upvotes || 0}
    //         Comments: ${post.comments?.length || 0}
    //         Created: ${post.created_at}
    //         
    //         Please provide:
    //         1. A brief description
    //         2. 3-4 key points
    //         3. Sentiment analysis (positive/negative/neutral)
    //         4. Engagement assessment
    //         5. Relevant tags`
    //       }
    //     ],
    //     max_tokens: 500,
    //     temperature: 0.7
    //   })
    // })

    // Option 2: Anthropic Claude (requires API key)
    // const response = await fetch('https://api.anthropic.com/v1/messages', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'x-api-key': process.env.REACT_APP_ANTHROPIC_API_KEY,
    //     'anthropic-version': '2023-06-01'
    //   },
    //   body: JSON.stringify({
    //     model: 'claude-3-sonnet-20240229',
    //     max_tokens: 500,
    //     messages: [
    //       {
    //         role: 'user',
    //         content: `Please summarize this book review: 
    //         Title: ${post.title}
    //         Content: ${post.content || 'No content provided'}
    //         Upvotes: ${post.upvotes || 0}
    //         Comments: ${post.comments?.length || 0}
    //         
    //         Provide a concise summary with key insights.`
    //       }
    //     ]
    //   })
    // })

    // For now, using enhanced mock implementation
    return await generateMockSummary(post)
    
  } catch (error) {
    console.error('LLM API Error:', error)
    throw new Error('Failed to generate summary')
  }
}

// Enhanced mock implementation with better analysis
const generateMockSummary = async (post) => {
  // Simulate API processing time
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))
  
  const content = post.content || ''
  const title = post.title || 'Untitled Review'
  const upvotes = post.upvotes || 0
  const commentCount = post.comments?.length || 0
  
  // Enhanced sentiment analysis
  const sentiment = analyzeSentiment(content)
  
  // Generate key insights
  const keyPoints = generateKeyPoints(post)
  
  // Create description
  const description = generateDescription(post)
  
  // Calculate engagement metrics
  const engagement = calculateEngagement(post)
  
  // Generate relevant tags
  const tags = generateTags(post, sentiment, engagement)
  
  return {
    title: title,
    description: description,
    keyPoints: keyPoints,
    sentiment: sentiment,
    engagement: engagement,
    tags: tags,
    confidence: Math.random() * 0.3 + 0.7, // Mock confidence score
    processingTime: Math.random() * 2 + 1 // Mock processing time
  }
}

const analyzeSentiment = (content) => {
  if (!content) return 'neutral'
  
  const positiveWords = [
    'love', 'amazing', 'excellent', 'great', 'fantastic', 'wonderful', 'best',
    'brilliant', 'outstanding', 'perfect', 'beautiful', 'incredible', 'awesome',
    'masterpiece', 'captivating', 'engaging', 'thought-provoking', 'insightful'
  ]
  
  const negativeWords = [
    'bad', 'terrible', 'awful', 'disappointing', 'worst', 'hate', 'boring',
    'dull', 'poor', 'weak', 'flawed', 'mediocre', 'uninspired', 'tedious',
    'confusing', 'frustrating', 'annoying', 'overrated', 'disappointing'
  ]
  
  const contentLower = content.toLowerCase()
  const positiveCount = positiveWords.filter(word => contentLower.includes(word)).length
  const negativeCount = negativeWords.filter(word => contentLower.includes(word)).length
  
  if (positiveCount > negativeCount * 1.2) return 'positive'
  if (negativeCount > positiveCount * 1.2) return 'negative'
  return 'neutral'
}

const generateKeyPoints = (post) => {
  const points = []
  
  // Book information
  if (post.title) {
    points.push(`Book: "${post.title}"`)
  }
  
  // Content analysis
  if (post.content) {
    if (post.content.length > 500) {
      points.push('Comprehensive review with detailed analysis')
    } else if (post.content.length > 200) {
      points.push('Thoughtful review with personal insights')
    } else {
      points.push('Brief review with key highlights')
    }
    
    // Check for specific content themes
    if (post.content.toLowerCase().includes('recommend')) {
      points.push('Strong recommendation provided')
    }
    if (post.content.toLowerCase().includes('character')) {
      points.push('Character analysis included')
    }
    if (post.content.toLowerCase().includes('plot')) {
      points.push('Plot discussion included')
    }
  }
  
  // Engagement metrics
  if (post.upvotes > 0) {
    if (post.upvotes > 20) {
      points.push(`Highly popular with ${post.upvotes} upvotes`)
    } else if (post.upvotes > 10) {
      points.push(`Well-received with ${post.upvotes} upvotes`)
    } else {
      points.push(`${post.upvotes} community members found this helpful`)
    }
  }
  
  // Community discussion
  if (post.comments && post.comments.length > 0) {
    if (post.comments.length > 10) {
      points.push(`Active discussion with ${post.comments.length} comments`)
    } else if (post.comments.length > 5) {
      points.push(`Community engagement with ${post.comments.length} comments`)
    } else {
      points.push(`${post.comments.length} readers shared their thoughts`)
    }
  }
  
  // Visual content
  if (post.image_url) {
    points.push('Includes book cover image')
  }
  
  return points.slice(0, 4) // Limit to 4 key points
}

const generateDescription = (post) => {
  const title = post.title || 'Untitled'
  const content = post.content || ''
  
  if (!content) {
    return `A book review titled "${title}" with basic information about the book.`
  }
  
  const contentPreview = content.length > 150 ? content.substring(0, 150) + '...' : content
  const sentiment = analyzeSentiment(content)
  
  let description = `This is a review of "${title}". `
  
  if (sentiment === 'positive') {
    description += 'The reviewer shares their positive experience and enthusiasm for this book. '
  } else if (sentiment === 'negative') {
    description += 'The reviewer provides critical feedback and shares their concerns about this book. '
  } else {
    description += 'The reviewer offers a balanced perspective on this book. '
  }
  
  description += `${contentPreview}`
  
  if (post.upvotes > 0) {
    description += ` This review has received ${post.upvotes} upvotes from the community.`
  }
  
  return description
}

const calculateEngagement = (post) => {
  const upvotes = post.upvotes || 0
  const comments = post.comments?.length || 0
  const contentLength = post.content?.length || 0
  
  // Weighted engagement score
  const upvoteScore = upvotes * 2
  const commentScore = comments * 3
  const contentScore = contentLength > 200 ? 5 : contentLength > 50 ? 2 : 1
  
  const engagementScore = upvoteScore + commentScore + contentScore
  
  return {
    upvotes: upvotes,
    comments: comments,
    engagementScore: engagementScore,
    level: getEngagementLevel(engagementScore)
  }
}

const getEngagementLevel = (score) => {
  if (score >= 50) return 'High'
  if (score >= 20) return 'Medium'
  if (score >= 5) return 'Low'
  return 'Minimal'
}

const generateTags = (post, sentiment, engagement) => {
  const tags = []
  
  // Popularity tags
  if (post.upvotes > 20) tags.push('Trending')
  if (post.upvotes > 10) tags.push('Popular')
  if (post.upvotes > 5) tags.push('Helpful')
  
  // Discussion tags
  if (post.comments && post.comments.length > 10) tags.push('Hot Topic')
  if (post.comments && post.comments.length > 5) tags.push('Discussed')
  
  // Content tags
  if (post.content && post.content.length > 500) tags.push('Detailed')
  if (post.content && post.content.length > 1000) tags.push('In-depth')
  if (post.image_url) tags.push('Visual')
  
  // Sentiment tags
  if (sentiment === 'positive') tags.push('Recommended')
  if (sentiment === 'negative') tags.push('Critical Review')
  
  // Engagement tags
  if (engagement.engagementScore > 30) tags.push('High Engagement')
  if (engagement.engagementLevel === 'High') tags.push('Community Favorite')
  
  return tags.slice(0, 5) // Limit to 5 tags
}

export default {
  generatePostSummary
}
