import { AskSection } from "@/components/organisms/ask-section";
import { ClosingSection } from "@/components/organisms/closing-section";
import { HandoffSection } from "@/components/organisms/handoff-section";
import { Hero } from "@/components/organisms/hero";
import { IdeaForm } from "@/components/organisms/idea-form";
import { OutlineSection } from "@/components/organisms/outline-section";
import { PricingSection } from "@/components/organisms/pricing-section";
import { ScrolledNavbar } from "@/components/organisms/scrolled-navbar";
import { SiteFooter } from "@/components/organisms/site-footer";
import { SiteHeader } from "@/components/organisms/site-header";
import { StepsSection } from "@/components/organisms/steps-section";
import type { Messages } from "@/messages/en";

export function HomeTemplate({ messages }: { messages: Messages }) {
  const { site } = messages;

  return (
    <>
      <ScrolledNavbar {...messages.header} siteName={site.name} unavailable={site.unavailable} />
      <SiteHeader {...messages.header} siteName={site.name} unavailable={site.unavailable} />
      <main className="relative overflow-x-clip">
        <Hero {...messages.hero} form={<IdeaForm {...messages.ideaForm} />} />
        <AskSection {...messages.ask} />
        <StepsSection {...messages.steps} />
        <OutlineSection {...messages.outline} />
        <HandoffSection {...messages.handoff} />
        <PricingSection {...messages.pricing} unavailable={site.unavailable} />
        <ClosingSection {...messages.closing} />
      </main>
      <SiteFooter {...messages.footer} unavailable={site.unavailable} />
    </>
  );
}
