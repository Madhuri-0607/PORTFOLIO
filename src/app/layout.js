import { Inter } from "next/font/google";
import "./globals.css";
import "../styles/animations.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Mothukuri Madhuri | AI/ML & Frontend",
  description: "AI/ML Enthusiast & Frontend Developer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
      </body>
    </html>
  );
}