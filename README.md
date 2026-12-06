# Rangea

Aplikasi chart Streamlit untuk XAUUSD. Workspace baru langsung memakai Dukascopy BID H1. Server mengambil arsip terbaru saat mulai dan mengecek pembaruan setiap 15 menit. Chart memakai data historis yang tersimpan sambil menunggu pembaruan. Demo tersedia sebagai pilihan dan ditandai sebagai data sintetis. Data yang diunduh, impor CSV, workspace, mapping, template gaya, dan alert disimpan di SQLite.

## Jalankan Streamlit secara lokal

Gunakan Python 3.11 atau lebih baru. Dari root proyek, jalankan perintah berikut di PowerShell.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m streamlit run streamlit_app.py
```

Buka [Rangea di port 8501](http://localhost:8501). Streamlit menjalankan komponen chart dan API di proses yang sama. Aset chart sudah ikut dalam paket, jadi menjalankan atau menerbitkan aplikasi tidak memerlukan Node.js. Di macOS/Linux, gunakan `.venv/bin/python`.

Pada mesin verifikasi ini, Python portabel sudah memiliki dependensi proyek. Jalankan `& '.local/python/python.exe' -m streamlit run streamlit_app.py` dari root proyek.

## Terbitkan ke Streamlit Community Cloud

1. Push file proyek ke GitHub, termasuk `requirements.txt`, `.streamlit/config.toml`, `streamlit_app.py`, `streamlit_ui.py`, dan folder `streamlit-component` beserta `frontend/build` di dalam paketnya.
2. Di Community Cloud, buat app dari repo itu dan isi **Entrypoint file path** dengan `streamlit_app.py`. Untuk menyamai runtime yang diuji, pilih Python 3.13 di **Advanced settings**. [Panduan deployment Streamlit](https://docs.streamlit.io/deploy/streamlit-community-cloud/deploy-your-app/deploy)
3. Atur akses app ke privat untuk penggunaan pribadi. Workspace dan alert dibagi oleh pengguna yang memiliki akses ke instance tersebut. Isi kredensial opsional di **Secrets** menggunakan nama variabel dari `.env.example`. [Pengaturan app Streamlit](https://docs.streamlit.io/deploy/streamlit-community-cloud/manage-your-app/app-settings)

Community Cloud bisa menghapus file SQLite lokal dan menghentikan proses saat app tidur. Gunakan **Workspace → Ekspor workspace** untuk menyimpan nama, pengaturan, posisi chart, dan mapping ke JSON. **Impor workspace** membuat salinan baru dan juga dapat memindahkan mapping dari instalasi lokal ke cloud. Sediakan ulang CSV atau unduh arsip lagi jika cache cloud hilang. Alert membutuhkan proses yang aktif dan feed BID yang terhubung. [Penyimpanan file lokal](https://docs.streamlit.io/develop/concepts/connections/connecting-to-data) · [Mode tidur Community Cloud](https://docs.streamlit.io/deploy/streamlit-community-cloud/manage-your-app)

## Mode pengembangan React dan FastAPI

Gunakan mode ini bila ingin mengedit frontend dengan hot reload. Dibutuhkan Python 3.11+ dan Node.js 24 LTS. Buka dua terminal dari folder proyek.

**Terminal backend (PowerShell)**

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend/requirements.txt
.\.venv\Scripts\python.exe -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

**Terminal frontend (PowerShell)**

```powershell
cd frontend
npm.cmd ci
npm.cmd run dev -- --strictPort
```

Buka [Rangea di Vite](http://127.0.0.1:5173). Vite meneruskan permintaan `/api` ke FastAPI di port 8000. Untuk memperbarui aset yang akan dipakai Streamlit, jalankan `npm run build:streamlit` dari `frontend`, lalu instal ulang paket `streamlit-component` dengan `python -m pip install --force-reinstall --no-deps ./streamlit-component` dari root proyek. Dokumentasi API mode pengembangan tersedia di [Swagger UI](http://127.0.0.1:8000/docs).

Di macOS/Linux, gunakan `.venv/bin/python` dan `npm`. Pada mesin ini, runtime portabel dan dependensi sudah disiapkan. Jika Python dan Node.js belum ada di `PATH`, mulai backend dari root proyek dengan `& '.local/python/python.exe' -m uvicorn backend.main:app --host 127.0.0.1 --port 8000`. Mulai frontend dari root proyek di terminal kedua dengan perintah berikut.

```powershell
$nodeDir = (Resolve-Path '.local/node-v24.13.0-win-x64').Path
$env:Path = "$nodeDir;$env:Path"
cd frontend
npm.cmd run dev -- --strictPort
```

Opsional, salin `.env.example` ke `.env`. Lokasi SQLite default adalah `data/trade-mastery.sqlite3`. Jalankan satu mode pada satu waktu untuk setiap file SQLite.

## Coba chart dan mapping

1. Pilih H1, H4, D, W, atau M dari toolbar. Gulir roda mouse untuk zoom, seret area chart untuk pan, atau gunakan tombol skala dan reset di bawah chart. Geser ke kiri untuk menambah riwayat.
2. Pilih **Zona persegi** di toolbar kiri, lalu seret antara dua titik atau klik dua titik. Pilih objek di panel untuk menyunting nama, warna, opasitas, ketebalan, dan gaya garis. Seret titik pegangan untuk mengubah ukuran. Long dan short menggunakan tiga klik untuk entry, target, dan stop.
3. Buka tab **Workspace** untuk membuat, mengubah nama, atau menyalin workspace. Tunggu indikator **Tersimpan** sebelum menutup tab. Posisi horizontal disimpan per sumber dan timeframe. Undo dan redo tersedia selama sesi browser.
4. Gunakan **Clean view** untuk melihat chart tanpa objek. Klik lagi untuk kembali. Jika menggambar saat Clean view aktif, aplikasi membuat mapping baru. Mapping sebelumnya tersedia melalui pemilih mapping.
5. Gunakan **Template gaya** untuk menyimpan gaya objek terpilih atau gaya drawing baru. Template menyimpan gaya, sedangkan mapping menyimpan objek dan koordinatnya.

## Data dan pengolahan sesi

- **Kelola data** memuat dan menyimpan arsip bulanan Dukascopy BID H1. Aplikasi mengunduh satu arsip pada satu waktu, melewati arsip yang sudah tercakup, mematuhi `Retry-After`, dan menyimpan progres antarbulan. Satu pekerjaan mencakup sekitar 12 bulan. Saat pan mencapai awal cache Dukascopy, aplikasi mencoba memuat bulan sebelumnya.
- **Impor CSV H1** menerima UTF-8 dengan header `timestamp,open,high,low,close` dan kolom opsional `volume`. Gunakan waktu buka candle dalam ISO 8601 dengan offset eksplisit, misalnya `2025-09-08T03:00:00Z`, atau Unix epoch dalam detik. Timestamp harus tepat pada awal jam UTC. Pilih sumber **Impor CSV** untuk melihat hasilnya. Simpan hanya data XAUUSD BID ke sumber impor ini.
- Sesi New York berlangsung 18.00 hingga 17.00 dengan DST historis. Pada 4 Desember 2026, H4 pukul 02.00 WIB memiliki jendela nominal 19.00–23.00 UTC pada 3 Desember, dengan tiga H1 aktif dari 19.00 sampai penutupan 22.00 UTC. Jeda dan akhir pekan dikeluarkan dari agregasi dan hitungan gap. Hari libur khusus penyedia masih dapat muncul sebagai gap.
- Pengaturan **Normalisasi open Daily, Weekly, dan Monthly** menggunakan close aktual sesi perdagangan sebelumnya jika tersedia. Data mentah dipertahankan. Jika close sesi sebelumnya belum tersedia, chart memakai open mentah dan menampilkan penanda ketika candle diinspeksi. Minggu dan bulan mengikuti tanggal perdagangan New York.
- Harga mentah disimpan dengan representasi desimal. Jam internal memakai UTC dan tampilan awal memakai WIB. Status candle dan rentang gap dihitung dari jam perdagangan yang diharapkan. Chart memuat segmen historis dari cache saat pergantian timeframe.

## Alert

Buat alert pada tab **Alert**. Jika objek garis horizontal atau sinar horizontal dipilih, level awal formulir mengikuti objek tersebut. Kondisi yang tersedia adalah melintas naik, melintas turun, dan sentuh. Sentuh mencakup harga pada level atau dua tick berurutan yang mengapit level. Alert berulang aktif kembali saat harga meninggalkan kondisi pemicu. Riwayat disimpan dan notifikasi muncul dalam aplikasi saat tab terbuka.

Rangea belum memiliki konektor JForex/FIX yang siap pakai. Untuk memasang bridge yang mengambil tick XAUUSD BID dari sumber Dukascopy, isi `TRADE_LIVE_TOKEN` dan kirim `POST /api/live/ticks` dengan header `Authorization: Bearer <token>` serta JSON `{"timestamp": <epoch_utc_dalam_detik>, "price": <harga_bid>}`. Saat backend dan bridge tetap berjalan, evaluasi tetap berjalan walaupun tab ditutup. Tick lama, duplikat, atau tidak urut dilewati atau ditolak. Tick pertama setelah jeda membentuk baseline baru. Unduhan, Demo, dan CSV tidak masuk evaluator. Feed ini menggerakkan alert. Chart mengambil candle dari sumber historis yang dipilih.

Isi `TELEGRAM_BOT_TOKEN` dan `TELEGRAM_CHAT_ID` hanya jika Anda ingin backend meneruskan event baru melalui Telegram. Status pengiriman disimpan pada log API. Pengujian lokal dilakukan tanpa mengirim pesan eksternal.

## Verifikasi dan batas saat ini

```powershell
python -m unittest discover -s backend/tests -v
cd frontend
npm run build
npm run build:streamlit
```

Pengujian mencakup OHLC, DST, jeda harian, akhir pekan, gap, normalisasi open dan batas high/low, pengelompokan minggu/bulan, penyimpanan drawing, cache dan retry, serta alert duplikat. Di Streamlit lokal, Chrome memverifikasi penggambaran zona, pergantian timeframe, Clean view, pemulihan setelah refresh, ekspor dan impor workspace, pembuatan alert, serta impor CSV. Penerimaan tick sintetis melalui API Streamlit terpicu satu kali ketika duplikat dikirim. Deployment Community Cloud belum dijalankan.

Endpoint arsip H1 dan M1 Dukascopy mengembalikan HTTP 429 saat diverifikasi dari lingkungan ini. Parser BI5 telah diuji dengan rekaman sintetis terkompresi. Sampel H1 pengguna, weekly September 2025, dan harga H4 Desember 2026 belum dicocokkan dengan arsip Dukascopy atau FOREX.com. Versi ini hanya mengunduh H1. Koneksi live Dukascopy belum diverifikasi.

Chart menggunakan Lightweight Charts™ 5.3.0, berlisensi Apache 2.0, dengan drawing melalui API series primitive. [Rilis 5.3.0](https://github.com/tradingview/lightweight-charts/releases/tag/v5.3.0) · [Dokumentasi primitive](https://tradingview.github.io/lightweight-charts/docs/plugins/series-primitives) · [Lisensi](frontend/public/LICENSE-lightweight-charts.txt) · [Notice](frontend/public/NOTICE.txt)
