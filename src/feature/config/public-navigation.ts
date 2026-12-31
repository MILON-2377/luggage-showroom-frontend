export type PublicNavigationKey =
  | "home"
  | "products"
  | "categories"
  | "manufacturing"
  | "oemOdm"
  | "faq"
  | "aboutUs"
  | "reviews"
  | "inquiry"
  | "contact";

export interface NavigationItem {
  key: PublicNavigationKey;
  label: string;
  href: string;
}

export const publicNavigation: NavigationItem[] = [
  {
    key: "home",
    label: "Home",
    href: "/",
  },
  {
    key: "products",
    label: "Products",
    href: "/products",
  },
  {
    key: "categories",
    label: "Categories",
    href: "/categories",
  },
  {
    key: "manufacturing",
    label: "Manufacturing",
    href: "/manufacturing",
  },
  {
    key: "oemOdm",
    label: "OEM / ODM",
    href: "/oem-odm",
  },
  {
    key: "faq",
    label: "FAQ",
    href: "/faq",
  },
  {
    key: "aboutUs",
    label: "About Us",
    href: "/about-us",
  },
  {
    key: "reviews",
    label: "Reviews",
    href: "/reviews",
  },
  {
    key: "inquiry",
    label: "Inquiry",
    href: "/inquiry",
  },
  {
    key: "contact",
    label: "Contact Us",
    href: "/contact-us",
  },
];

export function resolvePublicNavigationLabel(
  item: NavigationItem,
  links?: Record<string, string | undefined>,
): string {
  return links?.[item.key] ?? item.label;
}