import Booking from "@/components/Booking";
import Gallery from "@/components/Gallery";
import Guides from "@/components/Guides";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Passage from "@/components/Passage";
import Preloader from "@/components/Preloader";
import RouteRail from "@/components/RouteRail";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import SmoothScroll from "@/components/SmoothScroll";

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Preloader />
      <SiteNav />

      <main id="main" className="flex-1">
        <Hero />
        <Manifesto />
        <RouteRail />
        <Passage />
        <Guides />
        <Gallery />
        <Booking />
      </main>

      <SiteFooter />
    </>
  );
}
