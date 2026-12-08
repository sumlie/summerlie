import type { Storefront } from "@/entities/storefront";

export function StorefrontPage({ storefront }: { storefront: Storefront }) {
  const { name, description, theme, catalog } = storefront;

  return (
    <main
      className="min-h-dvh px-5 py-12 sm:px-8 sm:py-20"
      style={{ backgroundColor: theme.background, color: theme.foreground }}
    >
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">{name}</h1>
        <p className="mt-4 text-lg">{description}</p>
        <h2 className="mt-12 text-2xl font-semibold">Каталог</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {catalog.map((item) => (
            <li className="rounded-2xl p-5" key={item.id} style={{ backgroundColor: theme.surface }}>
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="mt-2">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
