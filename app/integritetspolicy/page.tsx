import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Integritetspolicy",
  description:
    "Integritetspolicy for Canada eTA Online. Information om hur vi hanterar personuppgifter och cookies.",
};

export default function Integritetspolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Integritetspolicy</h1>
      <p className="text-sm text-gray-500 mb-8">
        Senast uppdaterad: april 2026
      </p>

      <p className="text-gray-700 mb-6">
        Canada eTA Online ar angelagen om att skydda din integritet. Denna
        integritetspolicy forklarar hur vi samlar in, anvander och skyddar
        information nar du besoker var webbplats.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        1. Information vi samlar in
      </h2>
      <p className="text-gray-700 mb-4">
        Vi kan samla in foljande typer av information:
      </p>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>
          <strong>Automatiskt insamlad information:</strong> IP-adress,
          webblosartyp, operativsystem, besokta sidor och tidpunkt for besok.
        </li>
        <li>
          <strong>Cookies:</strong> Vi anvander cookies for att forbattra din
          upplevelse pa webbplatsen och for att analysera trafik.
        </li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        2. Hur vi anvander informationen
      </h2>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>For att forbattra webbplatsens innehall och funktionalitet</li>
        <li>For att analysera webbplatstrafik och anvandningsmoenster</li>
        <li>For att sakersta webbplatsens sakerhet</li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">3. Cookies</h2>
      <p className="text-gray-700 mb-6">
        Var webbplats anvander cookies for att forbattra din upplevelse.
        Cookies ar sma textfiler som lagras pa din enhet. Du kan stalla in din
        webblasare for att avvisa cookies, men detta kan paverka webbplatsens
        funktionalitet.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        4. Tredjepartstjanster
      </h2>
      <p className="text-gray-700 mb-6">
        Vi kan anvanda tredjepartstjanster for webbplatsanalys (t.ex. Google
        Analytics). Dessa tjanster kan samla in information om din anvandning
        av webbplatsen. Dessa tredjeparter har sina egna integritetspolicyer.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        5. Dataskydd
      </h2>
      <p className="text-gray-700 mb-6">
        Vi vidtar lampliga tekniska och organisatoriska atgarder for att
        skydda den information vi samlar in mot obehorig atkomst, andring,
        rojandegor eller forstoring.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">6. Dina rattigheter</h2>
      <p className="text-gray-700 mb-4">
        I enlighet med EU:s dataskyddsforordning (GDPR) har du ratt att:
      </p>
      <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
        <li>Fa tillgang till dina personuppgifter</li>
        <li>Begara rattelse av felaktiga uppgifter</li>
        <li>Begara radering av dina uppgifter</li>
        <li>Invanda mot behandling av dina uppgifter</li>
        <li>Begara begransning av behandling</li>
        <li>Begara dataportabilitet</li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        7. Andringar i denna policy
      </h2>
      <p className="text-gray-700 mb-6">
        Vi forbehaller oss ratten att uppdatera denna integritetspolicy. Alla
        andringar publiceras pa denna sida med ett uppdaterat datum.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">8. Kontakt</h2>
      <p className="text-gray-700">
        Om du har fragor om var integritetspolicy, kontakta oss via e-post:
        info@canada-eta-online.se
      </p>
    </div>
  );
}
