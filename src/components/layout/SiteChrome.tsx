"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import CustomCursor from "@/components/motion/CustomCursor";
import ScrollProgress from "@/components/motion/ScrollProgress";
import type { EnquiryContactDetailsData } from "@/lib/homepage-types";

export default function SiteChrome({
  children,
  contact,
}: {
  children: React.ReactNode;
  contact?: EnquiryContactDetailsData;
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <main className="flex-1 min-h-screen">{children}</main>;
  }

  return (
    <SmoothScroll>
      <CustomCursor />
      <ScrollProgress />
      <Header />
      <main className="flex-1 relative">{children}</main>
      <Footer contact={contact} />
    </SmoothScroll>
  );
}
