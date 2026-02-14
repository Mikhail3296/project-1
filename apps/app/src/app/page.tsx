import { Navbar00 } from "@/packages/components/blocks-marketing/navbar/navbar-00";
import { Hero00 } from "@/packages/components/blocks-marketing/hero/hero-00";
import FooterSection from "@/packages/components/blocks-marketing/footer/footer-00";
import { DocumentDirection } from "@/packages/components/misc/document-direction";
import { SiteLocaleProvider } from "@/contexts/LocaleContext";
import { PublicContentProvider } from "@/contexts/PublicContentContext";
import { getPageTranslations } from "@/lib/get-translations";
import { PROJECT_SETTINGS } from "@/settings";

export const dynamic = "force-dynamic";

export default async function RootHomePage() {
  const locale = PROJECT_SETTINGS.defaultLanguage;
  const [headerPage, footerPage, pageTranslations] = await Promise.all([
    getPageTranslations("header", locale),
    getPageTranslations("footer", locale),
    getPageTranslations("home", locale),
  ]);
  const header = (headerPage?.header as Record<string, unknown>) ?? null;
  const footer = (footerPage?.footer as Record<string, unknown>) ?? null;

  return (
    <SiteLocaleProvider locale={locale}>
      <PublicContentProvider header={header} footer={footer}>
        <DocumentDirection locale={locale}>
          <div className="flex min-h-screen flex-col">
            <Navbar00 />
            <main className="flex-1">
              <Hero00 hero={pageTranslations?.hero} />
            </main>
            <FooterSection />
          </div>
        </DocumentDirection>
      </PublicContentProvider>
    </SiteLocaleProvider>
  );
}
