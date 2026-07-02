import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kashvini-ai-portfolio.vercel.app"),
  title: {
    default: "Kashvini S | AI Engineer Portfolio",
    template: "%s | Kashvini S"
  },
  description:
    "Premium AI engineering portfolio for Kashvini S, an Artificial Intelligence and Data Science student building intelligent software with ML, data science, and full stack development.",
  keywords: [
    "Kashvini S",
    "AI Engineer",
    "Data Science",
    "Machine Learning",
    "React",
    "Python",
    "Portfolio"
  ],
  authors: [{ name: "Kashvini S" }],
  openGraph: {
    title: "Kashvini S | AI Engineer Portfolio",
    description:
      "AI & Data Science portfolio featuring intelligent software projects, ML work, certifications, GitHub activity, and contact details.",
    url: "https://kashvini-ai-portfolio.vercel.app",
    siteName: "Kashvini S Portfolio",
    images: [
      {
        url: "/assets/soft-blue-floral-bg.png",
        width: 1536,
        height: 864,
        alt: "Soft blue AI portfolio visual with delicate florals"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Kashvini S | AI Engineer Portfolio",
    description:
      "AI & Data Science portfolio featuring ML projects, GitHub activity, certifications, and recruiter-friendly case studies.",
    images: ["/assets/soft-blue-floral-bg.png"]
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
