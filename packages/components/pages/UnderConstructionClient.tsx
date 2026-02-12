"use client";

import { HeroHeader } from "@/components/blocks-marketing/header";
import FooterSection from "@/packages/components/blocks-marketing/footer/footer-00";
import { Container } from "@/components/misc/layout/сontainer";

interface UnderConstructionClientProps {
  title: string;
  description?: string;
}

export function UnderConstructionClient({ title, description }: UnderConstructionClientProps) {
  return (
    <div className="flex-1">
      <HeroHeader />
      <section className="pt-24 py-16 md:py-32">
        <Container>
          <h1 className="text-4xl md:text-5xl font-medium mb-8">{title}</h1>
          {description && (
            <p className="text-lg text-muted-foreground mb-8">{description}</p>
          )}
          <div className="prose prose-lg max-w-none">
            <p>Content coming soon...</p>
          </div>
        </Container>
      </section>
      <FooterSection />
    </div>
  );
}
