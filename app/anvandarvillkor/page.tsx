import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Anvandarvillkor",
  description:
    "Anvandarvillkor for Canada eTA Online. Villkor for anvandning av webbplatsen.",
};

export default function Anvandarvillkor() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Anvandarvillkor</h1>
      <p className="text-sm text-gray-500 mb-8">
        Senast uppdaterad: april 2026
      </p>

      <p className="text-gray-700 mb-6">
        Genom att anvanda Canada eTA Online godkanner du dessa
        anvandarvillkor. Las dem noggrant innan du anvander webbplatsen.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        1. Om webbplatsen
      </h2>
      <p className="text-gray-700 mb-6">
        Canada eTA Online ar en oberoende informationswebbplats. Vi ar inte
        anslutna till, stodda av eller pa nagot satt officiellt forbundna med
        den kanadensiska regeringen eller Immigration, Refugees and Citizenship
        Canada (IRCC).
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        2. Informationens noggrannhet
      </h2>
      <p className="text-gray-700 mb-6">
        Vi stravar efter att tillhandahalla korrekt och aktuell information,
        men vi garanterar inte att all information pa webbplatsen ar fullstandig,
        korrekt eller aktuell. Regler och krav for eTA kan andras av den
        kanadensiska regeringen nar som helst.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        3. Anvandning av webbplatsen
      </h2>
      <p className="text-gray-700 mb-4">Du far inte:</p>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>Anvanda webbplatsen for olagliga andamal</li>
        <li>Forsoka fa obehorig atkomst till webbplatsens system</li>
        <li>Kopiera eller aterpublicera innehall utan tillstand</li>
        <li>Anvanda webbplatsen for att sprida skadlig programvara</li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        4. Ansvarsfriskrivning
      </h2>
      <p className="text-gray-700 mb-6">
        Informationen pa denna webbplats tillhandahalls &quot;i befintligt
        skick&quot; utan nagra garantier. Vi ansvarar inte for eventuella
        forluster eller skador som uppstar till foljd av din anvandning av
        informationen pa webbplatsen. Du ansoker om eTA pa egen risk och bor
        alltid verifiera information med officiella kallor.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        5. Externa lankar
      </h2>
      <p className="text-gray-700 mb-6">
        Var webbplats kan innehalla lankar till externa webbplatser. Vi
        ansvarar inte for innehallet pa eller integritetspolicyerna for dessa
        externa webbplatser.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        6. Immaterialratt
      </h2>
      <p className="text-gray-700 mb-6">
        Allt innehall pa denna webbplats, inklusive text, bilder och design,
        ar skyddat av upphovsratt. Du far inte kopiera, distribuera eller pa
        annat satt anvanda innehallet utan vart skriftliga tillstand.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        7. Andringar
      </h2>
      <p className="text-gray-700 mb-6">
        Vi forbehaller oss ratten att andra dessa anvandarvillkor nar som helst.
        Andringar trader i kraft omedelbart efter publicering pa webbplatsen.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        8. Tillamplig lag
      </h2>
      <p className="text-gray-700 mb-6">
        Dessa anvandarvillkor regleras av och tolkas i enlighet med svensk lag.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">9. Kontakt</h2>
      <p className="text-gray-700">
        Om du har fragor om dessa anvandarvillkor, kontakta oss via e-post:
        info@canada-eta-online.se
      </p>
    </div>
  );
}
