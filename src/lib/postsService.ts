import { database } from './firebase';
import {
  ref,
  push,
  set,
  get,
  update,
  remove,
  query,
  orderByChild,
  equalTo,
} from 'firebase/database';

export interface Post {
  id: string;
  title: string;
  author: string;
  content: string;
  category: string;
  image_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: string;
  post_id: string;
  author: string;
  content: string;
  created_at: string;
}

// ─── Posts ─────────────────────────────────────────────────────────────────

export async function getAllPosts(search?: string): Promise<Post[]> {
  const postsRef = ref(database, 'posts');
  const snapshot = await get(postsRef);
  if (!snapshot.exists()) return [];

  const data = snapshot.val() as Record<string, Omit<Post, 'id'>>;
  let posts: Post[] = Object.entries(data).map(([id, post]) => ({ id, ...post }));

  // Sort by created_at descending
  posts.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  if (search) {
    const q = search.toLowerCase();
    posts = posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }

  return posts;
}

export async function getPost(id: string): Promise<Post | null> {
  const postRef = ref(database, `posts/${id}`);
  const snapshot = await get(postRef);
  if (!snapshot.exists()) return null;
  return { id, ...snapshot.val() } as Post;
}

export async function createPost(
  data: Omit<Post, 'id' | 'created_at' | 'updated_at'>
): Promise<Post> {
  const postsRef = ref(database, 'posts');
  const newRef = push(postsRef);
  const now = new Date().toISOString();
  const post: Omit<Post, 'id'> = {
    title: data.title,
    author: data.author,
    content: data.content,
    category: data.category,
    image_url: data.image_url || null!,
    created_at: now,
    updated_at: now,
  };
  // Remove undefined/null image_url if not set, to avoid Firebase errors
  if (!post.image_url) delete (post as any).image_url;
  await set(newRef, post);
  return { id: newRef.key!, ...post };
}

export async function updatePost(
  id: string,
  data: Partial<Omit<Post, 'id' | 'created_at'>>
): Promise<void> {
  const postRef = ref(database, `posts/${id}`);
  const payload: Record<string, any> = { ...data, updated_at: new Date().toISOString() };
  // Firebase does not accept undefined values — remove image_url if falsy
  if (!payload.image_url) delete payload.image_url;
  await update(postRef, payload);
}

export async function deletePost(id: string): Promise<void> {
  await remove(ref(database, `posts/${id}`));
  // Also delete all comments for this post
  await remove(ref(database, `comments/${id}`));
}

// ─── Comments ──────────────────────────────────────────────────────────────

export async function getComments(postId: string): Promise<Comment[]> {
  const commentsRef = ref(database, `comments/${postId}`);
  const snapshot = await get(commentsRef);
  if (!snapshot.exists()) return [];

  const data = snapshot.val() as Record<string, Omit<Comment, 'id' | 'post_id'>>;
  const comments: Comment[] = Object.entries(data).map(([id, c]) => ({
    id,
    post_id: postId,
    ...c,
  }));

  comments.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  return comments;
}

export async function addComment(
  postId: string,
  data: { author: string; content: string }
): Promise<Comment> {
  const commentsRef = ref(database, `comments/${postId}`);
  const newRef = push(commentsRef);
  const comment = {
    author: data.author,
    content: data.content,
    created_at: new Date().toISOString(),
  };
  await set(newRef, comment);
  return { id: newRef.key!, post_id: postId, ...comment };
}
