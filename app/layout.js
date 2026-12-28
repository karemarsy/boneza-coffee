import './globals.css';

export const metadata = {
  title: { default: 'Boneza Coffee — Red Bourbon from Lake Kivu', template: '%s — Boneza Coffee' },
  description: 'Single-origin Red Bourbon Arabica from Boneza, on the shores of Lake Kivu. Grown, washed and roasted by the Kubwimana family.',
  icons: { icon: '/images/logo-color.png' }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Hedvig+Letters+Serif:opsz@12..24&family=Manrope:wght@400;500;600;700;800&family=DM+Sans:wght@500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
