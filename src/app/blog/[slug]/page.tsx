import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogDetailPage from '../../../views/BlogDetailPage';
import {
  getRelatedSanityPosts,
  getSanityPostBySlug,
  getSanityPostSlugs,
} from '../../../sanity/lib/queries';

export const revalidate = 10;
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getSanityPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getSanityPostBySlug(slug);
  if (!post) {
    return { title: 'Post Not Found | Thrico Blog' };
  }
  return {
    title: `${post.title} | Thrico Blog`,
    description: post.excerpt || `Read ${post.title} on Thrico Blog.`,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getSanityPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedSanityPosts(post.slug, post.categorySlug);

  return <BlogDetailPage key={post.slug} post={post} relatedPosts={relatedPosts} />;
}
