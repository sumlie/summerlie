export type Storefront = {
  name: string;
  description: string;
  theme: {
    background: string;
    foreground: string;
    surface: string;
  };
  catalog: readonly {
    id: string;
    name: string;
    description: string;
  }[];
};
