import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: {
    default: "MAK Consultants | Best Study Abroad Consultants in Pakistan | UK & USA Visa Experts",
    template: "%s | MAK Consultants - Study Abroad Experts Pakistan",
  },
  description:
    "MAK Consultants is Pakistan's leading study abroad consultancy based in Mardan. Expert guidance for UK university admission, USA student visa, Canada PR, Australia study visa, scholarships, IELTS preparation, and career counselling. 250+ partner universities, 98% visa success rate, 1000+ students placed since 2020. Free consultation available.",
  keywords: [
    "study abroad consultants Pakistan",
    "best education consultants Mardan",
    "study abroad consultants Mardan",
    "student visa consultancy Pakistan",
    "UK university admission from Pakistan",
    "USA student visa consultants",
    "Canada student visa Pakistan",
    "Australia study abroad Pakistan",
    "scholarship guidance Pakistan",
    "IELTS preparation Mardan",
    "PTE preparation Pakistan",
    "MAK Consultants",
    "MAAK Consultants Mardan",
    "overseas education consultants Pakistan",
    "study in UK from Pakistan",
    "study in USA from Pakistan",
    "higher education consultants KPK",
    "visa consultants Mardan Pakistan",
    "free eligibility assessment study abroad",
    "university admission guidance Pakistan",
    "career counselling study abroad",
    "student visa success rate Pakistan",
    "best consultancy for UK visa",
    "best consultancy for USA visa",
    "Germany tuition free university Pakistan",
    "Turkey scholarship Pakistani students",
    "study in Ireland from Pakistan",
    "post study work visa guidance",
  ],
  openGraph: {
    title: "MAK Consultants | Best Study Abroad Consultants in Pakistan",
    description: "Pakistan's #1 study abroad consultancy with 98% visa success rate. Expert guidance for UK, USA, Canada, Australia university admissions and scholarships. 1000+ students placed. Free consultation.",
    type: "website",
    locale: "en_US",
    siteName: "MAK Consultants",
    url: "https://www.maakconsultants.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "MAK Consultants | Study Abroad Experts Pakistan",
    description: "Expert guidance for UK, USA, Canada, Australia university admissions. 98% visa success rate. Free consultation available.",
  },
  alternates: {
    canonical: "https://www.maakconsultants.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/logo1.png",
    shortcut: "/logo1.png",
    apple: "/logo1.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              name: "MAK Consultants",
              alternateName: "MAAK Consultants",
              url: "https://www.maakconsultants.com",
              logo: "https://www.maakconsultants.com/logo1.png",
              description: "Pakistan's leading study abroad consultancy offering expert guidance for UK, USA, Canada, Australia university admissions, student visa processing, scholarships, and career counselling since 2020.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Near PRC Chowk, Opposite DPO Office, Mardan Trade Centre",
                addressLocality: "Mardan",
                addressRegion: "KPK",
                addressCountry: "PK",
              },
              telephone: "+923138111170",
              email: "info@maakconsultants.com",
              sameAs: [
                "https://www.facebook.com/share/1aoj3AWrGs/?mibextid=wwXIfr",
                "https://www.instagram.com/mak.__consultancy_mardan_kpk?igsh=eTR0b3Bkb3J4a3No",
                "https://www.tiktok.com/@makconsultancymardan",
              ],
              areaServed: {
                "@type": "Country",
                name: "Pakistan",
              },
              serviceType: [
                "Study Abroad Consultancy",
                "Student Visa Processing",
                "University Admission Guidance",
                "Scholarship Guidance",
                "IELTS Preparation",
                "Career Counselling",
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "500",
                bestRating: "5",
              },
            }),
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
