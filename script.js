let halamanSekarang = 0;
  const totalHalaman = 6;

  function goTo(n) {
    // hapus kelas aktif dari slide dan tombol sebelumnya
    document.getElementById('slide-' + halamanSekarang).classList.remove('aktif');
    document.getElementById('nav-' + halamanSekarang).classList.remove('aktif');

    // pindah ke halaman baru
    halamanSekarang = n;

    // tambah kelas aktif ke slide dan tombol baru
    document.getElementById('slide-' + halamanSekarang).classList.add('aktif');
    document.getElementById('nav-' + halamanSekarang).classList.add('aktif');
  }

  function navigate(arah) {
    const halamanBaru = halamanSekarang + arah;
    if (halamanBaru >= 0 && halamanBaru < totalHalaman) {
      goTo(halamanBaru);
    }
  }