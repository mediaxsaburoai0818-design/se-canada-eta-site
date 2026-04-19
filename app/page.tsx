import Image from "next/image";
import CtaButton from "./components/CtaButton";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[500px] md:h-[600px]">
          <Image
            src="/images/hero-canada.png"
            alt="Kanadensiska parlamentsbyggnaden i Ottawa"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Canada eTA Online
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl">
              Elektroniskt resetillstand till Kanada for svenska medborgare
            </p>
            <CtaButton />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#8B0000]">
                CAD $7
              </div>
              <div className="text-gray-600 mt-2">Ansokningsavgift</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#8B0000]">
                Nagra minuter
              </div>
              <div className="text-gray-600 mt-2">Handlaggningstid</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#8B0000]">
                5 ar
              </div>
              <div className="text-gray-600 mt-2">Giltighetstid</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#8B0000]">
                6 manader
              </div>
              <div className="text-gray-600 mt-2">Max vistelsetid</div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            Vad ar Canada eTA?
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            Ett elektroniskt resetillstand (eTA) ar ett inresekrav for
            viseringsfria utlandska medborgare som reser till Kanada med flyg.
            En eTA ar elektroniskt lankad till en resenars pass och ar giltig i
            upp till fem ar eller tills passet gar ut, beroende pa vilket som
            intraffar forst.
          </p>
          <p className="text-lg text-gray-700 mb-6">
            Svenska medborgare behover en eTA for att resa till eller transita
            genom Kanada med flyg. Ansokan gors online och kostar CAD $7. De
            flesta ansokningar godkanns inom nagra minuter.
          </p>
          <p className="text-lg text-gray-700">
            Med en giltig eTA kan du resa till Kanada sa manga ganger du vill
            under giltighetstiden. Varje besok kan vara i upp till sex manader.
          </p>
        </div>
      </section>

      {/* Info cards */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Viktig information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold mb-4 text-[#8B0000]">
                Enkel ansokan
              </h3>
              <p className="text-gray-700">
                Ansokningsprocessen ar helt digital och tar bara nagra minuter
                att genomfora. Du behover ditt pass, en e-postadress och ett
                betal- eller kreditkort.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold mb-4 text-[#8B0000]">
                Snabb handlaggning
              </h3>
              <p className="text-gray-700">
                De flesta eTA-ansokningar behandlas och godkanns inom nagra
                minuter efter inlamning. I vissa fall kan det ta nagra dagar om
                ytterligare dokumentation kravs.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold mb-4 text-[#8B0000]">
                Flerresesystem
              </h3>
              <p className="text-gray-700">
                En eTA tillater flera resor till Kanada under dess
                giltighetstid pa upp till fem ar, utan att du behover ansoka pa
                nytt for varje resa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Swedish community */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Svenska i Kanada</h2>
          <p className="text-lg text-gray-700 mb-6">
            Kanada har en stark svensk gemenskap med cirka 300 000
            svenskattlingar. Fran de tidiga invandrarna som bosatte sig pa
            prarien till dagens moderna yrkesverksamma — den svenska narvaron i
            Kanada ar betydande.
          </p>
          <p className="text-lg text-gray-700">
            Oavsett om du reser for turism, affarsmojligheter eller for att
            besoka familj och vanner, gor eTA-systemet det enkelt for svenska
            medborgare att resa till Kanada.
          </p>
        </div>
      </section>
    </>
  );
}
