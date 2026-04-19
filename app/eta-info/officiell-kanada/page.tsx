import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Officiell kanadensisk webbplats",
  description:
    "Lankar och information om den officiella kanadensiska regeringens webbplats for eTA-ansokan och immigrationstjanster.",
};

export default function OfficiellKanada() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">
        Officiell kanadensisk webbplats
      </h1>

      <p className="text-lg text-gray-700 mb-6">
        Den kanadensiska regeringen tillhandahaller en officiell webbplats for
        eTA-ansokningar och all immigration-relaterad information. Har ar de
        viktigaste officiella resurserna.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Officiella resurser
      </h2>

      <div className="space-y-6 mb-8">
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-2 text-[#8B0000]">
            Immigration, Refugees and Citizenship Canada (IRCC)
          </h3>
          <p className="text-gray-700 mb-2">
            Den huvudsakliga myndigheten for alla immigrations- och
            resetillstandsfragor i Kanada.
          </p>
          <p className="text-gray-600">
            Webbplats: www.canada.ca/en/immigration-refugees-citizenship.html
          </p>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-2 text-[#8B0000]">
            eTA-ansokningssidan
          </h3>
          <p className="text-gray-700 mb-2">
            Den officiella sidan for att ansoka om eTA direkt hos den
            kanadensiska regeringen.
          </p>
          <p className="text-gray-600">
            Webbplats: www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta.html
          </p>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-2 text-[#8B0000]">
            Kanadas ambassad i Stockholm
          </h3>
          <p className="text-gray-700 mb-2">
            Kanadas officiella representation i Sverige for konsulara fragor.
          </p>
          <p className="text-gray-600">
            Adress: Klarabergsgatan 23, 111 21 Stockholm
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Varning for bedragerier
      </h2>
      <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg mb-8">
        <p className="text-gray-700 mb-3">
          Det finns manga inofficiella webbplatser som tar ut hogre avgifter for
          eTA-ansokningar. Den officiella avgiften fran den kanadensiska
          regeringen ar CAD $7.
        </p>
        <p className="text-gray-700">
          Var forsiktig med webbplatser som:
        </p>
        <ul className="list-disc pl-6 text-gray-700 space-y-1 mt-2">
          <li>Tar ut avgifter som ar betydligt hogre an CAD $7</li>
          <li>Utger sig for att vara den officiella kanadensiska regeringen</li>
          <li>Lovar snabbare handlaggning mot extra betalning</li>
          <li>Kraver att du delar kanslig information via e-post</li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Kontakta kanadensiska myndigheter
      </h2>
      <p className="text-gray-700 mb-4">
        Om du har fragor om din eTA-ansokan eller behover hjalp kan du kontakta
        IRCC:s callcenter:
      </p>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>Fran Kanada: 1-888-242-2100</li>
        <li>Fran utlandet: 1-613-944-4000</li>
        <li>Oppettider: Mandag till fredag</li>
      </ul>
    </div>
  );
}
