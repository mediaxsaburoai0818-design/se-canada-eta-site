import type { Metadata } from "next";
import CtaButton from "../../components/CtaButton";

export const metadata: Metadata = {
  title: "Transit genom Kanada — behöver du Canada eTA 2026?",
  description:
    "Krävs Canada eTA vid flygtransit genom Kanada? Regler för byten och situationer som kräver auktorisering.",
};

export default function Transit() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Transit genom Kanada</h1>

      <p className="text-lg text-gray-700 mb-6">
        Om du mellanlandar pa en kanadensisk flygplats pa vag till ett annat
        land behover du som svensk medborgare en giltig eTA, aven om du inte
        planerar att lamna flygplatsen.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Behover jag en eTA for transit?
      </h2>
      <p className="text-gray-700 mb-6">
        Ja, svenska medborgare behover en eTA for att transita genom Kanada
        med flyg. Detta galler aven om du inte lamnar flygplatsens transitzon
        och inte har for avsikt att besoka Kanada.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Vanliga transitscenarier
      </h2>
      <div className="space-y-4 mb-8">
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold mb-2">
            Stockholm till USA via Kanada
          </h3>
          <p className="text-gray-700">
            Om du flyger fran Stockholm till en destination i USA med
            mellanlandning i exempelvis Toronto eller Montreal, behover du en
            kanadensisk eTA. Du behover ocksa ett amerikanskt ESTA.
          </p>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold mb-2">
            Europa till Asien via Kanada
          </h3>
          <p className="text-gray-700">
            Flygningar fran Europa till Asien som gar via Vancouver kraver
            ocksa en eTA for transitresenarer.
          </p>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold mb-2">
            Karibienflyg via Kanada
          </h3>
          <p className="text-gray-700">
            Manga charterresor till Karibien gar via kanadensiska flygplatser.
            Kontrollera din resratt och se till att du har en giltig eTA.
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        China Transit Program
      </h2>
      <p className="text-gray-700 mb-6">
        Kanada erbjuder ett sarskilt transitprogram for medborgare i vissa
        lander. Svenska medborgare behover dock alltid en eTA, oavsett
        transitprogrammets regler.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Tips for transitresenarer
      </h2>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-8">
        <li>Ansok om din eTA i god tid fore avresa</li>
        <li>
          Kontrollera om du behover ytterligare resetillstand for din slutdestination
        </li>
        <li>Ha ditt pass och resehandlingar lattillgangliga</li>
        <li>
          Planera for tillrackligt med tid mellan flygningar (minst 2-3 timmar)
        </li>
        <li>
          Var medveten om att du kan behova ga igenom tullen aven vid transit
        </li>
      </ul>

      <div className="text-center mt-12">
        <CtaButton />
      </div>
    </div>
  );
}
