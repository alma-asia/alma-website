"use client";

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-gray-950 pt-20">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-semibold tracking-widest text-blue-400 uppercase mb-8">
          Authorised Distributor · Malaysia
        </p>
        <h1 className="text-6xl md:text-8xl font-black text-white leading-[1.05] mb-8 tracking-tight">
          Your Trusted
          <br />
          <span className="text-gray-500">ELV Partner.</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-xl mx-auto mb-12 leading-relaxed">
          We supply CCTV, Networking, Access Control, PA Systems, and UPS to dealers,
          installers, and system integrators across Malaysia.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollTo("contact")}
            className="bg-white text-gray-900 px-8 py-4 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors"
          >
            Contact Us
          </button>
          <button
            onClick={() => scrollTo("services")}
            className="border border-gray-700 text-white px-8 py-4 rounded-full text-sm font-semibold hover:border-gray-400 transition-colors"
          >
            Our Products
          </button>
        </div>
      </div>

      <div className="mt-24 w-full max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        {[
          { num: "6+", label: "Premium Brands" },
          { num: "500+", label: "Products" },
          { num: "10+", label: "Years Experience" },
          { num: "1000+", label: "Happy Dealers" },
        ].map((s) => (
          <div key={s.label} className="bg-gray-900 rounded-2xl py-8 px-4 border border-gray-800">
            <p className="text-4xl font-black text-white">{s.num}</p>
            <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
