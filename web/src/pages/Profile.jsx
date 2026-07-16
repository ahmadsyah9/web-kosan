import { Pencil } from 'lucide-react'

// Butuh package "lucide-react" -> npm install lucide-react
// Styling pakai Tailwind, pastikan project kamu sudah setup Tailwind
// Ini cuma konten tengahnya aja (tanpa navbar & footer), tinggal taruh di dalam layout kamu

// Data penyewa — ganti dengan data dari API/backend kamu
const tenant = {
  name: 'Ahmad Syah',
  statusLabel: 'Penyewa Aktif',
  phone: '081234567899',
  idNumber: '472224748282',
  roomNumber: 'Kamar No. 4',
  status: 'AKTIF',
}

function DetailRow({ label, value, valueClassName = 'text-gray-800' }) {
  return (
    <div className="flex items-center justify-between py-2.5 text-sm">
      <span className="text-gray-400">{label}</span>
      <span className={`font-medium ${valueClassName}`}>{value}</span>
    </div>
  )
}

function DataDiriCard({ data, onEdit }) {
  const initials = data.name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-gray-900">Data Diri</h2>
        <button
          onClick={onEdit}
          className="flex items-center gap-1.5 rounded-lg border border-rose-200 px-3 py-1.5 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50"
        >
          <Pencil size={14} />
          Edit Profil
        </button>
      </div>

      <div className="my-5 flex items-center gap-4 border-b border-gray-100 pb-5">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-rose-100 text-lg font-semibold text-rose-600">
          {initials}
        </div>
        <div>
          <p className="font-semibold text-gray-900">{data.name}</p>
          <span className="mt-1 inline-block rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-600">
            {data.statusLabel}
          </span>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        <DetailRow label="No. HP" value={data.phone} />
        <DetailRow label="No. KTP" value={data.idNumber} />
        <DetailRow label="No. Kamar" value={data.roomNumber} />
        <DetailRow
          label="Status"
          value={data.status}
          valueClassName="font-semibold text-emerald-600"
        />
      </div>
    </div>
  )
}

function AlertBanner({ message }) {
  return (
    <div className="mt-6 flex items-start gap-2 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-600">
      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
      <p>{message}</p>
    </div>
  )
}

export default function ProfilSaya() {
  const handleEditProfile = () => {
    // TODO: buka modal atau navigasi ke form edit profil
    console.log('Edit profil diklik')
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Profil Saya</h1>
        <p className="mt-1 text-sm text-gray-400">Data identitas penyewa</p>
      </div>

      <DataDiriCard data={tenant} onEdit={handleEditProfile} />

      <AlertBanner message="Tagihan bulan Mei 2026 sudah tersedia. Harap segera melakukan pembayaran." />
    </div>
  )
}