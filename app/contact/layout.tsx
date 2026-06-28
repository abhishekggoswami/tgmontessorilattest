import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact TG Montessori | Educational Toys Support & Inquiries",
  description:
    "Get in touch with TG Montessori. Contact us for Montessori educational toys, playschool equipment inquiries, bulk orders, and customer support across India.",
  keywords: [
    "contact Montessori shop",
    "educational toys support",
    "customer service",
    "Montessori equipment inquiry",
    "bulk Montessori orders",
    "playschool supplier contact",
  ],
  alternates: {
    canonical: "https://tgmontessori.com/contact",
  },
  openGraph: {
    title: "Contact TG Montessori",
    description:
      "Reach out for Montessori educational toys and playschool equipment inquiries.",
    url: "https://tgmontessori.com/contact",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
