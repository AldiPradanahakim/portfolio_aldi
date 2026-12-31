import type { CategoryId, L, Project } from './types';

/**
 * Isi berkas ini diambil dari repositori nyata di mesin pengembang, bukan dari
 * daftar fitur yang dibayangkan. Tidak ada angka, klien, atau tautan yang
 * dikarang: setiap klaim bisa ditelusuri ke kode masing-masing proyek.
 */

export const CATEGORIES: { id: CategoryId; label: L }[] = [
  { id: 'iot-realtime', label: { id: 'IoT & Realtime', en: 'IoT & Realtime' } },
  { id: 'pos-retail', label: { id: 'POS & Ritel', en: 'POS & Retail' } },
  { id: 'marketplace', label: { id: 'Marketplace', en: 'Marketplace' } },
  { id: 'web-app', label: { id: 'Aplikasi Web', en: 'Web Application' } },
  { id: 'game', label: { id: 'Game & Multimedia', en: 'Games & Multimedia' } },
  { id: 'desktop', label: { id: 'Aplikasi Desktop', en: 'Desktop Application' } },
];

export const PROJECTS: Omit<Project, 'order'>[] = [
  {
    slug: 'af-gps-tracker',
    name: 'AF GPS Tracker',
    category: 'iot-realtime',
    year: '2026',
    featured: true,
    status: 'shipped',
    role: {
      id: 'Perancang & pengembang tunggal — firmware perangkat, backend, dan antarmuka',
      en: 'Sole designer and developer — device firmware, backend, and interface',
    },
    tagline: {
      id: 'Platform web pelacakan kendaraan GPS realtime — peta, geofence, riwayat, dan laporan PDF — yang tersambung langsung ke perangkat lapangan lewat MQTT.',
      en: 'A realtime GPS vehicle tracking web platform — map, geofences, history, and PDF reports — wired straight to field devices over MQTT.',
    },
    summary: {
      id: 'AF GPS Tracker adalah platform web pelacakan kendaraan GPS: peta Leaflet realtime, geofence radius/wilayah administratif/polygon, riwayat perjalanan yang bisa diputar ulang, notifikasi, dashboard admin, dan ekspor PDF — semuanya dipakai dari peramban. Di bawahnya ada sisi perangkat yang sungguhan: firmware ESP mempublikasikan lokasi lewat MQTT dan setiap payload diverifikasi dengan tanda tangan HMAC-SHA256 milik perangkat sebelum dipercaya. Dibangun dengan Laravel 13, PHP 8.3, dan PostgreSQL 14 sebagai tugas akhir.',
      en: 'AF GPS Tracker is a GPS vehicle tracking web platform: a realtime Leaflet map, radius/administrative-region/polygon geofences, trip history that can be replayed, notifications, an admin dashboard, and PDF exports — all used from the browser. Underneath sits a real device layer: ESP firmware publishes locations over MQTT, and every payload is verified against the device\u2019s own HMAC-SHA256 signature before it is trusted. Built with Laravel 13, PHP 8.3, and PostgreSQL 14 as a final thesis project.',
    },
    problem: {
      id: 'Pelacakan armada biasanya berhenti di titik biru di peta. Pemilik kendaraan tidak tahu apakah posisi itu benar-benar berasal dari perangkatnya, tidak punya cara memeriksa rute kemarin, dan tidak diberi tahu ketika kendaraan meninggalkan area yang seharusnya. Masalah kedua jarang dibahas: broker MQTT memverifikasi kredensial koneksi, bukan isi pesannya — siapa pun yang memegang kredensial broker bisa mengirim koordinat palsu memakai device_id milik orang lain dan mencemari seluruh riwayat.',
      en: 'Fleet tracking usually stops at a blue dot on a map. Owners cannot tell whether that position really came from their own device, have no way to inspect yesterday\u2019s route, and are never told when a vehicle leaves an area it should not. The second problem is rarely discussed: an MQTT broker authenticates the connection, not the message — anyone holding broker credentials can publish fake coordinates under someone else\u2019s device_id and poison the whole history.',
    },
    solution: {
      id: 'Setiap perangkat punya rahasia sendiri (mqtt_secret) dan menandatangani payload-nya dengan HMAC-SHA256 atas string kanonik delapan field yang urutannya identik di firmware dan di server. Server menghitung ulang tanda tangan itu dan menolak payload yang tidak cocok, sehingga device_id tidak bisa dipalsukan hanya dengan kredensial broker. Di sisi aplikasi, posisi dievaluasi terhadap tiga jenis geofence sekaligus — radius, wilayah administratif, dan polygon custom — dengan status tersimpan per area, jadi keluar dari dua area menghasilkan dua notifikasi terpisah. Semua kejadian menjadi riwayat yang bisa diputar ulang di peta dan diekspor ke PDF.',
      en: 'Each device carries its own secret (mqtt_secret) and signs its payload with HMAC-SHA256 over a canonical string of eight fields whose order is identical in the firmware and on the server. The server recomputes that signature and rejects any mismatch, so device_id cannot be forged with broker credentials alone. In the application, a position is evaluated against three kinds of geofence at once — radius, administrative region, and custom polygon — with state stored per area, so leaving two areas produces two separate notifications. Every event becomes a history that can be replayed on the map and exported to PDF.',
    },
    features: [
      {
        title: { id: 'Peta realtime dengan Leaflet & OpenStreetMap', en: 'Realtime map with Leaflet & OpenStreetMap' },
        detail: {
          id: 'Posisi terbaru, jejak perjalanan, dan penanda kendaraan digambar di atas Leaflet. Setiap payload yang bukan duplikat langsung disiarkan lewat Pusher dan diterima antarmuka melalui Laravel Echo tanpa perlu memuat ulang halaman. Inilah sisi web-nya: satu antarmuka di peramban yang menyatukan peta, panel kendaraan, geofence, riwayat, dan laporan — dipakai tanpa memasang apa pun.',
          en: 'The latest position, the travel trail, and vehicle markers are drawn on Leaflet. Every non-duplicate payload is broadcast through Pusher and received by the interface over Laravel Echo without a page reload. This is the web side of the system: one browser interface that brings together the map, the vehicle panel, geofences, history, and reports — with nothing to install.',
        },
      },
      {
        title: { id: 'Geofence radius, administratif, dan polygon', en: 'Radius, administrative, and polygon geofences' },
        detail: {
          id: 'Radius bisa dipusatkan dari lokasi rumah, posisi terakhir perangkat, atau titik manual. Geofence administratif mengikuti batas provinsi, kabupaten, kecamatan, dan kelurahan. Polygon custom digambar sendiri. Tiap geofence menyimpan statusnya sendiri, sehingga kejadian masuk dan keluar tercatat per area dan tersimpan sebagai riwayat tersendiri.',
          en: 'A radius can be centred on the home location, the device\u2019s last position, or a manual point. Administrative geofences follow province, regency, district, and village boundaries. Custom polygons are drawn by hand. Each geofence keeps its own state, so enter and exit events are recorded per area and stored as their own history.',
        },
      },
      {
        title: { id: 'Tujuh jenis notifikasi dengan tautan pelacakan', en: 'Seven notification types with a tracking link' },
        detail: {
          id: 'Keluar dan masuk geofence, berhenti, kecepatan berlebih, baterai lemah, perangkat offline, dan perangkat kembali online. Notifikasi dikirim lewat email dan WhatsApp, masing-masing berisi tautan bertanda tangan ke posisi terkait supaya peta yang terbuka selalu cocok dengan isi pesannya.',
          en: 'Geofence exit and enter, stop, overspeed, low battery, device offline, and device back online. Notifications go out over email and WhatsApp, each carrying a signed link to the relevant position, so the map that opens always matches the message it came from.',
        },
      },
      {
        title: { id: 'Deteksi berhenti & kecepatan berlebih yang bisa diatur', en: 'Configurable stop & overspeed detection' },
        detail: {
          id: 'Ambang durasi berhenti dan batas kecepatan diatur per kendaraan. Riwayat berhenti tetap dicatat pada setiap payload; pengaturannya hanya menentukan kapan notifikasi dikirim, supaya laporan tidak pernah kehilangan data karena sebuah peringatan dimatikan.',
          en: 'The stop-duration threshold and speed limit are configured per vehicle. Stop history is recorded on every payload; the setting only decides when a notification is sent, so reports never lose data because an alert was muted.',
        },
      },
      {
        title: { id: 'Riwayat perjalanan, playback rute, dan ekspor PDF', en: 'Trip history, route playback, and PDF export' },
        detail: {
          id: 'Perjalanan dipisah otomatis dan bisa diputar ulang di peta. Riwayat perjalanan maupun riwayat berhenti bisa diunduh sebagai PDF (dompdf), dengan batas jumlah baris yang dihitung dari memory_limit server sehingga ekspor yang terlalu besar gagal dengan pesan jelas, bukan mati diam-diam.',
          en: 'Trips are segmented automatically and can be replayed on the map. Both travel and stop history download as PDF (dompdf), with a row cap derived from the server\u2019s memory_limit, so an oversized export fails with a clear message instead of dying silently.',
        },
      },
      {
        title: { id: 'Aktivasi perangkat per akun & dashboard admin', en: 'Per-account device activation & admin dashboard' },
        detail: {
          id: 'Akun dibuat lewat alur aktivasi perangkat memakai device ID dan kata sandi perangkat, dengan pembatasan lima percobaan per menit. Admin punya dashboard tersendiri untuk mengelola pengguna dan perangkat, termasuk mengunduh daftar perangkat sebagai PDF.',
          en: 'Accounts are created through a device activation flow using the device ID and device password, rate-limited to five attempts per minute. Admins get a separate dashboard for managing users and devices, including a PDF export of the device list.',
        },
      },
      {
        title: { id: 'Ingest GPS lewat MQTT', en: 'GPS ingest over MQTT' },
        detail: {
          id: 'Sisi perangkat dimulai di sini: perangkat mempublikasikan lokasinya ke topik gps/+/location melalui broker MQTT memakai php-mqtt/client, dengan QoS 1, auto-reconnect (10 percobaan, jeda 3 detik), dan dukungan TLS. Subscriber berjalan sebagai proses tersendiri sehingga ingest tidak bergantung pada siklus request web, dan data yang masuk langsung menjadi bagian dari antarmuka di atasnya.',
          en: 'The device side starts here: devices publish their location to the gps/+/location topic through an MQTT broker using php-mqtt/client, at QoS 1 with auto-reconnect (10 attempts, 3-second delay) and TLS support. The subscriber runs as its own process, so ingest never depends on the web request cycle, and whatever arrives flows straight into the interface above it.',
        },
      },
      {
        title: { id: 'Tanda tangan payload HMAC-SHA256 per perangkat', en: 'Per-device HMAC-SHA256 payload signing' },
        detail: {
          id: 'MQTTSignatureService menyusun string kanonik dari message_id, lat, lng, speed, heading, battery, satellite, dan received_at, lalu membandingkannya dengan hash_equals. Perangkat yang punya kredensial broker tetap tidak bisa mengirim data atas nama perangkat lain, dan rahasia tiap perangkat bisa diperiksa lewat perintah artisan.',
          en: 'MQTTSignatureService builds a canonical string from message_id, lat, lng, speed, heading, battery, satellite, and received_at, then compares it using hash_equals. A device holding broker credentials still cannot publish on behalf of another device, and each device\u2019s secret can be inspected through an artisan command.',
        },
      },
      {
        title: { id: 'Firmware ESP untuk perangkat lapangan', en: 'ESP firmware for the field device' },
        detail: {
          id: 'Firmware Arduino/ESP (afgps_prod) membaca modul GPS, menyusun payload, menghitung tanda tangan yang sama dengan yang diharapkan server, lalu mempublikasikannya ke broker. Versi lokal disediakan untuk pengujian tanpa perangkat fisik.',
          en: 'The Arduino/ESP firmware (afgps_prod) reads the GPS module, assembles the payload, computes the same signature the server expects, and publishes it to the broker. A local build is included for testing without physical hardware.',
        },
      },
      {
        title: { id: 'Konfigurasi deploy untuk server produksi', en: 'Production deploy configuration' },
        detail: {
          id: 'Queue worker dan MQTT subscriber dijaga Supervisor, penjadwal dijalankan lewat cron, dan alur deploy memuat langkah queue:restart serta cache konfigurasi. Panduannya dipisah antara pengembangan dan produksi karena keduanya memang berbeda.',
          en: 'The queue worker and MQTT subscriber are kept alive by Supervisor, the scheduler runs from cron, and the deploy flow includes queue:restart and config caching. The guide is split between development and production because the two genuinely differ.',
        },
      },
    ],
    metrics: [
      { value: '3', label: { id: 'jenis geofence', en: 'geofence types' } },
      { value: '7', label: { id: 'jenis notifikasi', en: 'notification types' } },
      { value: '23', label: { id: 'migrasi database', en: 'database migrations' } },
      { value: '13', label: { id: 'berkas uji PHPUnit', en: 'PHPUnit test files' } },
    ],
    stack: [
      'Laravel 13',
      'PHP 8.3',
      'PostgreSQL 14',
      'MQTT (php-mqtt/client)',
      'Blade',
      'Tailwind CSS',
      'Alpine.js',
      'Vite',
      'Leaflet',
      'Pusher + Laravel Echo',
      'dompdf',
      'PHPUnit',
      'Supervisor',
      'ESP / Arduino',
    ],
    cover: '/images/projects/af-gps-tracker.webp',
    gallery: [
      '/images/projects/af-gps-tracker.webp',
      '/images/projects/af-gps-tracker-02.svg',
      '/images/projects/af-gps-tracker-03.svg',
    ],
    links: {},
  },

  {
    slug: 'kasir-pos',
    name: 'POS Toko Hakim',
    category: 'pos-retail',
    year: '2026',
    featured: true,
    status: 'shipped',
    role: {
      id: 'Pengembang tunggal — skema database, backend, dan antarmuka',
      en: 'Sole developer — database schema, backend, and interface',
    },
    tagline: {
      id: 'Aplikasi kasir grosir sembako: transaksi, stok, dan laporan — tetap jalan saat internet mati.',
      en: 'A grocery point-of-sale: transactions, stock, and reports — still working when the internet drops.',
    },
    summary: {
      id: 'POS Toko Hakim adalah aplikasi kasir untuk toko grosir sembako: rokok, minuman, dan sembako. Kasir mencari atau memindai barcode produk, memilih satuannya, memasukkan uang tunai, lalu mencetak struk; stok berkurang otomatis dan transaksi yang sudah tercetak bersifat final. Aplikasi ini juga tetap jalan saat internet mati — transaksi disimpan lebih dulu di perangkat lewat IndexedDB, lalu dikirim ke server otomatis begitu koneksi kembali tanpa menghasilkan transaksi ganda, dan seluruhnya bisa dipasang sebagai PWA. Spesifikasi awal mengunci Laravel 11 dengan Sanctum, tetapi atas permintaan pemilik proyek diganti menjadi Express 5 dengan PostgreSQL dan React 18 + TypeScript.',
      en: 'POS Toko Hakim is a point-of-sale for a mixed grocery wholesaler: cigarettes, drinks, and staples. The cashier searches or scans a product barcode, picks the unit, enters the cash tendered, and prints the receipt; stock decrements automatically and a printed sale is final. It also keeps working when the internet drops — a sale is written to the device through IndexedDB first, then sent to the server automatically once the connection returns without producing duplicates, and the whole thing installs as a PWA. The original specification locked in Laravel 11 with Sanctum, but at the project owner\u2019s request it was replaced with Express 5 on PostgreSQL and React 18 + TypeScript.',
    },
    problem: {
      id: 'Toko grosir yang masih mencatat penjualan dengan tangan menghadapi beberapa masalah sekaligus: stok di buku tidak pernah cocok dengan barang di rak, harga yang berubah sulit ditelusuri kembali, dan laporan harian harus dihitung ulang setiap malam. Masalah berikutnya muncul begitu kasir memakai tablet: internet toko putus, dan transaksi yang sedang dilayani ikut hilang bersama koneksinya.',
      en: 'A wholesale shop still recording sales by hand faces several problems at once: stock in the book never matches the shelf, prices that change are hard to trace back, and the daily report has to be recalculated every night. The next one appears as soon as the cashier uses a tablet: the shop internet drops, and the sale being served disappears along with the connection.',
    },
    solution: {
      id: 'Seluruh alur kasir berjalan di satu layar yang tidak menggulir, dengan pencarian produk, pemindaian barcode, satuan yang bisa dikonversi, dan kalkulator angka besar untuk menghitung kembalian di tablet. Transaksi disimpan lokal lebih dulu, lalu dikirim memakai uuid yang sama sehingga server mengenali kiriman ulang dan tidak membuat transaksi kedua. Aturan stok ditegakkan di server: penjualan yang membuat stok minus ditolak dengan pesan yang menyebut sisa dan kebutuhan stok, kecuali superadmin sudah memberi izin untuk produk itu — sedangkan barang masuk, pembelian, retur, dan opname tidak pernah diblokir. Harga dan isi satuan disalin ke baris penjualan saat transaksi dibuat, jadi mengubah harga besok tidak mengubah struk kemarin, dan kasir yang menimpa harga wajib menuliskan alasannya.',
      en: 'The whole cashier flow runs on one screen that does not scroll, with product search, barcode scanning, convertible units, and a large-button calculator for working out change on a tablet. A sale is stored locally first, then sent with the same uuid so the server recognises a resend and never creates a second transaction. Stock rules are enforced on the server: a sale that would push stock negative is rejected with a message naming the remaining and required stock, unless the superadmin has allowed it for that product — while stock-in, purchases, returns, and stocktakes are never blocked. Price and unit size are copied onto the sale line when the transaction is created, so changing a price tomorrow never rewrites yesterday\u2019s receipt, and a cashier who overrides a price must write down the reason.',
    },
    features: [
      {
        title: { id: 'Kasir dalam satu layar penuh', en: 'The cashier on one full screen' },
        detail: {
          id: 'Halaman kasir sengaja tidak menggulir sejak ukuran tablet; yang bergulir hanya daftar hasil cari dan tabel keranjang. Qty diubah langsung dari barisnya lewat tombol − dan +, sedangkan mengetuk nama barang atau angkanya membuka pop up untuk mengubah qty, menimpa harga, atau menghapus barisnya. Nama pelanggan hanya menerima huruf, dan setiap baris bernomor supaya kasir bisa menyebut "barang nomor tiga" saat memeriksa keranjang bersama pembeli.',
          en: 'The cashier page deliberately does not scroll from tablet size upward; only the search results and the cart table scroll. Quantity is changed straight from its row with − and + buttons, while tapping a product name or its figure opens a pop-up to change the quantity, override the price, or drop the line. The customer name accepts letters only, and every row is numbered so the cashier can say "item number three" while checking the cart together with the buyer.',
        },
      },
      {
        title: { id: 'Satuan bertingkat dan satuan hitung per produk', en: 'Multi-level units and a per-product counting unit' },
        detail: {
          id: 'Satu produk punya beberapa satuan dengan isi masing-masing — satu dus berisi sekian slop, satu slop berisi sekian bungkus — dan stok disimpan dalam satuan terkecil sehingga penjualan eceran maupun grosir mengurangi angka yang sama. Superadmin menentukan satuan hitung yang dipakai menampilkan stok (misalnya "dus" untuk rokok) lewat kolom tersendiri di produk, dan kalau belum dipilih server jatuh ke satuan terbesar milik produk itu. Alias nama dan barcode disimpan terpisah supaya pemindaian tetap cepat.',
          en: 'One product carries several units with their own contents — a crate holds so many packs, a pack holds so many pieces — and stock is stored in the smallest unit so both retail and wholesale sales decrement the same figure. The superadmin sets the counting unit used to display stock (a crate for cigarettes, say) through a dedicated column on the product, and when it is unset the server falls back to that product\u2019s largest unit. Name aliases and barcodes live in their own table so scanning stays fast.',
        },
      },
      {
        title: { id: 'Aturan stok minus yang bisa dibuka per produk', en: 'A negative-stock rule that can be opened per product' },
        detail: {
          id: 'Penjualan yang membuat stok minus ditolak dengan pesan yang menyebut sisa dan kebutuhan stok, dan izinnya diberikan superadmin per produk dari halaman stok. Pemeriksaannya berjalan di dalam transaksi database yang sama: baris produknya dikunci lebih dulu, baru stoknya dibaca, supaya dua kiriman yang datang bersamaan tidak sama-sama lolos dari stok yang sama. Barang yang benar-benar datang atau keluar — pembelian, stok masuk, retur, dan opname — tidak pernah diblokir.',
          en: 'A sale that would push stock negative is rejected with a message naming the remaining and required stock, and the superadmin grants the exception per product from the stock page. The check runs inside the same database transaction: product rows are locked first and stock is read after, so two deliveries arriving at once cannot both pass on the same stock. Goods that genuinely arrive or leave — purchases, stock-in, returns, and stocktakes — are never blocked.',
        },
      },
      {
        title: { id: 'Offline-first: transaksi tersimpan di perangkat lebih dulu', en: 'Offline-first: the sale is stored on the device first' },
        detail: {
          id: 'Master data produk, satuan, pengaturan, dan stok ditarik sekali ke IndexedDB lewat Dexie, sehingga pencarian produk dan barcode tetap jalan tanpa koneksi. Transaksi yang disimpan saat offline masuk ke antrean lokal dan dikirim satu per satu berurutan; yang ditolak server ditandai gagal beserta pesannya, bukan dihapus diam-diam. Sinkronisasi berjalan sendiri saat aplikasi dibuka, saat koneksi kembali, dan berkala selama aplikasi terbuka.',
          en: 'Product, unit, settings, and stock data are pulled once into IndexedDB through Dexie, so product and barcode search keep working without a connection. Sales saved while offline go into a local queue and are sent one at a time in order; anything the server rejects is flagged as failed together with its message instead of being dropped quietly. Synchronisation runs by itself when the app opens, when the connection returns, and periodically while the app is open.',
        },
      },
      {
        title: { id: 'Sinkronisasi yang tidak menghasilkan transaksi ganda', en: 'Synchronisation that never duplicates a sale' },
        detail: {
          id: 'Setiap transaksi dibuat dengan uuid di perangkat, dan server memeriksa uuid itu dua kali: sebelum memproses, lalu sekali lagi di dalam transaksi database sebelum barisnya dibuat. Kiriman ulang dari antrean karena koneksi putus di tengah jalan karena itu dijawab dengan transaksi yang sama, bukan transaksi baru. Stok yang ditampilkan di perangkat juga dikurangi lagi dengan transaksi yang masih mengantre, supaya angka di layar tidak menunggu server.',
          en: 'Every sale is created with a uuid on the device, and the server checks that uuid twice: before processing, then again inside the database transaction before the row is written. A resend from the queue after a dropped connection is therefore answered with the same sale, not a new one. The stock shown on the device is also reduced by sales still waiting in the queue, so the figure on screen does not wait for the server.',
        },
      },
      {
        title: { id: 'Bisa dipasang sebagai PWA', en: 'Installable as a PWA' },
        detail: {
          id: 'Aplikasi dibangun dengan service worker dan manifest sehingga bisa dipasang ke desktop dan dibuka di jendelanya sendiri tanpa tampilan peramban. Permintaan master data ke server memakai strategi jaringan dulu dengan batas tunggu lima detik, lalu jatuh ke salinan terakhir yang tersimpan — jadi aplikasi tetap terbuka dan tetap bisa melayani penjualan meski server tidak terjangkau.',
          en: 'The app ships a service worker and manifest, so it installs to the desktop and opens in its own window without browser chrome. Requests for master data use a network-first strategy with a five-second timeout, then fall back to the last stored copy — so the app still opens and can still serve sales even when the server is unreachable.',
        },
      },
      {
        title: { id: 'Snapshot harga dan alasan saat harga ditimpa', en: 'Price snapshots and a written reason for overrides' },
        detail: {
          id: 'Setiap baris penjualan menyimpan harga jual, harga modal, dan isi satuan yang berlaku saat transaksi dibuat, sehingga laporan laba kotor dihitung dari angka yang benar-benar dipakai hari itu. Kasir boleh menimpa harga saat melayani, tetapi server menolak transaksi yang harganya berubah tanpa alasan tertulis, dan harga yang ditimpa tercatat sebagai baris tersendiri di laporan perubahan harga.',
          en: 'Every sale line stores the selling price, the cost price, and the unit size in force when the transaction was created, so the gross-profit report is computed from the figures actually used that day. A cashier may override a price while serving, but the server rejects a transaction whose price changed without a written reason, and overridden prices are recorded as their own row in the price-change report.',
        },
      },
      {
        title: { id: 'Tunai saja, nomor struk per tahun, cetak 58 mm', en: 'Cash only, per-year receipt numbers, 58 mm printing' },
        detail: {
          id: 'Toko hanya menerima tunai, jadi aturan itu dipasang sebagai batasan di database dan pilihan pembayaran lain dihapus dari sistem, termasuk pengaturan gambar QRIS. Nomor struk diambil dari penghitung per tahun yang dinaikkan di dalam transaksi yang sama, dengan format INV-<tahun>-<6 digit> — cukup untuk ribuan transaksi setahun, dan struk lama tidak mungkin bertabrakan karena formatnya berbeda. Struk dicetak lewat peramban dengan ukuran kertas 58 mm, tanpa pustaka printer khusus.',
          en: 'The shop takes cash only, so that rule is enforced as a database constraint and the other payment options were removed from the system, including the QRIS image setting. The receipt number comes from a per-year counter incremented inside the same transaction, in the form INV-<year>-<6 digits> — enough for thousands of sales a year, and older receipts cannot collide because their format differs. Receipts print through the browser at 58 mm paper size, with no dedicated printer package.',
        },
      },
      {
        title: { id: 'Barang masuk lewat foto struk supplier', en: 'Stock-in from a photo of the supplier receipt' },
        detail: {
          id: 'Halaman stok masuk bisa membaca foto struk belanja: gambarnya diperkecil, dijadikan abu-abu, dan kontrasnya direntangkan lebih dulu supaya huruf tipis tidak hilang, lalu teksnya dibaca dengan mesin OCR berbahasa Indonesia. Hasilnya diurai menjadi baris barang — nama, qty, harga, subtotal — dengan baris total dan pembayaran diabaikan, dan setiap nama dicocokkan ke produk yang sudah ada sebagai usulan yang masih bisa dikoreksi. Pembelian dari supplier sendiri dicatat tanpa harga beli, hanya nama barang dan jumlahnya, sesuai kebiasaan pemilik toko.',
          en: 'The stock-in page can read a photo of a shopping receipt: the image is scaled down, turned greyscale, and contrast-stretched first so thin letters do not vanish, then the text is read with an Indonesian-language OCR engine. The result is parsed into item lines — name, quantity, price, subtotal — with total and payment lines ignored, and each name is matched against existing products as a suggestion that stays editable. Purchases from a supplier are themselves recorded without a purchase price, just the product name and quantity, matching how the shop owner actually works.',
        },
      },
      {
        title: { id: 'Dashboard, laporan, dan saran pembelian CSV', en: 'Dashboard, reports, and purchase suggestions as CSV' },
        detail: {
          id: 'Dashboard merangkum penjualan, stok menipis, kas, dan hutang/piutang, lalu menambahkan saran pembelian: produk yang stoknya tipis dibanding kecepatan jualnya, dihitung per satuan hitung produk itu sendiri. Saran itu bisa diunduh sebagai CSV siap dibawa ke supplier, dan laporan lain seperti arus kas serta arus stok juga tersedia dalam CSV di samping tampilan tabelnya.',
          en: 'The dashboard summarises sales, low stock, cash, and debts/receivables, then adds purchase suggestions: products whose stock is thin relative to how fast they sell, computed in each product\u2019s own counting unit. Those suggestions download as a CSV ready to take to the supplier, and other reports such as cash flow and stock flow are available as CSV alongside their table view.',
        },
      },
      {
        title: { id: 'Dua peran dengan hapus permanen khusus superadmin', en: 'Two roles, with permanent deletion for the superadmin only' },
        detail: {
          id: 'Kasir melayani penjualan, mencetak ulang struk, melihat stok, dan menambah stok masuk. Superadmin mendapat semuanya ditambah pengelolaan produk, kategori, satuan, dan pengguna, halaman laporan dan dashboard, serta pengaturan identitas toko; pembatasannya dipasang di kedua sisi, sebagai middleware di server dan penjaga rute di antarmuka. Transaksi yang sudah tersimpan bersifat final: tidak ada tombol pembatalan, dan satu-satunya koreksi adalah hapus permanen yang hanya muncul untuk superadmin, dengan pilihan apakah stoknya dikembalikan atau tidak.',
          en: 'The cashier serves sales, reprints receipts, views stock, and records stock-in. The superadmin gets all of that plus product, category, unit, and user management, the report and dashboard pages, and the shop identity settings; the restriction is enforced on both sides, as middleware on the server and a route guard in the interface. A stored sale is final: there is no cancel button, and the only correction is a permanent delete that appears for the superadmin alone, with a choice of whether stock is restored or not.',
        },
      },
    ],
    metrics: [
      { value: '18', label: { id: 'tabel PostgreSQL', en: 'PostgreSQL tables' } },
      { value: '12', label: { id: 'modul rute backend', en: 'backend route modules' } },
      { value: '6', label: { id: 'berkas migrasi', en: 'migration files' } },
      { value: '2', label: { id: 'peran pengguna', en: 'user roles' } },
    ],
    stack: [
      'Node.js 20',
      'Express 5',
      'PostgreSQL',
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Zustand',
      'Dexie (IndexedDB)',
      'vite-plugin-pwa',
    ],
    cover: '/images/projects/kasir-pos.webp',
    gallery: ['/images/projects/kasir-pos.webp'],
    links: {},
  },

  {
    slug: 'skillconnect',
    name: 'SkillConnect',
    category: 'marketplace',
    year: '2025',
    featured: false,
    status: 'shipped',
    role: {
      id: 'Perancang skema database dan pengembang backend',
      en: 'Database schema designer and backend developer',
    },
    tagline: {
      id: 'Marketplace jasa yang menghubungkan freelancer dengan klien, lengkap dengan pembayaran dan chat realtime.',
      en: 'A services marketplace connecting freelancers with clients, complete with payments and realtime chat.',
    },
    summary: {
      id: 'Platform marketplace jasa dengan delapan modul backend berarsitektur Domain-Driven Design: pengguna, layanan, pesanan, payment gateway, ulasan, chat, dashboard admin, dan rekomendasi. Antarmuka React 18 disusun dengan pola Atomic Design. Dikerjakan sebagai proyek capstone tim pada semester tujuh, mencakup alur dari pemesanan sampai pembayaran dan ulasan. Bagian saya di proyek tim ini ada dua: merancang skema database-nya — 25 tabel yang menampung akun, layanan, pesanan, escrow, ulasan, chat, dan pencairan dana — dan mengerjakan backend di atasnya; kedelapan modul itu dibagi ke seluruh anggota tim, bukan dikerjakan sendirian.',
      en: 'A services marketplace with eight backend modules built on Domain-Driven Design: users, services, orders, payment gateway, reviews, chat, admin dashboard, and recommendations. The React 18 interface follows the Atomic Design pattern. Built as a team capstone project in the seventh semester, covering the flow from booking through payment and review. My part in this team project came in two pieces: designing the database schema — 25 tables covering accounts, services, orders, escrow, reviews, chat, and payouts — and building the backend on top of it; those eight modules were split across the whole team rather than built solo.',
    },
    problem: {
      id: 'Freelancer lokal biasanya mencari klien lewat pesan pribadi dan media sosial. Tidak ada tempat menampilkan jasa secara terstruktur, tidak ada alur pemesanan yang jelas, dan tidak ada cara menahan pembayaran sampai pekerjaan selesai — sehingga risiko ditanggung satu pihak saja, padahal seharusnya bisa dibagi.',
      en: 'Local freelancers typically find clients through private messages and social media. There is nowhere to present services in a structured way, no clear booking flow, and no way to hold payment until the work is done — so the risk lands on one side alone when it could be shared.',
    },
    solution: {
      id: 'Pekerjaan dipecah menjadi delapan modul dengan batas tanggung jawab yang jelas sehingga tim dapat bekerja paralel tanpa saling menimpa. Alur pesanan mengikat klien, freelancer, layanan, jadwal, dan status pembayaran dalam satu rangkaian; payment gateway menangani transaksi, sedangkan chat realtime dan notifikasi menjaga kedua pihak tetap terhubung selama pekerjaan berjalan.',
      en: 'The work is split into eight modules with clear boundaries so the team could build in parallel without collisions. The order flow binds client, freelancer, service, schedule, and payment status into one chain; the payment gateway handles the transaction, while realtime chat and notifications keep both sides connected while the work is underway.',
    },
    features: [
      {
        title: { id: 'Skema database 25 tabel yang saya rancang', en: 'The 25-table schema I designed' },
        detail: {
          id: 'Skema inilah bagian yang saya pegang: 25 tabel untuk akun dan token, profil freelancer, kategori dan sub-kategori, layanan beserta paketnya, pesanan, metode pembayaran, pembayaran, escrow, pencairan dana, ulasan, percakapan dan pesan, notifikasi, favorit, serta rekomendasi layanan. Strukturnya dibangun lewat migrasi berversi bernomor, jadi tabelnya bisa dibangun ulang berurutan di mesin mana pun dan setiap perubahan skema tercatat sebagai berkas, bukan diedit langsung di database.',
          en: 'This schema is the part I owned: 25 tables for accounts and tokens, freelancer profiles, categories and sub-categories, services with their packages, orders, payment methods, payments, escrow, payouts, reviews, conversations and messages, notifications, favourites, and service recommendations. It is built through numbered, versioned migrations, so the tables can be rebuilt in order on any machine and every schema change is recorded as a file rather than edited straight in the database.',
        },
      },
      {
        title: { id: 'Delapan modul backend berarsitektur DDD', en: 'Eight DDD-structured backend modules' },
        detail: {
          id: 'Modul user, service, order, payment, review, chat, admin, dan recommendation memisahkan tanggung jawabnya masing-masing, sehingga perubahan di satu modul tidak merembet ke modul lain dan pengerjaan paralel antar anggota tim tetap aman.',
          en: 'The user, service, order, payment, review, chat, admin, and recommendation modules keep separate responsibilities, so a change in one does not bleed into another and parallel work between team members stays safe.',
        },
      },
      {
        title: { id: 'Otentikasi JWT dengan tiga peran', en: 'JWT authentication with three roles' },
        detail: {
          id: 'Registrasi, login, profil, dan reset kata sandi lewat email. Peran client, freelancer, dan admin membuka menu serta hak akses yang berbeda dari satu basis pengguna.',
          en: 'Registration, login, profile, and password reset over email. The client, freelancer, and admin roles unlock different menus and permissions from a single user base.',
        },
      },
      {
        title: { id: 'Pemesanan jasa dengan pelacakan status', en: 'Service booking with status tracking' },
        detail: {
          id: 'Klien memesan layanan pada jadwal tertentu, dan status pesanan bergerak dari menunggu sampai selesai. Kedua pihak melihat posisi pekerjaan yang sama, sehingga pertanyaan status tidak lagi menumpuk di pesan pribadi.',
          en: 'Clients book a service for a given schedule, and the order status moves from pending through completion. Both sides see the same state of the work, so status questions stop piling up in private messages.',
        },
      },
      {
        title: { id: 'Payment gateway Midtrans dan Xendit', en: 'Midtrans and Xendit payment gateways' },
        detail: {
          id: 'Modul pembayaran menangani pembuatan transaksi, status pembayaran, dan invoice, dengan dua penyedia yang bisa dipakai bergantian tanpa mengubah alur pesanan di atasnya.',
          en: 'The payment module handles transaction creation, payment status, and invoices, with two providers that can be swapped without touching the order flow above it.',
        },
      },
      {
        title: { id: 'Chat realtime dengan Socket.io', en: 'Realtime chat over Socket.io' },
        detail: {
          id: 'Klien dan freelancer berkomunikasi langsung di dalam aplikasi, dengan riwayat percakapan yang terikat pada pesanan sehingga konteks pekerjaan tidak hilang di antara obrolan lain.',
          en: 'Client and freelancer talk directly inside the application, with conversation history bound to the order so the context of the work is never lost among other chats.',
        },
      },
      {
        title: { id: 'Ulasan dan rating setelah pekerjaan selesai', en: 'Reviews and ratings after completion' },
        detail: {
          id: 'Ulasan hanya bisa diberikan pada pesanan yang sudah selesai, sehingga reputasi freelancer dibangun dari pekerjaan nyata, bukan dari klaim di profil.',
          en: 'A review can only be left on a completed order, so a freelancer\u2019s reputation is built from real work rather than profile claims.',
        },
      },
      {
        title: { id: 'Dashboard admin dan rekomendasi layanan', en: 'Admin dashboard and service recommendations' },
        detail: {
          id: 'Admin memantau pengguna, layanan, dan transaksi dari satu tempat. Modul rekomendasi menampilkan layanan populer beserta layanan yang relevan dengan riwayat pencarian pengguna.',
          en: 'Admins monitor users, services, and transactions from one place. The recommendation module surfaces popular services alongside ones relevant to a user\u2019s search history.',
        },
      },
      {
        title: { id: 'Antarmuka React dengan Atomic Design', en: 'React interface built on Atomic Design' },
        detail: {
          id: 'Komponen disusun berlapis dari atom sampai template, dengan React Query untuk pengambilan data dan Zustand untuk state global, sehingga komponen dasar dipakai ulang di banyak halaman.',
          en: 'Components are layered from atoms up to templates, with React Query for data fetching and Zustand for global state, so base components are reused across many pages.',
        },
      },
    ],
    metrics: [
      { value: '8', label: { id: 'modul backend', en: 'backend modules' } },
      { value: '2', label: { id: 'payment gateway', en: 'payment gateways' } },
      { value: '127', label: { id: 'komponen frontend', en: 'frontend components' } },
      { value: '3', label: { id: 'peran pengguna', en: 'user roles' } },
    ],
    stack: [
      'Node.js 20',
      'Express',
      'MySQL',
      'Sequelize',
      'JWT',
      'Socket.io',
      'Midtrans',
      'Xendit',
      'Nodemailer',
      'React 18',
      'Vite',
      'Tailwind CSS',
      'React Query',
      'Zustand',
    ],
    // ponytail: no screenshot of this one, so the card and detail page render without media.
    cover: null,
    gallery: [],
    links: {},
  },

  {
    slug: 'podcentral',
    name: 'PodCentral',
    category: 'web-app',
    year: '2025',
    featured: false,
    status: 'shipped',
    role: {
      id: 'Anggota tim tugas besar — halaman baca podcast, CRUD dashboard, serta logika login, profil, dan pemutar audio',
      en: 'Course-project team member — podcast reading pages, dashboard CRUD, and the login, profile, and audio player logic',
    },
    tagline: {
      id: 'Platform podcast berbasis Laravel: katalog per genre, koleksi dan riwayat dengar, serta dashboard admin dengan laporan PDF.',
      en: 'A Laravel podcast platform: a catalogue by genre, collections and listening history, and an admin dashboard with a PDF report.',
    },
    summary: {
      id: 'PodCentral adalah platform podcast berbasis Laravel 11 dan Blade. Pendengar mendaftar, menelusuri podcast yang dikelompokkan per genre, memutarnya lewat pemutar audio yang tetap ada saat berpindah halaman, lalu menyimpan podcast ke koleksi atau membiarkannya tercatat di riwayat dengar. Admin mengelola podcast, genre, dan pengguna dari dashboard tersendiri, dan seluruh rekapnya bisa diunduh sebagai satu laporan PDF. Dikerjakan bersama tim sebagai tugas besar, bukan sendirian.',
      en: 'PodCentral is a podcast platform built on Laravel 11 and Blade. Listeners register, browse podcasts grouped by genre, play them through an audio player that stays put while pages change, then save podcasts to a collection or let them accumulate in listening history. Admins manage podcasts, genres, and users from their own dashboard, and the whole summary downloads as a single PDF report. It was built with a team as a course assignment, not solo.',
    },
    problem: {
      id: 'Podcast tersebar di banyak layanan dan tidak punya tempat menampung koleksi pribadi yang rapi. Pendengar harus mengingat sendiri podcast mana yang terakhir diputar, sementara pemilik katalog tidak punya satu tempat untuk melihat genre mana yang isinya masih sedikit atau podcast mana yang paling banyak disimpan orang.',
      en: 'Podcasts are spread across many services with nowhere tidy to keep a personal collection. Listeners have to remember for themselves which podcast they played last, while whoever owns the catalogue has no single place to see which genres are still thin or which podcasts get saved most.',
    },
    solution: {
      id: 'Katalog disusun mengikuti genre, sehingga halaman utama cukup menampilkan kelompok podcast apa adanya, tanpa penyaring yang harus disusun ulang di setiap halaman. Koleksi dan riwayat dipisah menjadi dua jalur: koleksi adalah pilihan sadar pengguna lewat tombol hati yang bisa dibatalkan, sedangkan riwayat terisi sendiri begitu sebuah podcast diputar. Untuk admin, dashboard merangkum jumlah podcast, pengguna, dan genre, lalu menyediakan tabel yang bisa diurutkan beserta tombol unduh PDF berisi rekap yang sama.',
      en: 'The catalogue follows genres, so the home page simply shows the podcast groups as they are, with no filter that has to be rebuilt on every page. Collections and history are two separate paths: a collection is a deliberate choice through a heart button that can be undone, while history fills itself in as soon as a podcast is played. For admins, the dashboard summarises podcast, user, and genre counts, then offers sortable tables and a download button for the same summary as a PDF.',
    },
    features: [
      {
        title: { id: 'Otentikasi dengan dua peran', en: 'Authentication with two roles' },
        detail: {
          id: 'Registrasi menyimpan kata sandi dalam bentuk terenkripsi dan memberi peran pengguna secara otomatis, sedangkan login mengarahkan admin ke dashboard dan pendengar ke halaman utama. Area admin dijaga middleware tersendiri yang memeriksa perannya, bukan sekadar status sudah masuk atau belum.',
          en: 'Registration stores the password encrypted and assigns the user role automatically, while login sends admins to the dashboard and listeners to the home page. The admin area is guarded by its own middleware that checks the role, not merely whether someone is logged in.',
        },
      },
      {
        title: { id: 'Katalog podcast per genre', en: 'Podcast catalogue by genre' },
        detail: {
          id: 'Halaman utama menyusun podcast ke dalam kelompok genre, masing-masing berisi kartu dengan gambar sampul, foto dan nama penulis, potongan deskripsi, serta tanggal rilis. Halaman detail menampilkan durasi yang dibaca dalam jam dan menit, genre, deskripsi lengkap, dan tautan ke semua podcast penulis yang sama.',
          en: 'The home page arranges podcasts into genre groups, each holding cards with the cover image, the author photo and name, a description excerpt, and the release date. The detail page shows the duration read out in hours and minutes, the genre, the full description, and a link to every podcast by the same author.',
        },
      },
      {
        title: { id: 'Pemutar audio yang bertahan saat berpindah halaman', en: 'An audio player that survives page changes' },
        detail: {
          id: 'Tombol putar di kartu maupun di halaman detail membuka pemutar yang menempel di bagian bawah layar, dengan bilah kemajuan yang bisa diklik untuk melompat ke bagian tertentu, pengatur volume, dan tombol untuk membuka halaman detail podcast yang sedang diputar.',
          en: 'The play button on a card and on the detail page opens a player pinned to the bottom of the screen, with a progress bar you can click to jump, a volume control, and a button that opens the detail page of whatever is playing.',
        },
      },
      {
        title: { id: 'Koleksi yang bisa ditandai dan dibatalkan', en: 'A collection you can toggle' },
        detail: {
          id: 'Tombol hati di halaman detail menambah atau mencabut podcast dari koleksi pengguna lewat satu permintaan yang sama, dan halaman koleksi menampilkannya sebagai kisi kartu beserta genrenya. Setiap pengguna punya satu koleksi yang dibuat otomatis saat pertama kali dipakai.',
          en: 'The heart button on the detail page adds or removes a podcast from the user collection through the same request, and the collection page shows them as a grid of cards with their genres. Each user has a single collection, created automatically the first time it is used.',
        },
      },
      {
        title: { id: 'Riwayat dengar yang terisi sendiri', en: 'Listening history that fills itself in' },
        detail: {
          id: 'Riwayat bertambah begitu sebuah podcast mulai diputar, dan halamannya menampilkan yang terbaru lebih dulu lengkap dengan waktu dengar, penulis, dan gambar sampulnya. Pengguna baru yang belum memutar apa pun mendapat pesan kosong, bukan halaman yang gagal dimuat.',
          en: 'History grows as soon as a podcast starts playing, and its page lists the newest first with the time it was played, the author, and the cover image. A new user who has played nothing gets an empty-state message rather than a page that fails to load.',
        },
      },
      {
        title: { id: 'Profil dengan foto yang bisa diunggah dan dihapus', en: 'Profile with a picture that can be uploaded and deleted' },
        detail: {
          id: 'Halaman profil menampilkan podcast milik pengguna dan jumlah koleksinya, dengan unggah foto profil yang dibatasi jenis berkas dan ukurannya. Foto lama dihapus dari penyimpanan saat diganti, dan foto yang sedang dipakai bisa dicabut sepenuhnya lewat tombol hapus.',
          en: 'The profile page shows the podcasts a user has uploaded and how many collections they hold, with a profile picture upload restricted by file type and size. The previous file is removed from storage when replaced, and the current one can be dropped entirely with a delete button.',
        },
      },
      {
        title: { id: 'Dashboard admin dengan laporan PDF', en: 'Admin dashboard with a PDF report' },
        detail: {
          id: 'Dashboard merangkum jumlah podcast, pengguna, dan genre, jumlah podcast per genre, lima podcast yang paling banyak dikoleksi, dan lima unggahan terbaru. Tabel podcast dan pengguna bisa diurutkan per kolom serta dibagi per halaman, dan seluruh rangkuman itu bisa diunduh sebagai satu laporan PDF.',
          en: 'The dashboard summarises podcast, user, and genre counts, podcasts per genre, the five most-collected podcasts, and the five newest uploads. The podcast and user tables sort by column and paginate, and the whole summary downloads as a single PDF report.',
        },
      },
      {
        title: { id: 'Pengelolaan podcast, genre, dan pengguna', en: 'Managing podcasts, genres, and users' },
        detail: {
          id: 'Admin menambah, mengubah, dan menghapus podcast beserta gambar sampul dan berkas audionya, mengelola daftar genre dengan nama yang tidak boleh kembar, serta menelusuri dan menghapus akun pengguna dari satu area dashboard.',
          en: 'Admins create, edit, and delete podcasts together with their cover image and audio file, manage the genre list with names that must stay unique, and inspect or delete user accounts from one dashboard area.',
        },
      },
      {
        title: { id: 'Migrasi berversi dengan relasi berkunci', en: 'Versioned migrations with keyed relations' },
        detail: {
          id: 'Sebelas migrasi membangun tabelnya berurutan, dengan kunci asing dan penghapusan berantai dari podcast ke koleksi dan riwayat, sehingga menghapus satu podcast tidak meninggalkan baris menggantung. Tipe kolom tanggal rilis pernah diperbaiki lewat migrasi tersendiri, jadi perubahan skemanya tetap tercatat, bukan diedit diam-diam di database.',
          en: 'Eleven migrations build the tables in order, with foreign keys and cascading deletes from podcast down to collections and history, so deleting a podcast leaves no dangling rows. The release-date column type was once fixed through its own migration, so the schema change stays on record instead of being edited quietly in the database.',
        },
      },
      {
        title: { id: 'Antarmuka Blade dengan Tailwind dan Vite', en: 'Blade interface with Tailwind and Vite' },
        detail: {
          id: 'Halaman disusun dari komponen Blade yang dipakai berulang — layout, navbar, sidebar, kartu podcast, dan item menu — dengan gaya dari Tailwind CSS yang dibangun lewat Vite. Menu dropdown memakai Alpine.js, dan bagian yang butuh data langsung memanggil endpoint JSON tanpa memuat ulang halaman.',
          en: 'The pages are assembled from reused Blade components — layout, navbar, sidebar, podcast card, and menu item — with styling from Tailwind CSS compiled through Vite. Dropdown menus use Alpine.js, and the parts that need live data call a JSON endpoint instead of reloading the page.',
        },
      },
    ],
    metrics: [
      { value: '11', label: { id: 'migrasi database', en: 'database migrations' } },
      { value: '8', label: { id: 'model Eloquent', en: 'Eloquent models' } },
      { value: '12', label: { id: 'tabel', en: 'tables' } },
      { value: '6', label: { id: 'komponen Blade', en: 'Blade components' } },
    ],
    stack: [
      'Laravel 11',
      'PHP 8.2',
      'Blade',
      'Tailwind CSS',
      'Vite',
      'MySQL',
      'Alpine.js',
      'dompdf',
    ],
    cover: '/images/projects/podcentral-01.svg',
    gallery: ['/images/projects/podcentral-01.svg'],
    links: {},
  },

  {
    slug: 'phantom-hunter',
    name: 'Phantom Hunter: Indonesia',
    category: 'game',
    year: '2025',
    featured: false,
    status: 'in-development',
    role: {
      id: 'Backend / full-stack developer di tim 3G',
      en: 'Backend / full-stack developer on team 3G',
    },
    tagline: {
      id: 'Horror shooter 2D bertema alam gaib Nusantara: Mahmud memburu Banaspati, Tuyul, dan Genderuwo melintasi kuburan angker serta rumah sakit terbengkalai.',
      en: 'A 2D horror shooter set in the Nusantara spirit world: Mahmud hunts Banaspati, Tuyul, and Genderuwo through a haunted cemetery and an abandoned hospital.',
    },
    summary: {
      id: 'Phantom Hunter: Indonesia adalah game tembak-menembak 2D dengan elemen survival untuk pemain mobile. Pemain mengendalikan Mahmud, pemburu entitas mistis, lewat joystick virtual di kiri dan tombol tembak di kanan; senjata utamanya senjata api sederhana, ditambah kemampuan penyembuhan untuk memulihkan diri. Setiap peta dihuni entitas khas Indonesia dan ditutup satu boss: Kuburan Angker (Banaspati, Tuyul, Genderuwo) dan Rumah Sakit Terbengkalai (Suster Ngesot, Pocong, Kuntilanak), dengan Candi Tua sebagai peta berikutnya. Dibangun dengan Unity3D bersama tim 3G (Good Game Gaming); saya memegang sisi backend dan full-stack.',
      en: 'Phantom Hunter: Indonesia is a 2D shooter with survival elements for mobile players. The player controls Mahmud, a phantom hunter, with a virtual joystick on the left and a fire button on the right; his main weapon is a simple firearm, backed by a healing ability that restores his health. Each map is populated by Indonesian entities and closed by a boss: the Haunted Cemetery (Banaspati, Tuyul, Genderuwo) and the Abandoned Hospital (Suster Ngesot, Pocong, Kuntilanak), with an Ancient Temple lined up next. Built in Unity3D with team 3G (Good Game Gaming); I worked on the backend and full-stack side.',
    },
    problem: {
      id: 'Mitologi dan cerita supranatural Indonesia sangat kaya, tetapi pasar game horor lokal justru didominasi tema Barat sehingga representasi Indonesia masih minim. Di sisi lain, minat pemain remaja dan dewasa muda terhadap konten horor lokal terus naik, dan belum banyak game mobile yang menempatkan entitas Nusantara sebagai inti permainan.',
      en: 'Indonesia\u2019s mythology and supernatural folklore are rich, yet the local horror game market is dominated by Western themes, leaving Indonesian representation thin. Interest among teenagers and young adults in local horror keeps rising, and few mobile games put Nusantara entities at the centre.',
    },
    solution: {
      id: 'Game ini menempatkan entitas dan lokasi Indonesia sebagai inti, bukan sekadar hiasan: setiap peta punya daftar makhluk dan boss sendiri, latarnya mengikuti tempat yang sudah dikenal angker (kuburan, rumah sakit terbengkalai, candi), dan atmosfernya dibangun dari gamelan serta efek suara khas. Kontrolnya dijaga sederhana — joystick virtual dan satu tombol tembak — supaya pemain kasual berusia 10–18 tahun bisa memainkannya tanpa kurva belajar yang curam.',
      en: 'The game puts Indonesian entities and places at the centre rather than using them as decoration: each map has its own roster of creatures and a boss, the settings follow places already known as haunted (a cemetery, an abandoned hospital, a temple), and the atmosphere is built from gamelan and signature sound effects. Controls stay simple — a virtual joystick and a single fire button — so casual players aged 10–18 can pick it up without a steep learning curve.',
    },
    features: [
      {
        title: { id: 'Kontrol mobile: joystick virtual dan tombol tembak', en: 'Mobile controls: virtual joystick and fire button' },
        detail: {
          id: 'Gerakan diatur joystick virtual di sisi kiri, sedangkan tombol tembak ada di sisi kanan, jadi kedua ibu jari bekerja tanpa perlu memindahkan tangan dari layar.',
          en: 'Movement uses the virtual joystick on the left and the fire button sits on the right, so both thumbs work without leaving the screen.',
        },
      },
      {
        title: { id: 'Senjata api sederhana dan kemampuan penyembuhan', en: 'A simple firearm and a healing ability' },
        detail: {
          id: 'Senjata utama karakter adalah senjata api sederhana, dan ability penyembuhan memulihkan kesehatan saat pertarungan berlangsung lama.',
          en: 'The character\u2019s main weapon is a simple firearm, and the healing ability restores health when a fight drags on.',
        },
      },
      {
        title: { id: 'Entitas mistis Indonesia di tiap peta', en: 'Indonesian mythical entities on every map' },
        detail: {
          id: 'Kuburan Angker dihuni Banaspati yang melayang dan berapi, Tuyul yang kecil dan lincah, serta Genderuwo; Rumah Sakit Terbengkalai diisi Suster Ngesot yang lambat tapi kuat, Pocong yang melompat cepat, dan Kuntilanak sebagai boss.',
          en: 'The Haunted Cemetery holds the floating, fiery Banaspati, the small and nimble Tuyul, and the Genderuwo; the Abandoned Hospital is patrolled by the slow but strong Suster Ngesot, the fast-jumping Pocong, and the Kuntilanak as boss.',
        },
      },
      {
        title: { id: 'Boss di akhir setiap peta', en: 'A boss at the end of every map' },
        detail: {
          id: 'Setiap peta ditutup satu boss yang jauh lebih kuat dari musuh biasa, sehingga tiap level punya puncaknya sendiri dan pemain punya target yang jelas.',
          en: 'Each map closes with a boss far stronger than the regular enemies, giving every level its own peak and the player a clear target.',
        },
      },
      {
        title: { id: 'Atmosfer gamelan dan audio horor', en: 'Gamelan atmosphere and horror audio' },
        detail: {
          id: 'Musik gamelan yang menyeramkan dan suara ambient seperti tangisan perempuan dari kejauhan membangun ketegangan tanpa bergantung pada jumpscare.',
          en: 'Eerie gamelan music and ambient sounds such as a woman crying in the distance build tension without relying on jumpscares.',
        },
      },
      {
        title: { id: 'Peta berikutnya: Candi Tua', en: 'Next map: the Ancient Temple' },
        detail: {
          id: 'Rencana lanjutan menambah candi kuno yang terbengkalai di tengah hutan, dengan Buto Ijo yang lambat tapi kuat, Leak yang cepat dan sulit dideteksi, serta Ratu Arca sebagai boss.',
          en: 'The follow-up plan adds an abandoned ancient temple in the middle of a forest, with the slow but strong Buto Ijo, the fast and hard-to-detect Leak, and Ratu Arca as boss.',
        },
      },
    ],
    metrics: [
      { value: '2', label: { id: 'peta', en: 'maps' } },
      { value: '6', label: { id: 'entitas mistis', en: 'mythical entities' } },
    ],
    stack: ['Unity3D', 'C#', 'Game 2D', 'Mobile'],
    cover: '/images/projects/phantom-hunter.webp',
    gallery: ['/images/projects/phantom-hunter.webp'],
    links: {},
  },

  {
    slug: 'kartu-buah',
    name: 'Game Edukasi Kartu Buah',
    category: 'game',
    year: '2025',
    featured: false,
    status: 'shipped',
    role: { id: 'Programmer', en: 'Programmer' },
    tagline: {
      id: 'Game edukasi kartu buah untuk anak: mode Belajar membahas materi buah-buahan, mode Bermain memindahkan kartu buah lewat drag and drop.',
      en: 'An educational fruit-card game for children: Belajar mode walks through the fruit material, Bermain mode moves the cards by drag and drop.',
    },
    summary: {
      id: 'Game Edukasi Kartu Buah adalah game 2D untuk anak-anak yang dibangun dengan Unity3D. Dari halaman utama, pemain memilih Belajar untuk membaca materi tentang buah-buahan atau Bermain untuk memindahkan kartu buah ke tempat yang benar lewat drag and drop. Tampilannya dibuat ramah anak — tombol besar, warna cerah, ilustrasi kartun — dengan tombol beranda, pengaturan, dan keluar di sudut layar. Saya mengerjakan bagian pemrograman game ini.',
      en: 'Game Edukasi Kartu Buah is a 2D game for children built with Unity3D. From the home screen, the player picks Belajar to read through the fruit material or Bermain to move fruit cards into the right place by drag and drop. The interface is made for children — large buttons, bright colours, cartoon illustrations — with home, settings, and exit buttons in the screen corners. I handled the programming for this game.',
    },
    problem: {
      id: 'Anak-anak biasanya mengenal buah-buahan dari buku atau gambar diam, sehingga nama dan bentuknya cepat terlupa. Media yang meminta mereka memindahkan kartu sendiri membuat materi lebih melekat, tetapi game edukasi seperti ini masih sedikit dibanding game hiburan.',
      en: 'Children usually learn fruits from books or still pictures, so names and shapes fade quickly. Media that asks them to move the cards themselves makes the material stick, yet educational games like this remain scarce next to entertainment titles.',
    },
    solution: {
      id: 'Dua mode dipisah agar belajar dan bermain tidak saling mengganggu: materi dibaca lebih dulu di mode Belajar, lalu diterapkan di mode Bermain lewat kartu yang diseret ke posisi yang benar. Seluruh layar memakai tombol besar, warna cerah, dan ilustrasi kartun supaya anak usia dini bisa memakainya sendiri.',
      en: 'Two modes keep learning and play from getting in each other\u2019s way: the material is read first in Belajar mode, then applied in Bermain mode by dragging cards into the right place. Every screen uses large buttons, bright colours, and cartoon illustrations so a young child can use it unaided.',
    },
    features: [
      {
        title: { id: 'Mode Belajar berisi materi buah-buahan', en: 'Belajar mode covers the fruit material' },
        detail: {
          id: 'Mode Belajar menyajikan materi tentang buah-buahan sebelum anak masuk ke permainan, jadi bermain tetap punya konteks belajar.',
          en: 'Belajar mode presents the fruit material before the child enters the game, so play keeps a learning context.',
        },
      },
      {
        title: { id: 'Mode Bermain dengan drag and drop kartu', en: 'Bermain mode with drag-and-drop cards' },
        detail: {
          id: 'Di mode Bermain, kartu buah dipindahkan dengan drag and drop ke tempat yang benar; gerakan menyeret membuat anak aktif memilih, bukan sekadar menonton.',
          en: 'In Bermain mode, fruit cards are moved by drag and drop into the right place; dragging makes the child choose actively instead of just watching.',
        },
      },
      {
        title: { id: 'Navigasi ramah anak', en: 'Child-friendly navigation' },
        detail: {
          id: 'Tombol beranda, pengaturan, dan keluar tersedia di sudut layar, dengan tombol besar dan ilustrasi kartun supaya anak bisa berpindah halaman sendiri.',
          en: 'Home, settings, and exit buttons sit in the screen corners, with large buttons and cartoon illustrations so a child can move between pages alone.',
        },
      },
      {
        title: { id: 'Dibangun dengan Unity3D', en: 'Built with Unity3D' },
        detail: {
          id: 'Proyek disusun di Unity3D dengan skrip C#, memakai aset 2D dan latar berlapis — langit, bukit, rumput — yang membentuk pemandangan taman.',
          en: 'The project is assembled in Unity3D with C# scripts, using 2D assets and layered scenery — sky, hills, grass — to build the garden backdrop.',
        },
      },
    ],
    metrics: [
      { value: '2', label: { id: 'mode', en: 'modes' } },
      { value: '2D', label: { id: 'dimensi', en: 'dimensions' } },
    ],
    stack: ['Unity3D', 'C#', 'Game 2D'],
    cover: '/images/projects/kartu-buah.webp',
    gallery: ['/images/projects/kartu-buah.webp'],
    links: {},
  },

  {
    slug: 'eksplorasi-benda',
    name: 'Eksplorasi Benda',
    category: 'game',
    year: '2024',
    featured: false,
    status: 'shipped',
    role: {
      id: 'Report writer — dokumentasi pengembangan MDLC',
      en: 'Report writer — MDLC development documentation',
    },
    tagline: {
      id: 'Game edukasi Android untuk anak 6–8 tahun: mengenal sifat benda padat, cair, dan gas lewat materi, kuis pilihan ganda, dan latihan drag and drop.',
      en: 'An Android educational game for children aged 6–8: learning the properties of solid, liquid, and gas through material, a multiple-choice quiz, and a drag-and-drop exercise.',
    },
    summary: {
      id: 'Eksplorasi Benda adalah game edukasi untuk anak usia 6–8 tahun yang dikembangkan tim Technovation dengan metode MDLC (Multimedia Development Life Cycle): analisis, desain, pengumpulan material, assembly, testing, dan distribusi. Materi dibagi menurut sifat benda, lalu diuji lewat Latihan 1 berupa pilihan ganda bernomor dan Latihan 2 berupa drag and drop benda ke kardus yang sesuai, lengkap dengan skor dan persentase level. Aplikasinya dibangun dengan Adobe Animate untuk Android. Saya menulis laporan pengembangannya, dari analisis dan perancangan sampai pengujian dan distribusi.',
      en: 'Eksplorasi Benda is an educational game for children aged 6–8, developed by team Technovation with the MDLC (Multimedia Development Life Cycle) method: analysis, design, material collecting, assembly, testing, and distribution. The material is split by property of matter, then tested through Exercise 1, a numbered multiple-choice quiz, and Exercise 2, dragging objects into the matching box, complete with a score and level percentage. The app was built in Adobe Animate for Android. I wrote the development report, from analysis and design through testing and distribution.',
    },
    problem: {
      id: 'Game untuk anak di pasaran lebih banyak berfungsi sebagai hiburan daripada sarana belajar, sementara sifat benda — padat, cair, dan gas — masih abstrak untuk kelas awal sekolah dasar. Materi seperti ini butuh media yang bisa dicoba langsung, bukan hanya dibaca.',
      en: 'Games for children mostly serve as entertainment rather than a learning tool, while the properties of matter — solid, liquid, and gas — remain abstract for the early school years. Material like this needs media children can try directly, not just read.',
    },
    solution: {
      id: 'Aplikasi disusun mengikuti MDLC sehingga setiap tahap punya keluaran yang jelas: flowchart, storyboard, dan struktur menu sebelum dibangun, lalu pengujian alpha oleh tim dan beta oleh pengguna sebelum distribusi. Di dalam game, materi ditemani maskot, latihan pilihan ganda memberi nilai, dan latihan drag and drop membuat anak memilih sendiri benda mana yang masuk kategori padat, cair, atau gas.',
      en: 'The app follows MDLC so every stage has a clear output: flowchart, storyboard, and menu structure before build, then alpha testing by the team and beta testing with users before distribution. Inside the game, a mascot accompanies the material, the multiple-choice exercise returns a score, and the drag-and-drop exercise has the child decide which objects belong to the solid, liquid, or gas category.',
    },
    features: [
      {
        title: { id: 'Materi tiga sifat benda', en: 'Material on the three properties of matter' },
        detail: {
          id: 'Materi membahas benda padat, cair, dan gas lewat contoh sehari-hari — es balok, air, awan, bola basket — ditemani maskot yang menunjuk dan menjelaskan.',
          en: 'The material covers solid, liquid, and gas through everyday examples — an ice block, water, clouds, a basketball — with a mascot that points and explains.',
        },
      },
      {
        title: { id: 'Latihan 1: pilihan ganda bernomor', en: 'Exercise 1: numbered multiple choice' },
        detail: {
          id: 'Soal pilihan ganda dengan nomor soal yang bisa diklik untuk berpindah soal, dan nilai keluar sesuai jumlah jawaban yang benar.',
          en: 'Multiple-choice questions with clickable question numbers for jumping between them, and a score that follows the number of correct answers.',
        },
      },
      {
        title: { id: 'Latihan 2: drag and drop ke kardus', en: 'Exercise 2: drag and drop into boxes' },
        detail: {
          id: 'Benda contoh diseret ke kardus sesuai sifatnya — padat, cair, atau gas — sehingga anak mempraktikkan pengelompokan, bukan menghafal.',
          en: 'Sample objects are dragged into the box matching their property — solid, liquid, or gas — so the child practises sorting instead of memorising.',
        },
      },
      {
        title: { id: 'Skor dan persentase level', en: 'Score and level percentage' },
        detail: {
          id: 'Setelah latihan, layar skor menampilkan nilai dan pencapaian level dalam bentuk persentase, lalu tombol lanjut membawa anak ke latihan berikutnya.',
          en: 'After an exercise, the score screen shows the grade and the level reached as a percentage, and a continue button carries the child to the next exercise.',
        },
      },
      {
        title: { id: 'Aset dari Figma, CorelDRAW, dan Procreate', en: 'Assets from Figma, CorelDRAW, and Procreate' },
        detail: {
          id: 'Ilustrasi karakter, tombol, dan benda digambar di CorelDRAW dan Procreate, tata letaknya disusun di Figma, lalu seluruh animasi dan interaksinya dirakit di Adobe Animate untuk perangkat Android.',
          en: 'Character, button, and object illustrations were drawn in CorelDRAW and Procreate, the layout was put together in Figma, and all animation and interaction were assembled in Adobe Animate for Android devices.',
        },
      },
      {
        title: { id: 'Dokumentasi MDLC lengkap', en: 'Full MDLC documentation' },
        detail: {
          id: 'Sebagai report writer saya menyusun laporan dari analisis, desain, material collecting, assembly, testing, sampai distribution — termasuk flowchart, storyboard, struktur menu, dan daftar 52 aset yang dipakai aplikasi.',
          en: 'As report writer I produced the report from analysis, design, material collecting, assembly, and testing through distribution — including the flowchart, storyboard, menu structure, and the list of 52 assets used by the app.',
        },
      },
    ],
    metrics: [
      { value: '3', label: { id: 'sifat benda', en: 'properties of matter' } },
      { value: '52', label: { id: 'aset', en: 'assets' } },
    ],
    stack: ['Adobe Animate', 'Android', 'Figma', 'CorelDRAW', 'Procreate'],
    cover: '/images/projects/eksplorasi-benda.webp',
    gallery: ['/images/projects/eksplorasi-benda.webp'],
    links: {},
  },

  {
    slug: 'greenbytes',
    name: 'GreenBytes',
    category: 'desktop',
    year: '2025',
    featured: false,
    status: 'shipped',
    role: {
      id: 'Programmer — CRUD kurir dan laporan',
      en: 'Programmer — courier CRUD and reporting',
    },
    tagline: {
      id: 'Aplikasi desktop admin untuk layanan penjemputan sampah elektronik: dashboard, data kurir, permintaan, penjemputan, tracking, dan ekspor PDF.',
      en: 'A desktop admin application for an electronic-waste pickup service: dashboard, couriers, requests, pickups, tracking, and PDF export.',
    },
    summary: {
      id: 'GreenBytes adalah aplikasi desktop untuk modul admin layanan penjemputan sampah elektronik. Admin melihat ringkasan total kurir, permintaan, dan penjemputan; mengelola data kurir, permintaan, dan penjemputan lewat layar CRUD; memantau status tracking beserta lokasi terakhir tiap kurir; menelusuri riwayat dengan pencarian dan filter; lalu mengunduh laporan sebagai PDF. Aplikasi dibangun dengan Java Swing mengikuti MVC, dengan MyBatis sebagai lapisan akses data dan MySQL sebagai basis data. Saya mengerjakan CRUD kurir dan bagian laporan dalam tim berlima.',
      en: 'GreenBytes is a desktop application for the admin side of an electronic-waste pickup service. Admins see a summary of total couriers, requests, and pickups; manage courier, request, and pickup records through CRUD screens; monitor tracking status with each courier\u2019s last location; search and filter pickup history; then download reports as PDF. It is built with Java Swing following MVC, with MyBatis as the data-access layer and MySQL as the database. I built the courier CRUD and the reporting side in a team of five.',
    },
    problem: {
      id: 'Pengelolaan sampah masih banyak memakai jadwal rutin tanpa koordinasi dengan warga, sehingga jadwal tidak sesuai kebutuhan, penjemputan sulit dilacak, data tersebar, dan kinerja kurir sulit diukur. Tanpa satu tempat kerja bersama, admin juga tidak punya cara cepat membuat laporan periodik.',
      en: 'Waste collection still often runs on fixed schedules with little coordination with residents, so pickups miss actual demand, jobs are hard to trace, records scatter, and courier performance is hard to measure. Without one shared workspace, admins also have no quick way to produce periodic reports.',
    },
    solution: {
      id: 'Seluruh pekerjaan admin dipusatkan di satu aplikasi dengan menu samping yang tetap: dashboard angka kunci, tabel data yang bisa diurutkan dan difilter, formulir dengan validasi input, serta ekspor PDF di tiap modul. Data disimpan di MySQL lewat mapper MyBatis, dan struktur kode dipisah ke controller, model, view, dan db mengikuti MVC supaya tiap bagian bisa dikerjakan anggota tim yang berbeda.',
      en: 'All admin work sits in one application with a fixed sidebar: a dashboard of key figures, data tables that sort and filter, forms with input validation, and PDF export in every module. Data lives in MySQL behind MyBatis mappers, and the code is split into controller, model, view, and db packages following MVC so different team members can work on separate parts.',
    },
    features: [
      {
        title: { id: 'Dashboard ringkasan', en: 'Summary dashboard' },
        detail: {
          id: 'Halaman utama menampilkan total kurir, total permintaan, dan total penjemputan sekaligus, jadi kondisi layanan terbaca sebelum admin membuka satu pun menu.',
          en: 'The home screen shows total couriers, total requests, and total pickups together, so the state of the service is readable before opening any menu.',
        },
      },
      {
        title: { id: 'CRUD kurir dengan ekspor PDF', en: 'Courier CRUD with PDF export' },
        detail: {
          id: 'Admin menambah, mengubah, dan menghapus data kurir dari tabel, dengan pesan konfirmasi setelah setiap perubahan, lalu mengunduh seluruh daftar kurir sebagai PDF. Bagian inilah yang saya kerjakan.',
          en: 'Admins add, edit, and delete courier records from the table, with a confirmation message after each change, then download the whole courier list as a PDF. This is the part I built.',
        },
      },
      {
        title: { id: 'Permintaan dan status penjemputan', en: 'Requests and pickup status' },
        detail: {
          id: 'Permintaan penjemputan dikelola lengkap dengan nama pelanggan, alamat, jenis sampah, berat, dan tanggal, sedangkan status penjemputan memantau nama kurir, waktu, dan status terkini.',
          en: 'Pickup requests are managed with the customer name, address, waste type, weight, and date, while pickup status tracks the courier, the time, and the current state.',
        },
      },
      {
        title: { id: 'Tracking dengan lokasi terakhir', en: 'Tracking with last known location' },
        detail: {
          id: 'Halaman tracking menampilkan id pemesanan, nama pelanggan, kurir, dan lokasi terakhir; detailnya menyediakan kolom untuk menambah lokasi baru dan menghapus lokasi lama.',
          en: 'The tracking page lists the order id, customer, courier, and last location; its detail screen offers a field to add a new location and a way to remove old ones.',
        },
      },
      {
        title: { id: 'Riwayat dengan pencarian dan filter', en: 'History with search and filter' },
        detail: {
          id: 'Riwayat penjemputan bisa dicari dan disaring berdasarkan status serta tanggal, sehingga admin tidak perlu menggulir seluruh tabel untuk menemukan satu penjemputan.',
          en: 'Pickup history can be searched and filtered by status and date, so an admin does not have to scroll the whole table to find one pickup.',
        },
      },
      {
        title: { id: 'Total berat dan poin', en: 'Total weight and points' },
        detail: {
          id: 'Halaman total berat dan poin merangkum berat sampah yang sudah dijemput beserta poin yang diperoleh, sebagai dasar laporan periodik.',
          en: 'The total weight and points screen summarises the waste collected and the points earned, as the basis for periodic reporting.',
        },
      },
      {
        title: { id: 'MVC dengan MyBatis dan MySQL', en: 'MVC with MyBatis and MySQL' },
        detail: {
          id: 'Kode dipisah ke paket controller, model, view, db, dan lib. Tabel JTable menampilkan data, mapper MyBatis menangani query, dan mybatis-config.xml menyimpan konfigurasi koneksi basis data.',
          en: 'The code is split into controller, model, view, db, and lib packages. JTable renders the data, MyBatis mappers handle queries, and mybatis-config.xml holds the database connection configuration.',
        },
      },
    ],
    metrics: [
      { value: '7', label: { id: 'modul admin', en: 'admin modules' } },
      { value: '58', label: { id: 'berkas kode', en: 'code files' } },
    ],
    stack: ['Java', 'Swing', 'MyBatis', 'MySQL', 'MVC'],
    cover: '/images/projects/greenbytes.webp',
    gallery: ['/images/projects/greenbytes.webp'],
    links: {},
  },

  {
    slug: 'domba-kuring',
    name: 'Bukit Domba Kuring',
    category: 'web-app',
    year: '2026',
    featured: false,
    status: 'shipped',
    role: {
      id: 'Pengembang tunggal — antarmuka landing page, panel admin, dan integrasi Supabase',
      en: 'Sole developer — landing page interface, admin panel, and Supabase integration',
    },
    tagline: {
      id: 'Landing page wisata Bukit Domba Kuring di Sumedang: empat babak cerita, katalog fasilitas, kalkulator biaya ke WhatsApp, dan panel admin yang membuat pengelola mengubah isinya sendiri.',
      en: 'A tourism landing page for Bukit Domba Kuring in Sumedang: four story chapters, a facility catalogue, a cost calculator wired to WhatsApp, and an admin panel that lets the operator edit the content.',
    },
    summary: {
      id: 'Bukit Domba Kuring adalah situs wisata perbukitan di Tanjungkerta, Sumedang: camping ground, ATV, kolam renang, gazebo, dan atraksi adu domba. Halaman utamanya dibangun dengan React 18, Vite, Tailwind CSS, dan Framer Motion sebagai situs statis, tetapi seluruh isinya dapat diubah pengelola lewat panel /admin yang terautentikasi Supabase. Teks, fasilitas, harga, cerita, dan paket disimpan di PostgreSQL Supabase dengan RLS; foto diunggah ke Supabase Storage. Kalau kredensial Supabase belum diisi, situs tetap tampil penuh dari data statis lokal, dan pengunjung bisa menghitung estimasi biaya lalu mengirim rincian pesanan ke WhatsApp. Situs ini tayang di domba-kuring.site.',
      en: 'Bukit Domba Kuring is a hill-tourism site in Tanjungkerta, Sumedang: camping ground, ATV, swimming pool, gazebos, and a ram-fighting attraction. Its landing page is built with React 18, Vite, Tailwind CSS, and Framer Motion as a static site, yet the operator can change all of its content through a Supabase-authenticated /admin panel. Text, facilities, prices, stories, and packages live in Supabase PostgreSQL with RLS; photos upload to Supabase Storage. If Supabase credentials are not configured, the site still renders in full from local static data, and visitors can estimate costs and send the order details to WhatsApp. The site runs at domba-kuring.site.',
    },
    problem: {
      id: 'Pengunjung tempat wisata mencari informasi yang pasti sebelum datang: berapa harga camping, apa saja yang bisa dilakukan, dan bagaimana memesan. Pada situs statis biasa, harga dan paket hanya bisa diubah lewat kode dan deploy ulang — padahal pengelola ingin mengganti harga, foto, cerita, nomor WhatsApp, dan jam buka sendiri. Mengirim data pengunjung ke WhatsApp juga tidak boleh bergantung pada tautan yang rusak ketika nomor belum diisi.',
      en: 'Visitors to a tourist site look for definite information before arriving: what camping costs, what they can do there, and how to book. In an ordinary static site, prices and packages can only change through code and a redeploy — even though the operator wants to edit prices, photos, stories, the WhatsApp number, and opening hours themselves. Sending visitor data to WhatsApp must also not depend on a broken link when the number is unset.',
    },
    solution: {
      id: 'Semua konten punya nilai bawaan di berkas data lokal, lalu ditimpa oleh dokumen dari Supabase (kolom site_settings.content dan tabel fasilitas, cerita, paket) dengan penggabungan bertingkat, sehingga situs tetap utuh saat basis data tidak siap. Panel admin di /admin melindungi tiap penulisan dengan Supabase Auth dan RLS: publik hanya bisa membaca, perubahan hanya untuk pengguna terautentikasi. Kalkulator biaya menyusun pesan rincian pesanan sesuai paket atau jumlah item yang dipilih, dan bila nomor WhatsApp belum diisi antarmuka menampilkan pesan rapi beserta tautan Instagram/TikTok alih-alih membuka URL rusak.',
      en: 'All content has defaults in local data files, then is overridden by documents from Supabase (the site_settings.content column plus the facilities, stories, and packages tables) through a nested merge, so the site stays intact when the database is not ready. The /admin panel guards every write with Supabase Auth and RLS: the public can only read, and changes are reserved for authenticated users. The cost calculator assembles an order summary from the chosen package or item quantities, and when the WhatsApp number is empty the interface shows a tidy notice with Instagram/TikTok links instead of opening a broken URL.',
    },
    features: [
      {
        title: { id: 'Landing page bertema Jurnal Petualangan Sunda', en: 'A landing page themed as a Sundanese adventure journal' },
        detail: {
          id: 'Preloader Wilujeng Sumping, bilah kemajuan gulir, hero layar penuh dengan parallax, partikel cahaya, dan marquee aktivitas, serta scroll reveal dan transisi berbasis AnimatePresence. Semua animasi mengikuti prefers-reduced-motion, dan komponennya dipisah per bagian: Hero, Stories, Facilities, Packages, Calculator, Location, Footer, dan tombol WhatsApp melayang.',
          en: 'A Wilujeng Sumping preloader, a scroll progress bar, a full-screen hero with parallax, light particles, and an activities marquee, plus scroll reveals and AnimatePresence transitions. Every animation respects prefers-reduced-motion, and the components are split per section: Hero, Stories, Facilities, Packages, Calculator, Location, Footer, and a floating WhatsApp button.',
        },
      },
      {
        title: { id: 'Empat babak cerita interaktif', en: 'Four interactive story chapters' },
        detail: {
          id: 'Tab Tradisi, Petualangan, Santai, dan Malam mengganti gambar dan narasi dengan AnimatePresence, dengan pil aktif yang bergeser memakai layoutId. Navigasi papan tulis terpenuhi: panah kiri/kanan, Home, dan End memindahkan fokus antar tab, lengkap dengan role tab, aria-selected, dan aria-controls.',
          en: 'The Tradisi, Petualangan, Santai, and Malam tabs swap image and narrative through AnimatePresence, with an active pill sliding via layoutId. Keyboard navigation is complete: left/right arrows, Home, and End move focus between tabs, with role tab, aria-selected, and aria-controls.',
        },
      },
      {
        title: { id: 'Katalog fasilitas dengan filter, pencarian, dan galeri modal', en: 'Facility catalogue with filters, search, and a gallery modal' },
        detail: {
          id: 'Tiga belas fasilitas tersusun dalam kisi dan bisa disaring per kategori (Petualangan, Menginap, Santai, Umum) atau dicari langsung pada nama, kategori, deskripsi, dan label harga. Kartu membuka modal berisi galeri multi-foto dengan tombol sebelumnya/berikutnya, thumbnail, indikator nomor, geser sentuh di perangkat sentuh, dan tombol Esc, ditambah tombol pesan ke WhatsApp yang sudah terisi nama fasilitas.',
          en: 'Thirteen facilities sit in a grid and can be filtered by category (Adventure, Lodging, Leisure, General) or searched directly across name, category, description, and price label. Cards open a modal with a multi-photo gallery: previous/next buttons, thumbnails, a numbered indicator, touch swipe, and Esc, plus a WhatsApp order button pre-filled with the facility name.',
        },
      },
      {
        title: { id: 'Paket siap pilih dan kalkulator biaya ke WhatsApp', en: 'Ready-made packages and a cost calculator that sends to WhatsApp' },
        detail: {
          id: 'Tiga paket (Camping Mandiri, Camping Berdua Lengkap, Seru Seharian) mengisi jumlah item di kalkulator lalu menggulir ke sana. Kalkulator mengatur delapan item dengan tombol − dan + (maksimal 50 per item), menerima nama pengunjung dan tanggal rencana datang, menghitung subtotal dan total, lalu menyusun pesan pesanan yang dibersihkan dari karakter berbahaya sebelum dibuka di wa.me.',
          en: 'Three packages (Camping Mandiri, Camping Berdua Lengkap, Seru Seharian) set the item quantities in the calculator and scroll to it. The calculator adjusts eight items with − and + buttons (capped at 50 each), accepts visitor name and planned date, computes subtotals and total, then builds an order message stripped of dangerous characters before opening wa.me.',
        },
      },
      {
        title: { id: 'Panel admin Supabase dengan lima tab', en: 'Supabase admin panel with five tabs' },
        detail: {
          id: '/admin/login memakai email dan kata sandi Supabase Auth, dan rute /admin dijaga ProtectedRoute. Dasbor punya lima tab — Konten Landing Page, Pengaturan Umum, Fasilitas & Harga, Cerita, dan Paket — ditambah pencarian langsung yang melompat ke tab dan bagian konten yang cocok. Formulir divalidasi dengan skema Zod sebelum dikirim ke Supabase.',
          en: '/admin/login uses Supabase Auth email and password, and the /admin route is guarded by ProtectedRoute. The dashboard has five tabs — Landing Page Content, General Settings, Facilities & Prices, Stories, and Packages — plus live search that jumps to the matching tab and content section. Forms are validated with Zod schemas before being sent to Supabase.',
        },
      },
      {
        title: { id: 'Unggah foto ke Supabase Storage dengan batas aman', en: 'Photo upload to Supabase Storage with safe limits' },
        detail: {
          id: 'Pengunggah gambar menerima JPG, PNG, dan WEBP sampai 2 MB, memeriksa tipe dan ukuran sebelum mengirim, lalu menyimpan berkas ke bucket wisata-images di folder fasilitas. Foto yang dihapus dari daftar ikut dihapus dari Storage, dan fasilitas yang kolom gambarnya kosong di basis data jatuh ke foto statis lokal.',
          en: 'The image uploader accepts JPG, PNG, and WEBP up to 2 MB, checks type and size before uploading, then stores files in the wisata-images bucket under the facilities folder. A photo removed from the list is also deleted from Storage, and a facility whose database image column is empty falls back to local static photos.',
        },
      },
      {
        title: { id: 'Skema Supabase dengan RLS dan seed idempoten', en: 'Supabase schema with RLS and an idempotent seed' },
        detail: {
          id: 'supabase/schema.sql membuat empat tabel (site_settings, facilities, stories, packages), dua belas kebijakan RLS — baca publik untuk keempat tabel dan storage, tulis hanya untuk authenticated — trigger updated_at, bucket wisata-images, serta seed 13 fasilitas, 4 cerita, dan 3 paket. Skrip aman dijalankan ulang, dan migrasi update-villa.sql menyelaraskan harga Villa menjadi Rp700.000 per malam.',
          en: 'supabase/schema.sql creates four tables (site_settings, facilities, stories, packages), twelve RLS policies — public read on all four tables and storage, writes only for authenticated users — updated_at triggers, the wisata-images bucket, and seeds for 13 facilities, 4 stories, and 3 packages. The script is safe to re-run, and update-villa.sql aligns the Villa price to Rp700,000 per night.',
        },
      },
      {
        title: { id: 'Fallback statis dan keamanan deploy', en: 'Static fallback and deployment hardening' },
        detail: {
          id: 'Tanpa env Supabase, seluruh halaman memakai data wisataData.js dan siteContent.js; konten dari basis data digabung di atas nilai bawaan itu. vercel.json memasang rewrite SPA dan header CSP, nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy, serta HSTS. URL eksternal hanya diterima bila https, teks masukan dibersihkan, robots.txt menutup /admin, dan index.html memuat canonical, Open Graph, serta JSON-LD TouristAttraction.',
          en: 'Without Supabase env vars, the whole page uses wisataData.js and siteContent.js; database content merges on top of those defaults. vercel.json sets the SPA rewrite and headers for CSP, nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy, and HSTS. External URLs are accepted only over https, input text is sanitised, robots.txt disallows /admin, and index.html carries the canonical URL, Open Graph tags, and TouristAttraction JSON-LD.',
        },
      },
    ],
    metrics: [
      { value: '13', label: { id: 'fasilitas katalog', en: 'catalogue facilities' } },
      { value: '4', label: { id: 'babak cerita', en: 'story chapters' } },
      { value: '5', label: { id: 'tab panel admin', en: 'admin panel tabs' } },
      { value: '12', label: { id: 'kebijakan RLS', en: 'RLS policies' } },
    ],
    stack: [
      'React 18',
      'Vite 6',
      'Tailwind CSS',
      'Framer Motion',
      'React Router 7',
      'Supabase',
      'Zod',
      'Vercel',
    ],
    cover: '/images/projects/domba-kuring.webp',
    gallery: ['/images/projects/domba-kuring.webp'],
    links: {
      demo: 'https://domba-kuring.site/',
      repo: 'https://github.com/AldiPradanahakim/domba-kuring',
    },
  },
];

