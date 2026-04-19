import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Om oss",
  description:
    "Om Canada eTA Online - vi tillhandahaller information om elektroniskt resetillstand till Kanada for svenska medborgare.",
};

export default function OmOss() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Om oss</h1>

      <p className="text-lg text-gray-700 mb-6">
        Canada eTA Online ar en informationswebbplats som hjalper svenska
        medborgare att forsta kraven och processen for att erhalla ett
        elektroniskt resetillstand (eTA) till Kanada.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Vart syfte</h2>
      <p className="text-gray-700 mb-6">
        Vi syftar till att tillhandahalla tydlig, korrekt och uppdaterad
        information pa svenska om det kanadensiska eTA-systemet. Vart mal ar
        att gora det sa enkelt som mojligt for svenska resenarer att forsta
        vad som kravs for att resa till Kanada.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Vad vi erbjuder</h2>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>Detaljerad information om eTA-kraven pa svenska</li>
        <li>Steg-for-steg-guider for ansokningsprocessen</li>
        <li>Uppdaterad information om avgifter och giltighetstid</li>
        <li>Tips och rad for svenska resenarer till Kanada</li>
        <li>Information om transitresor genom Kanada</li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">Viktig information</h2>
      <div className="bg-gray-50 p-6 rounded-lg mb-6">
        <p className="text-gray-700">
          Denna webbplats ar en oberoende informationskalla och ar inte
          ansluten till eller godkand av den kanadensiska regeringen eller
          Immigration, Refugees and Citizenship Canada (IRCC). For officiell
          information och for att skicka in din eTA-ansokan, besok den
          kanadensiska regeringens officiella webbplats.
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Noggrannhet och uppdateringar
      </h2>
      <p className="text-gray-700 mb-6">
        Vi stravar efter att halla all information pa denna webbplats korrekt
        och uppdaterad. Regler och krav kan dock andras. Vi rekommenderar
        alltid att du verifierar informationen med officiella kanadensiska
        kallor innan du reser.
      </p>
    </div>
  );
}
