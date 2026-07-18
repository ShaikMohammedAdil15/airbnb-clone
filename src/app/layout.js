import "./globals.css";

export const metadata = {
  title: "Stillwater Treehouse - A Luxury Experience | Airbnb",
  description:
    "Nestled 30 feet up in a white oak canopy, the Stillwater Treehouse offers an unforgettable escape into nature without sacrificing luxury. Book your stay in Lakemont, Georgia.",
  keywords: "airbnb, treehouse, luxury, lakemont, georgia, vacation rental",
  openGraph: {
    title: "Stillwater Treehouse - A Luxury Experience",
    description:
      "Nestled 30 feet up in a white oak canopy, the Stillwater Treehouse offers an unforgettable escape into nature without sacrificing luxury.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
