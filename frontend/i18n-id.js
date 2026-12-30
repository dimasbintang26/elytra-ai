// Penyempurnaan terjemahan Bahasa Indonesia (menambah kamus di app.js, tanpa mengubahnya)
(() => {
  const saved = currentLanguage;
  setLanguage("en");

  Object.assign(languagePairs, {
    // Judul dan sapaan
    "ELECTRIC MOBILITY OVERVIEW":"PUSAT KENDALI MOBILITAS ELEKTRIK", "Your journeys, at a glance.":"Seluruh perjalanan Anda, dalam satu pandangan.",
    "A summary of saved trips and your latest vehicle-planning activity.":"Ikhtisar perjalanan tersimpan dan aktivitas perencanaan terbaru Anda.",
    "JOURNEY WORKSPACE":"STUDIO PERJALANAN", "MACHINE LEARNING WORKSPACE":"STUDIO KECERDASAN PREDIKTIF", "VEHICLE DATABASE":"KOLEKSI KENDARAAN LISTRIK",
    "SINGLE JOURNEY ANALYSIS":"ANALISIS MENDALAM PERJALANAN", "JOURNEY RECORDS":"ARSIP PERJALANAN", "CHARGING NETWORK":"JARINGAN PENGISIAN DAYA",
    "Plan your electric journey.":"Rancang perjalanan listrik Anda.", "Understand this journey.":"Kenali perjalanan Anda lebih dalam.",
    "Latest journey":"Perjalanan terakhir", "Recent journeys":"Aktivitas terbaru",
    "No saved journeys yet":"Belum ada perjalanan tersimpan", "No journey saved":"Belum ada catatan perjalanan", "No saved journey":"Tidak ada perjalanan tersimpan",

    // Halaman analisis
    "SELECTED JOURNEY":"PERJALANAN TERPILIH", "Open trip history ↗":"Buka riwayat perjalanan ↗", "ROUTE DISTANCE":"JARAK RUTE", "Selected route":"Rute terpilih",
    "ESTIMATED DURATION":"ESTIMASI DURASI", "Routing service estimate":"Perkiraan layanan rute", "RANDOM FOREST OUTPUT":"HASIL RANDOM FOREST",
    "Target unit unverified":"Satuan target belum diverifikasi", "ESTIMATED BATTERY USE":"ESTIMASI PEMAKAIAN BATERAI", "Vehicle-spec calculation":"Dihitung dari spesifikasi kendaraan",
    "Vehicle specifications incomplete":"Spesifikasi kendaraan belum lengkap", "01 / BATTERY OUTLOOK":"01 / PROYEKSI BATERAI",
    "Starting charge to estimated arrival":"Dari daya awal hingga perkiraan tiba", "SPECIFICATION-BASED":"BERBASIS SPESIFIKASI", "START":"BERANGKAT", "ARRIVAL":"TIBA",
    "0% · Empty":"0% · Kosong", "100% · Full":"100% · Penuh", "Estimated use":"Estimasi pemakaian", "Capacity (gross)":"Kapasitas (kotor)", "Efficiency":"Efisiensi",
    "Estimated arrival charge is low. Consider planning a charging stop.":"Sisa daya saat tiba diperkirakan rendah. Pertimbangkan singgah untuk mengisi daya.",
    "This is a planning estimate. Real use changes with speed, traffic, gradient, weather, HVAC, and usable battery capacity.":"Angka ini adalah estimasi perencanaan. Pemakaian nyata dipengaruhi kecepatan, lalu lintas, tanjakan, cuaca, AC, dan kapasitas baterai yang dapat digunakan.",
    "Battery estimate unavailable":"Estimasi baterai belum tersedia",
    "This journey does not have complete vehicle efficiency, gross battery capacity, and starting SoC values. Update the vehicle in My Vehicles and plan the trip again.":"Data efisiensi, kapasitas baterai, atau SoC awal belum lengkap. Perbarui kendaraan di Kendaraan Saya, lalu rencanakan ulang perjalanan.",
    "Review vehicle specifications":"Tinjau spesifikasi kendaraan", "02 / ROUTE PROFILE":"02 / PROFIL RUTE", "Journey metrics":"Metrik perjalanan", "Duration":"Durasi",
    "Trip length input":"Input durasi perjalanan", "Not recorded":"Tidak tercatat",
    "Each bar is scaled within its own metric. Different units are not compared against one another.":"Setiap bilah memiliki skala sendiri. Satuan yang berbeda tidak saling dibandingkan.",
    "03 / MODEL INPUTS":"03 / INPUT MODEL", "What the model received":"Data yang diterima model", "4 FEATURES":"4 PARAMETER", "Trip distance":"Jarak tempuh",
    "Time of day":"Jam keberangkatan", "Day of week":"Hari dalam minggu", "Trip time length":"Lama perjalanan", "MODEL OUTPUT":"HASIL MODEL",
    "The model output is shown exactly as returned by the backend. It is not treated as kWh until the training target unit is confirmed.":"Hasil model ditampilkan persis seperti keluaran backend, dan belum dianggap kWh sampai satuan target pelatihan dipastikan.",
    "04 / INTERPRETATION":"04 / INTERPRETASI", "What this result tells you":"Makna hasil ini untuk Anda", "Route:":"Rute:", "Model:":"Model:", "Battery:":"Baterai:",
    "cannot be estimated from the vehicle data currently attached to this trip.":"belum dapat diperkirakan dari data kendaraan pada perjalanan ini.",
    "No live speed, current, voltage, or GPS telemetry is recorded by this browser application. The visuals above use the saved route and model data only.":"Aplikasi ini tidak merekam telemetri kecepatan, arus, tegangan, atau GPS secara langsung. Visual di atas hanya memakai data rute dan model yang tersimpan.",

    // Riwayat, laporan, hasil prediksi
    "Date":"Tanggal", "Route":"Rute", "Vehicle":"Kendaraan", "Model output":"Hasil model", "Delete":"Hapus", "Analyse":"Analisis", "Manual input":"Input manual",
    "Plan a trip and run a prediction to create a record.":"Rencanakan perjalanan dan jalankan prediksi untuk membuat catatan.",
    "View trip history":"Lihat riwayat perjalanan", "Prediction failed":"Prediksi gagal", "Calculating…":"Menghitung…", "Finding route…":"Mencari rute…",
    "Ready for ML prediction":"Siap diprediksi", "Route ready · run prediction":"Rute siap · jalankan prediksi", "No saved journey selected.":"Belum ada perjalanan yang dipilih.",
    "Estimate only. Output unit is not represented as kWh unless verified.":"Hanya estimasi. Satuan hasil tidak dinyatakan sebagai kWh sebelum diverifikasi.",

    // Teks halaman
    "Choose a vehicle and calculate a route to prepare the prediction.":"Pilih kendaraan dan hitung rute untuk menyiapkan prediksi.",
    "Map tiles and routing search require an internet connection. Route availability depends on the map service.":"Peta dan pencarian rute memerlukan koneksi internet. Ketersediaan rute bergantung pada layanan peta.",
    "OpenStreetMap preview":"Pratinjau OpenStreetMap", "Route search via OSRM":"Pencarian rute melalui OSRM", "Waiting for vehicles.json":"Menunggu vehicles.json",
    "Vehicles saved on this device, including your custom entries.":"Kendaraan tersimpan di perangkat ini, termasuk yang Anda tambahkan sendiri.",
    "Get a model estimate and a separate vehicle-spec battery outlook for your selected route.":"Dapatkan estimasi model serta proyeksi baterai terpisah untuk rute pilihan Anda.",
    "Inspect the route, model inputs, and vehicle-based battery outlook for one selected trip.":"Telaah rute, input model, dan proyeksi baterai dari satu perjalanan terpilih.",
    "Review your saved routes, vehicle context, and model estimates.":"Tinjau rute tersimpan, data kendaraan, dan estimasi model Anda.",
    "Planning an electric-vehicle trip involves more than knowing the distance. The vehicle, the route, and the conditions of a journey all shape how much energy may be needed. ELYTRA brings those pieces into one place, so the estimate has context—not just a number.":"Merencanakan perjalanan kendaraan listrik bukan sekadar mengetahui jarak. Kendaraan, rute, dan kondisi perjalanan turut menentukan kebutuhan energi. ELYTRA menyatukan semuanya agar setiap estimasi hadir dengan konteks, bukan sekadar angka.",
    "01 / PLAN":"01 / RENCANAKAN", "02 / ESTIMATE":"02 / ESTIMASI", "03 / REVIEW":"03 / TINJAU", "04 / KEEP":"04 / SIMPAN",
    "01 / VEHICLE":"01 / KENDARAAN", "02 / JOURNEY":"02 / PERJALANAN", "03 / MODEL":"03 / MODEL", "04 / DECISION":"04 / KEPUTUSAN",
    "Select a vehicle from the catalogue or enter its specifications yourself. The battery capacity and efficiency values help calculate the battery outlook when those details are available.":"Pilih kendaraan dari katalog atau isi spesifikasinya sendiri. Kapasitas baterai dan efisiensi dipakai untuk menghitung proyeksi baterai jika datanya tersedia.",
    "Enter where you are leaving from and where you are going. Compare the available road routes, then choose the one you actually intend to drive.":"Masukkan titik awal dan tujuan. Bandingkan rute yang tersedia, lalu pilih yang benar-benar akan Anda lalui.",
    "The trained Random Forest receives the four journey inputs it was built for: distance, time of day, day of week, and trip time length.":"Model Random Forest menerima empat input sesuai rancangannya: jarak, jam, hari, dan lama perjalanan.",
    "See the model output alongside a separate vehicle-based battery estimate. Save the result to revisit the route later.":"Lihat hasil model berdampingan dengan estimasi baterai. Simpan untuk meninjau rute kembali.",
    "ELYTRA keeps the machine-learning result separate from the battery calculation.":"ELYTRA memisahkan hasil machine learning dari perhitungan baterai.",
    "01 — MACHINE LEARNING":"01 — MACHINE LEARNING", "What the model predicts":"Apa yang diprediksi model",
    "The Random Forest uses patterns learned from its training dataset to estimate the target for the journey inputs. Its output is shown in the dataset's original target unit. It is not labelled as kWh unless that unit is verified from the training source.":"Random Forest memakai pola dari data latih untuk memperkirakan target. Hasilnya ditampilkan dalam satuan asli dataset dan tidak diberi label kWh sebelum satuannya diverifikasi.",
    "DISTANCE / TIME OF DAY / DAY OF WEEK / TRIP TIME LENGTH":"JARAK / JAM / HARI / LAMA PERJALANAN",
    "02 — VEHICLE-BASED CALCULATION":"02 — PERHITUNGAN BERBASIS KENDARAAN", "What the battery may use":"Perkiraan pemakaian baterai",
    "When the selected vehicle has a known efficiency value, ELYTRA multiplies that figure by the route distance to estimate energy demand. The estimate is then compared with gross battery capacity and starting SoC to provide an approximate arrival charge.":"Jika efisiensi kendaraan diketahui, ELYTRA mengalikannya dengan jarak rute untuk memperkirakan kebutuhan energi, lalu membandingkannya dengan kapasitas baterai dan SoC awal untuk memperkirakan sisa daya saat tiba.",
    "WH/KM × DISTANCE · BATTERY CAPACITY · STARTING SOC":"WH/KM × JARAK · KAPASITAS BATERAI · SOC AWAL",
    "The model output comes from learned dataset patterns. The battery estimate comes from vehicle specifications and a simple energy calculation. They are related to the same trip, but they are not interchangeable measurements.":"Hasil model berasal dari pola data, sedangkan estimasi baterai berasal dari spesifikasi kendaraan. Keduanya membahas perjalanan yang sama, tetapi tidak dapat saling menggantikan.",
    "Each source contributes a specific part of the journey plan.":"Setiap sumber melengkapi bagian tertentu dari rencana perjalanan.",
    "Battery, efficiency, range, drivetrain, and other specifications where supplied by the dataset.":"Baterai, efisiensi, jarak tempuh, penggerak, dan spesifikasi lain yang tersedia di dataset.",
    "Searches for place names and converts route endpoints into map locations.":"Mencari nama tempat dan mengubah titik rute menjadi lokasi peta.",
    "OSRM routing":"Rute OSRM", "Provides road geometry, route distance, and estimated travel duration.":"Menyediakan bentuk jalan, jarak rute, dan estimasi durasi.",
    "Browser trip history":"Riwayat di browser", "Keeps saved journey inputs and results on this device's browser.":"Menyimpan input dan hasil perjalanan di browser perangkat ini.",
    "What the current version can—and cannot—tell you.":"Kemampuan dan batasan versi saat ini.",
    "Its unit and numeric category encodings must match the original training notebook. The model score is a training/evaluation metric, not a guarantee for an individual trip.":"Satuan dan encoding harus sesuai dengan notebook pelatihan. Skor model adalah metrik evaluasi, bukan jaminan untuk tiap perjalanan.",
    "Battery outlook":"Proyeksi baterai", "Uses catalogue efficiency and gross capacity. Usable capacity, battery condition, speed, traffic, elevation, temperature, and cabin climate can change real consumption.":"Memakai efisiensi katalog dan kapasitas kotor. Kondisi baterai, kecepatan, lalu lintas, elevasi, suhu, dan AC dapat mengubah konsumsi nyata.",
    "Route duration":"Durasi rute", "Is a routing-service estimate. It should not be read as live traffic or a promise of arrival time.":"Merupakan estimasi layanan rute, bukan lalu lintas langsung atau jaminan waktu tiba.",
    "Vehicle telemetry":"Telemetri kendaraan", "This web version does not connect to the car's live battery, current, voltage, speed, or GPS sensors.":"Versi web ini tidak terhubung ke sensor baterai, arus, tegangan, kecepatan, atau GPS mobil.",
    "EV specification dataset":"Dataset spesifikasi EV", "Route visualization":"Visualisasi rute"
  });
  Object.keys(languageReverse).forEach(k => delete languageReverse[k]);
  for (const [en, id] of Object.entries(languagePairs)) languageReverse[id] = en;

  // Kalimat yang memuat angka
  const rules = [
    [/^([\d.]+) km of planned travel(?: in approximately (\d+) minutes)?\.$/, (m,d,t) => `${d} km perjalanan terencana${t ? `, sekitar ${t} menit` : ""}.`],
    [/^returned ([\d.-]+) in the dataset's target unit\.$/, (m,v) => `menghasilkan ${v} dalam satuan target dataset.`],
    [/^catalogue efficiency suggests around ([\d.]+) kWh of battery demand\.$/, (m,v) => `efisiensi katalog memperkirakan kebutuhan sekitar ${v} kWh.`],
    [/^([\d.]+) training unit$/, (m,v) => `${v} satuan latih`],
    [/^([\d.]+) \(training unit\)$/, (m,v) => `${v} (satuan latih)`],
    [/^(\d+) JOURNEYS? AVAILABLE$/, (m,n) => `${n} PERJALANAN TERSEDIA`],
    [/^(\d+) min$/, (m,n) => `${n} mnt`]
  ];
  const memo = new Map(), base = translateValue;
  translateValue = value => {
    const clean = value.trim();
    if (currentLanguage === "id" && !languagePairs[clean]) {
      for (const [re, fn] of rules) if (re.test(clean)) {
        const out = clean.replace(re, fn);
        memo.set(out, clean);
        return value.replace(clean, () => out);
      }
    }
    if (currentLanguage === "en" && memo.has(clean)) return value.replace(clean, () => memo.get(clean));
    return base(value);
  };

  setLanguage(saved);
})();

// Terjemahan halaman About yang baru
(() => {
  const saved = currentLanguage;
  setLanguage("en");
  for (const [en, id] of Object.entries({"Know your range before you leave.": "Kenali daya jelajah sebelum berangkat.", "ELYTRA combines your vehicle, route and a machine-learning model, so every electric journey starts with clear numbers instead of guesswork.": "ELYTRA memadukan data kendaraan, rute, dan model machine learning, sehingga setiap perjalanan listrik dimulai dengan angka yang jelas, bukan perkiraan asal.", "Plan a journey": "Rencanakan perjalanan", "Browse vehicles": "Lihat kendaraan", "Sample battery estimate for a 157 km trip": "Contoh estimasi baterai untuk perjalanan 157 km", "Energy used": "Energi terpakai", "Gross capacity": "Kapasitas kotor", "Efficiency": "Efisiensi", "One workspace for the whole journey": "Satu ruang kerja untuk seluruh perjalanan", "From choosing a car to keeping a record of the trip.": "Mulai dari memilih mobil hingga menyimpan catatan perjalanan.", "Vehicle catalogue": "Katalog kendaraan", "Compare battery, efficiency, range and drivetrain, or enter your own car.": "Bandingkan baterai, efisiensi, jarak tempuh, dan penggerak, atau masukkan mobil Anda sendiri.", "Route planning": "Perencanaan rute", "Weigh the recommended, shortest and fastest road options.": "Pertimbangkan opsi jalan rekomendasi, terpendek, dan tercepat.", "Energy prediction": "Prediksi energi", "A Random Forest model reads the pattern of your journey.": "Model Random Forest membaca pola perjalanan Anda.", "Charging stations": "Stasiun pengisian", "Find places to recharge near you or along the route.": "Temukan tempat mengisi daya di sekitar Anda atau sepanjang rute.", "History and reports": "Riwayat dan laporan", "Revisit saved trips and build a journey report.": "Buka kembali perjalanan tersimpan dan buat laporannya.", "How an estimate is made": "Bagaimana estimasi dibuat", "Choose the car": "Pilih mobil", "Battery capacity and efficiency become the basis of the calculation.": "Kapasitas baterai dan efisiensi menjadi dasar perhitungan.", "Set the route": "Tentukan rute", "Place names are located, then road distance and duration are calculated.": "Nama tempat dicari lokasinya, lalu jarak dan durasi jalan dihitung.", "Run the model": "Jalankan model", "The model receives distance, departure hour, day of week and trip time.": "Model menerima jarak, jam berangkat, hari, dan lama perjalanan.", "Review and save": "Tinjau dan simpan", "Check the arrival charge before driving and keep the result.": "Periksa sisa daya saat tiba sebelum berkendara dan simpan hasilnya.", "Model output": "Hasil model", "Learned from patterns in the training dataset and shown in that dataset's original unit. It is not labelled kWh until the unit is verified.": "Dipelajari dari pola data latih dan ditampilkan dalam satuan asli dataset. Tidak diberi label kWh sebelum satuannya terverifikasi.", "Battery estimate": "Estimasi baterai", "Vehicle efficiency multiplied by route distance, then compared with gross capacity and your starting charge.": "Efisiensi kendaraan dikali jarak rute, lalu dibandingkan dengan kapasitas kotor dan daya awal Anda.", "route options to compare": "opsi rute untuk dibandingkan", "inputs read by the model": "masukan yang dibaca model", "interface languages": "bahasa antarmuka", "Where the data comes from": "Dari mana datanya berasal", "EV specification dataset": "Dataset spesifikasi EV", "Battery, efficiency and range, where the dataset supplies them.": "Baterai, efisiensi, dan jarak tempuh, sejauh tersedia di dataset.", "OpenStreetMap and Photon": "OpenStreetMap dan Photon", "Turn place names into map locations.": "Mengubah nama tempat menjadi lokasi di peta.", "OSRM routing": "Perutean OSRM", "Road shape, distance and estimated duration.": "Bentuk jalan, jarak, dan estimasi durasi.", "Browser storage": "Penyimpanan browser", "Trip history stays on this device.": "Riwayat perjalanan tersimpan di perangkat ini.", "Read the estimate with context": "Baca estimasi sesuai konteksnya", "Real consumption varies": "Pemakaian nyata bisa berbeda", "Speed, traffic, elevation, temperature, air conditioning and battery health all matter.": "Kecepatan, lalu lintas, tanjakan, suhu, AC, dan kesehatan baterai berpengaruh.", "Duration is not live": "Durasi bukan data langsung", "It comes from the routing service, not from live traffic.": "Berasal dari layanan rute, bukan lalu lintas saat ini.", "No car telemetry": "Tanpa telemetri mobil", "This web version does not read your car's battery, speed or GPS sensors.": "Versi web ini tidak membaca sensor baterai, kecepatan, atau GPS mobil.", "Scores are not guarantees": "Skor bukan jaminan", "Evaluation metrics describe the model, not one particular trip.": "Metrik evaluasi menggambarkan model, bukan satu perjalanan tertentu.", "Ready for your next drive?": "Siap untuk perjalanan berikutnya?", "Built with HTML, CSS and JavaScript, a Python FastAPI backend and scikit-learn.": "Dibangun dengan HTML, CSS, dan JavaScript, backend Python FastAPI, serta scikit-learn.", "Start planning": "Mulai merencanakan"})) if (!languagePairs[en]) { languagePairs[en] = id; languageReverse[id] = en; }
  setLanguage(saved);
})();
