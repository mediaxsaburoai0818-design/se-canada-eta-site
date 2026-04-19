import type { Metadata } from "next";
import CtaButton from "../../components/CtaButton";

export const metadata: Metadata = {
  title: "Avgifter for Canada eTA",
  description:
    "Information om avgifter for kanadensisk eTA. Ansokningsavgiften ar CAD $7 och betalas online med kredit- eller betalkort.",
};

export default function Avgifter() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Avgifter for Canada eTA</h1>

      <p className="text-lg text-gray-700 mb-6">
        Avgiften for att ansoka om en kanadensisk eTA ar CAD $7 (kanadensiska
        dollar), vilket motsvarar cirka 50 SEK beroende pa aktuell vaxelkurs.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Vad ingar i avgiften?</h2>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>Behandling av din eTA-ansokan</li>
        <li>Elektronisk lankning till ditt pass</li>
        <li>Giltighetstid pa upp till 5 ar</li>
        <li>Obegransat antal resor under giltighetstiden</li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">Betalningsmetoder</h2>
      <p className="text-gray-700 mb-4">
        Foljande betalningsmetoder accepteras:
      </p>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>Visa</li>
        <li>Mastercard</li>
        <li>American Express</li>
        <li>JCB</li>
        <li>UnionPay</li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Aterbetalningspolicy
      </h2>
      <p className="text-gray-700 mb-6">
        Ansokningsavgiften pa CAD $7 ar ej aterbetalningsbar, oavsett om din
        ansokan godkanns eller avvisas. Se darfor till att all information i din
        ansokan ar korrekt innan du skickar in den.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Kostnadsjamforelse</h2>
      <div className="bg-gray-50 p-6 rounded-lg mb-8">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-3 font-bold">Dokument</th>
              <th className="py-3 font-bold">Kostnad</th>
              <th className="py-3 font-bold">Giltighetstid</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="py-3">Canada eTA</td>
              <td className="py-3">CAD $7</td>
              <td className="py-3">5 ar</td>
            </tr>
            <tr className="border-b">
              <td className="py-3">USA ESTA</td>
              <td className="py-3">USD $21</td>
              <td className="py-3">2 ar</td>
            </tr>
            <tr>
              <td className="py-3">Australien ETA</td>
              <td className="py-3">AUD $20</td>
              <td className="py-3">1 ar</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-gray-700 mb-8">
        Canada eTA ar ett av de mest prisvarda elektroniska resetillstanden i
        varlden, bade nar det galler kostnad och giltighetstid.
      </p>

      <div className="text-center mt-12">
        <CtaButton />
      </div>
    </div>
  );
}
