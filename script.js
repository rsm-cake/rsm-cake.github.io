const NOMOR_WA = "6288804009960";

const DATA_KATALOG = {
  "kue-kering": {
    judul: "Aneka Kue Kering & Kue Lebaran",
    deskripsi: "Kue kering klasik rumahan yang renyah dan lumer di mulut. Tersedia kemasan toples 500gr, 1000gr, serta Paket Hampers Edisi Hari Raya yang bebas pilih/mix varian.",
    produk: [
    
      { nama: "Nastar Original", foto: "Nastar Oiginal.png", desc: "Kue nastar klasik lembut dengan isian selai nanas homemade manis asam segar.", komposisi: ["Mentega Pilihan (Butter)", "Tepung Terigu Protein Rendah", "Kuning Telur", "Selai Nanas Madu Homemade", "Susu Bubuk Full Cream", "Gula Halus"], u1: "Toples 500 gr", h1: "Rp 50.000", u2: "Toples 1000 gr", h2: "Rp 85.000" },
      { nama: "Nastar Keju", foto: "Nastar Keju.png", desc: "Perpaduan adonan nastar gurih dengan parutan keju cheddar melimpah di atasnya.", komposisi: ["Mentega Pilihan (Butter)", "Keju Cheddar Parut", "Tepung Terigu", "Kuning Telur", "Selai Nanas Homemade", "Susu Bubuk"], u1: "Toples 500 gr", h1: "Rp 50.000", u2: "Toples 1000 gr", h2: "Rp 85.000" },
      { nama: "Nastar Bunga", foto: "Nastar Bunga.png", desc: "Nastar bentuk bunga cantik dengan selai nanas legit di bagian tengah.", komposisi: ["Mentega Pilihan (Butter)", "Tepung Terigu", "Kuning Telur", "Selai Nanas Homemade", "Susu Bubuk", "Gula Halus"], u1: "Toples 500 gr", h1: "Rp 50.000", u2: "Toples 1000 gr", h2: "Rp 85.000" },
      { nama: "Kastangel", foto: "Kastangel.png", desc: "Kue kering gurih renyah dengan aroma keju panggang yang kuat di setiap gigitan.", komposisi: ["Mentega Pilihan (Butter)", "Keju Edam & Cheddar", "Tepung Terigu", "Kuning Telur", "Tepung Maizena"], u1: "Toples 500 gr", h1: "Rp 55.000", u2: "Toples 1000 gr", h2: "Rp 85.000" },
      { nama: "Kue Kacang", foto: "Kue Kacang.png", desc: "Kue kacang tanah sangrai dengan rasa gurih manis klasik yang bikin nagih.", komposisi: ["Kacang Tanah Kupas Sangrai", "Tepung Terigu", "Minyak Nabati Pilihan", "Gula Halus", "Kuning Telur & Wijen"], u1: "Toples 500 gr", h1: "Rp 40.000", u2: "Toples 1000 gr", h2: "Rp 60.000" },
      { nama: "Biji Ketapang", foto: "Biji Ketapang.png", desc: "Kue tradisional renyah gurih dengan aroma kelapa sangrai dan santan yang wangi.", komposisi: ["Tepung Terigu", "Kelapa Parut Sangrai", "Santan Kental", "Mentega & Telur", "Gula Pasir & Vanili"], u1: "Toples 500 gr", h1: "Rp 40.000", u2: "Toples 1000 gr", h2: "Rp 60.000" },
      { nama: "Sistik Keju", foto: "Sistik Keju.png", desc: "Stik keju renyah gurih yang garing dan nagih di setiap gigitan.", komposisi: ["Tepung Terigu & Tapioka", "Keju Cheddar Parut", "Mentega & Telur", "Seledri & Bawang Putih", "Kaldu & Garam"], u1: "Toples 500 gr", h1: "Rp 50.000", u2: "Toples 1000 gr", h2: "Rp 80.000" },
      { nama: "Akar Kelapa", foto: "Akar Kelapa.png", desc: "Kue kering tradisional berbentuk akar kelapa yang garing, manis gurih, dan wangi wijen.", komposisi: ["Tepung Ketan & Beras", "Santan Kelapa Segar", "Telur & Mentega", "Gula Pasir", "Biji Wijen Sangrai"], u1: "Toples 500 gr", h1: "Rp 40.000", u2: "Toples 1000 gr", h2: "Rp 60.000" },
      { nama: "Putri Salju", foto: "Putri Salju.png", desc: "Kue lembut berbentuk bulan sabit dengan balutan gula halus dingin yang manis.", komposisi: ["Mentega Pilihan (Butter)", "Kacang Mede Panggang", "Tepung Terigu", "Gula Donat Dingin", "Kuning Telur"], u1: "Toples 500 gr", h1: "Rp 55.000", u2: "Toples 1000 gr", h2: "Rp 90.000" },
      { nama: "Semprit Dahlia", foto: "Semprit Dahlia.png", desc: "Kue semprit klasik berbentuk bunga dahlia yang renyah dan lumer dengan topping selai/choco chips.", komposisi: ["Mentega Pilihan (Butter)", "Tepung Maizena & Terigu", "Kuning Telur", "Susu Bubuk", "Gula Halus & Vanili"], u1: "Toples 500 gr", h1: "Rp 45.000", u2: "Toples 1000 gr", h2: "Rp 70.000" },
      { nama: "Semprit Coklat", foto: "Semprit Coklat.png", desc: "Kue semprit cokelat pekat yang renyah dan harum dengan topping choco chips.", komposisi: ["Mentega Pilihan (Butter)", "Cokelat Bubuk Premium", "Tepung Terigu & Maizena", "Choco Chips", "Gula Halus"], u1: "Toples 500 gr", h1: "Rp 45.000", u2: "Toples 1000 gr", h2: "Rp 70.000" },
      { nama: "Choco Mede", foto: "Choco Mede.png", desc: "Kue kering cokelat premium renyah dengan topping kacang mede panggang utuh di atasnya.", komposisi: ["Mentega Pilihan (Butter)", "Kacang Mede Panggang", "Cokelat Bubuk & Dark Chocolate", "Tepung Terigu", "Gula Halus"], u1: "Toples 500 gr", h1: "Rp 50.000", u2: "Toples 1000 gr", h2: "Rp 75.000" },
      { nama: "Choco Stick", foto: "Choco Stick.png", desc: "Kue kering renyah dengan balutan batang cokelat manis yang lumer dan disukai semua usia.", komposisi: ["Mentega Pilihan (Butter)", "Cokelat Batang (Choco Stick)", "Tepung Terigu", "Kuning Telur", "Susu Bubuk & Gula Halus"], u1: "Toples 500 gr", h1: "Rp 45.000", u2: "Toples 1000 gr", h2: "Rp 70.000" },
      { nama: "Sagu Keju", foto: "Sagu Keju.png", desc: "Kue sagu keju super renyah yang langsung lumer begitu masuk ke mulut.", komposisi: ["Tepung Sagu Sangrai", "Keju Cheddar Parut", "Santan Kental", "Mentega & Margarin", "Kuning Telur", "Daun Pandan"], u1: "Toples 500 gr", h1: "Rp 50.000", u2: "Toples 1000 gr", h2: "Rp 75.000" },
      { nama: "Lidah Kucing", foto: "Lidah Kucing.png", desc: "Biskuit tipis dan garing dengan aroma mentega wangi yang ringan di mulut.", komposisi: ["Mentega Pilihan (Butter)", "Putih Telur", "Tepung Terigu Protein Rendah", "Susu Bubuk", "Gula Halus"], u1: "Toples 500 gr", h1: "Rp 50.000", u2: "Toples 1000 gr", h2: "Rp 75.000" }
    ]
  },
  "bolu": {
    judul: "Aneka Bolu Panggang & Kukus",
    deskripsi: "Bolu lembut dengan tekstur moist, manis yang pas, dan aroma harum. Dipanggang dan dikukus fresh berdasarkan pesanan dengan pilihan ukuran loyang lengkap.",
    produk: [
      { nama: "Bolu Jadul Polos", foto: "Bolu Jadul Polos.png", desc: "Bolu klasik panggang bertekstur lembut, empuk, dan wangi mentega tanpa topping.", komposisi: ["Telur Ayam Segar", "Mentega Pilihan", "Tepung Terigu", "Gula Pasir", "Susu Bubuk & Vanili"], u1: "Loyang 18 cm", h1: "Rp 25.000", u2: "Loyang 20 cm", h2: "Rp 35.000", u3: "Loyang 26 cm", h3: "Rp 55.000" },
      { nama: "Bolu Jadul Mix Coklat Keju", foto: "Bolu Jadul Mix Coklat Keju.png", desc: "Bolu klasik lembut dengan olesan buttercream homemade dan topping kombinasi meses cokelat serta keju parut.", komposisi: ["Telur Ayam Segar", "Mentega Pilihan", "Buttercream Homemade", "Meses Cokelat & Keju Cheddar", "Tepung Terigu"], u1: "Loyang 18 cm", h1: "Rp 30.000", u2: "Loyang 20 cm", h2: "Rp 40.000", u3: "Loyang 26 cm", h3: "Rp 65.000" },
      { nama: "Bolu Jadul Coklat Messes", foto: "Bolu Jadul Coklat Messes.png", desc: "Bolu jadul empuk dengan lapisan krim lembut dan taburan meses cokelat melimpah di atasnya.", komposisi: ["Telur Ayam Segar", "Mentega Pilihan", "Buttercream Homemade", "Meses Cokelat Pilihan", "Tepung Terigu"], u1: "Loyang 18 cm", h1: "Rp 30.000", u2: "Loyang 20 cm", h2: "Rp 40.000", u3: "Loyang 26 cm", h3: "Rp 65.000" },
      { nama: "Bolu Jadul Keju", foto: "Bolu Jadul Keju.png", desc: "Bolu klasik lembut berbalut buttercream gurih dengan parutan keju cheddar melimpah.", komposisi: ["Telur Ayam Segar", "Mentega Pilihan", "Keju Cheddar Parut", "Buttercream Homemade", "Tepung Terigu"], u1: "Loyang 18 cm", h1: "Rp 30.000", u2: "Loyang 20 cm", h2: "Rp 40.000", u3: "Loyang 26 cm", h3: "Rp 65.000" },
      { nama: "Bolu Pandan", foto: "Bolu Pandan.png", desc: "Bolu pandan panggang/kukus lembut dengan aroma daun pandan asli yang harum dan manis pas.", komposisi: ["Telur Ayam Segar", "Ekstrak Daun Pandan Asli", "Santan & Mentega", "Tepung Terigu", "Gula Pasir"], u1: "Loyang 18 cm", h1: "Rp 30.000", u2: "Loyang 20 cm", h2: "Rp 40.000", u3: "Loyang 26 cm", h3: "Rp 60.000" },
      { nama: "Bolu Ketan Hitam Kukus", foto: "Bolu Ketan Hitam Kukus.png", desc: "Bolu ketan hitam kukus bertekstur moist dan legit dengan rasa khas tepung ketan hitam asli.", komposisi: ["Tepung Ketan Hitam Asli", "Telur Ayam Segar", "Santan Kental", "Mentega & Minyak", "Gula Pasir"], u1: "Loyang 18 cm", h1: "Rp 30.000", u2: "Loyang 20 cm", h2: "Rp 40.000", u3: "Loyang 26 cm", h3: "Rp 70.000" },
      { nama: "Bolu Ketan Hitam Bakar", foto: "Bolu Ketan Hitam Bakar.png", desc: "Bolu ketan hitam panggang dengan aroma wangi panggangan, tekstur padat lembut, dan rasa legit.", komposisi: ["Tepung Ketan Hitam Asli", "Mentega Pilihan", "Telur Ayam Segar", "Santan & Susu", "Gula Pasir"], u1: "Loyang 18 cm", h1: "Rp 30.000", u2: "Loyang 20 cm", h2: "Rp 40.000", u3: "Loyang 26 cm", h3: "Rp 75.000" },
      { nama: "Bolu Karamel Sarang Semut", foto: "Bolu Karamel Sarang Semut.png", desc: "Kue bolu karamel bersarang cantik dengan tekstur kenyal lembut dan rasa manis legit gula karamel.", komposisi: ["Gula Pasir Karamel", "Tepung Tapioka & Terigu", "Telur Ayam Segar", "Susu Kental Manis", "Mentega Cair"], u1: "Loyang 18 cm", h1: "Rp 30.000", u2: "Loyang 20 cm", h2: "Rp 42.000", u3: "Loyang 26 cm", h3: "Rp 75.000" },
      { nama: "Bolu Jadul Pisang & Tape", foto: "Bolu Jadul Pisang & Tape.png", desc: "Perpaduan bolu klasik lembut dengan harumnya pisang matang dan tape singkong manis.", komposisi: ["Pisang Raja / Ambon Matang", "Tape Singkong Manis", "Telur & Mentega", "Tepung Terigu", "Gula Pasir"], u1: "Loyang 18 cm", h1: "Rp 30.000", u2: "Loyang 20 cm", h2: "Rp 40.000" },
      { nama: "Bolu Pisang", foto: "Bolu Pisang.png", desc: "Bolu pisang panggang super moist dengan aroma pisang matang alami dan topping irisan pisang/almond.", komposisi: ["Pisang Matang Pilihan", "Mentega Cair", "Telur Ayam Segar", "Tepung Terigu", "Gula Pasir & Kayu Manis"], u1: "Loyang 26 cm", h1: "Rp 70.000" },
      { nama: "Bolu Tape", foto: "Bolu Tape.png", desc: "Bolu tape singkong lembut dan wangi dengan taburan keju parut atau kismis di bagian atasnya.", komposisi: ["Tape Singkong Pilihan", "Mentega Cair", "Telur Ayam Segar", "Tepung Terigu", "Keju Cheddar & Gula"], u1: "Loyang 26 cm", h1: "Rp 70.000" },
      { nama: "Putri Ayu", foto: "Putri Ayu.png", desc: "Bolu kukus pandan lembut ukuran loyang utuh dengan lapisan kelapa parut gurih yang melimpah.", komposisi: ["Tepung Terigu", "Telur Ayam Segar", "Kelapa Parut Gurih", "Santan & Ekstrak Pandan", "Gula Pasir"], u1: "Loyang 16 cm", h1: "Rp 25.000", u2: "Loyang 20 cm", h2: "Rp 35.000", u3: "Loyang 24 cm", h3: "Rp 50.000" },
      { nama: "Putri Ayu Gula Merah", foto: "Putri Ayu Gula Merah.png", desc: "Bolu kukus gula aren wangi pandan ukuran loyang utuh dengan topping kelapa parut gurih.", komposisi: ["Gula Merah Aren Asli", "Tepung Terigu", "Kelapa Parut Gurih", "Santan & Telur", "Daun Pandan"], u1: "Loyang 18 cm", h1: "Rp 28.000", u2: "Loyang 20 cm", h2: "Rp 38.000", u3: "Loyang 24 cm", h3: "Rp 60.000" },
      { nama: "Bolen Pisang", foto: "Bolen Pisang.png", desc: "Pastry berlapis renyah lembut berisi pisang raja manis, cokelat lumer, dan keju dalam kemasan box.", komposisi: ["Adonan Pastry Mentega", "Pisang Raja Matang", "Cokelat Batang", "Keju Cheddar", "Kuning Telur & Wijen"], u1: "Per Box", h1: "Rp 50.000" },
      { nama: "Wajik Ketan", foto: "Wajik.png", desc: "Wajik ketan tradisional pulen legit dimasak dengan gula merah aren asli dan santan kental wangi pandan.", komposisi: ["Beras Ketan Putih Pilihan", "Gula Merah Aren Asli", "Santan Kelapa Kental", "Daun Pandan", "Garam"], u1: "Loyang 22 x 22 cm", h1: "Rp 150.000" },
      { nama: "Kue Pepe", foto: "Kue Pepe.png", desc: "Kue lapis pepe sagu kenyal lembut berlapis cantik dalam loyang utuh untuk acara keluarga maupun hantaran.", komposisi: ["Tepung Sagu Tani", "Santan Kelapa Segar", "Gula Pasir", "Daun Pandan", "Garam"], u1: "Loyang 22 x 22 cm", h1: "Rp 125.000" }
    ]
  },
  "snack": {
    judul: "Aneka Snack & Kue Basah Tradisional",
    deskripsi: "Pilihan kue basah tradisional, pastry, puding, dan gorengan gurih yang dibuat fresh setiap hari.",
    notes: "📌 Catatan Pemesanan Snack: Pembelian dapat di-mix (campur) bebas dengan varian snack lainnya sesuai selera. Untuk kemasan snack box/mika dikenakan biaya tambahan kemasan: Tambahan Box Rp 1.000/pcs atau Tambahan Mika Plastik Rp 500/pcs.",
    produk: [
      { nama: "Bolu Jadul Polos", foto: "Bolu Jadul Polos ( Slice ).png", desc: "Potongan bolu klasik lembut dan wangi mentega, dikemas higienis satuan siap santap.", komposisi: ["Telur Ayam Segar", "Mentega Pilihan", "Tepung Terigu", "Gula Pasir", "Susu Bubuk & Vanili"], u1: "Per Potong", h1: "Rp 3.000", u2: "Paket 10 Potong", h2: "Rp 30.000" },
      { nama: "Kue Pepe", foto: "Kue Pepe ( Slice ).png", desc: "Kue lapis sagu kenyal lembut warna-warni dengan aroma santan gurih manis yang pas.", komposisi: ["Tepung Sagu Tani", "Santan Kelapa Segar", "Gula Pasir", "Daun Pandan", "Garam"], u1: "Per Potong", h1: "Rp 3.000", u2: "Paket 10 Potong", h2: "Rp 30.000" },
      { nama: "Klepon", foto: "Klepon.png", desc: "Bola ketan pandan kenyal dengan isian gula merah cair yang lumer dan balutan kelapa parut gurih.", komposisi: ["Tepung Ketan Putih", "Gula Merah Aren", "Kelapa Parut Kukus", "Ekstrak Daun Pandan", "Garam"], u1: "Per Pcs", h1: "Rp 3.000", u2: "Paket 10 Pcs", h2: "Rp 30.000" },
      { nama: "Putri Ayu", foto: "Putri Ayu Mini.png", desc: "Bolu kukus pandan lembut ukuran satuan dengan topping kelapa parut gurih di bagian atasnya.", komposisi: ["Tepung Terigu", "Telur Ayam", "Santan Kental", "Kelapa Parut Gurih", "Ekstrak Pandan & Gula"], u1: "Per Pcs", h1: "Rp 3.000", u2: "Paket 10 Pcs", h2: "Rp 30.000" },
      { nama: "Dadar Gulung", foto: "Dadar Gulung.png", desc: "Kulit dadar pandan lembut berpori cantik dengan isian unti kelapa gula merah legit dan harum.", komposisi: ["Tepung Terigu", "Kelapa Parut Segar", "Gula Merah Aren", "Santan & Ekstrak Pandan", "Garam"], u1: "Per Pcs", h1: "Rp 2.500", u2: "Paket 10 Pcs", h2: "Rp 25.000" },
      { nama: "Nagasari", foto: "Nagasari.png", desc: "Kue tradisional berbahan tepung beras dan santan lembut dengan isian pisang raja manis, dibungkus daun pisang wangi.", komposisi: ["Tepung Beras & Tapioka", "Pisang Raja / Kepok Matang", "Santan Kelapa Segar", "Gula Pasir & Daun Pandan", "Daun Pisang"], u1: "Per Pcs", h1: "Rp 3.000", u2: "Paket 10 Pcs", h2: "Rp 30.000" },
      { nama: "Donat", foto: "Donat.png", desc: "Donat kentang empuk dan lembut dengan celupan glaze cokelat pekat serta taburan meses warna-warni.", komposisi: ["Tepung Terigu Protein Tinggi", "Kentang Kukus Halus", "Telur & Mentega", "Cokelat Glaze", "Meses Warna-Warni"], u1: "Per Pcs", h1: "Rp 3.000", u2: "Paket 10 Pcs", h2: "Rp 30.000" },
      { nama: "Pastel Bihun", foto: "Pastel Bihun.png", desc: "Pastel goreng kulit renyah berpilin cantik dengan isian tumisan bihun, wortel, dan daun bawang berbumbu gurih.", komposisi: ["Tepung Terigu & Margarin", "Bihun Jagung", "Wortel & Daun Bawang", "Bawang Putih & Merica", "Telur"], u1: "Per Pcs", h1: "Rp 2.500", u2: "Paket 10 Pcs", h2: "Rp 25.000" },
      { nama: "Pastel Sayur + Telor", foto: "Pastel Sayur + Telor.png", desc: "Pastel renyah berisi tumisan wortel, buncis, kentang berbumbu gurih lengkap dengan potongan telur rebus di dalamnya.", komposisi: ["Tepung Terigu & Margarin", "Telur Ayam Rebus", "Wortel, Kentang & Buncis", "Bawang Putih & Daun Bawang", "Rempah Pilihan"], u1: "Per Pcs", h1: "Rp 3.000", u2: "Paket 10 Pcs", h2: "Rp 30.000" },
      { nama: "Puding Mangga Strawberry", foto: "Puding Mangga Strawberry.png", desc: "Puding susu tiga lapis rasa mangga, vanila susu, dan stroberi segar dalam cup higienis dengan topping potongan buah.", komposisi: ["Bubuk Agar-Agar & Jelly", "Susu Cair Full Cream", "Sari Buah Mangga & Stroberi", "Gula Pasir", "Potongan Stroberi Segar"], u1: "Per Cup", h1: "Rp 3.000", u2: "Paket 10 Cup", h2: "Rp 30.000" },
      { nama: "Puding Coklat", foto: "Puding Coklat.png", desc: "Perpaduan puding susu vanila lembut dan puding cokelat pekat dengan taburan cokelat serut di atasnya.", komposisi: ["Bubuk Agar-Agar Pilihan", "Dark Chocolate & Cokelat Bubuk", "Susu Cair Full Cream", "Gula Pasir", "Cokelat Serut"], u1: "Per Cup", h1: "Rp 3.000", u2: "Paket 10 Cup", h2: "Rp 30.000" },
      { nama: "Puding Ceplok Telor", foto: "Puding Ceplok Telor.png", desc: "Puding susu kelapa lembut berbentuk telur mata sapi unik dengan bagian kuning rasa mangga manis segar.", komposisi: ["Bubuk Agar-Agar & Nutrijell", "Susu Cair & Santan", "Sirup / Perisa Mangga", "Gula Pasir", "Vanili"], u1: "Per Cup", h1: "Rp 3.000", u2: "Paket 10 Cup", h2: "Rp 30.000" },
      { nama: "Puding Coklat Vla Susu", foto: "Puding Coklat Vla Susu.png", desc: "Puding cokelat lembut yang rich dan nyoklat, disiram saus vla susu vanila creamy yang manis pas.", komposisi: ["Bubuk Agar-Agar Pilihan", "Cokelat Bubuk & Dark Chocolate", "Susu Cair Full Cream", "Tepung Maizena & Kuning Telur", "Ekstrak Vanila"], u1: "Per Cup", h1: "Rp 3.500", u2: "Paket 10 Cup", h2: "Rp 35.000" },
      { nama: "Ketan Serundeng", foto: "Ketan Serundeng.png", desc: "Ketan putih pulen gurih santan dengan taburan serundeng kelapa sangrai manis gurih berempah di atasnya.", komposisi: ["Beras Ketan Putih", "Kelapa Parut Sangrai", "Santan Kelapa Segar", "Bawang Merah, Lengkuas & Ketumbar", "Gula Pasir & Garam"], u1: "Per Pcs", h1: "Rp 3.000", u2: "Paket 10 Pcs", h2: "Rp 30.000" },
      { nama: "Martabak Tahu", foto: "Martabak Tahu.png", desc: "Martabak mini kulit lumpia renyah dengan isian tahu putih lembut, telur kocok, dan irisan daun bawang berbumbu gurih.", komposisi: ["Kulit Lumpia Renyah", "Tahu Putih Segar", "Telur Ayam", "Daun Bawang", "Bawang Putih, Merica & Kaldu"], u1: "Per Pcs", h1: "Rp 2.500", u2: "Paket 10 Pcs", h2: "Rp 25.000" },
      { nama: "Onde-Onde", foto: "Onde Onde.png", desc: "Onde-onde ketan renyah berbalut wijen melimpah dengan isian pasta kacang hijau kupas yang lembut dan manis pas.", komposisi: ["Tepung Ketan Putih", "Kacang Hijau Kupas", "Biji Wijen Sangrai", "Santan & Gula Pasir", "Vanili & Garam"], u1: "Per Pcs", h1: "Rp 3.500", u2: "Paket 10 Pcs", h2: "Rp 35.000" },
      { nama: "Bakpau", foto: "Bakpau.png", desc: "Bakpau kukus putih super lembut dan empuk dengan isian cokelat lumer manis yang melimpah di dalamnya.", komposisi: ["Tepung Terigu Protein Rendah", "Isian Cokelat Lumer", "Ragi Instan & Gula Halus", "Mentega Putih", "Susu Cair"], u1: "Per Pcs", h1: "Rp 2.500", u2: "Paket 10 Pcs", h2: "Rp 25.000" },
      { nama: "Nona Manis", foto: "Nona Manis.png", desc: "Kue basah pandan lembut berbentuk bunga cantik dengan isian vla santan putih gurih yang lumer di tengahnya.", komposisi: ["Tepung Terigu & Maizena", "Santan Kelapa Kental", "Telur Ayam", "Ekstrak Daun Pandan", "Gula Pasir & Garam"], u1: "Per Pcs", h1: "Rp 3.000", u2: "Paket 10 Pcs", h2: "Rp 30.000" },
      { nama: "Karamel Mini", foto: "Karamel Mini.png", desc: "Kue sarang semut karamel versi mini dengan tekstur kenyal bersarang cantik dan rasa manis legit gula karamel.", komposisi: ["Gula Pasir Karamel", "Tepung Tapioka & Terigu", "Telur Ayam", "Susu Kental Manis", "Mentega Cair"], u1: "Per Pcs", h1: "Rp 2.500", u2: "Paket 10 Pcs", h2: "Rp 25.000" },
      { nama: "Bugis Mandi", foto: "Bugis Mandi.png", desc: "Bola ketan pandan kenyal berisi unti kelapa gula merah legit yang disiram saus santan putih gurih nan lembut.", komposisi: ["Tepung Ketan Putih", "Unti Kelapa Gula Merah", "Santan Kelapa Kental", "Ekstrak Daun Pandan", "Tepung Beras & Garam"], u1: "Per Pcs", h1: "Rp 3.500", u2: "Paket 10 Pcs", h2: "Rp 35.000" },
      { nama: "Bolu Kukus Gula Merah", foto: "Bolu Kukus Gula Merah.png", desc: "Bolu kukus mekar sempurna dengan aroma khas gula aren asli yang harum, empuk, dan manis legit.", komposisi: ["Gula Merah Aren Asli", "Tepung Terigu", "Kuning Telur", "Santan Kelapa & Minyak", "Daun Pandan & Soda Kue"], u1: "Per Pcs", h1: "Rp 3.000", u2: "Paket 10 Pcs", h2: "Rp 30.000" },
      { nama: "Risol Sayur + Ayam", foto: "Risol Sayur + Ayam.png", desc: "Risol goreng renyah berbalut tepung panir dengan isian tumisan sayuran segar dan suwiran daging ayam berbumbu gurih.", komposisi: ["Daging Ayam Suwir", "Wortel & Kentang", "Bawang Putih & Daun Bawang", "Kulit Risol", "Tepung Panir"], u1: "Per Pcs", h1: "Rp 3.500", u2: "Paket 10 Pcs", h2: "Rp 35.000" },
      { nama: "Soes Vla Susu", foto: "Soes Vla Susu.png", desc: "Kue sus lembut berongga dengan isian vla susu vanila custard yang melimpah dan manis pas.", komposisi: ["Mentega & Tepung Terigu", "Telur Ayam Segar", "Susu Cair Full Cream", "Tepung Maizena & Kuning Telur", "Ekstrak Vanila"], u1: "Per Pcs", h1: "Rp 4.000", u2: "Paket 10 Pcs", h2: "Rp 40.000" },
      { nama: "Talam Asin Ebi", foto: "Talam Asin Ebi.png", desc: "Kue talam tepung beras santan gurih lembut dengan topping tumisan ebi sangrai, bawang goreng, dan irisan cabai wangi.", komposisi: ["Tepung Beras & Tapioka", "Santan Kelapa Kental", "Ebi Kering Pilihan", "Bawang Merah, Cabai & Seledri", "Garam & Gula"], u1: "Per Pcs", h1: "Rp 2.500", u2: "Paket 10 Pcs", h2: "Rp 25.000" },
      { nama: "Timus Singkong", foto: "Timus Singkong.png", desc: "Olahan singkong parut lembut dengan manis gula merah legit dan aroma daun pandan, dibungkus daun pisang kukus.", komposisi: ["Singkong Segar Parut", "Gula Merah Aren", "Kelapa Parut Kukus", "Daun Pandan & Garam", "Daun Pisang"], u1: "Per Pcs", h1: "Rp 2.500", u2: "Paket 10 Pcs", h2: "Rp 25.000" },
      { nama: "Rumput Fatimah", foto: "Rumput Fatimah.png", desc: "Puding agar-agar lumut pandan santan yang lembut, segar, dan harum dengan tampilan motif lumut cantik dalam cup.", komposisi: ["Bubuk Agar-Agar Pilihan", "Santan Kelapa Kental", "Telur Kocok", "Ekstrak Daun Pandan", "Gula Pasir & Vanili"], u1: "Per Cup", h1: "Rp 3.000", u2: "Paket 10 Cup", h2: "Rp 30.000" },
      { nama: "Risol Bihun", foto: "Risol Bihun.png", desc: "Risol goreng renyah berbalut tepung panir dengan isian bihun bumbu gurih dan sambal pedas mantap.", komposisi: ["Bihun Jagung", "Wortel & Daun Bawang", "Bawang Putih & Merica", "Kulit Risol", "Tepung Panir"], u1: "Per Pcs", h1: "Rp 2.500", u2: "Paket 10 Pcs", h2: "Rp 25.000" },
      { nama: "Risol Sayur", foto: "Risol Sayur.png", desc: "Risol renyah dengan isian tumisan wortel, kentang, dan buncis berbumbu gurih.", komposisi: ["Wortel & Kentang", "Buncis Segar", "Bawang Putih & Daun Bawang", "Kulit Risol", "Tepung Panir"], u1: "Per Pcs", h1: "Rp 2.500", u2: "Paket 10 Pcs", h2: "Rp 25.000" },
      { nama: "Risol Sosis Mayo", foto: "Risol Sosis.png", desc: "Risol lembut krispi berisi potongan sosis sapi, keju, dan saus mayones creamy yang lumer.", komposisi: ["Sosis Sapi Pilihan", "Saus Mayones & Susu", "Keju", "Kulit Risol", "Tepung Panir"], u1: "Per Pcs", h1: "Rp 3.500", u2: "Paket 10 Pcs", h2: "Rp 35.000" },
      { nama: "Lemper Ayam", foto: "Lemper.png", desc: "Ketan pulen gurih santan dengan isian suwiran daging ayam berbumbu rempah, dibungkus daun pisang bakar.", komposisi: ["Beras Ketan Putih", "Daging Ayam Suwir", "Santan Kental", "Bumbu Rempah & Daun Salam", "Daun Pisang"], u1: "Per Pcs", h1: "Rp 3.000", u2: "Paket 10 Pcs", h2: "Rp 30.000" },
      { nama: "Kue Bugis", foto: "Bugis.png", desc: "Kue ketan pandan lembut berisi unti kelapa gula merah legit yang dibungkus daun pisang wangi.", komposisi: ["Tepung Ketan Putih", "Unti Kelapa Gula Merah", "Santan Kelapa", "Ekstrak Daun Pandan", "Daun Pisang"], u1: "Per Pcs", h1: "Rp 3.500", u2: "Paket 10 Pcs", h2: "Rp 35.000" },
      { nama: "Bolu Kukus Mekar", foto: "Bolu Kukus Mekar.png", desc: "Bolu kukus mekar sempurna yang empuk dan lembut dengan varian rasa stroberi dan pandan.", komposisi: ["Tepung Terigu", "Telur Ayam", "Gula Pasir", "Susu Cair / Soda", "Pasta Pandan & Stroberi"], u1: "Per Pcs", h1: "Rp 2.500", u2: "Paket 10 Pcs", h2: "Rp 25.000" },
      { nama: "Pie Susu", foto: "Pie Susu.png", desc: "Kulit pie renyah dengan isian vla susu custard yang lembut, manis pas, dan wangi vanila.", komposisi: ["Mentega & Tepung Terigu", "Susu Kental Manis", "Kuning Telur", "Tepung Maizena", "Ekstrak Vanila"], u1: "Per Pcs", h1: "Rp 3.500", u2: "Paket 10 Pcs", h2: "Rp 35.000" },
      { nama: "Pie Brownies", foto: "Pie Brownies.png", desc: "Perpaduan kulit pie renyah dengan isian fudgy brownies cokelat pekat dan irisan kacang almond.", komposisi: ["Dark Cooking Chocolate", "Mentega Murni", "Kulit Pie Renyah", "Telur & Cokelat Bubuk", "Almond Slice"], u1: "Per Pcs", h1: "Rp 4.500", u2: "Paket 10 Pcs", h2: "Rp 45.000" },
      { nama: "Pie Buah", foto: "Pie Buah.png", desc: "Pie renyah berisi vla vanila lembut dengan topping buah stroberi, jeruk, kiwi, dan bluberi segar.", komposisi: ["Kulit Pie Renyah", "Vla Custard Vanila", "Stroberi & Jeruk Mandarin", "Kiwi & Bluberi Segar", "Agar Glaze"], u1: "Per Pcs", h1: "Rp 4.000", u2: "Paket 10 Pcs", h2: "Rp 40.000" },
      { nama: "Martabak Mini", foto: "Martabak Mini.png", desc: "Martabak manis mini bersarang lembut dengan pilihan topping meses cokelat atau parutan keju melimpah.", komposisi: ["Tepung Terigu", "Telur & Mentega", "Gula Pasir", "Meses Cokelat", "Keju Cheddar & Susu Kental Manis"], u1: "Per Pcs", h1: "Rp 3.000", u2: "Paket 10 Pcs", h2: "Rp 30.000" },
      { nama: "Tahu Fantasi", foto: "Tahu Fantasi.png", desc: "Tahu olahan gurih berbumbu dengan isian bihun, sayuran, dan topping telur puyuh utuh serta irisan cabai.", komposisi: ["Tahu Putih Segar", "Telur Puyuh", "Bihun & Wortel", "Daun Bawang & Seledri", "Bawang Putih & Merica"], u1: "Per Pcs", h1: "Rp 3.500", u2: "Paket 10 Pcs", h2: "Rp 35.000" },
      { nama: "Tahu Isi", foto: "Tahu Isi.png", desc: "Tahu goreng balut tepung krispi renyah dengan isian tumisan tauge, wortel, dan kol berbumbu gurih.", komposisi: ["Tahu Pong Segar", "Tauge & Wortel", "Kol & Daun Bawang", "Adonan Tepung Renyah", "Bawang Putih & Ketumbar"], u1: "Per Pcs", h1: "Rp 2.500", u2: "Paket 10 Pcs", h2: "Rp 25.000" },
      { nama: "Lontong Isi Oncom", foto: "Lontong Isi Oncom.png", desc: "Lontong lembut dibungkus daun pisang dengan isian sambal oncom pedas gurih dan daun kemangi wangi.", komposisi: ["Beras Pulen", "Oncom Bandung Pilihan", "Cabai Merah & Rawit", "Daun Kemangi & Bawang", "Daun Pisang"], u1: "Per Pcs", h1: "Rp 2.500", u2: "Paket 10 Pcs", h2: "Rp 25.000" },
      { nama: "Lontong Isi Sayuran", foto: "Lontong Isi Sayuran.png", desc: "Lontong pulen gurih dengan isian tumisan kentang, wortel, dan buncis berbumbu rempah sedap.", komposisi: ["Beras Pulen", "Kentang & Wortel", "Buncis Segar", "Bawang Merah & Putih", "Daun Pisang"], u1: "Per Pcs", h1: "Rp 3.000", u2: "Paket 10 Pcs", h2: "Rp 30.000" },
      { nama: "Lontong Isi Sayur Ayam", foto: "Lontong Isi Sayur Ayam.png", desc: "Lontong pulen gurih dibungkus daun pisang dengan isian tumisan sayuran dan suwiran ayam berbumbu sedap.", komposisi: ["Beras Pulen", "Daging Ayam Suwir", "Kentang & Wortel", "Buncis & Bawang", "Daun Pisang"], u1: "Per Pcs", h1: "Rp 3.500", u2: "Paket 10 Pcs", h2: "Rp 35.000" },
      { nama: "Pizza Mini", foto: "Pizza Mini.png", desc: "Roti pizza mini empuk dengan saus tomat gurih, irisan sosis, paprika, jagung manis, dan keju leleh.", komposisi: ["Tepung Terigu Protein Tinggi", "Sosis Sapi", "Keju Mozzarella & Cheddar", "Paprika & Jagung Manis", "Saus Tomat & Oregano"], u1: "Per Pcs", h1: "Rp 4.000", u2: "Paket 10 Pcs", h2: "Rp 40.000" },
      { nama: "Lumpur Kentang", foto: "Lumpur Kentang.png", desc: "Kue lumpur lembut dan lumer di mulut berbahan kentang kukus pilihan dengan topping kismis manis.", komposisi: ["Kentang Kukus Halus", "Santan Kental", "Telur & Mentega", "Tepung Terigu & Gula", "Topping Kismis"], u1: "Per Pcs", h1: "Rp 3.000", u2: "Paket 10 Pcs", h2: "Rp 30.000" },
      { nama: "Talam Ubi Ungu", foto: "Talam Ubi Ungu.png", desc: "Perpaduan lapisan ubi ungu lembut manis dengan lapisan santan putih gurih yang lumer di mulut.", komposisi: ["Ubi Ungu Kukus", "Santan Kelapa Segar", "Tepung Tapioka & Beras", "Gula Pasir", "Daun Pandan & Garam"], u1: "Per Pcs", h1: "Rp 2.500", u2: "Paket 10 Pcs", h2: "Rp 25.000" },
      { nama: "Bika Ambon", foto: "Bika Ambon.png", desc: "Potongan bika ambon bersarang cantik dengan tekstur kenyal lembut dan aroma daun jeruk serta serai yang harum.", komposisi: ["Tepung Tapioka", "Santan Kental", "Kuning Telur", "Gula Pasir & Ragi", "Daun Jeruk & Serai"], u1: "Per Pcs", h1: "Rp 3.000", u2: "Paket 10 Pcs", h2: "Rp 30.000" },
      { nama: "Agar-Agar Pelangi", foto: "Agar-Agar Pelangi.png", desc: "Puding agar-agar lapis warna-warni cerah yang lembut, kenyal, dan manis segar dalam kemasan cup higienis.", komposisi: ["Bubuk Agar-Agar Pilihan", "Susu Cair & Santan", "Gula Pasir", "Ekstrak Vanila", "Pewarna Makanan Aman"], u1: "Per Cup", h1: "Rp 2.500", u2: "Paket 10 Cup", h2: "Rp 25.000" },
      { nama: "Agar-Agar Gula Merah", foto: "Agar-Agar Gula Merah.png", desc: "Puding agar-agar gula aren wangi pandan dengan lapisan santan gurih di bagian atasnya.", komposisi: ["Bubuk Agar-Agar", "Gula Merah Aren Asli", "Santan Kelapa Kental", "Telur Kocok", "Daun Pandan & Garam"], u1: "Per Cup", h1: "Rp 3.000", u2: "Paket 10 Cup", h2: "Rp 30.000" }
    ]
  }
};
const WA_BASE = "https://" + "wa.me/";

function buatEl(tag, cls, txt) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (txt) el.textContent = txt;
  return el;
}

function ambilOpsiUkuran(item) {
  const opsi = [{ u: item.u1, h: item.h1 }];
  if (item.u2) opsi.push({ u: item.u2, h: item.h2 });
  if (item.u3) opsi.push({ u: item.u3, h: item.h3 });
  return opsi;
}

function tampilkanKategori(kategori, elemenTombol) {
  if (elemenTombol) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    elemenTombol.classList.add('active');
  }
  const data = DATA_KATALOG[kategori];
  const infoEl = document.getElementById('info-kategori');
  infoEl.innerHTML = '';
  infoEl.append(buatEl('h3', '', data.judul), buatEl('p', '', data.deskripsi));

  if (data.notes) {
    const noteBox = buatEl('div', 'notes-snack-box', data.notes);
    noteBox.style.cssText = 'margin-top:12px;padding:12px 16px;background:#fff8e7;border-left:4px solid #d4a359;border-radius:8px;color:#5c4028;font-size:0.9rem;text-align:left;line-height:1.5';
    infoEl.appendChild(noteBox);
  }

  const daftarEl = document.getElementById('daftar-produk');
  daftarEl.innerHTML = '';

  data.produk.forEach((item, idx) => {
    const card = buatEl('div', 'produk-card');
    const img = buatEl('img');
    img.src = item.foto;
    img.alt = item.nama;
    img.onerror = function() { this.src = 'logo.png'; };
    img.onclick = () => bukaDetailProduk(kategori, idx);

    const body = buatEl('div', 'card-body');
    const title = buatEl('h4', '', item.nama);
    title.onclick = () => bukaDetailProduk(kategori, idx);

    const ukuranWrap = buatEl('div', 'pilihan-ukuran');
    ambilOpsiUkuran(item).forEach((op, i) => {
      const btn = buatEl('button', i === 0 ? 'btn-ukuran active' : 'btn-ukuran', op.u);
      btn.onclick = function() { pilihHarga(this, op.h); };
      ukuranWrap.appendChild(btn);
    });

    const footer = buatEl('div', 'card-footer');
    const bPesan = buatEl('button', 'btn-pesan', 'Pesan');
    bPesan.onclick = function() { pesanWA(this); };
    footer.append(buatEl('span', 'harga', item.h1), bPesan);

    body.append(title, buatEl('p', 'desc-produk', item.desc), ukuranWrap, footer);
    card.append(img, body);
    daftarEl.appendChild(card);
  });
}

function bukaDetailProduk(kategori, index) {
  const item = DATA_KATALOG[kategori].produk[index];
  let modal = document.getElementById('modalDetailProduk');
  if (!modal) {
    modal = buatEl('div', 'modal-overlay');
    modal.id = 'modalDetailProduk';
    modal.onclick = (e) => { if (e.target === modal) tutupDetailProduk(); };
    document.body.appendChild(modal);
  }
  modal.innerHTML = '';

  const box = buatEl('div', 'modal-box produk-card');
  box.style.transform = 'none';
  const btnClose = buatEl('button', 'modal-close', '×');
  btnClose.onclick = tutupDetailProduk;

  const imgWrap = buatEl('div', 'modal-img-wrap');
  const img = buatEl('img');
  img.src = item.foto;
  img.alt = item.nama;
  img.onerror = function() { this.src = 'logo.png'; };
  imgWrap.appendChild(img);

  const info = buatEl('div', 'modal-info');
  const topInfo = buatEl('div');
  const kompBox = buatEl('div', 'komposisi-box');
  const kompList = buatEl('ul', 'komposisi-list');
  item.komposisi.forEach(b => kompList.appendChild(buatEl('li', '', '✓ ' + b)));
  kompBox.append(buatEl('h5', '', '🥣 Komposisi Bahan Pilihan:'), kompList);
  topInfo.append(buatEl('span', 'modal-badge', DATA_KATALOG[kategori].judul), buatEl('h4', '', item.nama), buatEl('p', 'modal-desc', item.desc), kompBox);

  const bottomInfo = buatEl('div');
  const ukuranWrap = buatEl('div', 'pilihan-ukuran');
  ambilOpsiUkuran(item).forEach((op, i) => {
    const btn = buatEl('button', i === 0 ? 'btn-ukuran active' : 'btn-ukuran', op.u);
    btn.onclick = function() { pilihHarga(this, op.h); };
    ukuranWrap.appendChild(btn);
  });

  const footer = buatEl('div', 'card-footer');
  const bPesan = buatEl('button', 'btn-pesan', 'Pesan Sekarang');
  bPesan.onclick = function() { pesanWA(this); };
  footer.append(buatEl('span', 'harga', item.h1), bPesan);

  bottomInfo.append(ukuranWrap, footer);
  info.append(topInfo, bottomInfo);
  box.append(btnClose, imgWrap, info);
  modal.appendChild(box);
  modal.classList.remove('hidden');
}

function tutupDetailProduk() {
  const m = document.getElementById('modalDetailProduk');
  if (m) m.classList.add('hidden');
}

function pilihHarga(btn, harga) {
  const card = btn.closest('.produk-card');
  card.querySelectorAll('.btn-ukuran').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  card.querySelector('.harga').innerText = harga;
}

function pesanWA(btn) {
  const card = btn.closest('.produk-card');
  const nama = card.querySelector('h4').innerText;
  const ukuran = card.querySelector('.btn-ukuran.active').innerText;
  const harga = card.querySelector('.harga').innerText;
  const teks = "Halo *RSM Cake & Cookies*, saya mau pesan:\n\n• *Produk:* " + nama + "\n• *Ukuran:* " + ukuran + "\n• *Harga:* " + harga + "\n\nMohon info ketersediaan dan ongkirnya ya. Terima kasih!";
  window.open(WA_BASE + NOMOR_WA + "?text=" + encodeURIComponent(teks), "_blank");
}

function initMewah() {
  const gayaLaptop = document.createElement('style');
  gayaLaptop.textContent = '@media(min-width:769px){#modalDetailProduk .modal-box{max-width:960px!important;width:92%!important}#modalDetailProduk .modal-img-wrap{flex:1.15!important;background:#fdfbf7;display:flex;align-items:center;justify-content:center;padding:16px}#modalDetailProduk .modal-img-wrap img{width:100%!important;height:auto!important;max-height:500px!important;object-fit:contain!important;border-radius:12px}}';
  document.head.appendChild(gayaLaptop);

  document.querySelectorAll('.btn-wa-top, a[href*="wa.me"]').forEach(link => {
    const teksUtama = "Halo *RSM Cake & Cookies*, saya mau tanya-tanya dan pesan kue/snack-nya. Terima kasih!";
    link.href = WA_BASE + NOMOR_WA + "?text=" + encodeURIComponent(teksUtama);
    link.target = "_blank";
  });

  const wadah = buatEl('div', 'partikel-wadah');
  document.body.prepend(wadah);
  for (let i = 0; i < 40; i++) {
    const t = buatEl('div', 'partikel-emas');
    const sz = Math.random() * 12 + 6;
    t.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random()*100}%;animation-duration:${Math.random()*8+7}s;animation-delay:${Math.random()*5}s`;
    wadah.appendChild(t);
  }
  if (document.getElementById('daftar-produk')) {
    const kat = new URLSearchParams(window.location.search).get('kat') || 'kue-kering';
    tampilkanKategori(kat, document.querySelector(`.tab-btn[onclick*="${kat}"]`));
  }
}

window.addEventListener('DOMContentLoaded', initMewah);
function buatKalkulatorSnack() {
  const infoEl = document.getElementById('info-kategori');
  if (!infoEl || document.getElementById('kalkulator-snack-box')) return;

  const box = buatEl('div');
  box.id = 'kalkulator-snack-box';
  box.style.cssText = 'margin-top:18px;padding:22px;background:linear-gradient(135deg,#fdf8ee 0%,#f6ebd4 100%);border:2px solid #d4a359;border-radius:16px;text-align:left;box-shadow:0 6px 20px rgba(27,67,50,0.08)';

  const judul = buatEl('h4', '', '🍱 Snack Box (Mix Bebas)');
  judul.style.cssText = 'color:#1b4332;margin:0 0 6px 0;font-size:1.15rem;font-weight:700';
  const sub = buatEl('p', '', 'Atur jumlah masing-masing kue untuk isian dalam 1 kotak (bisa mix atau beberapa pcs varian yang sama), pilih kemasan, lalu ketik jumlah box yang diinginkan:');
  sub.style.cssText = 'font-size:0.88rem;color:#5c4028;margin:0 0 14px 0;line-height:1.45';

  const gridKue = buatEl('div');
  gridKue.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:9px;max-height:245px;overflow-y:auto;padding:12px;background:rgba(255,255,255,0.72);border:1px solid #decba8;border-radius:12px;margin-bottom:14px';

  DATA_KATALOG.snack.produk.forEach((item) => {
    const hargaNum = parseInt(item.h1.replace(/[^0-9]/g, ''), 10) || 0;
    const row = buatEl('div', 'sb-item-row');
    row.dataset.nama = item.nama;
    row.dataset.harga = hargaNum;
    row.dataset.qty = '0';
    row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:0.84rem;padding:7px 10px;border-radius:8px;background:#fff;border:1px solid #eadbc0;transition:0.2s';

    const infoKue = buatEl('div');
    infoKue.style.cssText = 'display:flex;flex-direction:column;line-height:1.25';
    const namaSpan = buatEl('span', '', item.nama);
    namaSpan.style.cssText = 'font-weight:600;color:#1b4332';
    const hargaSpan = buatEl('span', '', item.h1 + ' / pcs');
    hargaSpan.style.cssText = 'font-size:0.78rem;color:#7a6248';
    infoKue.append(namaSpan, hargaSpan);

    const qtyWrap = buatEl('div');
    qtyWrap.style.cssText = 'display:flex;align-items:center;gap:6px;flex-shrink:0';

    const btnMin = buatEl('button', '', '−');
    btnMin.type = 'button';
    btnMin.style.cssText = 'width:24px;height:24px;border-radius:6px;border:1px solid #1b4332;background:#fff;color:#1b4332;font-weight:bold;cursor:pointer;line-height:1';

    const qtyVal = buatEl('span', 'sb-qty-val', '0');
    qtyVal.style.cssText = 'min-width:18px;text-align:center;font-weight:700;color:#1b4332;font-size:0.88rem';

    const btnPlus = buatEl('button', '', '+');
    btnPlus.type = 'button';
    btnPlus.style.cssText = 'width:24px;height:24px;border-radius:6px;border:none;background:#1b4332;color:#fff;font-weight:bold;cursor:pointer;line-height:1';

    btnMin.onclick = function() {
      let q = parseInt(row.dataset.qty, 10) || 0;
      if (q > 0) {
        q--;
        row.dataset.qty = q;
        qtyVal.textContent = q;
        row.style.borderColor = q > 0 ? '#1b4332' : '#eadbc0';
        row.style.background = q > 0 ? '#f0f7f4' : '#fff';
        hitungTotalSnackBox();
      }
    };

    btnPlus.onclick = function() {
      let q = (parseInt(row.dataset.qty, 10) || 0) + 1;
      row.dataset.qty = q;
      qtyVal.textContent = q;
      row.style.borderColor = '#1b4332';
      row.style.background = '#f0f7f4';
      hitungTotalSnackBox();
    };

    qtyWrap.append(btnMin, qtyVal, btnPlus);
    row.append(infoKue, qtyWrap);
    gridKue.appendChild(row);
  });

  const kontrol = buatEl('div');
  kontrol.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding-top:12px;border-top:1px dashed #c89d54';

  const wrapKiri = buatEl('div');
  wrapKiri.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;align-items:center';

  const selKemasan = document.createElement('select');
  selKemasan.id = 'sb-kemasan';
  selKemasan.style.cssText = 'padding:8px 12px;border-radius:8px;border:1px solid #1b4332;font-size:0.86rem;background:#fff;color:#1b4332;font-weight:600';
  [
    { t: 'Kemasan Box (+Rp 1.000)', v: 1000, n: 'Kemasan Box (+Rp 1.000)', u: 'box' },
    { t: 'Kemasan Mika (+Rp 500)', v: 500, n: 'Kemasan Mika (+Rp 500)', u: 'mika' },
    { t: 'Tanpa Kemasan (Rp 0)', v: 0, n: 'Tanpa Kemasan', u: 'paket' }
  ].forEach(o => {
    const opt = document.createElement('option');
    opt.value = o.v;
    opt.dataset.label = o.n;
    opt.dataset.unit = o.u;
    opt.textContent = o.t;
    selKemasan.appendChild(opt);
  });
  selKemasan.onchange = hitungTotalSnackBox;

  const inpJumlah = document.createElement('input');
  inpJumlah.type = 'number';
  inpJumlah.id = 'sb-jumlah';
  inpJumlah.min = '1';
  inpJumlah.value = '';
  inpJumlah.placeholder = '0';
  inpJumlah.style.cssText = 'width:80px;padding:8px;border-radius:8px;border:1px solid #1b4332;font-size:0.88rem;text-align:center;font-weight:700;color:#1b4332;background:#fff';
  inpJumlah.oninput = function() {
    inpJumlah.style.borderColor = '#1b4332';
    hitungTotalSnackBox();
  };

  const lblJml = buatEl('span', '', 'Jumlah Box:');
  lblJml.style.cssText = 'font-size:0.88rem;font-weight:700;color:#1b4332';

  wrapKiri.append(selKemasan, lblJml, inpJumlah);

  const wrapKanan = buatEl('div');
  wrapKanan.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;align-items:center';

  const infoHarga = buatEl('div', '', 'Isi: 0 pcs | Per Box: Rp 1.000 | Total: Rp 0');
  infoHarga.id = 'sb-hasil';
  infoHarga.style.cssText = 'font-weight:700;color:#1b4332;font-size:0.92rem';

  const btnWA = buatEl('button', 'btn-pesan', 'Pesan Paket via WA');
  btnWA.onclick = function() { prosesPesanSnackBox(false); };

  wrapKanan.append(infoHarga, btnWA);
  kontrol.append(wrapKiri, wrapKanan);

  const notifBox = buatEl('div', '', '');
  notifBox.id = 'sb-notif-box';
  notifBox.style.cssText = 'display:none;margin-top:12px;padding:12px 15px;border-radius:10px;font-size:0.86rem;line-height:1.5';

  box.append(judul, sub, gridKue, kontrol, notifBox);
  infoEl.appendChild(box);
}
function hitungTotalSnackBox() {
  const notif = document.getElementById('sb-notif-box');
  if (notif) notif.style.display = 'none';

  const rows = document.querySelectorAll('#kalkulator-snack-box .sb-item-row');
  let hargaKue = 0;
  let totalPcs = 0;

  rows.forEach(r => {
    const q = parseInt(r.dataset.qty, 10) || 0;
    const h = parseInt(r.dataset.harga, 10) || 0;
    if (q > 0) {
      hargaKue += q * h;
      totalPcs += q;
    }
  });

  const kemasanEl = document.getElementById('sb-kemasan');
  const hargaKemasan = parseInt(kemasanEl.value, 10) || 0;
  const rawJml = document.getElementById('sb-jumlah').value.trim();
  const jml = parseInt(rawJml, 10) || 0;

  const perBox = hargaKue + hargaKemasan;
  const total = jml > 0 ? perBox * jml : 0;

  document.getElementById('sb-hasil').textContent =
    'Isi: ' + totalPcs + ' pcs | Per Box: Rp ' + perBox.toLocaleString('id-ID') + ' | Total: Rp ' + total.toLocaleString('id-ID');
}

function prosesPesanSnackBox(sudahKonfirmasi) {
  const notif = document.getElementById('sb-notif-box');
  const rows = document.querySelectorAll('#kalkulator-snack-box .sb-item-row');
  const itemTerpilih = [];
  let hargaKue = 0;

  rows.forEach(r => {
    const q = parseInt(r.dataset.qty, 10) || 0;
    const h = parseInt(r.dataset.harga, 10) || 0;
    if (q > 0) {
      itemTerpilih.push({ nama: r.dataset.nama, qty: q });
      hargaKue += q * h;
    }
  });

  if (itemTerpilih.length === 0) {
    notif.innerHTML = '';
    notif.style.cssText = 'display:block;margin-top:12px;padding:10px 14px;background:#fff0f0;border:1px solid #d9534f;border-left:4px solid #d9534f;border-radius:8px;color:#a94442;font-size:0.85rem;font-weight:600';
    notif.textContent = '⚠️ Silakan pilih minimal 1 pcs kue menggunakan tombol + terlebih dahulu ya!';
    return;
  }

  const inp = document.getElementById('sb-jumlah');
  const jml = parseInt(inp.value.trim(), 10) || 0;

  if (jml <= 0) {
    notif.innerHTML = '';
    notif.style.cssText = 'display:block;margin-top:12px;padding:10px 14px;background:#fff0f0;border:1px solid #d9534f;border-left:4px solid #d9534f;border-radius:8px;color:#a94442;font-size:0.85rem;font-weight:600';
    notif.textContent = '⚠️ Jumlah Box belum diisi! Silakan ketik terlebih dahulu berapa box yang ingin Anda pesan.';
    inp.style.borderColor = '#d9534f';
    inp.focus();
    return;
  }

  const kemasanEl = document.getElementById('sb-kemasan');
  const optAktif = kemasanEl.options[kemasanEl.selectedIndex];
  const namaKemasan = optAktif.dataset.label;
  const satuanUnit = optAktif.dataset.unit;
  const hargaKemasan = parseInt(kemasanEl.value, 10) || 0;

  const perBox = hargaKue + hargaKemasan;
  const total = perBox * jml;
  const daftarIsiBox = itemTerpilih.map(it => `${it.nama} (${it.qty} pcs)`).join(', ');

  if (jml > 1 && !sudahKonfirmasi) {
    notif.innerHTML = '';
    notif.style.cssText = 'display:block;margin-top:12px;padding:14px 16px;background:#eef7f2;border:1.5px solid #1b4332;border-left:5px solid #1b4332;border-radius:10px;color:#1b4332;font-size:0.86rem';

    const judulKonf = buatEl('div', '', `📋 Cek Kembali Pesanan Anda ( ${jml} ${satuanUnit} ):`);
    judulKonf.style.cssText = 'font-weight:700;margin-bottom:4px;font-size:0.92rem';

    const isiKonf = buatEl('div', '', `Isi per kotak: ${daftarIsiBox} • ${namaKemasan} • Total Biaya: Rp ${total.toLocaleString('id-ID')}`);
    isiKonf.style.cssText = 'color:#2d4a3e;margin-bottom:10px';

    const btnWrap = buatEl('div', '');
    btnWrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px';

    const btnLanjut = buatEl('button', 'btn-pesan', '✓ Ya, Sudah Sesuai & Kirim ke WA');
    btnLanjut.type = 'button';
    btnLanjut.onclick = function() { prosesPesanSnackBox(true); };

    const btnBatal = buatEl('button', '', 'Ubah Pesanan');
    btnBatal.type = 'button';
    btnBatal.style.cssText = 'padding:7px 14px;border-radius:8px;border:1px solid #1b4332;background:#fff;color:#1b4332;font-weight:600;cursor:pointer;font-size:0.84rem';
    btnBatal.onclick = function() { notif.style.display = 'none'; };

    btnWrap.append(btnLanjut, btnBatal);
    notif.append(judulKonf, isiKonf, btnWrap);
    return;
  }

  notif.style.display = 'none';

  const barisKue = itemTerpilih.map(it => `• ${it.nama} (${it.qty} pcs)`).join('\n');

  const teks = "Halo *RSM Cake & Cookies*, saya mau pesan *Snack Box (Mix Bebas)* ( " + jml + " " + satuanUnit + " ):\n\n" +
    barisKue + "\n• " + namaKemasan + "\n\n" +
    "• *Estimasi Total:* Rp " + total.toLocaleString('id-ID') + "\n\n" +
    "Mohon info ketersediaan dan ongkirnya ya. Terima kasih!";

  window.open(WA_BASE + NOMOR_WA + "?text=" + encodeURIComponent(teks), "_blank");
}

const _tampilkanKategoriAsli = tampilkanKategori;
tampilkanKategori = function(kategori, elemenTombol) {
  _tampilkanKategoriAsli(kategori, elemenTombol);
  if (kategori === 'snack') buatKalkulatorSnack();
};
// Animasi muncul perlahan saat halaman di-scroll
document.addEventListener("DOMContentLoaded", () => {
  const elemenAnimasi = document.querySelectorAll("section, .card, .produk-card");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("muncul");
        }, index * 80); // Jeda bertahap antar elemen agar terlihat elegan
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elemenAnimasi.forEach((el) => {
    el.classList.add("reveal-item");
    observer.observe(el);
  });
});
/* =========================================================
   FULL ANIMASI MANDIRI (TANPA LINK LUAR / LANGSUNG JALAN)
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Animasi Kartu Produk Muncul Bergelombang saat di-scroll
  const cards = document.querySelectorAll(".card, .product-card, .katalog-item, [class*='card']");
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px) scale(0.95)";
    card.style.transition = `opacity 0.6s ease ${(index % 6) * 0.08}s, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${(index % 6) * 0.08}s`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0) scale(1)";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach((card) => observer.observe(card));

  // 2. Animasi Gambar/Logo Utama Melayang Lembut
  const heroImg = document.querySelector(".hero img, header img, .logo-hero");
  if (heroImg) {
    heroImg.animate([
      { transform: "translateY(0px) rotate(0deg)" },
      { transform: "translateY(-10px) rotate(1.5deg)" },
      { transform: "translateY(0px) rotate(0deg)" }
    ], {
      duration: 3000,
      iterations: Infinity,
      easing: "ease-in-out"
    });
  }

  // 3. Efek Playful: Partikel Kue Terbang & Kotak Kalkulator Membal saat Klik
  const emojis = ["🧁", "🍪", "🍰", "🍩", "🥐", "✨"];
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button, .btn, input[type='checkbox'], label");
    if (!btn) return;

    // Munculkan 3 ikon kue terbang dari kursor
    for (let i = 0; i < 3; i++) {
      const pop = document.createElement("span");
      pop.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      pop.style.position = "fixed";
      pop.style.left = `${e.clientX}px`;
      pop.style.top = `${e.clientY}px`;
      pop.style.fontSize = "1.5rem";
      pop.style.pointerEvents = "none";
      pop.style.zIndex = "9999";
      document.body.appendChild(pop);

      const moveX = (Math.random() - 0.5) * 110;
      const moveY = -50 - Math.random() * 60;
      const rot = (Math.random() - 0.5) * 90;

      pop.animate([
        { transform: "translate(0, 0) scale(0.5) rotate(0deg)", opacity: 1 },
        { transform: `translate(${moveX}px, ${moveY}px) scale(1.3) rotate(${rot}deg)`, opacity: 0 }
      ], {
        duration: 800,
        easing: "cubic-bezier(0.25, 1, 0.5, 1)"
      }).onfinish = () => pop.remove();
    }

    // Efek kotak kalkulator membal saat item dipilih
    const calcBox = btn.closest("#kalkulator-snack, .kalkulator-container, [id*='kalkulator'], [class*='kalkulator']");
    if (calcBox) {
      calcBox.animate([
        { transform: "scale(0.98)" },
        { transform: "scale(1.01)" },
        { transform: "scale(1)" }
      ], {
        duration: 350,
        easing: "ease-out"
      });
    }
  });
});
/* =========================================================
   LOGIKA MICRO-INTERACTIONS (NAVBAR, SCROLL & COUNTER HARGA)
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Efek Kaca pada Navbar saat halaman di-scroll ke bawah
  const nav = document.querySelector("header, nav, .navbar");
  if (nav) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 30) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    }, { passive: true });
  }

  // 2. Efek Elemen & Kartu Muncul Bertahap saat di-scroll
  const revealTargets = document.querySelectorAll(
    "section, .card, .product-card, .katalog-item, [class*='card'], .kalkulator-container, #kalkulator-snack"
  );

  revealTargets.forEach((el, idx) => {
    // Jangan sembunyikan bagian paling atas (hero) agar langsung terlihat
    if (el.getBoundingClientRect().top > window.innerHeight * 0.9) {
      el.classList.add("rsm-reveal");
      el.style.transitionDelay = `${(idx % 4) * 0.08}s`;
    }
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealTargets.forEach((el) => {
    if (el.classList.contains("rsm-reveal")) {
      revealObserver.observe(el);
    }
  });

  // 3. Efek Angka Total Harga Berhitung Mulus di Kalkulator Snack Box
  const hargaElements = document.querySelectorAll(
    "#total-harga, #totalHarga, .total-harga, [id*='total'], [class*='total']"
  );

  hargaElements.forEach((el) => {
    let lastValue = parseInt(el.textContent.replace(/\D/g, ""), 10) || 0;
    let isAnimating = false;

    const observerHarga = new MutationObserver(() => {
      if (isAnimating) return;
      const text = el.textContent;
      const targetValue = parseInt(text.replace(/\D/g, ""), 10);

      if (!isNaN(targetValue) && targetValue !== lastValue) {
        isAnimating = true;
        const startValue = lastValue;
        const duration = 350; // Durasi hitung cepat 0.35 detik
        const startTime = performance.now();
        const hasRp = text.includes("Rp");

        function step(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(startValue + (targetValue - startValue) * ease);

          el.textContent = (hasRp ? "Rp " : "") + current.toLocaleString("id-ID");

          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            lastValue = targetValue;
            isAnimating = false;
          }
        }
        requestAnimationFrame(step);
      }
    });

    observerHarga.observe(el, { childList: true, characterData: true, subtree: true });
  });
});
/* =========================================================
   RSM MOTION GRAPHIC PACK (AMAN & MUDAH DIHAPUS KEMBALI)
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Tambahkan gaya animasi vektor khusus motion graphic
  const styleMG = document.createElement("style");
  styleMG.id = "rsm-motion-style";
  styleMG.textContent = `
    .rsm-mg-box {
      display: flex;
      justify-content: center;
      align-items: center;
      margin: 0 auto 16px auto;
      pointer-events: none;
    }
    @keyframes mgSteam {
      0%, 100% { transform: translateY(0) scaleY(1); opacity: 0.35; }
      50% { transform: translateY(-9px) scaleY(1.15); opacity: 0.9; }
    }
    @keyframes mgFloat {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-7px) rotate(1.5deg); }
    }
    @keyframes mgSpin {
      0% { transform: rotate(0deg) scale(0.9); }
      50% { transform: rotate(180deg) scale(1.15); }
      100% { transform: rotate(360deg) scale(0.9); }
    }
    @keyframes mgRibbon {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.08); }
    }
    .mg-steam-1 { animation: mgSteam 2.4s ease-in-out infinite; }
    .mg-steam-2 { animation: mgSteam 2.4s ease-in-out 0.8s infinite; }
    .mg-steam-3 { animation: mgSteam 2.4s ease-in-out 1.6s infinite; }
    .mg-cake-body { animation: mgFloat 3.2s ease-in-out infinite; transform-origin: center; }
    .mg-sparkle { animation: mgSpin 5s linear infinite; transform-origin: center; }
    .mg-ribbon { animation: mgRibbon 2s ease-in-out infinite; transform-origin: center; }
  `;
  document.head.appendChild(styleMG);

  // 2. MOTION GRAPHIC 1: Hero Bakery Illustration (Kue Hangat + Uap + Kilau)
  const heroHeading = document.querySelector("h1");
  if (heroHeading && heroHeading.parentElement) {
    const heroMG = document.createElement("div");
    heroMG.className = "rsm-mg-box";
    heroMG.innerHTML = `
      <svg width="160" height="125" viewBox="0 0 160 125" fill="none" xmlns="http://w3.org">
        <!-- Kilau Bintang Emas -->
        <path class="mg-sparkle" d="M26 28L29 35L36 38L29 41L26 48L23 41L16 38L23 35L26 28Z" fill="#E5A93C"/>
        <path class="mg-sparkle" d="M135 22L137 27L142 29L137 31L135 36L133 31L128 29L133 27L135 22Z" fill="#D95D39"/>
        
        <!-- Uap Hangat dari Oven -->
        <path class="mg-steam-1" d="M58 34C58 28 64 26 64 20" stroke="#D95D39" stroke-width="3" stroke-linecap="round"/>
        <path class="mg-steam-2" d="M80 30C80 23 86 21 86 14" stroke="#E5A93C" stroke-width="3" stroke-linecap="round"/>
        <path class="mg-steam-3" d="M102 34C102 28 108 26 108 20" stroke="#D95D39" stroke-width="3" stroke-linecap="round"/>

        <!-- Badan Kue & Piring -->
        <g class="mg-cake-body">
          <ellipse cx="80" cy="108" rx="58" ry="10" fill="#EAD7C5"/>
          <rect x="38" y="64" width="84" height="40" rx="14" fill="#F4A261"/>
          <path d="M38 74C38 66 44 62 52 62H108C116 62 122 66 122 74V78C116 83 110 76 104 80C98 84 92 76 86 80C80 84 74 76 68 80C62 84 56 76 50 80C44 84 38 78 38 78V74Z" fill="#FFF9F2"/>
          <!-- Ceri & Choco Chips -->
          <circle cx="80" cy="54" r="9" fill="#D95D39"/>
          <path d="M80 45C82 39 88 37 92 38" stroke="#1E462E" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="58" cy="90" r="3" fill="#5C3A21"/>
          <circle cx="82" cy="93" r="3" fill="#5C3A21"/>
          <circle cx="104" cy="89" r="3" fill="#5C3A21"/>
        </g>
      </svg>
    `;
    heroHeading.parentElement.insertBefore(heroMG, heroHeading);
  }

  // 3. MOTION GRAPHIC 2: Ikon Bergerak pada Kartu Keunggulan
  const featureCards = document.querySelectorAll(".feature-card, .keunggulan-item, .card");
  featureCards.forEach((card, idx) => {
    // Pasang hanya di 3 kartu keunggulan awal di halaman beranda (bukan katalog)
    if (!document.getElementById("daftar-produk") && idx < 3) {
      const badge = document.createElement("div");
      badge.style.cssText = "width:38px;height:38px;margin:0 auto 10px;border-radius:50%;background:#FDECE4;display:flex;align-items:center;justify-content:center;";
      badge.innerHTML = `
        <svg class="mg-ribbon" width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="#D95D39" stroke-width="2.2"/>
          <path d="M8 12.5L10.8 15.2L16.5 9.5" stroke="#1E462E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `;
      card.insertBefore(badge, card.firstChild);
    }
  });

  // 4. MOTION GRAPHIC 3: Animasi Kotak Snack Box Berpita di Area Kalkulator
  const calcArea = document.querySelector("#kalkulator-snack, .kalkulator-container, [id*='kalkulator'], [class*='kalkulator']");
  if (calcArea) {
    const boxMG = document.createElement("div");
    boxMG.className = "rsm-mg-box";
    boxMG.innerHTML = `
      <svg width="95" height="80" viewBox="0 0 95 80" fill="none" xmlns="http://w3.org">
        <g class="mg-ribbon">
          <rect x="18" y="32" width="59" height="38" rx="8" fill="#F4A261"/>
          <rect x="14" y="24" width="67" height="12" rx="5" fill="#D95D39"/>
          <rect x="43" y="24" width="9" height="46" fill="#FFF9F2"/>
          <path d="M47 24C40 12 28 14 31 22C33 26 42 24 47 24Z" fill="#E5A93C"/>
          <path d="M48 24C55 12 67 14 64 22C62 26 53 24 48 24Z" fill="#E5A93C"/>
        </g>
      </svg>
    `;
    calcArea.insertBefore(boxMG, calcArea.firstChild);
  }
});
/* ==========================================================================
   TAMBAHAN TEMA, FONT BAKERY & FITUR SEARCH (AMAN - TINGGAL HAPUS JIKA INGIN KEMBALI)
   ========================================================================== */
(function terapkanTemaBakeryLengkap() {
  // 1. Muat Font Artisan Bakery dari Google Fonts dengan URL lengkap
  const linkFont = document.createElement('link');
  linkFont.rel = 'stylesheet';
  linkFont.href = 'https://googleapis.com';
  document.head.appendChild(linkFont);

  // 2. Suntikkan CSS Tema Warm Bakery & Tata Letak Baru
  const styleBaru = document.createElement('style');
  styleBaru.id = 'tema-bakery-override';
  styleBaru.textContent = `
    :root {
      --bg-utama: #FDF8F2;
      --bg-kartu: #FFFFFF;
      --cokelat-tua: #3B2314;
      --cokelat-kopi: #634838;
      --aksen-karamel: #C86D3B;
      --aksen-hover: #A65326;
      --krem-hangat: #F5EBE0;
      --garis-halus: #E6D5C3;
    }

    body {
      background-color: var(--bg-utama) !important;
      color: var(--cokelat-tua) !important;
      font-family: 'Plus Jakarta Sans', sans-serif !important;
    }

    h1, h2, h3, h4 {
      font-family: 'Fraunces', Georgia, serif !important;
      color: var(--cokelat-tua) !important;
      letter-spacing: -0.02em !important;
    }

    /* Header & Banner Atas */
    header, nav {
      background-color: rgba(253, 248, 242, 0.96) !important;
      border-bottom: 1px solid var(--garis-halus) !important;
    }

    marquee, .running-text, .top-banner, [style*="background:#1b4332"], [style*="background-color: rgb(27, 67, 50)"] {
      background-color: var(--cokelat-tua) !important;
      color: #F5EBE0 !important;
    }

    /* Tombol Tab Kategori */
    .tab-btn {
      font-family: 'Plus Jakarta Sans', sans-serif !important;
      border: 1.5px solid var(--cokelat-tua) !important;
      color: var(--cokelat-tua) !important;
      background: #FFFFFF !important;
      border-radius: 999px !important;
      padding: 10px 24px !important;
      font-weight: 600 !important;
      transition: all 0.25s ease !important;
    }

    .tab-btn.active, .tab-btn:hover {
      background-color: var(--aksen-karamel) !important;
      border-color: var(--aksen-karamel) !important;
      color: #FFFFFF !important;
      box-shadow: 0 6px 16px rgba(200, 109, 59, 0.25) !important;
    }

    /* Kolom Pencarian (Fitur Baru) */
    #rsm-search-wrap {
      max-width: 520px;
      margin: 22px auto 10px auto;
      padding: 0 18px;
    }

    #rsm-search-input {
      width: 100%;
      padding: 12px 20px;
      border-radius: 999px;
      border: 1.5px solid var(--garis-halus);
      background: #FFFFFF;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 0.92rem;
      color: var(--cokelat-tua);
      outline: none;
      box-shadow: 0 4px 14px rgba(59, 35, 20, 0.04);
      transition: border-color 0.2s, box-shadow 0.2s;
      box-sizing: border-box;
    }

    #rsm-search-input:focus {
      border-color: var(--aksen-karamel);
      box-shadow: 0 6px 20px rgba(200, 109, 59, 0.15);
    }

    /* Tata Letak Grid Katalog (Lebih Proporsional & Natural) */
    #daftar-produk {
      display: grid !important;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)) !important;
      gap: 24px !important;
      max-width: 1160px !important;
      margin: 24px auto 48px auto !important;
      padding: 0 18px !important;
    }

    #daftar-produk .produk-card {
      opacity: 1 !important;
      transform: none !important;
      background: var(--bg-kartu) !important;
      border: 1px solid var(--garis-halus) !important;
      border-radius: 22px !important;
      overflow: hidden !important;
      box-shadow: 0 8px 24px rgba(59, 35, 20, 0.05) !important;
      display: flex !important;
      flex-direction: column !important;
      transition: transform 0.28s ease, box-shadow 0.28s ease !important;
    }

    #daftar-produk .produk-card:hover {
      transform: translateY(-6px) !important;
      box-shadow: 0 16px 32px rgba(59, 35, 20, 0.11) !important;
    }

    #daftar-produk .produk-card img {
      width: 100% !important;
      aspect-ratio: 4 / 3 !important;
      height: auto !important;
      object-fit: cover !important;
      background-color: var(--krem-hangat) !important;
      border-bottom: 1px solid var(--krem-hangat) !important;
      cursor: pointer !important;
    }

    #daftar-produk .card-body {
      padding: 18px 20px 20px 20px !important;
      display: flex !important;
      flex-direction: column !important;
      flex-grow: 1 !important;
      text-align: left !important;
    }

    #daftar-produk .card-body h4 {
      font-size: 1.22rem !important;
      margin: 0 0 6px 0 !important;
      line-height: 1.3 !important;
      cursor: pointer !important;
    }

    #daftar-produk .desc-produk {
      font-size: 0.86rem !important;
      color: var(--cokelat-kopi) !important;
      line-height: 1.5 !important;
      margin-bottom: 10px !important;
      display: -webkit-box !important;
      -webkit-line-clamp: 2 !important;
      -webkit-box-orient: vertical !important;
      overflow: hidden !important;
    }

    .btn-lihat-bahan {
      background: none !important;
      border: none !important;
      color: var(--aksen-karamel) !important;
      font-size: 0.8rem !important;
      font-weight: 600 !important;
      padding: 0 !important;
      margin-bottom: 14px !important;
      text-align: left !important;
      cursor: pointer !important;
      text-decoration: underline !important;
      width: fit-content !important;
    }

    .pilihan-ukuran {
      display: flex !important;
      flex-wrap: wrap !important;
      gap: 6px !important;
      margin-top: auto !important;
      margin-bottom: 14px !important;
    }

    .btn-ukuran {
      font-size: 0.78rem !important;
      padding: 5px 11px !important;
      border-radius: 8px !important;
      border: 1px solid var(--garis-halus) !important;
      background: var(--krem-hangat) !important;
      color: var(--cokelat-tua) !important;
      font-weight: 600 !important;
      cursor: pointer !important;
    }

    .btn-ukuran.active {
      background: var(--cokelat-tua) !important;
      color: #FFFFFF !important;
      border-color: var(--cokelat-tua) !important;
    }

    .card-footer {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      padding-top: 12px !important;
      border-top: 1px dashed var(--garis-halus) !important;
    }

    .harga {
      font-family: 'Fraunces', Georgia, serif !important;
      font-size: 1.18rem !important;
      font-weight: 700 !important;
      color: var(--aksen-karamel) !important;
    }

    .btn-pesan {
      background-color: var(--aksen-karamel) !important;
      color: #FFFFFF !important;
      border: none !important;
      border-radius: 10px !important;
      padding: 8px 16px !important;
      font-weight: 600 !important;
      font-size: 0.85rem !important;
      cursor: pointer !important;
      transition: background 0.2s !important;
    }

    .btn-pesan:hover {
      background-color: var(--aksen-hover) !important;
    }
  `;
  document.head.appendChild(styleBaru);

  // 3. Fungsi Pasang Tombol Komposisi & Kolom Pencarian
  function percantikKatalog() {
    const daftarProduk = document.getElementById('daftar-produk');
    if (!daftarProduk) return;

    // Pasang Search Bar di atas daftar produk jika belum ada
    if (!document.getElementById('rsm-search-wrap')) {
      const searchWrap = document.createElement('div');
      searchWrap.id = 'rsm-search-wrap';
      const inputSearch = document.createElement('input');
      inputSearch.type = 'text';
      inputSearch.id = 'rsm-search-input';
      inputSearch.placeholder = '🔍 Cari nama kue, bolu, atau snack...';
      inputSearch.addEventListener('input', function() {
        const kataKunci = this.value.toLowerCase().trim();
        daftarProduk.querySelectorAll('.produk-card').forEach((card) => {
          const teksKartu = card.textContent.toLowerCase();
          card.style.display = teksKartu.includes(kataKunci) ? 'flex' : 'none';
        });
      });
      searchWrap.appendChild(inputSearch);
      daftarProduk.parentNode.insertBefore(searchWrap, daftarProduk);
    }

    // Tambahkan tombol "Lihat komposisi bahan" pada setiap kartu
    daftarProduk.querySelectorAll('.produk-card').forEach((card) => {
      if (!card.querySelector('.btn-lihat-bahan')) {
        const desc = card.querySelector('.desc-produk');
        const judul = card.querySelector('h4');
        if (desc && judul) {
          const btnBahan = document.createElement('button');
          btnBahan.type = 'button';
          btnBahan.className = 'btn-lihat-bahan';
          btnBahan.textContent = 'Lihat komposisi bahan →';
          btnBahan.onclick = () => judul.click();
          desc.insertAdjacentElement('afterend', btnBahan);
        }
      }
    });
  }

  // Jalankan segera dan setiap kali kategori diganti
  percantikKatalog();
  window.addEventListener('DOMContentLoaded', percantikKatalog);
  setTimeout(percantikKatalog, 400);

  const daftarEl = document.getElementById('daftar-produk');
  if (daftarEl) {
    new MutationObserver(percantikKatalog).observe(daftarEl, { childList: true });
  }
})();
