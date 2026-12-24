import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
export function minutes(post: Post) {
  const words = post.body?.match(/[\p{Script=Han}]|[\p{Script=Latin}\d]+/gu);
  return Math.max(1, Math.ceil((words?.length ?? 0) / 300));
}
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const postLink = (post: Post) => `${base}posts/${post.id}/`;
