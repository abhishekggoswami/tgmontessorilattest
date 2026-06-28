import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About TG Montessori | Montessori Education Philosophy & Mission",
  description:
    "Learn about TG Montessori's mission to provide premium educational toys and Montessori materials. Discover our commitment to child development and authentic Montessori education methods.",
  keywords: [
    "Montessori education",
    "Montessori philosophy",
    "child development",
    "educational toys company",
    "Montessori method",
    "early childhood education",
    "learning through play",
  ],
  alternates: {
    canonical: "https://tgmontessori.com/about",
  },
  openGraph: {
    title: "About TG Montessori | Our Philosophy & Mission",
    description:
      "Discover our commitment to authentic Montessori education and child development.",
    url: "https://tgmontessori.com/about",
    type: "website",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
