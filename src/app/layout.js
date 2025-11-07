import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AnimationLogic from "../../components/AnimationLogic";

export const metadata = {
  title: "Jason Lai",
  description: "About Myself",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
