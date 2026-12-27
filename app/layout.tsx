import type { Metadata } from "next";
import "../src/index.css";

const siteUrl = "https://virgilioadjr.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Virgilio Delfin Jr. | WordPress Developer & Technical SEO Specialist",
    template: "%s | Virgilio Delfin Jr.",
  },
  description:
    "WordPress Developer and Technical SEO Specialist with 5+ years of experience in website development, maintenance, performance optimization, troubleshooting, and technical SEO.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Virgilio Delfin Jr. | WordPress Developer & Technical SEO Specialist",
    description:
      "Building, maintaining, and optimizing WordPress websites for performance, usability, and search visibility.",
    siteName: "Virgilio Delfin Jr. — Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Virgilio Delfin Jr. | WordPress Developer & Technical SEO Specialist",
    description:
      "WordPress development, technical SEO, website performance, and maintenance.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Virgilio Delfin Jr.",
  url: siteUrl,
  jobTitle: "WordPress Developer and Technical SEO Specialist",
  knowsAbout: [
    "WordPress Development",
    "Technical SEO",
    "Website Performance Optimization",
    "Core Web Vitals",
    "Website Maintenance",
    "HTML",
    "CSS",
    "JavaScript",
    "PHP",
  ],
  sameAs: ["https://github.com/virgilioadjr"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
