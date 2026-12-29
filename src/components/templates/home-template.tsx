import { AskSection } from "@/components/organisms/ask-section";
import { ClosingSection } from "@/components/organisms/closing-section";
import { HandoffSection } from "@/components/organisms/handoff-section";
import { Hero } from "@/components/organisms/hero";
import { IdeaForm } from "@/components/organisms/idea-form";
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
      <main className="overflow-x-clip">
        <Hero
          {...messages.hero}
          header={<SiteHeader {...messages.header} siteName={site.name} unavailable={site.unavailable} />}
          form={<IdeaForm {...messages.ideaForm} />}
        />
        <AskSection {...messages.ask} />
        <StepsSection {...messages.steps} />
        <HandoffSection {...messages.handoff} />
        <ClosingSection {...messages.closing} />
      </main>
      <SiteFooter {...messages.footer} unavailable={site.unavailable} />
    </>
  );
}
