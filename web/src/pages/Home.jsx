import React from "react";

const roomData = {
  nomor: "A-12",
  tipe: "Kamar Standard AC",
  lantai: "Lantai 2",
  status: "Aktif",
  hargaBulanan: 850000,
  tanggalMasuk: "1 Januari 2026",
  fasilitas: ["AC", "Kasur + Lemari", "Kamar Mandi Dalam", "WiFi", "Meja Belajar"],
};

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
}

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-8 py-10">
      <h1 className="text-2xl font-bold text-gray-800">Kamar Saya</h1>
      <p className="mt-1 text-sm text-gray-500">
        Informasi kamar yang sedang kamu tempati
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Kartu utama info kamar */}
        <div className="md:col-span-2 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Nomor Kamar</p>
              <p className="text-xl font-bold text-gray-800">{roomData.nomor}</p>
            </div>
            <span className="rounded-full bg-emerald-50 px-4 py-1 text-xs font-medium text-emerald-600">
              {roomData.status}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Tipe Kamar</p>
              <p className="font-medium text-gray-800">{roomData.tipe}</p>
            </div>
            <div>
              <p className="text-gray-500">Lantai</p>
              <p className="font-medium text-gray-800">{roomData.lantai}</p>
            </div>
            <div>
              <p className="text-gray-500">Tanggal Masuk</p>
              <p className="font-medium text-gray-800">{roomData.tanggalMasuk}</p>
            </div>
            <div>
              <p className="text-gray-500">Harga per Bulan</p>
              <p className="font-medium text-rose-600">
                {formatRupiah(roomData.hargaBulanan)}
              </p>
            </div>
          </div>
        </div>

        {/* Kartu fasilitas */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-gray-800">Fasilitas Kamar</p>
          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            {roomData.fasilitas.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}