import type { Metadata } from "next";
import CtaButton from "../../components/CtaButton";

export const metadata: Metadata = {
  title: "Vad ar Canada eTA?",
  description:
    "Lar dig allt om Kanadas elektroniska resetillstand (eTA) - vem som behover det, hur det fungerar och varfor det kravs for flygresor till Kanada.",
};

export default function VadArEta() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Vad ar Canada eTA?</h1>

      <p className="text-lg text-gray-700 mb-6">
        eTA star for Electronic Travel Authorization (elektroniskt
        resetillstand). Det ar ett obligatoriskt resedokument for medborgare i
        viseringsfria lander som reser till Kanada med flyg.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Varfor behover svenska medborgare en eTA?
      </h2>
      <p className="text-gray-700 mb-6">
        Sedan den 15 mars 2016 maste alla viseringsfria resenarer, inklusive
        svenska medborgare, ha en giltig eTA for att flyga till eller transita
        genom Kanada. eTA-systemet infordes for att forbattra granssakerheten
        och underlatta inreseprocessen.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Hur fungerar eTA?</h2>
      <p className="text-gray-700 mb-6">
        En eTA ar elektroniskt lankad till ditt pass. Nar du checkar in for ditt
        flyg till Kanada kontrollerar flygbolaget automatiskt att du har en
        giltig eTA. Vid ankomst till Kanada kontrollerar granspolisen ditt pass
        och bekraftar din eTA-status.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Vem behover en eTA?</h2>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>
          Medborgare i viseringsfria lander (inklusive Sverige) som flyger till
          Kanada
        </li>
        <li>Resenarer som transitar genom en kanadensisk flygplats</li>
        <li>
          Lagligt bosatta i USA med annan nationalitet som flyger till Kanada
        </li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Vem behover INTE en eTA?
      </h2>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>Kanadensiska medborgare (inklusive dubbelmedborgare)</li>
        <li>Amerikanska medborgare</li>
        <li>
          Resenarer med ett giltigt kanadensiskt visum
        </li>
        <li>
          Resenarer som anreser med bil, buss, tag eller bat fran USA
        </li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">Grundlaggande fakta</h2>
      <div className="bg-gray-50 p-6 rounded-lg mb-8">
        <table className="w-full text-left">
          <tbody>
            <tr className="border-b">
              <td className="py-3 font-medium">Kostnad</td>
              <td className="py-3">CAD $7</td>
            </tr>
            <tr className="border-b">
              <td className="py-3 font-medium">Giltighetstid</td>
              <td className="py-3">Upp till 5 ar</td>
            </tr>
            <tr className="border-b">
              <td className="py-3 font-medium">Handlaggningstid</td>
              <td className="py-3">Vanligtvis nagra minuter</td>
            </tr>
            <tr className="border-b">
              <td className="py-3 font-medium">Max vistelse per besok</td>
              <td className="py-3">6 manader</td>
            </tr>
            <tr>
              <td className="py-3 font-medium">Antal resor</td>
              <td className="py-3">Obegransat under giltighetstiden</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="text-center mt-12">
        <CtaButton />
      </div>
    </div>
  );
}
