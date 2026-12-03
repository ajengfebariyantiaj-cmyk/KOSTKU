import React, { useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  QrCode,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { KostItem, KOST_LIST, formatRupiah } from '../data/kostData';

interface BookingQrisViewProps {
  selectedKost: KostItem;
  onSelectKost: (kost: KostItem) => void;
  onConfirmBooking: (kost: KostItem, method: string, moveInDate: string) => void;
}

type PaymentTab = 'qris' | 'ewallet' | 'va';

export const BookingQrisView: React.FC<BookingQrisViewProps> = ({
  selectedKost,
  onSelectKost,
  onConfirmBooking,
}) => {
  const [paymentTab, setPaymentTab] = useState<PaymentTab>('qris');
  const [selectedBank, setSelectedBank] = useState('BCA Virtual Account');
  const [selectedWallet, setSelectedWallet] = useState('GoPay');
  const [moveInDate, setMoveInDate] = useState('2026-12-01');
  const [durationMonths, setDurationMonths] = useState<1 | 3 | 6>(1);
  const [paidSuccess, setPaidSuccess] = useState(false);

  const availableKosts = KOST_LIST.filter((k) => k.statusType !== 'full');
  const activeKost =
    selectedKost.statusType === 'full' ? availableKosts[0] : selectedKost;

  const subtotal = activeKost.price * durationMonths;
  const totalPay = subtotal + activeKost.deposit;

  const activeMethodLabel =
    paymentTab === 'qris'
      ? 'QRIS Instan (Semua Bank & E-Wallet)'
      : paymentTab === 'ewallet'
      ? selectedWallet
      : selectedBank;

  return (
    <section className="mx-auto max-w-[1140px] px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#925D2F]">
          <QrCode className="h-3.5 w-3.5" />
          <span>PEMBAYARAN INSTAN & TRANSPARAN</span>
        </span>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#241D17] sm:text-3xl">
          Booking Kamar & Pembayaran QRIS
        </h1>
        <p className="mt-1 text-sm text-[#6A5F53]">
          Kunci kamar pilihanmu tanpa biaya administrasi tersembunyi.
        </p>
      </div>

      {paidSuccess ? (
        <div className="mt-8 rounded-3xl border border-[#BBF7D0] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="mt-4 text-xl font-extrabold text-[#241D17]">
            Booking & Pembayaran Berhasil Terkonfirmasi!
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#6A5F53]">
            Kamar di <strong>{activeKost.name}</strong> telah diamankan untuk tanggal masuk{' '}
            <strong>{moveInDate}</strong> melalui <strong>{activeMethodLabel}</strong>.
          </p>
          <div className="mx-auto mt-5 max-w-sm rounded-2xl border border-[#EAE3DA] bg-[#FAF7F3] p-4 text-left text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#6A5F53]">Kode Booking</span>
              <span className="font-bold text-[#241D17] tabular-nums">KST-MLG-2048</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6A5F53]">Total Dibayar</span>
              <span className="font-bold text-[#512F10] tabular-nums">
                {formatRupiah(totalPay)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6A5F53]">Status Kamar</span>
              <span className="font-bold text-[#16A34A]">Terkunci Resmi</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPaidSuccess(false)}
            className="mt-6 cursor-pointer rounded-xl bg-[#512F10] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#3B210A]"
          >
            Buat Booking Lainnya
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-5">
            {/* Pilih Kost */}
            <div className="rounded-3xl border border-[#EAE3DA] bg-white p-6">
              <h2 className="text-sm font-bold text-[#241D17]">
                1. Pilih Kost & Durasi Sewa
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-semibold text-[#6A5F53]">
                    Kost Pilihan
                  </label>
                  <select
                    value={activeKost.id}
                    onChange={(e) => {
                      const found = availableKosts.find(
                        (k) => k.id === e.target.value
                      );
                      if (found) onSelectKost(found);
                    }}
                    className="mt-1.5 w-full rounded-xl border border-[#EAE3DA] bg-[#FAF7F3] px-3 py-2.5 text-xs font-semibold text-[#241D17] focus:border-[#512F10] focus:outline-none"
                  >
                    {availableKosts.map((k) => (
                      <option key={k.id} value={k.id}>
                        {k.name} — {formatRupiah(k.price)}/bln
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#6A5F53]">
                    Tanggal Mulai Masuk
                  </label>
                  <input
                    type="date"
                    value={moveInDate}
                    onChange={(e) => setMoveInDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#EAE3DA] bg-[#FAF7F3] px-3 py-2.5 text-xs font-semibold text-[#241D17] focus:border-[#512F10] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-[11px] font-semibold text-[#6A5F53]">
                  Durasi Pembayaran
                </label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {([1, 3, 6] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setDurationMonths(m)}
                      className={`cursor-pointer rounded-xl border py-2.5 text-xs font-bold transition-colors ${
                        durationMonths === m
                          ? 'border-[#512F10] bg-[#512F10] text-white'
                          : 'border-[#EAE3DA] bg-[#FAF7F3] text-[#5C5044] hover:border-[#C6BAB0]'
                      }`}
                    >
                      {m} Bulan
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="rounded-3xl border border-[#EAE3DA] bg-white p-6">
              <h2 className="text-sm font-bold text-[#241D17]">
                2. Metode Pembayaran (Tanpa Biaya Siluman)
              </h2>
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-[#FAF7F3] p-1 border border-[#EFEAE2]">
                <button
                  type="button"
                  onClick={() => setPaymentTab('qris')}
                  className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-colors ${
                    paymentTab === 'qris'
                      ? 'bg-[#512F10] text-white'
                      : 'text-[#6A5F53] hover:text-[#241D17]'
                  }`}
                >
                  <QrCode className="h-3.5 w-3.5" />
                  <span>QRIS Instan</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentTab('ewallet')}
                  className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-colors ${
                    paymentTab === 'ewallet'
                      ? 'bg-[#512F10] text-white'
                      : 'text-[#6A5F53] hover:text-[#241D17]'
                  }`}
                >
                  <Wallet className="h-3.5 w-3.5" />
                  <span>E-Wallet</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentTab('va')}
                  className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-colors ${
                    paymentTab === 'va'
                      ? 'bg-[#512F10] text-white'
                      : 'text-[#6A5F53] hover:text-[#241D17]'
                  }`}
                >
                  <CreditCard className="h-3.5 w-3.5" />
                  <span>Virtual Account</span>
                </button>
              </div>

              {paymentTab === 'qris' && (
                <div className="mt-5 flex flex-col items-center rounded-2xl border border-[#EFEAE2] bg-[#FAF7F3] p-6 text-center">
                  <div className="rounded-2xl border border-[#EAE3DA] bg-white p-4 shadow-xs">
                    {/* Deterministic clean QRIS graphic */}
                    <svg
                      width="148"
                      height="148"
                      viewBox="0 0 29 29"
                      className="text-[#241D17]"
                      aria-label="Kode QRIS KostKu"
                    >
                      <rect width="29" height="29" fill="#FFFFFF" />
                      <path
                        fill="currentColor"
                        d="M1 1h7v7H1zM2 2v5h5V2zM3 3h3v3H3zM21 1h7v7h-7zM22 2v5h5V2zM23 3h3v3h-3zM1 21h7v7H1zM2 22v5h5v-5zM3 23h3v3H3zM10 2h2v2h-2zM14 2h3v2h-3zM10 6h4v2h-4zM16 5h2v3h-2zM2 10h2v4H2zM6 10h3v2H6zM11 10h4v4h-4zM17 10h3v2h-3zM22 10h5v2h-5zM3 16h5v2H3zM10 16h2v5h-2zM14 15h4v2h-4zM20 14h3v4h-3zM25 14h2v5h-2zM14 20h5v2h-5zM21 20h3v3h-3zM11 24h3v3h-3zM17 24h5v3h-5zM24 24h3v3h-3z"
                      />
                    </svg>
                  </div>
                  <p className="mt-3 text-xs font-bold text-[#241D17]">
                    Scan QRIS dengan GoPay, OVO, ShopeePay, DANA, atau Mobile Banking
                  </p>
                  <p className="mt-1 text-[11px] text-[#6A5F53]">
                    Verifikasi otomatis dalam hitungan detik tanpa perlu unggah bukti manual.
                  </p>
                </div>
              )}

              {paymentTab === 'ewallet' && (
                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  {['GoPay', 'OVO', 'ShopeePay'].map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setSelectedWallet(w)}
                      className={`cursor-pointer rounded-xl border p-3 text-xs font-bold ${
                        selectedWallet === w
                          ? 'border-[#512F10] bg-[#FAF7F3] text-[#512F10]'
                          : 'border-[#EAE3DA] text-[#6A5F53]'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              )}

              {paymentTab === 'va' && (
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {['BCA Virtual Account', 'Mandiri Virtual Account'].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setSelectedBank(b)}
                      className={`cursor-pointer rounded-xl border p-3 text-xs font-bold ${
                        selectedBank === b
                          ? 'border-[#512F10] bg-[#FAF7F3] text-[#512F10]'
                          : 'border-[#EAE3DA] text-[#6A5F53]'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl border border-[#EAE3DA] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3.5 border-b border-[#EFEAE2] pb-4">
                <img
                  src={activeKost.image}
                  alt={activeKost.name}
                  referrerPolicy="no-referrer"
                  className="h-16 w-20 rounded-xl object-cover"
                />
                <div>
                  <span className="text-[10.5px] font-bold uppercase text-[#925D2F]">
                    {activeKost.typeBadge}
                  </span>
                  <h3 className="text-sm font-extrabold text-[#241D17]">
                    {activeKost.name}
                  </h3>
                  <p className="text-xs text-[#6A5F53]">{activeKost.address}</p>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex justify-between text-[#5C5044]">
                  <span>
                    Sewa ({durationMonths} bulan × {formatRupiah(activeKost.price)})
                  </span>
                  <span className="font-semibold tabular-nums">
                    {formatRupiah(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5C5044]">
                  <span>Deposit keamanan</span>
                  <span className="font-semibold tabular-nums">
                    {activeKost.deposit === 0
                      ? 'Rp 0'
                      : formatRupiah(activeKost.deposit)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5C5044]">
                  <span>Biaya layanan platform</span>
                  <span className="font-semibold text-[#16A34A]">Gratis</span>
                </div>
                <div className="flex justify-between border-t border-[#EFEAE2] pt-3 text-sm font-extrabold text-[#241D17]">
                  <span>Total Pembayaran</span>
                  <span className="text-[#512F10] tabular-nums">
                    {formatRupiah(totalPay)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setPaidSuccess(true);
                  onConfirmBooking(activeKost, activeMethodLabel, moveInDate);
                }}
                className="mt-5 w-full cursor-pointer rounded-xl bg-[#512F10] py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#3B210A]"
              >
                Konfirmasi & Bayar Sekarang
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#6A5F53]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
                <span>Pembayaran aman & terverifikasi pengelola lokal Malang</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
