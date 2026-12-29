import type { Metadata, Viewport } from "next";
import { AppShell } from "@/components/AppShell";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Arman Mukadam | Project Manager Portfolio",
    template: "%s | Arman Mukadam",
  },
  description:
    "Project Manager specializing in cross-functional delivery, Agile execution, release governance, and stakeholder alignment.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Arman PM",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbfbfd",
};

const themeInitScript = `
(function(){
  try {
    var saved = localStorage.getItem('pm_theme');
    document.documentElement.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const drawerWrapperAttrs = {
    "vaul-drawer-wrapper": "",
    "data-vaul-drawer-wrapper": "",
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <div
            {...drawerWrapperAttrs}
            className="min-h-screen"
            style={{ backgroundColor: "var(--bg-page)" }}
          >
            <AppShell>{children}</AppShell>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
