import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Webbplatskarta",
  description: "Fullstandig webbplatskarta for Canada eTA Online.",
};

const sitemapSections = [
  {
    title: "Huvudsidor",
    links: [{ href: "/", label: "Startsida" }],
  },
  {
    title: "eTA-information",
    links: [
      { href: "/eta-info/vad-ar-eta/", label: "Vad ar Canada eTA?" },
      { href: "/eta-info/ansokan/", label: "Hur ansoker man?" },
      { href: "/eta-info/avgifter/", label: "Avgifter" },
      { href: "/eta-info/giltighet/", label: "Giltighet" },
      {
        href: "/eta-info/kontrollera-status/",
        label: "Kontrollera status",
      },
      {
        href: "/eta-info/nodvandiga-dokument/",
        label: "Nodvandiga dokument",
      },
      {
        href: "/eta-info/officiell-kanada/",
        label: "Officiell kanadensisk webbplats",
      },
      { href: "/eta-info/transit/", label: "Transit genom Kanada" },
      {
        href: "/eta-info/svenska-i-kanada/",
        label: "Svenska i Kanada",
      },
    ],
  },
  {
    title: "Webbplatsinformation",
    links: [
      { href: "/om-oss/", label: "Om oss" },
      { href: "/kontakt/", label: "Kontakt" },
      { href: "/integritetspolicy/", label: "Integritetspolicy" },
      { href: "/anvandarvillkor/", label: "Anvandarvillkor" },
      { href: "/faq/", label: "Vanliga fragor (FAQ)" },
      { href: "/sitemap/", label: "Webbplatskarta" },
    ],
  },
];

export default function Sitemap() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Webbplatskarta</h1>

      <p className="text-lg text-gray-700 mb-10">
        Har hittar du en fullstandig oversikt over alla sidor pa Canada eTA
        Online.
      </p>

      <div className="space-y-10">
        {sitemapSections.map((section) => (
          <div key={section.title}>
            <h2 className="text-2xl font-bold mb-4 text-[#8B0000]">
              {section.title}
            </h2>
            <ul className="space-y-2">
              {section.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-700 hover:text-[#8B0000] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
