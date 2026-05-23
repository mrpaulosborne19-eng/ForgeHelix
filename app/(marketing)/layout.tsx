import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { MobileCTA } from "@/components/MobileCTA";
import { BookingDialog } from "@/components/BookingDialog";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Nav />
      <main>{children}</main>
      <Footer />
      <MobileCTA />
      <BookingDialog />
    </>
  );
}
