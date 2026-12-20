# Roadmap
- [x] Lengkapi ekspor Excel dengan seluruh baris sesuai filter/hak akses, unit/nama/telepon, gambar tertanam dan daftar dokumentasi gagal; ekspor paket, riwayat parkir, pemutakhiran, sepeda, komersial, meter air, token, laporan/akuntansi dan WA dilengkapi. Sembilan layanan, tujuh menu tambahan, laporan WA dan tombol unduh ponsel diuji dengan data uji; satu keluhan nyata dengan foto dan telepon berhasil. 17 tes lulus; sumber privat tidak dibuka publik, catatan operasional tidak diubah.
- [x] Pulihkan angka dashboard melalui ringkasan jumlah tanpa membuka data pribadi; kegagalan tidak menjadi nol, cache dibersihkan saat berganti akun. Dashboard publik/login/refresh dan coba lagi serta delapan halaman layanan terverifikasi; data asli tidak diubah.
- [x] Ganti token perangkat Fonnte melalui formulir aman; token baru tersimpan, belum diuji pengiriman.
- [x] Cocokkan Excel UPDATE_DATA_TR_2026_1.xlsx dengan unit komersial NPP yang sudah ada; 11 nama berubah, seluruh 2.479 unit dan nilai lainnya tetap, Detail TRI DARMAYANTI terverifikasi (3 komersial + D0229).
- [x] Hapus seluruh unit Kagum sesuai pilihan pengguna dan Excel: 47 unit yang ada di data aktif dihapus melalui versi baru, tersisa 2.428 unit; seluruh nilai unit lainnya tetap, A/33 HILYATI MANAN tetap. Pencarian Kagum/B/06 kosong dan Detail A/33 terverifikasi; total sumber setelah penghapusan 96.233000336985065110, tidak dipaksa 100. Versi lama tersimpan.
- [x] Tampilan total NPP tepat 100 dengan 19 desimal untuk selisih pembulatan sangat kecil; 4 tes lulus, total 2.479 unit dan Detail SUSI SUPRIATIN terverifikasi dengan akun masuk tanpa perubahan nilai unit.
- [x] Perbarui data aktif NPP dari PDF Perbaikan Data Nama 28 November 2026 (57 halaman): 2.479 unit unik, 2.093 pemilik, 0 temuan validasi; nama mengikuti PDF, format Detail tetap, dan penjumlahan memakai digit desimal sumber. Impor serta rekap/Detail SUSI SUPRIATIN terverifikasi melalui aplikasi; versi lama tetap tersimpan.
- [x] Impor laporan November: 21 Keluhan, 7 Kartu Akses, 4 Izin Kerja/Fitting Out dan 2 Work Order baru; 9 barang unik sudah tercatat, 3 baris sumber duplikat dilewati. Pengguna mengonfirmasi seluruh tanggal November 2026; lima halaman layanan terverifikasi dengan akun Super Admin. Data lama tidak ditimpa.
- [x] Rekonsiliasi Work Order A1933 sesuai pilihan pengguna mengikuti Excel: tanggal dan tanggal selesai 7 November 2026, status selesai; baca ulang database dan tampilan halaman dengan akun masuk terverifikasi, data pekerjaan lainnya tetap.
- [x] Periksa rincian biaya paket Lovable, saldo, pemakaian Cloud/backend dan kebutuhan domain/layanan tambahan; nominal invoice pribadi dan provider/domain belum tersedia.
- [ ] Bangun ulang hanya WA Blast sesuai prompt: persetujuan/opt-out, template resmi, kampanye dan antrean tersimpan, status terpisah, audit, penghentian otomatis, simulasi. Ditahan atas permintaan pengguna untuk meninjau biaya sebelum melanjutkan; produksi menunggu provider resmi dan uji penerima internal.
- [ ] Simpan isian dan kemajuan WA Blast per pengguna; pulihkan setelah refresh/offline dan lanjutkan penerima belum terkirim tanpa mengirim ulang keberhasilan.
- [x] Samakan tombol cetak per unit pada lima layanan dengan formulir Surat Menyurat, tanpa kata Arsip; edit/simpan terpisah dari data asli, cetak beberapa data satu formulir A4 per data.
- [x] Samakan cetak per data pada lima layanan dengan formulir Surat Menyurat; lima data nyata terisi otomatis, perubahan isian terbawa saat cetak tanpa mengubah data asli, dan seluruh hasil satu halaman A4 terverifikasi.
- [x] Tambahkan kartu Surat Menyurat TRO dan 10 formulir editable/manual dengan struktur contoh, tanda tangan dan Chief Tenant Relation; pengisian, checkbox, buka ulang dan 10 cetakan masing-masing satu halaman A4 potret terverifikasi. Kop sementara memakai kop Jarrdin yang tersedia; isian hanya bertahan selama halaman terbuka.
- [x] Kop Jarrdin yang tersedia disetujui pengguna; pertahankan kop dengan website thejarrdin.com tanpa perubahan.
- [x] Tambahkan 10 formulir batch kedua sesuai gambar dengan kop tetap, isian manual dan Chief Tenant Relation; seluruh cetakan satu halaman A4 terverifikasi (8 potret, Fitting Out dan Leave Message landscape). Gambar bernama Izin_Huni berjudul Ijin Kegiatan / Promosi dan mengikuti judul gambar.
- [x] Form Pengajuan Izin: tambahkan blok tanda tangan "Menyetujui — Kepala Badan Pengelola" di tengah bawah; terverifikasi rata tengah dan tetap satu halaman A4.

- [x] Tambah manual, edit dan hapus satu unit NPP dengan konfirmasi; halaman dan database dibatasi untuk Master Dev, Super Admin, Admin dan staf TRO. Perubahan membuat versi baru, tambah/edit/hapus serta baca ulang terverifikasi; 2.511 unit asli aktif tetap utuh.

- [x] Periksa kapasitas dan kelambatan: disk database 13%, memori 70%, tidak ada kehabisan sumber daya; file sekitar 3,84 GB. Perbaiki pratinjau tautan foto lama dan keterangan kegagalan; foto Cloud nyata terverifikasi.
- [ ] Pemindahan foto keluhan Google Drive: 196 keluhan / 266 tautan diperiksa, seluruh file mendapat 404 dari akun Aldi's Google Drive, termasuk B2112. Menunggu akses akun terhubung ke file asli atau unggahan ulang foto yang cocok; tidak ada foto diganti/dipublikasikan. Fungsi pemindahan privat dan verifikasi penyimpanan siap.
- [x] Nilai, format, penjumlahan desimal dan ekspor NPP mengikuti kolom asli Excel tanpa konversi/perkiraan; 2.511 unit diperbarui tanpa mengubah alias, C0202 tampil 0.00045 dengan nilai sumber 0.0004544402948078124 tetap tersimpan dan terekspor.

- [x] Tambahkan kartu/menu NPP 2026, impor sumber asli, rekap dan detail pemilik, filter, validasi, penggabungan manual, pemilihan, serta ekspor Excel; impor 2.511 unit tersimpan dan ekspor 2.088 pemilik terverifikasi dengan total NPP sesuai sumber.

- [x] Samakan cetak keluhan dengan PDF contoh dan kop/gaya penulisan seluruh arsip layanan; kop asli, bagian A–C, tanggal, status, dan tanda tangan terverifikasi pada unit D2206.

- [x] Tambahkan cetak arsip per unit terpisah setiap layanan dengan isi cetak yang dapat diedit dan disimpan Admin; muat, simpan, buka ulang, dan cetak unit nyata terverifikasi.

- [x] Perbaiki ekspor seluruh halaman agar tidak terpotong pada 1.000 baris; Excel keluhan terverifikasi berisi 1.565 baris.

- [x] Perbaiki loading lama pada halaman Home/Dashboard dan Keluhan agar data tampil normal.
- [x] Tambahkan koreksi tanggal dan waktu keluhan khusus Admin, Super Admin, dan Master Dev.
- [x] Pastikan pembayaran aktivasi tetap bisa dibuka saat sistem dibatasi.
- [x] Pastikan Super Admin tetap dapat mengakses sistem saat status tidak aktif.
- [ ] Aktifkan login integrasi agen setelah Lovable Cloud kembali aktif; kode MCP dan layar persetujuan sudah siap.
