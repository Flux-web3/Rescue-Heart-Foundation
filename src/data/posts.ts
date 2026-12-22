import { getCollection } from 'astro:content';

/** All blog posts, newest first; undated posts go last. */
export async function getPosts() {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0));
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
