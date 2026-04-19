import type { Metadata } from "next";
import CtaButton from "../../components/CtaButton";

export const metadata: Metadata = {
  title: "Nodvandiga dokument for Canada eTA",
  description:
    "Lista over alla dokument som kravs for att ansoka om kanadensisk eTA. Pass, e-post och betalningsmetod.",
};

export default function NodvandigaDokument() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">
        Nodvandiga dokument for Canada eTA
      </h1>

      <p className="text-lg text-gray-700 mb-6">
        For att ansoka om en kanadensisk eTA behover du forbereda ett antal
        dokument och uppgifter. Har ar en fullstandig lista over vad som kravs.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Obligatoriska dokument</h2>

      <div className="space-y-6 mb-8">
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-3 text-[#8B0000]">
            1. Giltigt pass
          </h3>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Passet maste vara giltigt under hela din vistelse i Kanada</li>
            <li>
              Din eTA lankas till ditt passnummer — kontrollera att du anger
              ratt nummer
            </li>
            <li>Om du far ett nytt pass behover du ansoka om en ny eTA</li>
          </ul>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-3 text-[#8B0000]">
            2. E-postadress
          </h3>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>En giltig e-postadress dar du kan ta emot bekraftelse</li>
            <li>
              Kontrollera att du har tillgang till e-postadressen under
              ansokningsprocessen
            </li>
            <li>IRCC skickar alla meddelanden till denna adress</li>
          </ul>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-3 text-[#8B0000]">
            3. Kredit- eller betalkort
          </h3>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>For att betala ansokningsavgiften pa CAD $7</li>
            <li>Visa, Mastercard, American Express, JCB eller UnionPay</li>
            <li>Kortet maste vara giltigt vid betalningstillfallet</li>
          </ul>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Information som kravs i ansokan
      </h2>
      <div className="bg-gray-50 p-6 rounded-lg mb-8">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-3 font-bold">Kategori</th>
              <th className="py-3 font-bold">Uppgifter</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="py-3 font-medium">Personuppgifter</td>
              <td className="py-3">
                Fullstandigt namn, fodelsedatum, fodelseland, nationalitet, kon
              </td>
            </tr>
            <tr className="border-b">
              <td className="py-3 font-medium">Passuppgifter</td>
              <td className="py-3">
                Passnummer, utfardandeland, utfardandedatum, utgangsdatum
              </td>
            </tr>
            <tr className="border-b">
              <td className="py-3 font-medium">Reseinformation</td>
              <td className="py-3">
                Resans syfte, planerat datum, flygbolag (om kant)
              </td>
            </tr>
            <tr className="border-b">
              <td className="py-3 font-medium">Kontaktuppgifter</td>
              <td className="py-3">E-postadress, hemadress</td>
            </tr>
            <tr>
              <td className="py-3 font-medium">Bakgrundsfragor</td>
              <td className="py-3">
                Halsotillstand, brottslighet, tidigare avvisningar
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-[#8B0000]/5 border-l-4 border-[#8B0000] p-6 rounded-r-lg mb-8">
        <h3 className="font-bold text-[#8B0000] mb-2">Tips</h3>
        <p className="text-gray-700">
          Ha ditt pass framfor dig nar du fyller i ansokan. Alla uppgifter
          maste stamma exakt overens med informationen i ditt pass. Fel i
          passnumret kan leda till att du nekas ombordstigning.
        </p>
      </div>

      <div className="text-center mt-12">
        <CtaButton />
      </div>
    </div>
  );
}
