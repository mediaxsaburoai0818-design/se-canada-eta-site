import Link from "next/link";

export default function CtaButton() {
  return (
    <Link
      href="/eta-info/ansokan/"
      className="inline-block bg-[#8B0000] hover:bg-[#a00000] text-white font-bold py-4 px-8 rounded transition-colors text-center"
      style={{ width: "360px", maxWidth: "100%" }}
    >
      Ansok om eTA
    </Link>
  );
}
