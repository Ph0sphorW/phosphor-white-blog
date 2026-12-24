import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { author, intro } from '../site';
import { base, getPosts, postLink } from '../blog';

export async function GET({site}: APIContext) {
  return rss({
    title: author,
    description: intro,
    site: new URL(base, site),
    items: (await getPosts()).map(post => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: new URL(postLink(post), site).href,
    })),
  });
}
