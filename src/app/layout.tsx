import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

// Runs before paint so a saved light theme doesn't flash dark first.
// Also restores the accessibility settings saved by AccessibilityMenu.
const themeScript = `try{var d=document.documentElement;if(localStorage.getItem("theme")==="light")d.classList.add("light");var a=JSON.parse(localStorage.getItem("a11y")||"{}");if(a.fontScale&&a.fontScale!==100)d.style.fontSize=a.fontScale+"%";var m={contrast:"a11y-contrast",links:"a11y-links",spacing:"a11y-spacing",readableFont:"a11y-font",noMotion:"a11y-motion"};for(var k in m)if(a[k])d.classList.add(m[k])}catch(e){}`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0E0E0C",
};

export const metadata: Metadata = {
  title: "M. Ridho Naufal Dwinanda Pakpahan | Web Developer & Cyber Security",
  description:
    "Personal portfolio of M. Ridho Naufal Dwinanda Pakpahan - Informatics Engineering graduate specializing in web development, cybersecurity, penetration testing, and cloud computing.",
  keywords: [
    "Web Developer",
    "Cyber Security",
    "Penetration Testing",
    "Security Research",
    "Cloud Computing",
    "Google Cloud Platform",
    "Database Management",
    "Data Processing",
    "Junior Web Developer",
    "Frontend Developer",
    "Fullstack Developer",
  ],
  authors: [
    {
      name: "M. Ridho Naufal Dwinanda Pakpahan",
    },
  ],
  openGraph: {
    title: "M. Ridho Naufal Dwinanda Pakpahan | Web Developer & Cyber Security",
    description:
      "Informatics Engineering graduate focused on web development, cybersecurity, cloud technologies, and building reliable digital solutions.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "M. Ridho Naufal Dwinanda Pakpahan",
    description:
      "Web Developer | Cyber Security Enthusiast | Data and AI Enthusiast | Security Researcher",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.variable} ${mono.variable} font-sans`}>
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-contrast"
        >
          Lewati ke konten utama
        </a>
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
