import type { ReactNode } from "react";
import "@stackglow/css/styles.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="sg-app sg-theme-default">{children}</body>
    </html>
  );
}

