import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-gray-300">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">
              Canada eTA Online
            </h3>
            <p className="text-sm text-gray-400">
              Elektroniskt resetillstand till Kanada. Vi tillhandahaller
              information om eTA-ansokan for svenska medborgare.
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">eTA-information</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/eta-info/vad-ar-eta/"
                  className="hover:text-white transition-colors"
                >
                  Vad ar Canada eTA?
                </Link>
              </li>
              <li>
                <Link
                  href="/eta-info/ansokan/"
                  className="hover:text-white transition-colors"
                >
                  Hur ansoker man?
                </Link>
              </li>
              <li>
                <Link
                  href="/eta-info/avgifter/"
                  className="hover:text-white transition-colors"
                >
                  Avgifter
                </Link>
              </li>
              <li>
                <Link
                  href="/eta-info/giltighet/"
                  className="hover:text-white transition-colors"
                >
                  Giltighet
                </Link>
              </li>
              <li>
                <Link
                  href="/eta-info/nodvandiga-dokument/"
                  className="hover:text-white transition-colors"
                >
                  Nodvandiga dokument
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Webbplatsen</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/om-oss/"
                  className="hover:text-white transition-colors"
                >
                  Om oss
                </Link>
              </li>
              <li>
                <Link
                  href="/kontakt/"
                  className="hover:text-white transition-colors"
                >
                  Kontakt
                </Link>
              </li>
              <li>
                <Link
                  href="/integritetspolicy/"
                  className="hover:text-white transition-colors"
                >
                  Integritetspolicy
                </Link>
              </li>
              <li>
                <Link
                  href="/anvandarvillkor/"
                  className="hover:text-white transition-colors"
                >
                  Anvandarvillkor
                </Link>
              </li>
              <li>
                <Link
                  href="/faq/"
                  className="hover:text-white transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/sitemap/"
                  className="hover:text-white transition-colors"
                >
                  Webbplatskarta
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>
            Denna webbplats ar inte ansluten till den kanadensiska regeringen.
          </p>
          <p className="mt-2">
            &copy; {new Date().getFullYear()} Canada eTA Online. Alla
            rattigheter forbehallna.
          </p>
        </div>
      </div>
    </footer>
  );
}
