import { LandingHero } from "@/components/landing/landing-hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Principles } from "@/components/landing/principles";
import { Faq } from "@/components/landing/faq";
import { ClosingFooter } from "@/components/landing/closing-footer";

export default function Home() {
  return (
    <>
      <LandingHero />
      <HowItWorks />
      <Principles />
      <Faq />
      <ClosingFooter />
    </>
  );
}
