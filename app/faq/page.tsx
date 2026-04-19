import type { Metadata } from "next";
import CtaButton from "../components/CtaButton";

export const metadata: Metadata = {
  title: "Vanliga fragor (FAQ)",
  description:
    "Vanliga fragor och svar om Canada eTA for svenska medborgare. Allt du behover veta om elektroniskt resetillstand till Kanada.",
};

const faqs = [
  {
    q: "Vad ar en Canada eTA?",
    a: "eTA (Electronic Travel Authorization) ar ett elektroniskt resetillstand som kravs for viseringsfria utlandska medborgare som reser till Kanada med flyg. Det ar elektroniskt lankat till ditt pass.",
  },
  {
    q: "Behover svenska medborgare en eTA for att resa till Kanada?",
    a: "Ja, svenska medborgare behover en eTA for att flyga till eller transita genom Kanada. Kravet infordes den 15 mars 2016.",
  },
  {
    q: "Hur mycket kostar en eTA?",
    a: "Ansokningsavgiften ar CAD $7 (cirka 50 SEK). Avgiften betalas online med kredit- eller betalkort och ar ej aterbetalningsbar.",
  },
  {
    q: "Hur lang tid tar det att fa en eTA?",
    a: "De flesta ansokningar behandlas och godkanns inom nagra minuter. I vissa fall kan det ta upp till 72 timmar eller langre om ytterligare granskning kravs.",
  },
  {
    q: "Hur lange ar en eTA giltig?",
    a: "En eTA ar giltig i upp till fem ar fran utfardandedatum, eller tills ditt pass gar ut — beroende pa vilket som intraffar forst.",
  },
  {
    q: "Hur mange ganger kan jag resa till Kanada med en eTA?",
    a: "Du kan resa till Kanada obegransat antal ganger under eTAns giltighetstid. Varje besok kan vara i upp till sex manader.",
  },
  {
    q: "Behover jag en eTA om jag bara transitar genom Kanada?",
    a: "Ja, du behover en eTA aven om du bara mellanlandar pa en kanadensisk flygplats och inte planerar att lamna flygplatsen.",
  },
  {
    q: "Vilka dokument behover jag for att ansoka om en eTA?",
    a: "Du behover ett giltigt svenskt pass, en giltig e-postadress och ett kredit- eller betalkort for betalning av avgiften pa CAD $7.",
  },
  {
    q: "Behover jag en eTA om jag reser till Kanada med bil fran USA?",
    a: "Nej, eTA kravs endast for flygresor. Om du anreser via land- eller sjovag fran USA behover du ingen eTA.",
  },
  {
    q: "Vad hander om min eTA-ansokan avvisas?",
    a: "Om din ansokan avvisas kan du istallet ansoka om ett kanadensiskt besoksvisum. Avgiften pa CAD $7 aterbetalas inte vid avslag.",
  },
  {
    q: "Kan jag ansoka om en eTA for mina barn?",
    a: "Ja, varje resenar, inklusive barn och spadbarn, behover en egen eTA. En foralder eller vardnadshavare kan fylla i ansokan for barnets rakning.",
  },
  {
    q: "Behover jag skriva ut min eTA?",
    a: "Nej, din eTA ar elektroniskt lankad till ditt pass. Du behover inte skriva ut nagot dokument. Se bara till att resa med samma pass som du anvande i ansokan.",
  },
  {
    q: "Vad gor jag om jag far ett nytt pass?",
    a: "Om du far ett nytt pass maste du ansoka om en ny eTA, eftersom eTAn ar lankad till ditt gamla passnummer.",
  },
  {
    q: "Ar Canada eTA Online en del av den kanadensiska regeringen?",
    a: "Nej, denna webbplats ar en oberoende informationsresurs och ar inte ansluten till den kanadensiska regeringen. For officiella ansokningar, besok den kanadensiska regeringens webbplats.",
  },
  {
    q: "Kan jag arbeta i Kanada med en eTA?",
    a: "En eTA ger dig ratt att besoka Kanada for turism, affarsmoten eller transit. For att arbeta i Kanada behover du vanligtvis ett arbetstillstand.",
  },
];

export default function FAQ() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Vanliga fragor (FAQ)</h1>

      <p className="text-lg text-gray-700 mb-10">
        Har har vi samlat de vanligaste fragorna om Canada eTA for svenska
        medborgare. Klicka pa en fraga for att se svaret.
      </p>

      <div className="space-y-4 mb-12">
        {faqs.map((faq, i) => (
          <details
            key={i}
            className="bg-gray-50 rounded-lg group"
          >
            <summary className="p-6 cursor-pointer font-medium text-lg list-none flex justify-between items-center">
              <span>{faq.q}</span>
              <span className="text-[#8B0000] text-2xl ml-4 group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <div className="px-6 pb-6 text-gray-700">{faq.a}</div>
          </details>
        ))}
      </div>

      <div className="text-center">
        <CtaButton />
      </div>
    </div>
  );
}
