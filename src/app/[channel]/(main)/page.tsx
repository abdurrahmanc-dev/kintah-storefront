import { ProductListByCollectionDocument } from "@/gql/graphql";
import { executeGraphQL } from "@/lib/graphql";
import { ProductList } from "@/ui/components/ProductList";

import { SaveUid } from "@/ui/components/SaveUid";

export const metadata = {
	title: "ACME Storefront, powered by Saleor & Next.js",
	description:
		"Storefront Next.js Example for building performant e-commerce experiences with Saleor - the composable, headless commerce platform for global brands.",
};

export default async function Page({
	params,
	searchParams,
}: {
	params: Promise<{ channel: string }>;
	searchParams: Promise<{ uid?: string }>;
}) {
	const resolvedParams = await params;
	const resolvedSearchParams = await searchParams;

	const data = await executeGraphQL(ProductListByCollectionDocument, {
		variables: {
			slug: "featured-products",
			channel: resolvedParams.channel,
		},
		revalidate: 60,
	});
	if (!data.collection?.products) return null;
	const products = data.collection.products.edges.map(({ node }) => node);

	return (
		<>
			{/* Save UID on client */}
			<SaveUid uid={resolvedSearchParams.uid} />
			<section className="mx-auto max-w-7xl p-8 pb-16">
				<h2 className="sr-only">Product list</h2>
				<ProductList products={products} />
			</section>
		</>
	);
}
