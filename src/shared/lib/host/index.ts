type SummerlieHost =
  | { kind: "marketing" }
  | { kind: "dashboard" }
  | { kind: "storefront"; hostname: string };

const platformDomain = "summerlie.space";
const storefrontPattern = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.summerlie\.space$/;

export function resolveSummerlieHost(
  host: string | null,
  allowLocalAliases: boolean,
): SummerlieHost | undefined {
  const requestHostname = host?.toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
  const hostname = allowLocalAliases
    ? requestHostname?.replace(/(^|\.)localhost$/, `$1${platformDomain}`)
    : requestHostname;

  if (hostname === platformDomain) {
    return { kind: "marketing" };
  }

  if (hostname === `app.${platformDomain}`) {
    return { kind: "dashboard" };
  }

  if (hostname && storefrontPattern.test(hostname)) {
    return { kind: "storefront", hostname };
  }
}
