import type { Metadata } from "next";
import { Writing } from "@/components/Writing";

export const metadata: Metadata = {
  title: "writing | Rares Cotoi",
  description: "thoughts, notes & reflections.",
};

export default function WritingPage() {
  return (
    <div className="h-screen w-full">
      <Writing />
    </div>
  );
}
