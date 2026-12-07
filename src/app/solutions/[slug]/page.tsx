import SolutionDetailPage from '../../../views/SolutionDetailPage';
import { SOLUTION_DETAIL_SLUGS } from '../../../data/solutionsData';

export function generateStaticParams() {
  return SOLUTION_DETAIL_SLUGS.map((slug) => ({ slug }));
}
//nxnzcn//
export default async function Page({ params }) {
  const { slug } = await params;
  return <SolutionDetailPage key={slug} slug={slug} />;
}
