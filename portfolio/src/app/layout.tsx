import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "Bhargav Adsupalli | Cloud Engineer Portfolio",
  description:
    "Modern portfolio for Bhargav Adsupalli, a Cloud Engineer focused on Oracle Fusion Cloud ERP, AWS, Terraform, OIC, Python, and resilient enterprise integrations.",
  keywords: [
    "Bhargav Adsupalli",
    "Cloud Engineer",
    "Oracle Fusion Cloud ERP",
    "Oracle Integration Cloud",
    "AWS",
    "Terraform",
    "Python",
    "Portfolio",
  ],
  openGraph: {
    title: "Bhargav Adsupalli | Cloud Engineer Portfolio",
    description:
      "Cloud engineering portfolio highlighting measurable reliability, ERP integration expertise, and recruiter-friendly project outcomes.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhargav Adsupalli | Cloud Engineer Portfolio",
    description:
      "Portfolio featuring cloud engineering, Oracle ERP expertise, and measurable delivery impact.",
  },
};

const themeScript = `
  (() => {
    const saved = localStorage.getItem("theme");
    const theme = saved === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body>
        {/* Set the preferred theme before hydration to avoid a flash on load. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
