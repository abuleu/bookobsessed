# OAuth Setup Guide for Book Obsessed

## 🚀 Quick Setup Instructions

### Step 1: Get Your Supabase Project URL
1. Go to your Supabase Dashboard
2. Click on your project
3. Copy the **Project URL** (looks like: `https://xxxxxxxx.supabase.co`)
4. Note the **Project Reference** (the `xxxxxxxx` part)

### Step 2: Google OAuth Setup

#### Option A: Quick Setup (Recommended for testing)
1. Go to Supabase Dashboard → Authentication → Providers
2. Find **Google** and toggle it **ON**
3. For now, you can leave the Client ID/Secret empty (Supabase has defaults)
4. Click **Save**

#### Option B: Full Setup (Production ready)
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create/select a project
3. Enable "Google+ API" or "People API"
4. Create OAuth 2.0 Client ID:
   - APIs & Services → Credentials → Create Credentials → OAuth 2.0 Client ID
   - Select "Web application"
   - Add redirect URI: `https://[YOUR-PROJECT-REF].supabase.co/auth/v1/callback`
5. Copy Client ID and Secret to Supabase

### Step 3: Apple OAuth Setup

#### Option A: Quick Setup (Testing only)
1. Go to Supabase Dashboard → Authentication → Providers  
2. Find **Apple** and toggle it **ON**
3. For testing, you can use Supabase's default Apple configuration

#### Option B: Full Setup (Production ready)
1. Go to [Apple Developer Portal](https://developer.apple.com)
2. Create App ID with "Sign In with Apple" enabled
3. Create Service ID
4. Configure redirect URL: `https://[YOUR-PROJECT-REF].supabase.co/auth/v1/callback`
5. Add private key to Supabase

### Step 4: Configure Site URL
1. In Supabase Dashboard → Settings → Site URL
2. Set to: `http://localhost:3000` (for development)
3. For production: `https://your-domain.com`

### Step 5: Test the Setup
1. Start your app: `npm start`
2. Try clicking "Continue with Google" or "Continue with Apple"
3. If configured correctly, it will redirect to OAuth provider
4. After authentication, you'll be redirected back to your app

## 🔧 Troubleshooting

### Error: "provider is not enabled"
- Go to Supabase Dashboard → Authentication → Providers
- Make sure Google/Apple provider is toggled **ON**
- Save the configuration

### Error: "Invalid redirect URI"
- Check your redirect URI matches exactly: `https://[PROJECT-REF].supabase.co/auth/v1/callback`
- Make sure Site URL is set correctly in Supabase Settings

### Error: "Client authentication failed"
- Double-check your Client ID and Secret
- Make sure they're copied correctly (no extra spaces)

## 🎯 Development Tips

### For Local Testing:
- Use Supabase's default OAuth configurations
- Test with real Google/Apple accounts
- The code will automatically detect localhost and show appropriate messages

### For Production:
- Set up proper OAuth credentials
- Use your actual domain in Site URL
- Test thoroughly before deploying

## 📱 Mobile App Setup (Future)
If you want to add mobile support later:
- Create separate OAuth credentials for mobile
- Use deep links for redirect URIs
- Configure platform-specific settings

---

**Need Help?** Check Supabase documentation: https://supabase.com/docs/guides/auth
