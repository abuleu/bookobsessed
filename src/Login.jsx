import { useState } from 'react'
import { useAuth } from './AuthContext'

const Login = ({ onBack, darkMode }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showResetPassword, setShowResetPassword] = useState(false)
  const { signIn, signInWithGoogle, resetPassword } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error } = await signIn(email, password)
    if (error) {
      setError(error.message)
    }
    setLoading(false)
  }

  const handleGoogleSignIn = async () => {
    setError('')
    setLoading(true)
    const { error } = await signInWithGoogle()
    if (error) {
      if (error.message.includes('provider is not enabled')) {
        setError('Google OAuth is not configured. Please enable Google provider in Supabase dashboard.')
      } else {
        setError(error.message)
      }
    }
    setLoading(false)
  }

  
  const handleResetPassword = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error } = await resetPassword(email)
    if (error) {
      setError(error.message)
    } else {
      setError('Password reset email sent! Check your inbox.')
    }
    setLoading(false)
  }

  return (
    <div style={{ maxWidth: '450px', margin: '60px auto', padding: '40px', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', borderRadius: '16px', border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9', boxShadow: darkMode ? '0 20px 60px rgba(0, 0, 0, 0.5)' : '0 20px 60px rgba(0, 0, 0, 0.15)', backdropFilter: 'blur(10px)' }}>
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
      <h2 style={{ fontFamily: 'Georgia, serif', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '28px', marginBottom: '25px', fontWeight: 'bold' }}>Login to Book Obsessed</h2>
      {error && <p style={{ color: '#ff6b6b', marginBottom: '20px', padding: '12px', backgroundColor: darkMode ? 'rgba(255, 107, 107, 0.1)' : 'rgba(255, 107, 107, 0.1)', borderRadius: '8px', border: darkMode ? '1px solid rgba(255, 107, 107, 0.3)' : '1px solid rgba(255, 107, 107, 0.3)' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '15px' }}>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
        <div style={{ marginBottom: '25px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '15px' }}>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      {/* Divider */}
      <div style={{ display: 'flex', alignItems: 'center', margin: '25px 0' }}>
        <div style={{ flex: 1, height: '1px', backgroundColor: darkMode ? '#404040' : '#c8e6c9' }}></div>
        <span style={{ padding: '0 15px', color: darkMode ? '#f8f9fa' : '#636e72', fontSize: '14px' }}>OR</span>
        <div style={{ flex: 1, height: '1px', backgroundColor: darkMode ? '#404040' : '#c8e6c9' }}></div>
      </div>

      {/* Social Login Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '25px' }}>
        <button
          onClick={handleGoogleSignIn}
          disabled={loading}
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: darkMode ? '#1a1a1a' : 'white',
            color: darkMode ? '#f8f9fa' : '#2d3436',
            border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9',
            borderRadius: '10px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '16px',
            fontWeight: '500',
            transition: 'all 0.3s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px'
          }}
          onMouseEnter={(e) => {
            if (!loading) {
              e.target.style.backgroundColor = darkMode ? '#262626' : '#f8f9fa'
              e.target.style.transform = 'translateY(-2px)'
              e.target.style.boxShadow = darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(0, 0, 0, 0.1)'
            }
          }}
          onMouseLeave={(e) => {
            if (!loading) {
              e.target.style.backgroundColor = darkMode ? '#1a1a1a' : 'white'
              e.target.style.transform = 'translateY(0)'
              e.target.style.boxShadow = 'none'
            }
          }}
        >
          <span style={{ fontSize: '20px' }}>🔍</span>
          Continue with Google
        </button>
      </div>

      {/* Forgot Password Link */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <button
          type="button"
          onClick={() => setShowResetPassword(!showResetPassword)}
          style={{
            background: 'none',
            border: 'none',
            color: darkMode ? '#f8f9fa' : '#2d6a4f',
            cursor: 'pointer',
            fontSize: '14px',
            textDecoration: 'underline',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.target.style.color = darkMode ? '#666666' : '#1e5a3f'
          }}
          onMouseLeave={(e) => {
            e.target.style.color = darkMode ? '#f8f9fa' : '#2d6a4f'
          }}
        >
          {showResetPassword ? 'Back to login' : 'Forgot your password?'}
        </button>
      </div>

      {/* Reset Password Form */}
      {showResetPassword && (
        <div style={{ padding: '20px', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.5)' : 'rgba(232, 244, 233, 0.5)', borderRadius: '10px', border: darkMode ? '1px solid #404040' : '1px solid #c8e6c9' }}>
          <h3 style={{ color: darkMode ? '#f8f9fa' : '#2d3436', marginBottom: '15px', fontSize: '18px' }}>Reset Password</h3>
          <p style={{ color: darkMode ? '#f8f9fa' : '#636e72', marginBottom: '15px', fontSize: '14px' }}>Enter your email address and we'll send you a link to reset your password.</p>
          <form onSubmit={handleResetPassword}>
            <div style={{ marginBottom: '15px' }}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
                style={{ 
                  width: '100%', 
                  padding: '12px 14px', 
                  boxSizing: 'border-box', 
                  border: darkMode ? '2px solid #404040' : '2px solid #c8e6c9', 
                  borderRadius: '8px', 
                  fontSize: '14px', 
                  transition: 'all 0.3s', 
                  backgroundColor: darkMode ? '#1a1a1a' : '#e8f5e9', 
                  color: darkMode ? '#f8f9fa' : '#2d3436'
                }}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: loading ? (darkMode ? '#404040' : '#95a5a6') : (darkMode ? '#666666' : '#2d6a4f'),
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '14px',
                fontWeight: '600',
                transition: 'all 0.3s'
              }}
            >
              {loading ? 'Sending...' : 'Send Reset Email'}
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

export default Login
