import { GoogleTagManager } from "@next/third-parties/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CtaTracker from "@/components/CtaTracker";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GoogleTagManager gtmId="GTM-52BBRS6N" />
      <CtaTracker />
      <Nav />
      <div className="flex-1 flex flex-col pt-20">
        {children}
      </div>
      <Footer />
    </>
  );
}
