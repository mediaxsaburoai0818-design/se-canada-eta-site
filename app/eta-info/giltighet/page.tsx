import type { Metadata } from "next";
import CtaButton from "../../components/CtaButton";

export const metadata: Metadata = {
  title: "Giltighet for Canada eTA",
  description:
    "Information om giltighetstiden for Canada eTA. En eTA ar giltig i upp till 5 ar och tillater obegransat antal resor.",
};

export default function Giltighet() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Giltighet for Canada eTA</h1>

      <p className="text-lg text-gray-700 mb-6">
        En kanadensisk eTA ar giltig i upp till fem ar fran det datum den
        utfardades, eller tills ditt pass gar ut — beroende pa vilket som
        intraffar forst.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Giltighetstid</h2>
      <div className="bg-gray-50 p-6 rounded-lg mb-6">
        <table className="w-full text-left">
          <tbody>
            <tr className="border-b">
              <td className="py-3 font-medium">Maximal giltighetstid</td>
              <td className="py-3">5 ar</td>
            </tr>
            <tr className="border-b">
              <td className="py-3 font-medium">Max vistelse per besok</td>
              <td className="py-3">6 manader</td>
            </tr>
            <tr className="border-b">
              <td className="py-3 font-medium">Antal resor</td>
              <td className="py-3">Obegransat</td>
            </tr>
            <tr>
              <td className="py-3 font-medium">Lankad till</td>
              <td className="py-3">Ditt pass</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Nar upphoor en eTA att galla?
      </h2>
      <p className="text-gray-700 mb-4">Din eTA upphoor att galla nar:</p>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>Fem ar har gatt sedan utfardandet</li>
        <li>Ditt pass gar ut</li>
        <li>Du far ett nytt pass</li>
        <li>Din eTA annulleras av kanadensiska myndigheter</li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Nar behover du ansoka om en ny eTA?
      </h2>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>Nar din nuvarande eTA har gatt ut</li>
        <li>Nar du far ett nytt pass</li>
        <li>
          Nar ditt namn, kon eller medborgarskap andras
        </li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Vistelsebegransning
      </h2>
      <p className="text-gray-700 mb-6">
        Aven om en eTA ar giltig i upp till fem ar, ar varje enskild vistelse i
        Kanada begransad till hogst sex manader. Granspolisen vid ankomst
        bestammer den exakta langden pa din tilllatna vistelse.
      </p>

      <p className="text-gray-700 mb-8">
        Det ar viktigt att inte overstiga din tilllatna vistelsetid, da detta
        kan leda till att du nekas inresa vid framtida resor till Kanada.
      </p>

      <div className="text-center mt-12">
        <CtaButton />
      </div>
    </div>
  );
}
