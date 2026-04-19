import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontakta Canada eTA Online for fragor om elektroniskt resetillstand till Kanada.",
};

export default function Kontakt() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Kontakt</h1>

      <p className="text-lg text-gray-700 mb-6">
        Har du fragor om det kanadensiska eTA-systemet eller om informationen
        pa denna webbplats? Har nedan hittar du satt att kontakta oss samt
        relevanta myndigheter.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Kontakta oss</h2>
      <div className="bg-gray-50 p-6 rounded-lg mb-8">
        <p className="text-gray-700 mb-4">
          For fragor om innehallet pa denna webbplats kan du kontakta oss via
          e-post:
        </p>
        <p className="text-gray-700">
          E-post: info@canada-eta-online.se
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Officiella kontaktuppgifter
      </h2>
      <p className="text-gray-700 mb-4">
        For fragor om din eTA-ansokan eller inresekrav till Kanada, kontakta
        de kanadensiska myndigheterna direkt:
      </p>

      <div className="space-y-6 mb-8">
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold mb-2 text-[#8B0000]">
            Immigration, Refugees and Citizenship Canada (IRCC)
          </h3>
          <ul className="text-gray-700 space-y-1">
            <li>Telefon fran Kanada: 1-888-242-2100</li>
            <li>Telefon fran utlandet: 1-613-944-4000</li>
            <li>Webbplats: www.canada.ca</li>
          </ul>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold mb-2 text-[#8B0000]">
            Kanadas ambassad i Stockholm
          </h3>
          <ul className="text-gray-700 space-y-1">
            <li>Adress: Klarabergsgatan 23, 111 21 Stockholm</li>
            <li>Telefon: +46 8 453 30 00</li>
          </ul>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold mb-2 text-[#8B0000]">
            Sveriges ambassad i Ottawa
          </h3>
          <ul className="text-gray-700 space-y-1">
            <li>Adress: 377 Dalhousie Street, Ottawa, ON K1N 9N8</li>
            <li>Telefon: +1 613 244 8200</li>
          </ul>
        </div>
      </div>

      <div className="bg-[#8B0000]/5 border-l-4 border-[#8B0000] p-6 rounded-r-lg">
        <h3 className="font-bold text-[#8B0000] mb-2">Observera</h3>
        <p className="text-gray-700">
          Denna webbplats ar en oberoende informationskalla och kan inte
          hjalpa till med enskilda eTA-ansokningar eller immigrationsfragor.
          For sadana arenden, kontakta IRCC direkt.
        </p>
      </div>
    </div>
  );
}
