import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NSU CEC Logistics & Operations",
  description:
    "The people behind the plan. Meet the NSU CEC Logistics & Operations team.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
