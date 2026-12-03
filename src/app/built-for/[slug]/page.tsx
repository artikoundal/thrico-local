import BuiltForPage from '../../../views/BuiltForPage';
import { BUILT_FOR_SLUGS } from '../../../data/builtForData';

export function generateStaticParams() {
  return BUILT_FOR_SLUGS.map((slug) => ({ slug }));
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <BuiltForPage key={slug} slug={slug} />;
}
