import React from "react";
import { Navbar00 } from "./packages/components/blocks-marketing/navbar/navbar-00";
import { Hero00, type HeroContent } from "./packages/components/blocks-marketing/hero/hero-00";
import FooterSection from "./packages/components/blocks-marketing/footer/footer-00";
import { About00, type About00Props } from "./packages/components/blocks-marketing/about/about-00";
import { Blog00 } from "./packages/components/blocks-marketing/blog/blog-00";
import { ScrollToTopFloating, ChatFloating } from "./packages/components/blocks-marketing/footer/footer-floating-actions";

export type PublicPageComponent = ((props?: Record<string, unknown>) => React.JSX.Element) | null | undefined;
export type PubliPagesComponent = Record<string, PublicPageComponent>;

function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <Navbar00 />
      <div className="flex-1 min-w-0">{children}</div>
      <FooterSection />
      <ScrollToTopFloating />
      <ChatFloating />
    </div>
  );
}

function PageWithTitle({ title, description }: { title?: string; description?: string }) {
  return (
    <section className="container py-12">
      {title ? <h1 className="text-2xl font-semibold">{title}</h1> : null}
      {description ? <p className="mt-2 text-muted-foreground">{description}</p> : null}
    </section>
  );
}

export const PUBLIC_PAGES_COMPONENTS: PubliPagesComponent = {
  home: (props) => (
    <SiteLayout>
      <Hero00 hero={(props as { hero?: HeroContent })?.hero} />
    </SiteLayout>
  ),
  about: (props) => (
    <SiteLayout>
      <About00 {...(props as About00Props)} />
    </SiteLayout>
  ),
  ads: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  "affiliate-program": (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  appointment: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  blog: (props) => (
    <SiteLayout>
      <Blog00
        title={(props as { title?: string })?.title}
        blogPosts={(props as { blogPosts?: Array<{ slug: string; title: string; description?: string; date?: string; author?: string; media?: string }> })?.blogPosts}
        basePath={(props as { basePath?: string })?.basePath}
      />
    </SiteLayout>
  ),
  cart: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  catalog: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  certificates: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  checkout: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  "coming-soon": (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  compare: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  contact: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  csr: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  "email-confirmation": (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  events: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  faq: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  franchise: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  gallery: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  history: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  investors: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  jobs: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  "knowledge-base": (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  legal: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  locations: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  "loyalty-program": (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  news: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  objects: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  "password-recovery": (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  press: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  prices: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  projects: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  promotions: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  search: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  services: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  "sign-in": (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  "sign-up": (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  sitemap: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  "system-status": (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  team: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  tenders: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  testimonials: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  "thank-you": (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  "under-construction": (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  unsubscribe: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  vendors: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  video: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  wholesale: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  wishlist: (props) => (
    <SiteLayout>
      <PageWithTitle title={(props as { title?: string })?.title} description={(props as { description?: string })?.description} />
    </SiteLayout>
  ),
  "404": () => (
    <SiteLayout>
      <section className="container flex min-h-[50vh] flex-col items-center justify-center py-12">
        <h1 className="text-2xl font-semibold">404</h1>
        <p className="mt-2 text-muted-foreground">Page not found</p>
      </section>
    </SiteLayout>
  ),
};
