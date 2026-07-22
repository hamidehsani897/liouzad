import { getProduct } from "@liouzad-web/api/product";
import ClientPage from "./client-page";
import { getGroupedProducts } from "@liouzad-web/api/menu";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function Page({ params }: PageProps) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const product = await getProduct(decodedSlug);
  const drinks = await getGroupedProducts();
  return <ClientPage product={product} drinks={drinks["نوشیدنی"]} />;
}

export default Page;
