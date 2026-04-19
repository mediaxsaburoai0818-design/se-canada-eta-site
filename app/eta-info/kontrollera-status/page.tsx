import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontrollera eTA-status",
  description:
    "Hur du kontrollerar statusen pa din kanadensiska eTA-ansokan. Lar dig vad de olika statusmeddelandena betyder.",
};

export default function KontrolleraStatus() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Kontrollera din eTA-status</h1>

      <p className="text-lg text-gray-700 mb-6">
        Efter att du har skickat in din eTA-ansokan kan du kontrollera statusen
        pa olika satt. De flesta ansokningar godkanns inom nagra minuter, men
        ibland kan det ta langre tid.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Hur kontrollerar du din status?
      </h2>
      <ol className="list-decimal pl-6 text-gray-700 space-y-3 mb-6">
        <li>
          <strong>E-postbekraftelse:</strong> Du far ett e-postmeddelande fran
          Immigration, Refugees and Citizenship Canada (IRCC) nar din ansokan
          har behandlats.
        </li>
        <li>
          <strong>Online:</strong> Besok IRCC:s officiella webbplats och logga
          in med din ansokningsreferens for att se din status.
        </li>
        <li>
          <strong>Kontakta IRCC:</strong> Om du inte har fatt svar inom 72
          timmar kan du kontakta IRCC direkt.
        </li>
      </ol>

      <h2 className="text-2xl font-bold mt-10 mb-4">Mojliga statusar</h2>

      <div className="space-y-4 mb-8">
        <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
          <h3 className="font-bold text-green-800">eTA Godkand</h3>
          <p className="text-gray-700 mt-1">
            Din ansokan har godkants. Din eTA ar lankad till ditt pass och du
            kan resa till Kanada. Du behover inte skriva ut nagot.
          </p>
        </div>
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
          <h3 className="font-bold text-yellow-800">Under behandling</h3>
          <p className="text-gray-700 mt-1">
            Din ansokan granskas. Du kan bli ombedd att skicka in ytterligare
            dokumentation. Kontrollera din e-post regelbundet.
          </p>
        </div>
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
          <h3 className="font-bold text-red-800">eTA Avslagen</h3>
          <p className="text-gray-700 mt-1">
            Din ansokan har avslagits. Du kan ansoka om ett besoksvisum istallet,
            eller kontakta IRCC for mer information om orsaken till avslaget.
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Vanliga orsaker till forseningar
      </h2>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>Felaktiga uppgifter i ansokan</li>
        <li>Passnumret stammer inte</li>
        <li>Tidigare inreseovertrfadelser</li>
        <li>Sakerhetskontroll kravs</li>
        <li>Medicinsk granskning behover goras</li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">Tips</h2>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>Kontrollera din skrappost-mapp for bekraftelsemail</li>
        <li>Se till att e-postadressen du angav ar korrekt</li>
        <li>Spara ditt ansokningsnummer for framtida referens</li>
        <li>Ansok i god tid fore din planerade resa</li>
      </ul>
    </div>
  );
}
