import Hero from "@/components/Hero";
import BrandSlider from "@/components/Brands";
import OurStory from "@/components/OurStory";
import About from "@/components/About";
import SoftwareServicesBento from "@/components/SoftwareServicesBento";
import Services from "@/components/Services";
import Products from "@/components/Products";
import Process from "@/components/Process";
import Awards from "@/components/Awards";
import Testimonials from "@/components/Testimonials";
import Technology from "@/components/Technologies";
import Offering from "@/components/Offering";
import TrustedBySection from "@/components/TrustedBySection";
import ClientTestimonials from "@/components/ClientTestimonials";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import ViewportSection from "@/components/fx/ViewportSection";

export default function Home() {
  return (
    <>
      <Hero />
      <ViewportSection minHeight={480}><BrandSlider /></ViewportSection>
      <ViewportSection minHeight={740}><OurStory /></ViewportSection>
      <ViewportSection minHeight={780}><About /></ViewportSection>
      <ViewportSection minHeight={960}><SoftwareServicesBento /></ViewportSection>
      <ViewportSection minHeight={1040}><Services /></ViewportSection>
      <ViewportSection minHeight={780}><Products /></ViewportSection>
      <ViewportSection minHeight={720}><Process /></ViewportSection>
      <ViewportSection minHeight={760}><Awards /></ViewportSection>
      <ViewportSection minHeight={680}><Testimonials /></ViewportSection>
      <ViewportSection minHeight={580}><Technology /></ViewportSection>
      <ViewportSection minHeight={820}><Offering /></ViewportSection>
      <ViewportSection minHeight={660}>
        <TrustedBySection
          theme="blue"
          imageSrc="/whyBusinessTrustUs.webp"
          imageAlt="Panacea IT Services team collaborating in a modern office, building secure and scalable software"
          badgeScale={1.12}
          badgeVariant="glow"
          hiringHref="/careers"
          primaryCtaHref="/contact"
          secondaryCtaHref="/portfolio"
        />
      </ViewportSection>
      <ViewportSection minHeight={680}><ClientTestimonials /></ViewportSection>
      <ViewportSection minHeight={860}><Team /></ViewportSection>
      <ViewportSection minHeight={720}><Contact /></ViewportSection>
    </>
  );
}
