import { Inter } from "next/font/google";
import "./globals.css";
import Layout from "@/components/Layout/Layout"; // Import the new Layout component

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "The Game Forge",
  description: "A community for game developers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Layout>
          {children}
        </Layout>
      </body>
    </html>
  );
}