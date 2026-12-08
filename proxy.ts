import { NextResponse, type NextRequest } from "next/server";

import { findStorefrontByHostname } from "@/entities/storefront";
import { resolveSummerlieHost } from "@/shared/lib/host";

export function proxy(request: NextRequest) {
  // Keep the server's original origin so loopback IPs stay internal rewrites.
  const destination = new URL(request.url);
  const host = resolveSummerlieHost(
    request.headers.get("host"),
    process.env.NODE_ENV === "development",
  );

  // The initial public pages all live at `/` on their respective hosts.
  if (!host || destination.pathname !== "/") {
    return new NextResponse("Not Found", { status: 404 });
  }

  if (host.kind === "marketing") {
    return NextResponse.next();
  }

  // The demo registry is in memory. Reject unregistered hosts before rendering.
  if (host.kind === "storefront" && !findStorefrontByHostname(host.hostname)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  destination.pathname = host.kind === "dashboard"
    ? "/dashboard"
    : `/shops/${host.hostname}`;

  return NextResponse.rewrite(destination);
}

export const config = {
  matcher: "/((?!_next/).*)",
};
