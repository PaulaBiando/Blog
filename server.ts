import express from 'express';
import { createServer as createViteServer } from 'vite';
import db from './src/db.js';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  
  // Get all posts (with optional search)
  app.get('/api/posts', (req, res) => {
    const { search } = req.query;
    let query = 'SELECT * FROM posts ORDER BY created_at DESC';
    let params: any[] = [];

    if (search) {
      query = 'SELECT * FROM posts WHERE title LIKE ? OR category LIKE ? ORDER BY created_at DESC';
      params = [`%${search}%`, `%${search}%`];
    }

    try {
      const posts = db.prepare(query).all(...params);
      res.json(posts);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch posts' });
    }
  });

  // Get single post
  app.get('/api/posts/:id', (req, res) => {
    try {
      const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }
      res.json(post);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch post' });
    }
  });

  // Create post
  app.post('/api/posts', (req, res) => {
    const { title, author, content, category, image_url } = req.body;
    if (!title || !author || !content || !category) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    try {
      const stmt = db.prepare('INSERT INTO posts (title, author, content, category, image_url) VALUES (?, ?, ?, ?, ?)');
      const info = stmt.run(title, author, content, category, image_url || null);
      res.status(201).json({ id: info.lastInsertRowid, title, author, content, category, image_url });
    } catch (error) {
      res.status(500).json({ error: 'Failed to create post' });
    }
  });

  // Update post
  app.put('/api/posts/:id', (req, res) => {
    const { title, content, category, image_url } = req.body;
    if (!title || !content || !category) {
      return res.status(400).json({ error: 'Title, content, and category are required' });
    }

    try {
      const stmt = db.prepare('UPDATE posts SET title = ?, content = ?, category = ?, image_url = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
      const info = stmt.run(title, content, category, image_url || null, req.params.id);
      
      if (info.changes === 0) {
        return res.status(404).json({ error: 'Post not found' });
      }
      
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: 'Failed to update post' });
    }
  });

  // Delete post
  app.delete('/api/posts/:id', (req, res) => {
    try {
      const stmt = db.prepare('DELETE FROM posts WHERE id = ?');
      const info = stmt.run(req.params.id);
      
      if (info.changes === 0) {
        return res.status(404).json({ error: 'Post not found' });
      }
      
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete post' });
    }
  });

  // Get comments for a post
  app.get('/api/posts/:id/comments', (req, res) => {
    try {
      const comments = db.prepare('SELECT * FROM comments WHERE post_id = ? ORDER BY created_at DESC').all(req.params.id);
      res.json(comments);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch comments' });
    }
  });

  // Add comment to a post
  app.post('/api/posts/:id/comments', (req, res) => {
    const { author, content } = req.body;
    if (!author || !content) {
      return res.status(400).json({ error: 'Author and content are required' });
    }

    try {
      const stmt = db.prepare('INSERT INTO comments (post_id, author, content) VALUES (?, ?, ?)');
      const info = stmt.run(req.params.id, author, content);
      res.status(201).json({ id: info.lastInsertRowid, post_id: req.params.id, author, content });
    } catch (error) {
      res.status(500).json({ error: 'Failed to add comment' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
