import type { Metadata, Viewport } from "next";
import { geistSans, manrope } from "@/app/fonts";
import { ToastProvider } from "@/components/ui/Toast/Toast";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Applyst",
  description: "Track every job application to its next step.",
};

// The page shrinks when the on-screen keyboard opens, so a modal's buttons stay above it.
export const viewport: Viewport = {
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
