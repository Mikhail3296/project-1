import React from "react";
import { type Post } from "./packages/types/post";
import { Navbar00 } from "./packages/components/blocks-marketing/navbar/navbar-00";
import { Hero00, type HeroContent } from "./packages/components/blocks-marketing/hero/hero-00";
import FooterSection from "./packages/components/blocks-marketing/footer/footer-00";
import { AdsClient } from "./packages/components/pages/AdsClient";
import { AffiliateProgramClient } from "./packages/components/pages/AffiliateProgramClient";
import { AppointmentClient } from "./packages/components/pages/AppointmentClient";
import { BlogClient } from "./packages/components/pages/BlogClient";
import { CartClient } from "./packages/components/pages/CartClient";
import { CatalogClient } from "./packages/components/pages/CatalogClient";
import { CertificatesClient } from "./packages/components/pages/CertificatesClient";
import { CheckoutClient } from "./packages/components/pages/CheckoutClient";
import { ComingSoonClient } from "./packages/components/pages/ComingSoonClient";
import { CompareClient } from "./packages/components/pages/CompareClient";
import { ContactClient } from "./packages/components/pages/ContactClient";
import { CSRClient } from "./packages/components/pages/CSRClient";
import { EmailConfirmationClient } from "./packages/components/pages/EmailConfirmationClient";
import { EventsClient } from "./packages/components/pages/EventsClient";
import { FAQClient } from "./packages/components/pages/FAQClient";
import { FranchiseClient } from "./packages/components/pages/FranchiseClient";
import { GalleryClient } from "./packages/components/pages/GalleryClient";
import { HistoryClient } from "./packages/components/pages/HistoryClient";
import { InvestorsClient } from "./packages/components/pages/InvestorsClient";
import { JobsClient } from "./packages/components/pages/JobsClient";
import { KnowledgeBaseClient } from "./packages/components/pages/KnowledgeBaseClient";
import { LegalClient } from "./packages/components/pages/LegalClient";
import { LocationsClient } from "./packages/components/pages/LocationsClient";
import { LoyaltyProgramClient } from "./packages/components/pages/LoyaltyProgramClient";
import { NewsClient } from "./packages/components/pages/NewsClient";
import { ObjectsClient } from "./packages/components/pages/ObjectsClient";
import { PasswordRecoveryClient } from "./packages/components/pages/PasswordRecoveryClient";
import { PressClient } from "./packages/components/pages/PressClient";
import { PricesClient } from "./packages/components/pages/PricesClient";
import { ProjectsClient } from "./packages/components/pages/ProjectsClient";
import { PromotionsClient } from "./packages/components/pages/PromotionsClient";
import { SearchClient } from "./packages/components/pages/SearchClient";
import { ServicesClient } from "./packages/components/pages/ServicesClient";
import { SignInClient } from "./packages/components/pages/SignInClient";
import { SignUpClient } from "./packages/components/pages/SignUpClient";
import { SitemapClient } from "./packages/components/pages/SitemapClient";
import { SystemStatusClient } from "./packages/components/pages/SystemStatusClient";
import { TeamClient } from "./packages/components/pages/TeamClient";
import { TendersClient } from "./packages/components/pages/TendersClient";
import { TestimonialsClient } from "./packages/components/pages/TestimonialsClient";
import { ThankYouClient } from "./packages/components/pages/ThankYouClient";
import { UnderConstructionClient } from "./packages/components/pages/UnderConstructionClient";
import { UnsubscribeClient } from "./packages/components/pages/UnsubscribeClient";
import { VendorsClient } from "./packages/components/pages/VendorsClient";
import { VideoClient } from "./packages/components/pages/VideoClient";
import { WholesaleClient } from "./packages/components/pages/WholesaleClient";
import { WishlistClient } from "./packages/components/pages/WishlistClient";
import {NotFoundClient} from "./packages/components/pages/NotFoundClient";
import FAQ01 from "./packages/components/blocks-marketing/faq/faq-01";

export type PublicPageComponent = ((props?: Record<string, unknown>) => React.JSX.Element) | null | undefined;
export type PubliPagesComponent = Record<string, PublicPageComponent>;

function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar00 />
      <div className="flex-1">{children}</div>
      <FooterSection />
    </div>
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
      <Hero00 hero={(props as { hero?: HeroContent })?.hero} />
      <FAQ01 />
    </SiteLayout>
  ),
  ads: (props) => <SiteLayout><AdsClient {...(props as { title: string; description: string })} /></SiteLayout>,
  "affiliate-program": (props) => <SiteLayout><AffiliateProgramClient {...(props as { title: string; description: string })} /></SiteLayout>,
  appointment: (props) => <SiteLayout><AppointmentClient {...(props as { title: string; description: string })} /></SiteLayout>,
  blog: (props) => <SiteLayout><BlogClient {...(props as { title: string; description?: string; blogPosts: Post[] })} /></SiteLayout>,
  cart: (props) => <SiteLayout><CartClient {...(props as { title: string; description: string })} /></SiteLayout>,
  catalog: (props) => <SiteLayout><CatalogClient {...(props as { title: string; description: string })} /></SiteLayout>,
  certificates: (props) => <SiteLayout><CertificatesClient {...(props as { title: string; description: string })} /></SiteLayout>,
  checkout: (props) => <SiteLayout><CheckoutClient {...(props as { title: string; description: string })} /></SiteLayout>,
  "coming-soon": (props) => <SiteLayout><ComingSoonClient {...(props as { title: string; description: string })} /></SiteLayout>,
  compare: (props) => <SiteLayout><CompareClient {...(props as { title: string; description: string })} /></SiteLayout>,
  contact: (props) => <SiteLayout><ContactClient {...(props as { title: string; description: string })} /></SiteLayout>,
  csr: (props) => <SiteLayout><CSRClient {...(props as { title: string; description: string })} /></SiteLayout>,
  "email-confirmation": (props) => <SiteLayout><EmailConfirmationClient {...(props as { title: string; description: string })} /></SiteLayout>,
  events: (props) => <SiteLayout><EventsClient {...(props as { title: string; description: string })} /></SiteLayout>,
  faq: (props) => <SiteLayout><FAQClient {...(props as { title: string; faq: { question: string; answer: string }[] })} /></SiteLayout>,
  franchise: (props) => <SiteLayout><FranchiseClient {...(props as { title: string; description: string })} /></SiteLayout>,
  gallery: (props) => <SiteLayout><GalleryClient {...(props as { title: string; description: string })} /></SiteLayout>,
  history: (props) => <SiteLayout><HistoryClient {...(props as { title: string; description: string })} /></SiteLayout>,
  investors: (props) => <SiteLayout><InvestorsClient {...(props as { title: string; description: string })} /></SiteLayout>,
  jobs: (props) => <SiteLayout><JobsClient {...(props as { title: string; description: string })} /></SiteLayout>,
  "knowledge-base": (props) => <SiteLayout><KnowledgeBaseClient {...(props as { title: string; description: string })} /></SiteLayout>,
  legal: (props) => <SiteLayout><LegalClient {...(props as { title: string; description: string })} /></SiteLayout>,
  locations: (props) => <SiteLayout><LocationsClient {...(props as { title: string; description: string })} /></SiteLayout>,
  "loyalty-program": (props) => <SiteLayout><LoyaltyProgramClient {...(props as { title: string; description: string })} /></SiteLayout>,
  news: (props) => <SiteLayout><NewsClient {...(props as { title: string; description: string })} /></SiteLayout>,
  objects: (props) => <SiteLayout><ObjectsClient {...(props as { title: string; description: string })} /></SiteLayout>,
  "password-recovery": (props) => <SiteLayout><PasswordRecoveryClient {...(props as { title: string; description: string })} /></SiteLayout>,
  press: (props) => <SiteLayout><PressClient {...(props as { title: string; description: string })} /></SiteLayout>,
  prices: (props) => <SiteLayout><PricesClient {...(props as { title: string; description: string })} /></SiteLayout>,
  projects: (props) => <SiteLayout><ProjectsClient {...(props as { title: string; description: string })} /></SiteLayout>,
  promotions: (props) => <SiteLayout><PromotionsClient {...(props as { title: string; description: string })} /></SiteLayout>,
  search: (props) => <SiteLayout><SearchClient {...(props as { title: string; description: string })} /></SiteLayout>,
  services: (props) => <SiteLayout><ServicesClient {...(props as { title: string; description: string })} /></SiteLayout>,
  "sign-in": (props) => <SiteLayout><SignInClient {...(props as { title: string; description: string })} /></SiteLayout>,
  "sign-up": (props) => <SiteLayout><SignUpClient {...(props as { title: string; description: string })} /></SiteLayout>,
  sitemap: (props) => <SiteLayout><SitemapClient {...(props as { title: string; description: string })} /></SiteLayout>,
  "system-status": (props) => <SiteLayout><SystemStatusClient {...(props as { title: string; description: string })} /></SiteLayout>,
  team: (props) => <SiteLayout><TeamClient {...(props as { title: string; description: string })} /></SiteLayout>,
  tenders: (props) => <SiteLayout><TendersClient {...(props as { title: string; description: string })} /></SiteLayout>,
  testimonials: (props) => <SiteLayout><TestimonialsClient {...(props as { title: string; description: string })} /></SiteLayout>,
  "thank-you": (props) => <SiteLayout><ThankYouClient {...(props as { title: string; description: string })} /></SiteLayout>,
  "under-construction": (props) => <SiteLayout><UnderConstructionClient {...(props as { title: string; description: string })} /></SiteLayout>,
  unsubscribe: (props) => <SiteLayout><UnsubscribeClient {...(props as { title: string; description: string })} /></SiteLayout>,
  vendors: (props) => <SiteLayout><VendorsClient {...(props as { title: string; description: string })} /></SiteLayout>,
  video: (props) => <SiteLayout><VideoClient {...(props as { title: string; description: string })} /></SiteLayout>,
  wholesale: (props) => <SiteLayout><WholesaleClient {...(props as { title: string; description: string })} /></SiteLayout>,
  wishlist: (props) => <SiteLayout><WishlistClient {...(props as { title: string; description: string })} /></SiteLayout>,
  '404': (props) => <SiteLayout><NotFoundClient {...(props as Record<string, unknown>)} /></SiteLayout>,
};
