// Sidebar mengecil otomatis. Preferensi manual (localStorage) tidak diubah oleh file ini.
(() => {
  const body = document.body, side = document.getElementById("sidebar");
  const toggle = document.getElementById("sidebarCollapse"), menu = document.getElementById("mobileMenu");
  const phone = matchMedia("(max-width:800px)");
  let auto = false, locked = false, busyUntil = 0, lastY = scrollY, queued = false;

  function set(collapsed) {
    body.classList.toggle("sidebar-collapsed", collapsed);
    auto = collapsed;
    busyUntil = performance.now() + 500; // abaikan scroll selama animasi
    syncSidebarButton();
    setTimeout(() => dispatchEvent(new Event("resize")), 450); // peta & grafik menyesuaikan lebar
    setTimeout(update, 520);
  }

  function update() {
    queued = false;
    const y = scrollY, down = y > lastY;
    lastY = y;
    if (phone.matches || performance.now() < busyUntil) return;
    if (y < 24) {
      locked = false;
      if (auto) set(false);
    } else if (down && y > 90 && !locked && !body.classList.contains("sidebar-collapsed")
      && document.documentElement.scrollHeight - innerHeight > 260) { // cegah kedip di halaman pendek
      set(true);
    }
  }

  addEventListener("scroll", () => {
    if (phone.matches) side.classList.remove("open");
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });

  // Klik manual selalu menang sampai pengguna kembali ke paling atas
  toggle.addEventListener("click", () => { auto = false; locked = scrollY >= 24; });

  // HP: tutup menu saat menyentuh area luar atau tekan Esc
  document.addEventListener("pointerdown", e => {
    if (!side.contains(e.target) && !menu.contains(e.target)) side.classList.remove("open");
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") side.classList.remove("open"); });
})();
