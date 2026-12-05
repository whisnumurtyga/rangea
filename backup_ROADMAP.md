# Trade Mastery — Roadmap

Proyek untuk membangun dan menguji strategi trading. Tahap awal berfokus pada fondasi data dan chart dengan candle replay untuk backtest manual.

## Phase 1 — Data, Candlestick Chart, dan Replay Manual

### Tujuan

Bisa mengambil data historis, menggambar candlestick dengan benar, dan memutar ulang pergerakan harga tanpa melihat candle masa depan.

### 1. Tentukan cakupan awal

- [ ] Pilih satu market dan instrumen pertama.
- [ ] Pilih satu sumber data historis.
- [ ] Pilih satu timeframe awal.
- [ ] Tentukan periode historis yang ingin digunakan.
- [ ] Tentukan timezone tampilan; simpan timestamp secara konsisten dalam UTC.

### 2. Tarik, validasi, dan simpan data

- [ ] Ambil data historis OHLCV: timestamp, open, high, low, close, dan volume.
- [ ] Simpan data secara lokal agar bisa dipakai ulang tanpa mengunduh lagi.
- [ ] Urutkan candle berdasarkan waktu dan cegah timestamp duplikat.
- [ ] Deteksi data tidak valid dan candle yang hilang sesuai jadwal perdagangan market.
- [ ] Bedakan candle yang sudah close dan candle yang masih berjalan; gunakan candle yang sudah close untuk replay historis.

### 3. Recreate / draw candlestick

- [ ] Render candlestick dari data OHLCV yang tersimpan.
- [ ] Tampilkan volume, sumbu harga, dan sumbu waktu.
- [ ] Sediakan zoom, geser chart, dan informasi OHLCV saat candle disorot.
- [ ] Cocokkan sampel timestamp dan OHLCV dengan sumber data untuk memastikan chart akurat.

### 4. Replay sederhana

- [ ] Pengguna bisa memilih titik awal replay dari data yang tersedia.
- [ ] Tampilkan histori sampai titik awal, lalu sembunyikan semua candle setelahnya.
- [ ] Tambahkan tombol next candle untuk membuka satu candle berikutnya.
- [ ] Tambahkan play/pause dan pengaturan kecepatan replay.
- [ ] Tambahkan reset untuk kembali ke titik awal replay.
- [ ] Pastikan zoom, geser chart, dan informasi OHLCV tidak membocorkan candle masa depan.
- [ ] Hentikan playback ketika mencapai akhir data.

### Kriteria selesai

- [ ] Satu instrumen dan satu timeframe dapat dimuat untuk periode historis yang dipilih.
- [ ] Data tersimpan dapat dibuka kembali dan menghasilkan chart yang sama.
- [ ] Sampel candle cocok dengan sumber data.
- [ ] Replay manual dan otomatis berjalan berurutan tanpa melewati atau menggandakan candle.
- [ ] Pause, perubahan kecepatan, dan reset berfungsi dengan benar.
- [ ] Candle masa depan hanya terlihat setelah replay maju.

### Batas scope

Phase 1 berfokus pada data historis, chart, dan replay untuk pengamatan manual. Live data, indikator, simulasi entry/SL/TP, jurnal trade, perhitungan performa, dan strategi otomatis belum masuk scope.

## Phase 2

## Phase 3

## Phase 4
