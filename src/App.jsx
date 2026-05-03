import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './Login'
import Signup from './Signup'
import PostForm from './PostForm'
import PostList from './PostList'
import HomeFeed from './HomeFeed'
import PostDetail from './PostDetail'
import { useAuth } from './AuthContext'

function App() {
  const [count, setCount] = useState(0)
  const [view, setView] = useState('home-feed') // 'home-feed', 'login', 'signup', 'create-post', 'view-posts', 'post-detail'
  const [selectedPostId, setSelectedPostId] = useState(null)
  const [darkMode, setDarkMode] = useState(false)
  const { user, signOut, loading, error } = useAuth()

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  if (loading) {
    return <div style={{ padding: '50px', textAlign: 'center' }}>Loading...</div>
  }

  if (error) {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        <h2 style={{ color: 'red' }}>Configuration Error</h2>
        <p>{error}</p>
        <p>Please check your .env file and ensure Supabase credentials are correct.</p>
      </div>
    )
  }

  if (view === 'login') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)' }}>
        <nav style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', backdropFilter: 'blur(10px)' }}>
          <h1 style={{ cursor: 'pointer', fontFamily: 'Georgia, serif', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '28px', margin: 0 }} onClick={() => setView('home-feed')}>📚 Book Obsessed</h1>
          <div>
            {user ? (
              <>
                <button onClick={() => setView('home-feed')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: '#2d6a4f', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: '0 4px 12px rgba(45, 106, 79, 0.4)' }}>Book Reviews</button>
                <button onClick={() => setView('create-post')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#808080' : '#6c5ce7', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(108, 92, 231, 0.3)' }}>Add Review</button>
                <span style={{ marginRight: '15px', color: darkMode ? '#f8f9fa' : '#636e72', fontWeight: '500' }}>Welcome, {user.email}</span>
                <button onClick={signOut} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: darkMode ? '2px solid #404040' : '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>Sign Out</button>
                <button onClick={toggleDarkMode} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#1a1a1a' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>
                  {darkMode ? '☀️' : '🌙'}
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setView('login')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#666666' : '#2d6a4f', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(45, 106, 79, 0.4)' }}>Login</button>
                <button onClick={() => setView('signup')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: darkMode ? '2px solid #404040' : '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>Sign Up</button>
                <button onClick={toggleDarkMode} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#1a1a1a' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>
                  {darkMode ? '☀️' : '🌙'}
                </button>
              </>
            )}
          </div>
        </nav>
        <Login onBack={() => setView('home-feed')} darkMode={darkMode} />
        <footer style={{ 
          marginTop: 'auto', 
          padding: '20px', 
          textAlign: 'center', 
          backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', 
          color: darkMode ? '#f8f9fa' : '#636e72',
          fontSize: '14px',
          borderTop: darkMode ? '1px solid #404040' : '1px solid #c8e6c9'
        }}>
          <p style={{ margin: '0' }}>© 2026 Book Obsessed. Z23582847 Amanda Buleu</p>
        </footer>
      </div>
    )
  }

  if (view === 'signup') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)' }}>
        <nav style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', backdropFilter: 'blur(10px)' }}>
          <h1 style={{ cursor: 'pointer', fontFamily: 'Georgia, serif', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '28px', margin: 0 }} onClick={() => setView('home-feed')}>📚 Book Obsessed</h1>
          <div>
            {user ? (
              <>
                <button onClick={() => setView('home-feed')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: '#2d6a4f', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: '0 4px 12px rgba(45, 106, 79, 0.4)' }}>Book Reviews</button>
                <button onClick={() => setView('create-post')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#808080' : '#6c5ce7', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(108, 92, 231, 0.3)' }}>Add Review</button>
                <span style={{ marginRight: '15px', color: darkMode ? '#f8f9fa' : '#636e72', fontWeight: '500' }}>Welcome, {user.email}</span>
                <button onClick={signOut} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: darkMode ? '2px solid #404040' : '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>Sign Out</button>
                <button onClick={toggleDarkMode} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#1a1a1a' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>
                  {darkMode ? '☀️' : '🌙'}
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setView('login')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#666666' : '#2d6a4f', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(45, 106, 79, 0.4)' }}>Login</button>
                <button onClick={() => setView('signup')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: darkMode ? '2px solid #404040' : '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>Sign Up</button>
                <button onClick={toggleDarkMode} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#1a1a1a' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>
                  {darkMode ? '☀️' : '🌙'}
                </button>
              </>
            )}
          </div>
        </nav>
        <Signup onBack={() => setView('home-feed')} darkMode={darkMode} />
        <footer style={{ 
          marginTop: 'auto', 
          padding: '20px', 
          textAlign: 'center', 
          backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', 
          color: darkMode ? '#f8f9fa' : '#636e72',
          fontSize: '14px',
          borderTop: darkMode ? '1px solid #404040' : '1px solid #c8e6c9'
        }}>
          <p style={{ margin: '0' }}>© 2026 Book Obsessed. Z23582847 Amanda Buleu</p>
        </footer>
      </div>
    )
  }

  if (view === 'create-post') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)' }}>
        <nav style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', backdropFilter: 'blur(10px)' }}>
          <h1 style={{ cursor: 'pointer', fontFamily: 'Georgia, serif', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '28px', margin: 0 }} onClick={() => setView('home-feed')}>📚 Book Obsessed</h1>
          <div>
            {user ? (
              <>
                <button onClick={() => setView('home-feed')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: '#2d6a4f', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: '0 4px 12px rgba(45, 106, 79, 0.4)' }}>Book Reviews</button>
                <button onClick={() => setView('create-post')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#808080' : '#6c5ce7', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(108, 92, 231, 0.3)' }}>Add Review</button>
                <span style={{ marginRight: '15px', color: darkMode ? '#f8f9fa' : '#636e72', fontWeight: '500' }}>Welcome, {user.email}</span>
                <button onClick={signOut} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: darkMode ? '2px solid #404040' : '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>Sign Out</button>
                <button onClick={toggleDarkMode} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#1a1a1a' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>
                  {darkMode ? '☀️' : '🌙'}
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setView('login')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#666666' : '#2d6a4f', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(45, 106, 79, 0.4)' }}>Login</button>
                <button onClick={() => setView('signup')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: darkMode ? '2px solid #404040' : '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>Sign Up</button>
                <button onClick={toggleDarkMode} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#1a1a1a' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>
                  {darkMode ? '☀️' : '🌙'}
                </button>
              </>
            )}
          </div>
        </nav>
        <PostForm onBack={() => setView('home-feed')} onPostCreated={() => setView('home-feed')} darkMode={darkMode} />
        <footer style={{ 
          marginTop: 'auto', 
          padding: '20px', 
          textAlign: 'center', 
          backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', 
          color: darkMode ? '#f8f9fa' : '#636e72',
          fontSize: '14px',
          borderTop: darkMode ? '1px solid #404040' : '1px solid #c8e6c9'
        }}>
          <p style={{ margin: '0' }}>© 2026 Book Obsessed. Z23582847 Amanda Buleu</p>
        </footer>
      </div>
    )
  }

  if (view === 'view-posts') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)' }}>
        <nav style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', backdropFilter: 'blur(10px)' }}>
          <h1 style={{ cursor: 'pointer', fontFamily: 'Georgia, serif', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '28px', margin: 0 }} onClick={() => setView('home-feed')}>📚 Book Obsessed</h1>
          <div>
            {user ? (
              <>
                <button onClick={() => setView('home-feed')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: '#2d6a4f', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: '0 4px 12px rgba(45, 106, 79, 0.4)' }}>Book Reviews</button>
                <button onClick={() => setView('create-post')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#808080' : '#6c5ce7', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(108, 92, 231, 0.3)' }}>Add Review</button>
                <span style={{ marginRight: '15px', color: darkMode ? '#f8f9fa' : '#636e72', fontWeight: '500' }}>Welcome, {user.email}</span>
                <button onClick={signOut} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: darkMode ? '2px solid #404040' : '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>Sign Out</button>
                <button onClick={toggleDarkMode} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#1a1a1a' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>
                  {darkMode ? '☀️' : '🌙'}
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setView('login')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#666666' : '#2d6a4f', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(45, 106, 79, 0.4)' }}>Login</button>
                <button onClick={() => setView('signup')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: darkMode ? '2px solid #404040' : '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>Sign Up</button>
                <button onClick={toggleDarkMode} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#1a1a1a' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>
                  {darkMode ? '☀️' : '🌙'}
                </button>
              </>
            )}
          </div>
        </nav>
        <PostList onBack={() => setView('home-feed')} darkMode={darkMode} />
        <footer style={{ 
          marginTop: 'auto', 
          padding: '20px', 
          textAlign: 'center', 
          backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', 
          color: darkMode ? '#f8f9fa' : '#636e72',
          fontSize: '14px',
          borderTop: darkMode ? '1px solid #404040' : '1px solid #c8e6c9'
        }}>
          <p style={{ margin: '0' }}>© 2026 Book Obsessed. Z23582847 Amanda Buleu</p>
        </footer>
      </div>
    )
  }

  if (view === 'post-detail' && selectedPostId) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)' }}>
        <nav style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', backdropFilter: 'blur(10px)' }}>
          <h1 style={{ cursor: 'pointer', fontFamily: 'Georgia, serif', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '28px', margin: 0 }} onClick={() => setView('home-feed')}>📚 Book Obsessed</h1>
          <div>
            {user ? (
              <>
                <button onClick={() => setView('home-feed')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: '#2d6a4f', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: '0 4px 12px rgba(45, 106, 79, 0.4)' }}>Book Reviews</button>
                <button onClick={() => setView('create-post')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#808080' : '#6c5ce7', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(108, 92, 231, 0.3)' }}>Add Review</button>
                <span style={{ marginRight: '15px', color: darkMode ? '#f8f9fa' : '#636e72', fontWeight: '500' }}>Welcome, {user.email}</span>
                <button onClick={signOut} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: darkMode ? '2px solid #404040' : '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>Sign Out</button>
                <button onClick={toggleDarkMode} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#1a1a1a' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>
                  {darkMode ? '☀️' : '🌙'}
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setView('login')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#666666' : '#2d6a4f', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(45, 106, 79, 0.4)' }}>Login</button>
                <button onClick={() => setView('signup')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: darkMode ? '2px solid #404040' : '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>Sign Up</button>
                <button onClick={toggleDarkMode} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#1a1a1a' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>
                  {darkMode ? '☀️' : '🌙'}
                </button>
              </>
            )}
          </div>
        </nav>
        <PostDetail postId={selectedPostId} onBack={() => { setSelectedPostId(null); setView('home-feed'); }} darkMode={darkMode} />
        <footer style={{ 
          marginTop: 'auto', 
          padding: '20px', 
          textAlign: 'center', 
          backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', 
          color: darkMode ? '#f8f9fa' : '#636e72',
          fontSize: '14px',
          borderTop: darkMode ? '1px solid #404040' : '1px solid #c8e6c9'
        }}>
          <p style={{ margin: '0' }}>© 2026 Book Obsessed. Z23582847 Amanda Buleu</p>
        </footer>
      </div>
    )
  }

  if (view === 'home-feed') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)' }}>
        <nav style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', backdropFilter: 'blur(10px)' }}>
          <h1 style={{ cursor: 'pointer', fontFamily: 'Georgia, serif', color: darkMode ? '#f8f9fa' : '#2d3436', fontSize: '28px', margin: 0 }} onClick={() => setView('home-feed')}>📚 Book Obsessed</h1>
          <div>
            {user ? (
              <>
                <button onClick={() => setView('home-feed')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: '#2d6a4f', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: '0 4px 12px rgba(45, 106, 79, 0.4)' }}>Book Reviews</button>
                <button onClick={() => setView('create-post')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#808080' : '#6c5ce7', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(108, 92, 231, 0.3)' }}>Add Review</button>
                <span style={{ marginRight: '15px', color: darkMode ? '#f8f9fa' : '#636e72', fontWeight: '500' }}>Welcome, {user.email}</span>
                <button onClick={signOut} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: darkMode ? '2px solid #404040' : '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>Sign Out</button>
                <button onClick={toggleDarkMode} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#1a1a1a' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>
                  {darkMode ? '☀️' : '🌙'}
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setView('login')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#666666' : '#2d6a4f', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s', boxShadow: darkMode ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(45, 106, 79, 0.4)' }}>Login</button>
                <button onClick={() => setView('signup')} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer', backgroundColor: darkMode ? '#404040' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: darkMode ? '2px solid #404040' : '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>Sign Up</button>
                <button onClick={toggleDarkMode} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: darkMode ? '#1a1a1a' : '#f8f9fa', color: darkMode ? '#f8f9fa' : '#2d3436', border: '2px solid #e1e8ed', borderRadius: '10px', fontWeight: '600', transition: 'all 0.3s' }}>
                  {darkMode ? '☀️' : '🌙'}
                </button>
              </>
            )}
          </div>
        </nav>
        <HomeFeed key={view} onPostClick={(postId) => { setSelectedPostId(postId); setView('post-detail'); }} darkMode={darkMode} />
        <footer style={{ 
          marginTop: 'auto', 
          padding: '20px', 
          textAlign: 'center', 
          backgroundColor: darkMode ? 'rgba(26, 26, 26, 0.95)' : 'rgba(232, 244, 233, 0.95)', 
          color: darkMode ? '#f8f9fa' : '#636e72',
          fontSize: '14px',
          borderTop: darkMode ? '1px solid #404040' : '1px solid #c8e6c9'
        }}>
          <p style={{ margin: '0' }}> 2026 Book Obsessed. Z23582847 Amanda Buleu</p>
        </footer>
      </div>
    )
  }

  return null
}

export default App
