import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell Velto Studios what you are building. Eight questions, about a minute, and a reply within one working day.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
