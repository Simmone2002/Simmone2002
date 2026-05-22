export default function Closing() {
  return (
    <section className="relative pt-24 sm:pt-32 pb-20 px-6 text-center" data-testid="closing-section">
      <div className="max-w-2xl mx-auto">
        <p className="tracking-luxe text-[10px] sm:text-[11px] text-[#5b5046] uppercase">
          <span className="hair-rule-h mr-3" /> A Final Word <span className="hair-rule-h ml-3" />
        </p>

        {/* Urdu calligraphic verse — tasteful, modern, single line */}
        <p className="mt-10 font-script text-3xl sm:text-4xl text-[#B8962E]" aria-hidden>
          وَخَلَقْنَاكُمْ أَزْوَاجًا
        </p>
        <p className="mt-3 font-serif-lux italic text-[15px] sm:text-base text-[#5b5046]">
          &ldquo;and we created you in pairs&rdquo;
        </p>

        <div className="hair-rule mx-auto mt-10" />

        <p className="mt-10 font-script text-4xl sm:text-6xl text-[#B8962E]">With love,</p>
        <p className="mt-3 font-serif-lux text-2xl sm:text-4xl text-[#2A2522]" style={{ letterSpacing: "0.22em" }}>
          SIMMONE &amp; KAAMIL
        </p>
        <p className="mt-6 tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">
          03 . 09 . 2026 &nbsp;·&nbsp; Caledon, Ontario
        </p>
      </div>
    </section>
  );
}
