import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Montessori Educational Toys & Learning Materials | TG Montessori Shop",
  description:
    "Browse our complete collection of premium Montessori educational toys, sensorial materials, and learning equipment. Handcrafted wooden toys for ages 3-7. Buy online across India.",
  keywords: [
    "buy Montessori toys online",
    "educational toys shop",
    "wooden learning materials",
    "sensorial materials",
    "Montessori equipment",
    "playschool toys",
    "learning materials for children",
  ],
  alternates: {
    canonical: "https://tgmontessori.com/products",
  },
  openGraph: {
    title: "Shop Montessori Educational Toys | TG Montessori",
    description:
      "Premium handcrafted Montessori toys and sensorial materials for early childhood development.",
    url: "https://tgmontessori.com/products",
    type: "website",
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
