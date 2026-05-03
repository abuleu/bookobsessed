-- Create posts table
CREATE TABLE IF NOT EXISTS posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT,
  image_url TEXT,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  upvotes INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add upvotes column if it doesn't exist (for existing tables)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'posts' AND column_name = 'upvotes'
  ) THEN
    ALTER TABLE posts ADD COLUMN upvotes INTEGER DEFAULT 0;
  END IF;
END $$;

-- Enable Row Level Security
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Public posts are viewable by everyone" ON posts;
DROP POLICY IF EXISTS "Users can insert their own posts" ON posts;
DROP POLICY IF EXISTS "Users can update their own posts" ON posts;
DROP POLICY IF EXISTS "Users can delete their own posts" ON posts;

-- Create policy to allow users to read all posts
CREATE POLICY "Public posts are viewable by everyone"
  ON posts FOR SELECT
  USING (true);

-- Create policy to allow authenticated users to insert their own posts
CREATE POLICY "Users can insert their own posts"
  ON posts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create policy to allow users to update their own posts
CREATE POLICY "Users can update their own posts"
  ON posts FOR UPDATE
  USING (auth.uid() = user_id);

-- Create policy to allow users to delete their own posts
CREATE POLICY "Users can delete their own posts"
  ON posts FOR DELETE
  USING (auth.uid() = user_id);

-- Create index on user_id for better performance
CREATE INDEX IF NOT EXISTS posts_user_id_idx ON posts(user_id);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS posts_created_at_idx ON posts(created_at DESC);

-- Create upvotes table to track user upvotes
CREATE TABLE IF NOT EXISTS upvotes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(post_id, user_id)
);

-- Enable RLS on upvotes
ALTER TABLE upvotes ENABLE ROW LEVEL SECURITY;

-- Drop existing upvote policies if they exist
DROP POLICY IF EXISTS "Users can view upvotes" ON upvotes;
DROP POLICY IF EXISTS "Users can insert their own upvotes" ON upvotes;
DROP POLICY IF EXISTS "Users can delete their own upvotes" ON upvotes;

-- Policy to allow users to see upvotes
CREATE POLICY "Users can view upvotes"
  ON upvotes FOR SELECT
  USING (auth.uid() = user_id);

-- Policy to allow users to insert their own upvotes
CREATE POLICY "Users can insert their own upvotes"
  ON upvotes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy to allow users to delete their own upvotes
CREATE POLICY "Users can delete their own upvotes"
  ON upvotes FOR DELETE
  USING (auth.uid() = user_id);

-- Create index for upvotes lookup
CREATE INDEX IF NOT EXISTS upvotes_post_user_idx ON upvotes(post_id, user_id);

-- Create comments table
CREATE TABLE IF NOT EXISTS comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on comments
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Drop existing comment policies if they exist
DROP POLICY IF EXISTS "Public comments are viewable by everyone" ON comments;
DROP POLICY IF EXISTS "Users can insert their own comments" ON comments;
DROP POLICY IF EXISTS "Users can update their own comments" ON comments;
DROP POLICY IF EXISTS "Users can delete their own comments" ON comments;

-- Policy to allow users to view comments
CREATE POLICY "Public comments are viewable by everyone"
  ON comments FOR SELECT
  USING (true);

-- Policy to allow authenticated users to insert their own comments
CREATE POLICY "Users can insert their own comments"
  ON comments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy to allow users to update their own comments
CREATE POLICY "Users can update their own comments"
  ON comments FOR UPDATE
  USING (auth.uid() = user_id);

-- Policy to allow users to delete their own comments
CREATE POLICY "Users can delete their own comments"
  ON comments FOR DELETE
  USING (auth.uid() = user_id);

-- Create index for comments lookup
CREATE INDEX IF NOT EXISTS comments_post_idx ON comments(post_id, created_at DESC);
