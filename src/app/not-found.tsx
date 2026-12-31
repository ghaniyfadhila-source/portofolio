import Link from "next/link";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col justify-center py-20">
      <p className="label text-text-muted">404 · noindex</p>
      <h1 className="display mt-4 text-[clamp(3rem,10vw,7rem)]">Halaman tidak ditemukan.</h1>
      <p className="mt-6 max-w-lg text-lg text-text-secondary">
        Alamat yang dibuka tidak ada, mungkin salah ketik atau sudah dipindahkan. Beranda memuat semua topik yang
        tersedia.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/">Kembali ke beranda</Button>
        <Button href="/proyek" variant="light">
          Lihat proyek
        </Button>
      </div>
      <p className="label mt-10 text-text-muted">
        <Link href="/kontak" className="hover:text-accent">
          Laporkan tautan rusak →
        </Link>
      </p>
    </div>
  );
}
