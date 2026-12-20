import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dict";
import { isValidLocale } from "@/lib/i18n";
import { PUBLISHER } from "@/lib/publisher";

const updated = "2026-12-20";

export async function generateMetadata(
  { params }: PageProps<"/[locale]/privacy">
): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const { privacy, site } = await getDictionary(locale);
  const { title, description } = privacy;
  const canonical = `/${locale}/privacy`;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { ko: "/ko/privacy", en: "/en/privacy" },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      locale,
      siteName: site.name,
      type: "website",
    },
    twitter: { card: "summary", title, description },
  };
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const { privacy: t } = await getDictionary(locale);
  const other = locale === "ko" ? "en" : "ko";

  return (
    <article className="prose dark:prose-invert mx-auto max-w-3xl">
      <h1>{t.title}</h1>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span>{t.updated} <time dateTime={updated}>{updated}</time></span>
        <Link href={`/${other}/privacy`} hrefLang={other} lang={other}>
          {other === "en" ? "English" : "한국어"}
        </Link>
      </div>
      <p>{t.scope}</p>
      <a href="https://wp-blog.platformholder.site/privacy/" hrefLang="ko">
        {t.careerPolicy}
      </a>

      <h2>{t.accessHeading}</h2>
      <p>{t.access}</p>
      <p>{t.providers}</p>
      <ul>
        <li><a href="https://vercel.com/legal/privacy-notice">{t.vercel}</a></li>
        <li><a href="https://www.jsdelivr.com/terms/privacy-policy">{t.cdn}</a></li>
      </ul>

      <h2>{t.settingsHeading}</h2>
      <p>{t.search}</p>
      <p>{t.theme}</p>

      <h2>{t.adsHeading}</h2>
      <p>{t.ads}</p>
      <p>{t.choices}</p>
      <ul>
        <li>
          <a href={`https://policies.google.com/technologies/partner-sites?hl=${locale}`}>
            {t.googleData}
          </a>
        </li>
        <li><a href={`https://myadcenter.google.com/?hl=${locale}`}>{t.adCenter}</a></li>
        <li>
          <a href={`https://developers.google.com/third-party-ads/googleads-vendors?hl=${locale}`}>
            {t.vendors}
          </a>
        </li>
        <li><a href="https://optout.aboutads.info/">{t.optOut}</a></li>
      </ul>

      <h2>{t.contactHeading}</h2>
      <p>{t.contact}</p>
      <a href={`mailto:${PUBLISHER.email}`}>{PUBLISHER.email}</a>
      <p>{t.external}</p>
    </article>
  );
}
