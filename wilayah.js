/* Data wilayah awal: provinsi -> kota/kabupaten -> kecamatan. Bagian yang kosong otomatis menjadi kolom ketik.
   Untuk data lengkap, ganti isi WIL dengan isi Wilayah.json (format sama). */
(function () {
  var P = ["Aceh","Sumatera Utara","Sumatera Barat","Riau","Kepulauan Riau","Jambi","Sumatera Selatan","Kepulauan Bangka Belitung","Bengkulu","Lampung","DKI Jakarta","Banten","Jawa Barat","Jawa Tengah","DI Yogyakarta","Jawa Timur","Bali","Nusa Tenggara Barat","Nusa Tenggara Timur","Kalimantan Barat","Kalimantan Tengah","Kalimantan Selatan","Kalimantan Timur","Kalimantan Utara","Sulawesi Utara","Gorontalo","Sulawesi Tengah","Sulawesi Barat","Sulawesi Selatan","Sulawesi Tenggara","Maluku","Maluku Utara","Papua","Papua Barat","Papua Barat Daya","Papua Tengah","Papua Pegunungan","Papua Selatan"];
  var W = {}; P.forEach(function (p) { W[p] = {}; });
  function set(p, list) { list.split("|").forEach(function (c) { W[p][c] = []; }); }
  set("DKI Jakarta", "Jakarta Pusat|Jakarta Utara|Jakarta Barat|Jakarta Selatan|Jakarta Timur|Kepulauan Seribu");
  set("Sulawesi Selatan", "Kota Makassar|Kota Parepare|Kota Palopo|Kab. Gowa|Kab. Maros|Kab. Takalar|Kab. Jeneponto|Kab. Bantaeng|Kab. Bulukumba|Kab. Sinjai|Kab. Bone|Kab. Soppeng|Kab. Wajo|Kab. Sidenreng Rappang|Kab. Pinrang|Kab. Enrekang|Kab. Tana Toraja|Kab. Toraja Utara|Kab. Luwu|Kab. Luwu Utara|Kab. Luwu Timur|Kab. Barru|Kab. Pangkajene dan Kepulauan|Kab. Kepulauan Selayar");
  W["Sulawesi Selatan"]["Kota Makassar"] = ["Biringkanaya","Bontoala","Makassar","Mamajang","Manggala","Mariso","Panakkukang","Rappocini","Sangkarrang","Tallo","Tamalanrea","Tamalate","Ujung Pandang","Ujung Tanah","Wajo"];
  set("Banten", "Kota Tangerang|Kota Tangerang Selatan|Kota Serang|Kota Cilegon|Kab. Tangerang|Kab. Serang|Kab. Lebak|Kab. Pandeglang");
  set("Jawa Barat", "Kota Bandung|Kota Bekasi|Kota Bogor|Kota Depok|Kota Cimahi|Kota Cirebon|Kota Sukabumi|Kota Tasikmalaya|Kab. Bandung|Kab. Bekasi|Kab. Bogor|Kab. Karawang|Kab. Garut|Kab. Cirebon|Kab. Sukabumi");
  set("Jawa Tengah", "Kota Semarang|Kota Surakarta|Kota Salatiga|Kota Magelang|Kota Pekalongan|Kota Tegal|Kab. Semarang|Kab. Kudus|Kab. Cilacap|Kab. Banyumas|Kab. Klaten|Kab. Sukoharjo");
  set("DI Yogyakarta", "Kota Yogyakarta|Kab. Sleman|Kab. Bantul|Kab. Kulon Progo|Kab. Gunungkidul");
  set("Jawa Timur", "Kota Surabaya|Kota Malang|Kota Batu|Kota Kediri|Kota Madiun|Kota Mojokerto|Kab. Sidoarjo|Kab. Gresik|Kab. Malang|Kab. Jember|Kab. Banyuwangi|Kab. Pasuruan");
  set("Bali", "Kota Denpasar|Kab. Badung|Kab. Gianyar|Kab. Tabanan|Kab. Buleleng|Kab. Karangasem|Kab. Klungkung|Kab. Bangli|Kab. Jembrana");
  set("Sumatera Utara", "Kota Medan|Kota Binjai|Kota Pematangsiantar|Kota Tebing Tinggi|Kab. Deli Serdang|Kab. Langkat|Kab. Karo");
  set("Sulawesi Utara", "Kota Manado|Kota Bitung|Kota Tomohon|Kota Kotamobagu|Kab. Minahasa|Kab. Minahasa Utara");
  set("Kalimantan Timur", "Kota Samarinda|Kota Balikpapan|Kota Bontang|Kab. Kutai Kartanegara|Kab. Paser|Kab. Penajam Paser Utara");
  window.CS_WILAYAH = W;
})();
