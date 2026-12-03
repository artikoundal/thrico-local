import BlogPage from '../../views/BlogPage';
import { getAllSanityCategories, getAllSanityPosts } from '../../sanity/lib/queries';

export const revalidate = 10;

export default async function Page() {
  const posts = await getAllSanityPosts();
  const categories = await getAllSanityCategories(posts);

  return <BlogPage posts={posts} categories={categories} />;
}
