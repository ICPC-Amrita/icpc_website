// // import localFont from "next/font/local";
// import { Montserrat } from "next/font/google"
// import "./globals.css";

// const montserrat = Montserrat({ 
//   subsets: ['latin'],
//   weight: ['400', '500', '600', '700'] // Adding common weights we'll need
// })

// export const metadata = {
//   title: "ICPC Amritapuri Regional 2024",
//   description: "Website for ICPC Amritapuri Regionals 2024",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <head>
//         <meta charset="UTF-8"/>
//         <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
//         <title>ICPC Asia Amritapuri Regional Contest</title>
//         <link rel="icon" href="/icon.png" sizes="any" />
//         <script dangerouslySetInnerHTML={{
//           __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
// new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
// j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
// 'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
// })(window,document,'script','dataLayer','GTM-MGVBWT6D');`
//         }} />
//       </head>
//       <body className={montserrat.className}>
//         <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MGVBWT6D"
// height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
//         {children}
//       </body>
//     </html>
//   );
// }
// import localFont from "next/font/local";
import localFont from "next/font/local";
import "./globals.css";
import { contestInfo } from "./_constants/contestInfo";

const spaceGrotesk = localFont({
  src: [
    { path: "../public/fonts/SpaceGrotesk-Medium.ttf", weight: "500", style: "normal" },
    { path: "../public/fonts/SpaceGrotesk-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = "https://amritaicpc.in";
const title = `ICPC Amritapuri Regional ${contestInfo.year} | ICPC India`;
const description = `Register for the ${contestInfo.regionalName} — ICPC's premier university programming contest in India. ${contestInfo.onsiteSlots} onsite slots across ${contestInfo.hostCities.join(", ")}. Open to student teams from across India.`;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | ICPC Amritapuri",
  },
  description,
  keywords: [
    "ICPC",
    "ICPC India",
    "ICPC Amritapuri",
    "ICPC Regional India",
    "ICPC Asia West",
    "competitive programming India",
    "ACM ICPC",
    "programming contest India",
    "Amrita ICPC",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "ICPC Amritapuri Regional",
    title,
    description,
    images: [
      {
        url: "/assets/hero/icpc.jpg",
        width: 1200,
        height: 630,
        alt: "ICPC Amritapuri Regional contest",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/hero/icpc.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Inter:wght@400;500;600&family=Montserrat:wght@400;500;600;700;800&display=swap"
        />
        {/* Google Tag Manager - GTM-MGVBWT6D */}
        <script dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MGVBWT6D');`
        }} />
        {/* End Google Tag Manager - GTM-MGVBWT6D */}

        {/* Google Tag Manager - GTM-NSVTMHRB */}
        <script dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-NSVTMHRB');`
        }} />
        {/* End Google Tag Manager - GTM-NSVTMHRB */}
      </head>
      <body
        className={`${spaceGrotesk.variable} overflow-x-hidden`}
        style={{ fontFamily: "'Montserrat', ui-sans-serif, system-ui, sans-serif" }}
      >
        {/* Google Tag Manager (noscript) - GTM-MGVBWT6D */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MGVBWT6D"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) - GTM-MGVBWT6D */}

        {/* Google Tag Manager (noscript) - GTM-NSVTMHRB */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NSVTMHRB"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) - GTM-NSVTMHRB */}
        {children}
      </body>
    </html>
  );
}
