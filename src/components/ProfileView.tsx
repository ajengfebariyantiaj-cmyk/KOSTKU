import React from 'react';
import { BellRing, CalendarCheck, CheckCircle2, SlidersHorizontal } from 'lucide-react';
import {
  KOST_LIST,
  KostItem,
  USER_AVATAR_IMAGE,
  UserPreferences,
  formatRupiah,
} from '../data/kostData';

interface BookingRecord {
  id: string;
  kostName: string;
  method: string;
  moveInDate: string;
  price: number;
}

interface ProfileViewProps {
  preferences: UserPreferences;
  waitlistedIds: string[];
  bookings: BookingRecord[];
  scheduledSurveys: KostItem[];
  onOpenPreferences: () => void;
  onSelectDetail: (kost: KostItem) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  preferences,
  waitlistedIds,
  bookings,
  scheduledSurveys,
  onOpenPreferences,
  onSelectDetail,
}) => {
  const waitlistedKosts = KOST_LIST.filter((k) => waitlistedIds.includes(k.id));

  return (
    <section className="mx-auto max-w-[1140px] px-4 py-8 sm:px-6 lg:px-8">
      {/* User Banner */}
      <div className="flex flex-col gap-5 rounded-3xl border border-[#EAE3DA] bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <img
            src={USER_AVATAR_IMAGE}
            alt="Nadia Putri"
            referrerPolicy="no-referrer"
            className="h-16 w-16 rounded-full object-cover ring-4 ring-[#FAF7F3]"
          />
          <div>
            <h1 className="text-xl font-extrabold text-[#241D17]">Nadia Putri</h1>
            <p className="text-xs font-medium text-[#6A5F53]">
              Mahasiswi Universitas Brawijaya • Fakultas Ilmu Komputer
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
              <span className="rounded-full bg-[#FAF7F3] border border-[#EAE3DA] px-2.5 py-0.5 font-semibold text-[#512F10]">
                {preferences.campus === 'Semua'
                  ? 'Semua Area Malang'
                  : `Dekat ${preferences.campus}`}
              </span>
              <span className="rounded-full bg-[#FAF7F3] border border-[#EAE3DA] px-2.5 py-0.5 font-semibold text-[#512F10]">
                Kost {preferences.kostType}
              </span>
              <span className="rounded-full bg-[#FAF7F3] border border-[#EAE3DA] px-2.5 py-0.5 font-semibold text-[#512F10] tabular-nums">
                Maks {formatRupiah(preferences.maxBudget)}/bln
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenPreferences}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#512F10] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#3B210A] self-start sm:self-center"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Ubah Preferensi Kost</span>
        </button>
      </div>

      {/* Activity Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Waitlist */}
        <div className="rounded-3xl border border-[#EAE3DA] bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#241D17]">
            <BellRing className="h-4 w-4 text-[#925D2F]" />
            <span>Antrean Kabari Jika Kosong ({waitlistedKosts.length})</span>
          </div>
          <div className="mt-4 space-y-3">
            {waitlistedKosts.length === 0 ? (
              <p className="text-xs text-[#85786A]">
                Belum ada kost yang ditandai. Klik tombol "Kabari Jika Kosong" pada kost yang penuh.
              </p>
            ) : (
              waitlistedKosts.map((kost) => (
                <div
                  key={kost.id}
                  onClick={() => onSelectDetail(kost)}
                  className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#EFEAE2] bg-[#FAF7F3] p-3 hover:border-[#C6BAB0]"
                >
                  <img
                    src={kost.image}
                    alt={kost.name}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-[#241D17]">
                      {kost.name}
                    </p>
                    <p className="text-[11px] text-[#6A5F53] tabular-nums">
                      {formatRupiah(kost.price)}/bln
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Scheduled Surveys */}
        <div className="rounded-3xl border border-[#EAE3DA] bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#241D17]">
            <CalendarCheck className="h-4 w-4 text-[#16A34A]" />
            <span>Jadwal Survei Offline ({scheduledSurveys.length})</span>
          </div>
          <div className="mt-4 space-y-3">
            {scheduledSurveys.length === 0 ? (
              <p className="text-xs text-[#85786A]">
                Belum ada jadwal survei. Anda bisa memesan pendampingan survei gratis dari halaman Detail Kost.
              </p>
            ) : (
              scheduledSurveys.map((kost) => (
                <div
                  key={kost.id}
                  onClick={() => onSelectDetail(kost)}
                  className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#EFEAE2] bg-[#FAF7F3] p-3 hover:border-[#C6BAB0]"
                >
                  <img
                    src={kost.image}
                    alt={kost.name}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-[#241D17]">
                      {kost.name}
                    </p>
                    <p className="text-[11px] text-[#16A34A] font-semibold">
                      Didampingi Tim KostKu • Gratis
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Bookings */}
        <div className="rounded-3xl border border-[#EAE3DA] bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#241D17]">
            <CheckCircle2 className="h-4 w-4 text-[#512F10]" />
            <span>Riwayat Booking QRIS ({bookings.length})</span>
          </div>
          <div className="mt-4 space-y-3">
            {bookings.length === 0 ? (
              <p className="text-xs text-[#85786A]">
                Belum ada transaksi booking. Pilih kamar dan lanjutkan lewat menu Booking & QRIS.
              </p>
            ) : (
              bookings.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border border-[#EFEAE2] bg-[#FAF7F3] p-3 text-xs"
                >
                  <p className="font-bold text-[#241D17]">{b.kostName}</p>
                  <p className="mt-0.5 text-[11px] text-[#6A5F53]">
                    Masuk: {b.moveInDate} • {b.method}
                  </p>
                  <p className="mt-1 font-extrabold text-[#512F10] tabular-nums">
                    {formatRupiah(b.price)}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
