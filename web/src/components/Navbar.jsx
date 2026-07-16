import React from "react";

const navLinks = [
  { label: "Profil Saya", href: "#profile" },
  { label: "Kamar Saya", href: "kamae"},
  { label: "Tagihan", href: "tagihan" },
  { label: "Riwayat Pembayaran", href: "pembayaran" },
];

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-white px-8 py-4 shadow-sm">
      {/* Logo */}
      <div className="flex items-center gap-1.5">
        <span className="text-xl font-extrabold text-rose-600">Kosan</span>
        <span className="text-xl font-extrabold text-gray-800">H. Dadang</span>
      </div>

      {/* Menu & Logout */}
      <div className="flex items-center gap-8">
        <ul className="flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={
                  link.active
                    ? "border-b-2 border-rose-500 pb-1 text-sm font-medium text-rose-600"
                    : "text-sm font-medium text-gray-700 transition-colors hover:text-rose-600"
                }
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-full border border-rose-300 px-5 py-1.5 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}