import type { Metadata } from "next";
import CtaButton from "../../components/CtaButton";

export const metadata: Metadata = {
  title: "Hur ansoker man om Canada eTA?",
  description:
    "Steg-for-steg-guide for att ansoka om elektroniskt resetillstand (eTA) till Kanada. Enkel onlineprocess som tar nagra minuter.",
};

export default function Ansokan() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Hur ansoker man om Canada eTA?</h1>

      <p className="text-lg text-gray-700 mb-6">
        Att ansoka om en kanadensisk eTA ar en enkel onlineprocess. Folj stegen
        nedan for att slutfora din ansokan.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Steg 1: Forbered dina dokument
      </h2>
      <p className="text-gray-700 mb-4">Innan du borjar behover du:</p>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>Ett giltigt svenskt pass</li>
        <li>En giltig e-postadress</li>
        <li>Ett kredit- eller betalkort for betalning (CAD $7)</li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Steg 2: Fyll i ansokningsformuloret
      </h2>
      <p className="text-gray-700 mb-4">
        Ansokningsformuloret kraver foljande information:
      </p>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>Personuppgifter (namn, fodelsedatum, nationalitet)</li>
        <li>Passuppgifter (passnummer, utfardandedatum, utgangsdatum)</li>
        <li>Reseinformation (syfte, planerat ankomstdatum)</li>
        <li>Kontaktuppgifter (e-post, adress)</li>
        <li>Bakgrundsfragor om halsa och sakerhet</li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">Steg 3: Betala avgiften</h2>
      <p className="text-gray-700 mb-6">
        Ansokningsavgiften ar CAD $7 (cirka 50 SEK). Betalning sker med kredit-
        eller betalkort. Avgiften ar ej aterbetalningsbar, oavsett om ansokan
        godkanns eller avvisas.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Steg 4: Invanta godkannande
      </h2>
      <p className="text-gray-700 mb-6">
        De flesta ansokningar behandlas och godkanns inom nagra minuter. Du far
        en bekraftelsemail nar din eTA har godkants. I vissa fall kan det ta
        nagra dagar om ytterligare dokumentation eller granskning kravs.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Steg 5: Resa till Kanada
      </h2>
      <p className="text-gray-700 mb-6">
        Din eTA ar automatiskt lankad till ditt pass. Du behover inte skriva ut
        nagot dokument. Se bara till att resa med samma pass som du anvande i
        din eTA-ansokan.
      </p>

      <div className="bg-[#8B0000]/5 border-l-4 border-[#8B0000] p-6 rounded-r-lg mt-8 mb-8">
        <h3 className="font-bold text-[#8B0000] mb-2">Viktigt att komma ihag</h3>
        <ul className="text-gray-700 space-y-2">
          <li>
            Ansok om din eTA innan du bokar ditt flyg till Kanada.
          </li>
          <li>
            Kontrollera att alla uppgifter i ansokan stammer overens med ditt
            pass.
          </li>
          <li>
            Om du far ett nytt pass maste du ansoka om en ny eTA.
          </li>
        </ul>
      </div>

      <div className="text-center mt-12">
        <CtaButton />
      </div>
    </div>
  );
}
