import { GoogleTagManager } from "@next/third-parties/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GoogleTagManager gtmId="GTM-52BBRS6N" />
      <Nav />
      <div className="flex-1 flex flex-col pt-20">
        {children}
      </div>
      <Footer />
    </>
  );
}
