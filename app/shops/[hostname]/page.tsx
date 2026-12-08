import { notFound } from "next/navigation";

import { findStorefrontByHostname } from "@/entities/storefront";
import { StorefrontPage } from "@/views/storefront";

export default async function ShopRoute({
  params,
}: PageProps<"/shops/[hostname]">) {
  const { hostname } = await params;
  const storefront = findStorefrontByHostname(hostname);

  if (!storefront) {
    notFound();
  }

  return <StorefrontPage storefront={storefront} />;
}
