import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image src="/logo.png" alt="ALMA Technology" width={36} height={36} className="object-contain" />
              <span className="text-white font-semibold text-sm">ALMA Technology Sdn. Bhd.</span>
            </div>
            <p className="text-sm leading-relaxed">
              Authorised distributor of ELV products in Malaysia. Serving dealers, installers, system integrators, and sub-distributors nationwide.
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold mb-4">Products</h4>
            <ul className="flex flex-col gap-2 text-sm">
              {["CCTV & Surveillance", "Networking", "Access Control", "PA Systems", "UPS & Power"].map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li>📍 Kuala Lumpur, Malaysia</li>
              <li>📱 016-2688531</li>
              <li>✉️ enquiry@alma-asia.com</li>
              <li>🕐 Mon – Fri, 9am – 6pm</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} ALMA Technology Sdn. Bhd. All rights reserved.</p>
          <p>Reg. No: XXXXXXXX-X</p>
        </div>
      </div>
    </footer>
  );
}
