import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Svenska i Kanada",
  description:
    "Information om den svenska gemenskapen i Kanada. Cirka 300 000 svenskattlingar bor i Kanada med stark kulturell narvaro.",
};

export default function SvenskaIKanada() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Svenska i Kanada</h1>

      <p className="text-lg text-gray-700 mb-6">
        Kanada har en rik svensk historia och en betydande svensk gemenskap.
        Med cirka 300 000 svenskattlingar ar den svenska narvaron i Kanada
        bade historisk och samtida.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Historisk bakgrund
      </h2>
      <p className="text-gray-700 mb-6">
        Svensk invandring till Kanada borjade pa allvar under 1800-talets andra
        halft. Manga svenskar sokte sig till de kanadensiska prarieprovinserna
        — Alberta, Saskatchewan och Manitoba — dar de etablerade jordbrukssamhallen.
        Stader som Eriksdale i Manitoba och Scandia i Alberta grundades av
        svenska nybyggare.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Svenska gemenskapen idag
      </h2>
      <p className="text-gray-700 mb-6">
        Idag bor svenskattlingar i hela Kanada, med storst koncentration i
        storstadsomradena. Toronto, Vancouver och Edmonton har alla aktiva
        svenska foreningar och kulturella organisationer.
      </p>

      <div className="bg-gray-50 p-6 rounded-lg mb-8">
        <table className="w-full text-left">
          <tbody>
            <tr className="border-b">
              <td className="py-3 font-medium">Antal svenskattlingar</td>
              <td className="py-3">Cirka 300 000</td>
            </tr>
            <tr className="border-b">
              <td className="py-3 font-medium">Storsta gemenskaper</td>
              <td className="py-3">Toronto, Vancouver, Edmonton</td>
            </tr>
            <tr className="border-b">
              <td className="py-3 font-medium">Svenska foreningar</td>
              <td className="py-3">Flera i alla stora stader</td>
            </tr>
            <tr>
              <td className="py-3 font-medium">Invandringens topp</td>
              <td className="py-3">1880-1930</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Kulturellt utbyte
      </h2>
      <p className="text-gray-700 mb-6">
        Sverige och Kanada delar manga kulturella varden — natur, friluftsliv,
        social valfard och miljomedvetenhet. Manga svenska foretag har
        narvaro i Kanada, inklusive IKEA, Volvo, Ericsson och H&M.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Populara svenska destinationer i Kanada
      </h2>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>
          <strong>Toronto</strong> — Kanadas storsta stad med en livlig svensk
          gemenskap och flera nordiska restauranger
        </li>
        <li>
          <strong>Vancouver</strong> — Naturskont belagen stad med skandinavisk
          designpaverkan
        </li>
        <li>
          <strong>Montreal</strong> — Kulturhuvudstad med europeisk atmosfar
        </li>
        <li>
          <strong>Banff och de kanadensiska Klippiga bergen</strong> — Populart
          for skidakning och friluftsliv
        </li>
        <li>
          <strong>Niagara Falls</strong> — Ett av varldens mest beromda
          naturunder
        </li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Praktisk information for svenska resenarer
      </h2>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>Tidsskillnad: Sverige ar 6-9 timmar fore Kanada beroende pa zon</li>
        <li>Valuta: Kanadensisk dollar (CAD)</li>
        <li>Sprak: Engelska och franska (officiella)</li>
        <li>Klimat: Varierar stort beroende pa region</li>
        <li>Direktflyg: Stockholm till Toronto (cirka 8,5 timmar)</li>
      </ul>
    </div>
  );
}
