import type { Metadata } from "next";
import "./globals.css";
import { TeamFlowProvider } from "@/context/teamflow-context";

export const metadata: Metadata = {
  title: "TeamFlow — Calm Project & Task Management",
  description:
    "Soft SaaS Jira-inspired workspace built with Next.js App Router, TypeScript, and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-[#F4F5F8] text-[#111827] antialiased">
        <TeamFlowProvider>{children}</TeamFlowProvider>
      </body>
    </html>
  );
}
