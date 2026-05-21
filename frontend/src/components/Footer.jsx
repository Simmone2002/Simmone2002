export default function Footer() {
  return (
    <footer className="relative pt-24 pb-14 px-6 text-center" data-testid="footer">
      <div className="max-w-2xl mx-auto">
        <img
          src="https://static.prod-images.emergentagent.com/jobs/8539a073-89b7-492c-956f-0419370bf3bb/images/c4bfa01b971e0b569e73664049ddc705cc8609f5b75a6aa8002b876d844678b3.png"
          alt=""
          aria-hidden
          className="mx-auto w-40 opacity-70"
        />
        <p className="mt-8 font-script text-[#B8962E] text-4xl sm:text-5xl">With love,</p>
        <p className="mt-2 font-serif-lux text-2xl sm:text-3xl text-[#2A2522]" style={{ letterSpacing: "0.18em" }}>
          SIMMONE &amp; KAAMIL
        </p>
        <div className="hair-rule mx-auto mt-8" />
        <p className="mt-6 tracking-luxe-sm text-[10px] uppercase text-[#5b5046]">
          03 . 09 . 2025 · Caledon, Ontario
        </p>
      </div>
    </footer>
  );
}
