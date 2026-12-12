import { HeroSection } from "@/components/ui/hero-section";
import { HowItWorks } from "@/components/ui/how-it-works";
import { Features } from "@/components/ui/features-10";
import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee";
import { FeaturesSectionWithHoverEffects } from "@/components/ui/feature-section-with-hover-effects";
import { Pricing } from "@/components/ui/single-pricing-card-1";
import FAQs from "@/components/ui/faq";
import IntegrationsSection from "@/components/ui/integrations-component";
import Footer from "@/components/ui/footer";

const testimonials = [
  {
    author: {
      name: "Fatima Rahman",
      handle: "@fatimastore",
      avatar: "/images/avatars/1.png"
    },
    text: "I bill at the counter and sell online with the same stock. No more updating two places.",
    href: ""
  },
  {
    author: {
      name: "Karim Ahmed",
      handle: "@karimelectronics",
      avatar: "/images/avatars/2.png"
    },
    text: "Setup was easy and my staff learned it in a day. Sales, stock and accounts are all in one place now.",
    href: ""
  },
  {
    author: {
      name: "Jindi Rahaman",
      handle: "@jidni_ee0",
      avatar: "/images/avatars/3.png"
    },
    text: "I added all my products once. They show in my shop and on my website. Stock updates on its own.",
  },
  {
    author: {
      name: "Rakib Hassan",
      handle: "@rakibfurniture",
      avatar: "/images/avatars/4.png"
    },
    text: "I can see sales, dues and profit from home. That is the best part for me.",
  },
];

export default function Home() {
  return (
    <>
      <HeroSection />
      <HowItWorks />
      <Features />
      <FeaturesSectionWithHoverEffects />
      <TestimonialsSection
        title="Shops Like Yours Use Cometra"
        testimonials={testimonials}
      />
      <Pricing />
      <FAQs />
      <IntegrationsSection />
      <Footer />
    </>
  );
}