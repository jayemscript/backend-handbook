import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "backend-handbook", template: "%s · backend-handbook" },
  description: "A practical, beginner-friendly reference for backend engineering.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
