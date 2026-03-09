import { BenefitsSection } from "@/components/benefits";
import { Featurings } from "@/components/features";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/navbar";
import { PricingSection } from "@/components/pricing";
import { Container } from "@/components/ui/Container";

export default function Home() {
  return (
    <div className="bg-background flex h-full flex-col items-center justify-center">
      <Container>
        <Navbar></Navbar>
        <Hero></Hero>
        <Featurings></Featurings>
        <BenefitsSection></BenefitsSection>
        <PricingSection></PricingSection>
        <Footer></Footer>
      </Container>
    </div>
  );
}
