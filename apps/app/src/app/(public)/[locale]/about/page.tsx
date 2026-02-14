import type { Metadata } from "next";
import { PUBLIC_PAGES_COMPONENTS } from "@/app-public-components";
import { getTranslations, getTranslationValue, getPageTranslations } from "@/lib/get-translations";
import { PROJECT_SETTINGS } from "@/settings";

export async function generateMetadata(): Promise<Metadata> {
  const translations = await getTranslations();
  const title = getTranslationValue(translations, "pages.about_us.title") || "About Us";
  const description = getTranslationValue(translations, "pages.about_us.description") || "";

  return {
    title: `${title} | ${PROJECT_SETTINGS.name}`,
    description,
  };
}

export default async function AboutPage() {
  const translations = await getTranslations();
  const title = getTranslationValue(translations, "pages.about_us.title") || "About Us";
  const pageTranslations = await getPageTranslations("about_us");

  return <PUBLIC_PAGES_COMPONENTS.about title={title} mission={pageTranslations.mission} values={pageTranslations.values} team={pageTranslations.team} legal={pageTranslations.legal} />;
}

