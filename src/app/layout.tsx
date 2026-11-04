import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "ReEarth — A New Way to Live",
  description: "Explore, design and simulate a sustainable futuristic city."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
