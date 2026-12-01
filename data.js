// ===================================================================
// DATASET MATEMATIKA WAJIB KELAS XII — KAIDAH PENCACAHAN & PELUANG
// 15 Kisi-Kisi Materi Mendalam, Contoh Soal, Pembahasan & 15 Soal Kuis
// ===================================================================

const KISI_KISI_DATA = [
  {
    id: 1,
    category: "pencacahan",
    categoryName: "I. Kaidah Pencacahan",
    title: "Aturan Perkalian (Prinsip Dasar Pencacahan Bertahap)",
    kisi: "Menggunakan aturan perkalian.",
    materi: `
      <p>Apabila suatu peristiwa atau prosedur terdiri atas $k$ tahapan yang berlangsung <strong>secara berurutan</strong> atau <strong>bersamaan (simultan)</strong>, di mana tahap pertama dapat terjadi dalam $n_1$ cara, tahap kedua dalam $n_2$ cara (setelah tahap pertama terjadi), hingga tahap ke-$k$ dalam $n_k$ cara, maka banyak seluruh cara yang mungkin terjadi adalah hasil kali dari banyak cara setiap tahap tersebut.</p>
      <p><strong>Prinsip Operasional:</strong></p>
      <ul>
        <li>Ditandai oleh kata hubung logika <em>"dan"</em>, pemilihan berlapis (misalnya menyusun kode, pelat nomor, pasangan pakaian, atau rute perjalanan bersambung).</li>
        <li>Pada penyusunan bilangan menggunakan metode pengisian kotak (<em>filling slots</em>), mulailah mengisi kotak dari <strong>posisi yang memiliki syarat paling ketat</strong> terlebih dahulu (seperti digit satuan untuk syarat ganjil/genap, atau digit terdepan untuk syarat bukan nol / lebih besar dari nilai tertentu).</li>
      </ul>
    `,
    rumus: "N = n_1 \\times n_2 \\times n_3 \\times \\dots \\times n_k",
    contohSoal: `Dari angka-angka $1, 2, 3, 4, 5, 6$ akan disusun bilangan bulat positif terdiri atas $3$ angka berbeda yang bernilai genap. Tentukan banyak bilangan yang dapat dibentuk.`,
    pembahasan: `
      <p><strong>Langkah 1: Identifikasi Kotak Posisi Bilangan</strong><br>
      Bilangan terdiri atas 3 angka (ratusan, puluhan, satuan), sehingga disiapkan 3 posisi kotak: $[ \\text{Ratusan} ] \\times [ \\text{Puluhan} ] \\times [ \\text{Satuan} ]$.</p>

      <p><strong>Langkah 2: Isi Posisi Bersyarat Ketat Terlebih Dahulu (Satuan Genap)</strong><br>
      Agar bilangan bernilai genap, digit satuan wajib berupa angka genap dari himpunan $\\{1, 2, 3, 4, 5, 6\\}$, yaitu $\\{2, 4, 6\\}$.<br>
      Banyak pilihan untuk posisi <strong>Satuan</strong> $= 3$ angka.</p>

      <p><strong>Langkah 3: Isi Posisi Tersisa Tanpa Pengulangan Angka</strong><br>
      Karena angka tidak boleh berulang dan 1 angka telah dipakai pada satuan, tersisa $6 - 1 = 5$ angka.<br>
      Banyak pilihan untuk posisi <strong>Ratusan</strong> $= 5$ angka.<br>
      Setelah ratusan dan satuan terisi, tersisa $6 - 2 = 4$ angka.<br>
      Banyak pilihan untuk posisi <strong>Puluhan</strong> $= 4$ angka.</p>

      <p><strong>Langkah 4: Hitung Total Susunan dengan Aturan Perkalian</strong>
      $$N = 5 \\times 4 \\times 3 = 60 \\text{ bilangan.}$$</p>
    `,
    catatan: "Selalu periksa apakah soal memuat angka 0 dan apakah angka diperbolehkan berulang atau tidak. Digit terdepan pada bilangan $m$-angka tidak pernah boleh bernilai 0."
  },
  {
    id: 2,
    category: "pencacahan",
    categoryName: "I. Kaidah Pencacahan",
    title: "Aturan Penjumlahan (Prinsip Pilihan Saling Lepas)",
    kisi: "Menggunakan aturan penjumlahan",
    materi: `
      <p>Apabila terdapat $k$ buah kelompok kejadian atau alternatif pilihan yang <strong>saling lepas</strong> (tidak dapat dilakukan secara bersamaan dalam satu tindakan yang sama), di mana kelompok pertama memiliki $n_1$ cara, kelompok kedua $n_2$ cara, hingga kelompok ke-$k$ sebanyak $n_k$ cara, maka total cara memilih tepat satu di antaranya adalah jumlah dari banyak cara masing-masing kelompok.</p>
      <p><strong>Perbedaan Mendasar:</strong></p>
      <ul>
        <li><strong>Aturan Penjumlahan ("ATAU"):</strong> Kejadian bersifat alternatif; jika satu opsi dipilih, opsi dari kelompok lain tidak dipilih (contoh: memilih satu moda transportasi, atau menjumlahkan beberapa kasus syarat pembentukan bilangan).</li>
        <li><strong>Aturan Perkalian ("DAN"):</strong> Kejadian bersifat berkesinambungan dari tahap ke tahap untuk membentuk satu kesatuan hasil utuh.</li>
      </ul>
    `,
    rumus: "N = n_1 + n_2 + n_3 + \\dots + n_k",
    contohSoal: `Untuk bepergian dari Kota A ke Kota C, seorang pelancong memiliki tiga pilihan rute yang saling terpisah: (1) menggunakan jalur bus langsung sebanyak 2 rute, (2) menggunakan jalur kereta api langsung sebanyak 1 rute, atau (3) melalui Kota B dengan 2 pilihan jalan dari A ke B yang dilanjutkan 3 pilihan jalan dari B ke C. Tentukan banyak seluruh pilihan rute perjalanan dari Kota A ke Kota C.`,
    pembahasan: `
      <p><strong>Langkah 1: Hitung Banyak Cara Masing-Masing Alternatif</strong><br>
      Alternatif 1 (Bus langsung): $n_1 = 2$ cara.<br>
      Alternatif 2 (Kereta api langsung): $n_2 = 1$ cara.<br>
      Alternatif 3 (Transit melalui Kota B): Karena tahap A → B <em>dan</em> tahap B → C harus ditempuh berurutan, gunakan aturan perkalian terlebih dahulu:
      $$n_3 = 2 \\times 3 = 6 \\text{ cara.}$$</p>

      <p><strong>Langkah 2: Gabungkan Seluruh Alternatif dengan Aturan Penjumlahan</strong><br>
      Ketiga alternatif di atas tidak mungkin dijalankan secara bersamaan dalam satu kali perjalanan (bersifat saling lepas), sehingga seluruh pilihan dijumlahkan:
      $$N = n_1 + n_2 + n_3 = 2 + 1 + 6 = 9 \\text{ pilihan rute.}$$</p>
    `,
    catatan: "Dalam soal pencacahan tingkat lanjut, aturan perkalian digunakan di dalam masing-masing sub-kasus, lalu hasil tiap kasus yang saling terpisah dijumlahkan menggunakan aturan penjumlahan."
  },
  {
    id: 3,
    category: "pencacahan",
    categoryName: "I. Kaidah Pencacahan",
    title: "Operasi dan Penyederhanaan Notasi Faktorial",
    kisi: "operasi  notasi faktorial",
    materi: `
      <p>Untuk setiap bilangan asli $n$, notasi faktorial yang dilambangkan dengan $n!$ (dibaca: <em>n faktorial</em>) didefinisikan sebagai hasil kali semua bilangan bulat positif dari $1$ hingga $n$.</p>
      <p><strong>Sifat dan Konvensi Baku:</strong></p>
      <ul>
        <li>Definisi eksplisit: $n! = n \\times (n - 1) \\times (n - 2) \\times \\dots \\times 3 \\times 2 \\times 1$.</li>
        <li>Hubungan rekursif (untuk penyederhanaan pecahan): $n! = n \\cdot (n - 1)! = n \\cdot (n - 1) \\cdot (n - 2)!$.</li>
        <li>Konvensi khusus: $\\mathbf{0! = 1}$ dan $\\mathbf{1! = 1}$.</li>
        <li>Peringatan aljabar: Operasi penjumlahan/pengurangan faktorial tidak bersifat distributif secara langsung, yakni $(a + b)! \\neq a! + b!$ dan $\\frac{a!}{b!} \\neq \\left(\\frac{a}{b}\\right)!$.</li>
      </ul>
    `,
    rumus: "n! = n \\cdot (n - 1)!, \\quad \\frac{(n + 1)!}{(n - 1)!} = (n + 1)n, \\quad 0! = 1",
    contohSoal: `(a) Hitung nilai dari $\\frac{10!}{8! \\cdot 3!} + \\frac{7!}{5! \\cdot 2!}$.<br>(b) Tentukan nilai bilangan asli $n$ yang memenuhi persamaan $\\frac{(n + 2)!}{n!} = 56$.`,
    pembahasan: `
      <p><strong>Penyelesaian (a):</strong><br>
      Uraikan faktorial pembilang hanya sampai menyamai faktorial terbesar di penyebut agar dapat dicoret:
      $$\\begin{aligned}
      \\frac{10!}{8! \\cdot 3!} + \\frac{7!}{5! \\cdot 2!} &= \\frac{10 \\times 9 \\times 8!}{8! \\times (3 \\times 2 \\times 1)} + \\frac{7 \\times 6 \\times 5!}{5! \\times (2 \\times 1)} \\\\
      &= \\frac{90}{6} + \\frac{42}{2} \\\\
      &= 15 + 21 = 36
      \\end{aligned}$$</p>

      <p><strong>Penyelesaian (b):</strong><br>
      Jabarkan $(n + 2)!$ hingga mencapai $n!$:
      $$\\begin{aligned}
      \\frac{(n + 2)(n + 1) \\cdot n!}{n!} &= 56 \\\\
      (n + 2)(n + 1) &= 56 \\\\
      n^2 + 3n + 2 &= 56 \\\\
      n^2 + 3n - 54 &= 0 \\\\
      (n + 9)(n - 6) &= 0
      \\end{aligned}$$
      Diperoleh $n = -9$ atau $n = 6$. Karena $n$ harus merupakan bilangan cacah/asli ($n \\ge 0$), maka nilai yang memenuhi adalah $\\mathbf{n = 6}$.</p>
    `,
    catatan: "Nilai faktorial tidak pernah terdefinisi untuk bilangan bulat negatif. Selalu uji kembali akar persamaan kuadrat yang diperoleh terhadap syarat $n \\ge 0$."
  },
  {
    id: 4,
    category: "pencacahan",
    categoryName: "I. Kaidah Pencacahan",
    title: "Rumus Dasar Permutasi dan Kombinasi serta Hubungannya",
    kisi: "Rumus permutasi dan kombinasi",
    materi: `
      <p>Permutasi dan kombinasi sama-sama menghitung banyak cara memilih $r$ unsur dari $n$ unsur yang tersedia ($0 \\le r \\le n$), namun dibedakan oleh peranan <strong>urutan</strong>:</p>
      <ul>
        <li><strong>Permutasi $P(n, r)$ atau $\\,{}^nP_r$:</strong> Urutan <strong>diperhatikan</strong> ($AB \\neq BA$). Digunakan apabila posisi/jabatan/urutan antarelemen dibedakan.
        $$P(n, r) = \\frac{n!}{(n - r)!}$$</li>
        <li><strong>Kombinasi $C(n, r)$ atau $\\binom{n}{r}$:</strong> Urutan <strong>tidak diperhatikan</strong> ($AB = BA$). Digunakan untuk pemilihan himpunan, tim, atau jabat tangan tanpa peran khusus.
        $$C(n, r) = \\frac{n!}{r! \\cdot (n - r)!}$$</li>
        <li><strong>Relasi Matematis Keduanya:</strong> Setiap $1$ pilihan kombinasi beranggotakan $r$ unsur dapat disusun ulang urutannya sebanyak $r!$ cara, sehingga berlaku:
        $$P(n, r) = r! \\cdot C(n, r)$$</li>
      </ul>
    `,
    rumus: "P(n, r) = \\frac{n!}{(n - r)!}, \\quad C(n, r) = \\frac{n!}{r!(n - r)!}, \\quad P(n, r) = r! \\cdot C(n, r)",
    contohSoal: `Diketahui bilangan bulat positif $n \\ge 3$ memenuhi persamaan $P(n, 3) = 12 \\cdot C(n, 2)$. Tentukan nilai $n$, lalu hitunglah nilai dari $C(n, 3)$.`,
    pembahasan: `
      <p><strong>Langkah 1: Nyatakan $P(n, 3)$ dan $C(n, 2)$ dalam Bentuk Aljabar</strong>
      $$P(n, 3) = \\frac{n!}{(n - 3)!} = n(n - 1)(n - 2)$$
      $$C(n, 2) = \\frac{n!}{2!(n - 2)!} = \\frac{n(n - 1)}{2}$$</p>

      <p><strong>Langkah 2: Substitusikan ke Persamaan yang Diketahui</strong>
      $$n(n - 1)(n - 2) = 12 \\cdot \\frac{n(n - 1)}{2}$$
      $$n(n - 1)(n - 2) = 6 \\cdot n(n - 1)$$
      Karena syaratnya $n \\ge 3$, maka $n(n - 1) \\neq 0$, sehingga kedua ruas sah dibagi oleh $n(n - 1)$:
      $$n - 2 = 6 \\implies \\mathbf{n = 8}$$</p>

      <p><strong>Langkah 3: Hitung Nilai $C(8, 3)$</strong>
      $$C(8, 3) = \\frac{8!}{3!(8 - 3)!} = \\frac{8 \\times 7 \\times 6 \\times 5!}{(3 \\times 2 \\times 1) \\cdot 5!} = \\frac{8 \\times 7 \\times 6}{6} = 56.$$</p>
    `,
    catatan: "Nilai $P(n, r)$ selalu lebih besar atau sama dengan $C(n, r)$ karena faktor pembagi $r!$ pada rumus kombinasi menghilangkan susunan yang hanya berbeda urutan."
  },
  {
    id: 5,
    category: "pencacahan",
    categoryName: "I. Kaidah Pencacahan",
    title: "Permutasi Unsur Berbeda, Unsur yang Sama, dan Permutasi Siklis",
    kisi: "Menggunakan rumus permutasi unsur berbeda, unsur yang sama dan pemrmutasi siklis",
    materi: `
      <p>Berdasarkan kondisi objek dan tata letaknya, permutasi terbagi atas tiga rumus utama:</p>
      <ol>
        <li><strong>Permutasi $r$ Unsur dari $n$ Unsur Berbeda (Susunan Linear):</strong>
        $$P(n, r) = \\frac{n!}{(n - r)!}$$
        Jika seluruh $n$ unsur disusun berjajar ($r = n$), maka $P(n, n) = n!$.</li>
        <li><strong>Permutasi dengan Beberapa Unsur yang Sama:</strong><br>
        Jika dari $n$ unsur terdapat $n_1$ unsur jenis pertama yang sama, $n_2$ unsur jenis kedua yang sama, ..., hingga $n_k$ unsur yang sama, maka susunan yang dapat dibedakan adalah:
        $$P = \\frac{n!}{n_1! \\cdot n_2! \\cdot \\dots \\cdot n_k!}$$</li>
        <li><strong>Permutasi Siklis (Susunan Melingkar):</strong><br>
        Banyak cara menyusun $n$ unsur berbeda dalam lingkaran tertutup (di mana rotasi posisi tidak dianggap susunan baru) adalah:
        $$P_{\\text{siklis}} = (n - 1)!$$
        Jika terdapat $m$ unsur yang wajib selalu duduk berdampingan dalam lingkaran, ikat $m$ unsur tersebut sebagai <strong>1 kesatuan unit</strong> sehingga banyak unsur melingkar berkurang menjadi $(n - m + 1)$, lalu kalikan dengan permutasi internal $m!$ di dalam ikatan tersebut.</li>
      </ol>
    `,
    rumus: "P(n, r) = \\frac{n!}{(n - r)!}, \\quad P_{\\text{sama}} = \\frac{n!}{n_1! n_2! \\dots n_k!}, \\quad P_{\\text{siklis}} = (n - 1)!",
    contohSoal: `Selesaikan ketiga kasus pencacahan berikut:<br>(a) Dari 8 calon pengurus, dipilih Ketua, Sekretaris, dan Bendahara tanpa jabatan rangkap.<br>(b) Banyak susunan huruf berbeda yang dapat dibentuk dari semua huruf pada kata <strong>STATISTIKA</strong>.<br>(c) Enam orang peserta rapat duduk mengelilingi meja bundar dengan syarat Ketua dan Sekretaris harus selalu duduk berdampingan.`,
    pembahasan: `
      <p><strong>Penyelesaian (a) — Permutasi Unsur Berbeda:</strong><br>
      Jabatan memperhatikan urutan ($r = 3$ posisi dari $n = 8$ calon berbeda):
      $$P(8, 3) = \\frac{8!}{(8 - 3)!} = \\frac{8!}{5!} = 8 \\times 7 \\times 6 = 336 \\text{ susunan.}$$</p>

      <p><strong>Penyelesaian (b) — Permutasi Unsur yang Sama:</strong><br>
      Kata <strong>STATISTIKA</strong> memiliki total $n = 10$ huruf.<br>
      Frekuensi huruf yang sama: S = 2, T = 3, A = 2, I = 2 (huruf K = 1 tidak memengaruhi pembagi karena $1! = 1$).
      $$P = \\frac{10!}{2! \\cdot 3! \\cdot 2! \\cdot 2!} = \\frac{3.628.800}{2 \\times 6 \\times 2 \\times 2} = \\frac{3.628.800}{48} = 75.600 \\text{ susunan.}$$</p>

      <p><strong>Penyelesaian (c) — Permutasi Siklis Bersyarat Berdampingan:</strong><br>
      Ketua dan Sekretaris diikat menjadi 1 unit, sehingga unsur yang disusun melingkar menjadi $(6 - 2) + 1 = 5$ unit.<br>
      Susunan melingkar 5 unit: $P_{\\text{siklis}} = (5 - 1)! = 4! = 24$ cara.<br>
      Di dalam ikatan, Ketua dan Sekretaris dapat bertukar posisi sebanyak $2! = 2$ cara.<br>
      Total susunan: $24 \\times 2 = 48 \\text{ susunan.}$</p>
    `,
    catatan: "Pada permutasi siklis, jangan lupa mengalikan hasil permutasi melingkar dengan permutasi internal ($m!$) apabila ada kelompok objek yang diikat agar selalu berdekatan."
  },
  {
    id: 6,
    category: "pencacahan",
    categoryName: "I. Kaidah Pencacahan",
    title: "Penerapan Rumus Kombinasi pada Masalah Pencacahan",
    kisi: "menggunakan rumus kombinasi.",
    materi: `
      <p>Kombinasi diterapkan apabila kita memilih sekelompok objek sekaligus atau berturut-turut di mana posisi akhir atau urutan pengambilan tidak memberikan perbedaan makna.</p>
      <p><strong>Penerapan Klasik & Sifat Simetri:</strong></p>
      <ul>
        <li><strong>Sifat Simetri:</strong> $C(n, r) = C(n, n - r)$. Sifat ini sangat berguna untuk mempercepat perhitungan, misalnya $C(20, 18) = C(20, 2) = \\frac{20 \\times 19}{2} = 190$.</li>
        <li><strong>Sifat Identitas Khusus:</strong> $C(n, 0) = 1$, $C(n, n) = 1$, dan $C(n, 1) = n$.</li>
        <li><strong>Geometri & Jabat Tangan:</strong> Banyak garis atau jabat tangan antar $n$ orang adalah $C(n, 2)$; banyak segitiga dari $n$ titik yang tidak segaris adalah $C(n, 3)$.</li>
        <li><strong>Pemilihan Soal Wajib:</strong> Jika terdapat $k$ soal yang wajib dikerjakan dari total $n$ soal untuk memenuhi kuota $r$ soal, maka sisa pilihan yang harus diambil adalah $C(n - k, \\, r - k)$.</li>
      </ul>
    `,
    rumus: "C(n, r) = \\binom{n}{r} = \\frac{n!}{r!(n - r)!} = C(n, n - r)",
    contohSoal: `Dalam sebuah ujian, tersedia 10 butir soal bernomor 1 hingga 10. Peserta didik diminta mengerjakan tepat 7 butir soal dengan ketentuan soal bernomor bilangan prima (yaitu nomor 2, 3, 5, dan 7) wajib dikerjakan. Tentukan banyak pilihan kombinasi soal yang dapat dikerjakan peserta didik.`,
    pembahasan: `
      <p><strong>Langkah 1: Sisihkan Soal yang Wajib Dikerjakan</strong><br>
      Soal bernomor prima pada daftar $\\{1, 2, \\dots, 10\\}$ adalah $\\{2, 3, 5, 7\\}$, berjumlah $k = 4$ soal.<br>
      Keempat soal tersebut tidak memberi variasi pilihan karena wajib dikerjakan ($C(4, 4) = 1$ cara).</p>

      <p><strong>Langkah 2: Tentukan Sisa Soal yang Harus Dipilih</strong><br>
      Target soal yang dikerjakan $= 7$ soal, sehingga sisa soal yang masih harus dipilih $= 7 - 4 = 3$ soal.<br>
      Sisa soal yang tersedia di luar soal prima $= 10 - 4 = 6$ soal.</p>

      <p><strong>Langkah 3: Hitung dengan Rumus Kombinasi</strong><br>
      Karena urutan pengerjaan soal tidak membedakan himpunan soal yang dipilih:
      $$C(6, 3) = \\frac{6!}{3!(6 - 3)!} = \\frac{6 \\times 5 \\times 4 \\times 3!}{(3 \\times 2 \\times 1) \\cdot 3!} = \\frac{120}{6} = 20 \\text{ pilihan susunan soal.}$$</p>
    `,
    catatan: "Pastikan untuk selalu mengurangi BAIK jumlah total soal tersedia ($n - k$) MAUPUN jumlah soal yang ditargetkan ($r - k$) apabila ada soal yang berstatus wajib dikerjakan."
  },
  {
    id: 7,
    category: "pencacahan",
    categoryName: "I. Kaidah Pencacahan",
    title: "Kontekstual: Pembentukan Tim Perwakilan Siswa dengan Syarat Tertentu",
    kisi: "Disajikan permasalahan kontekstual mengenai pembentukan tim perwakilan siswa dengan syarat tertentu, peserta didik dapat menggunakan rumus kombinasi.",
    materi: `
      <p>Permasalahan pembentukan tim delegasi dari dua atau lebih subkelompok yang berbeda (misal: siswa putra dan siswa putri) dengan syarat kuota minimal/maksimal diselesaikan dengan memadukan <strong>kombinasi</strong>, <strong>aturan perkalian</strong>, dan <strong>aturan penjumlahan</strong>.</p>
      <p><strong>Langkah Sistematis:</strong></p>
      <ol>
        <li>Cacah seluruh kemungkinan komposisi pasangan anggota yang memenuhi syarat (misal: syarat <em>"paling sedikit 2 putri"</em> dalam tim 4 orang berarti boleh terdiri dari 2 putri + 2 putra, 3 putri + 1 putra, atau 4 putri + 0 putra).</li>
        <li>Untuk setiap komposisi kasus, kalikan hasil kombinasi masing-masing subkelompok: $C(P, a) \\times C(L, b)$.</li>
        <li>Jumlahkan seluruh kasus yang memenuhi syarat tersebut.</li>
      </ol>
    `,
    rumus: "\\text{Total Cara} = \\sum_{i} \\left[ C(n_1, r_{1i}) \\times C(n_2, r_{2i}) \\right]",
    contohSoal: `Dari 6 siswa putra dan 4 siswa putri akan dibentuk sebuah tim perwakilan lomba cerdas cermat yang beranggotakan 4 orang. Tentukan banyak susunan tim perwakilan yang dapat dibentuk apabila disyaratkan tim tersebut paling sedikit beranggotakan 2 siswa putri.`,
    pembahasan: `
      <p><strong>Langkah 1: Identifikasi Komposisi Kasus yang Memenuhi Syarat "Paling Sedikit 2 Putri"</strong><br>
      Karena kapasitas tim adalah 4 orang dan tersedia 4 putri serta 6 putra, terdapat 3 skenario yang mungkin:</p>
      <ul>
        <li><strong>Kasus I (2 Putri dan 2 Putra):</strong>
        $$C(4, 2) \\times C(6, 2) = \\frac{4 \\times 3}{2} \\times \\frac{6 \\times 5}{2} = 6 \\times 15 = 90$$</li>
        <li><strong>Kasus II (3 Putri dan 1 Putra):</strong>
        $$C(4, 3) \\times C(6, 1) = 4 \\times 6 = 24$$</li>
        <li><strong>Kasus III (4 Putri dan 0 Putra):</strong>
        $$C(4, 4) \\times C(6, 0) = 1 \\times 1 = 1$$</li>
      </ul>

      <p><strong>Langkah 2: Jumlahkan Seluruh Kasus yang Saling Lepas</strong>
      $$\\text{Total Susunan Tim} = 90 + 24 + 1 = 115 \\text{ susunan.}$$
      <em>(Uji verifikasi komplemen: Total tanpa syarat $C(10, 4) = 210$. Dikurangi kasus 0 putri $C(6, 4) = 15$ dan kasus 1 putri $C(4, 1) \\times C(6, 3) = 4 \\times 20 = 80$, hasilnya $210 - 15 - 80 = 115$.)</em></p>
    `,
    catatan: "Kata kunci 'paling sedikit' (minimal) berarti batas bawah hingga maksimal yang dimungkinkan oleh kapasitas tim maupun jumlah kandidat yang tersedia; sedangkan kata 'paling banyak' (maksimal) berarti dari 0 hingga batas tersebut."
  },
  {
    id: 8,
    category: "kejadian",
    categoryName: "II. Ruang Sampel & Kejadian",
    title: "Menentukan Banyak Anggota Ruang Sampel suatu Percobaan",
    kisi: "menentukan banyak anggota ruang sampel",
    materi: `
      <p><strong>Percobaan acak</strong> adalah proses yang hasilnya tidak dapat diprediksi secara pasti sebelum dilakukan, meskipun himpunan seluruh hasil yang mungkin sudah diketahui. Himpunan semua hasil yang mungkin terjadi disebut <strong>Ruang Sampel ($S$)</strong>, setiap elemennya disebut <strong>Titik Sampel</strong>, dan jumlah seluruh anggotanya dilambangkan dengan $n(S)$.</p>
      <p><strong>Kardinalitas Ruang Sampel Baku:</strong></p>
      <ul>
        <li><strong>$k$ buah uang logam (koin):</strong> Setiap koin bersisi $2$ (Angka/Gambar), maka $n(S) = 2^k$.</li>
        <li><strong>$m$ buah dadu bermata enam:</strong> Setiap dadu bersisi $6$, maka $n(S) = 6^m$.</li>
        <li><strong>Percobaan gabungan $k$ koin dan $m$ dadu:</strong> $n(S) = 2^k \\times 6^m$.</li>
        <li><strong>Seperangkat kartu bridge lengkap (tanpa joker):</strong> $n(S) = 52$ (terdiri atas 4 jenis motif masing-masing 13 kartu).</li>
        <li><strong>Pengambilan $r$ objek sekaligus dari $N$ objek:</strong> $n(S) = C(N, r)$.</li>
      </ul>
    `,
    rumus: "n(S)_{\\text{koin+dadu}} = 2^k \\times 6^m, \\qquad n(S)_{\\text{ambil sekaligus}} = C(N, r)",
    contohSoal: `Tentukan banyak anggota ruang sampel $n(S)$ dari masing-masing percobaan berikut:<br>(a) Melambungkan 3 buah uang logam dan 2 buah dadu bermata enam secara bersama-sama.<br>(b) Mengambil 3 butir kelereng sekaligus secara acak dari dalam kotak yang berisi 7 kelereng merah dan 5 kelereng putih.`,
    pembahasan: `
      <p><strong>Penyelesaian (a) — Percobaan Gabungan Koin dan Dadu:</strong><br>
      Ruang sampel 3 uang logam: $n(S_1) = 2^3 = 8$.<br>
      Ruang sampel 2 dadu bermata enam: $n(S_2) = 6^2 = 36$.<br>
      Dengan prinsip perkalian hasil Kartesius:
      $$n(S) = 8 \\times 36 = 288 \\text{ titik sampel.}$$</p>

      <p><strong>Penyelesaian (b) — Pengambilan Sekaligus:</strong><br>
      Jumlah seluruh kelereng di dalam kotak adalah $N = 7 + 5 = 12$ butir.<br>
      Karena pengambilan 3 kelereng dilakukan sekaligus (urutan tidak diperhatikan):
      $$n(S) = C(12, 3) = \\frac{12 \\times 11 \\times 10}{3 \\times 2 \\times 1} = 2 \\times 11 \\times 10 = 220 \\text{ titik sampel.}$$</p>
    `,
    catatan: "Bedakan antara pengambilan 'sekaligus' atau 'tanpa pengembalian dengan urutan diabaikan' (gunakan Kombinasi) dengan pengambilan satu per satu yang memperhitungkan urutan pertama, kedua, dan seterusnya."
  },
  {
    id: 9,
    category: "kejadian",
    categoryName: "II. Ruang Sampel & Kejadian",
    title: "Menentukan Anggota Kejadian dari Suatu Percobaan",
    kisi: "menentukan anggota kejadian  dari suatu percobaan",
    materi: `
      <p>Suatu <strong>Kejadian ($A$)</strong> adalah himpunan bagian dari ruang sampel ($A \\subseteq S$) yang memuat titik-titik sampel dengan sifat atau syarat tertentu. Banyak anggota kejadian $A$ dilambangkan dengan $n(A)$.</p>
      <p><strong>Teknik Sistematis Mendaftar Anggota Kejadian:</strong></p>
      <ul>
        <li><strong>Tabel Silang (Matriks Pasangan):</strong> Sangat efektif untuk percobaan dua objek (misal 2 dadu atau 1 koin dan 1 dadu) menggunakan pasangan terurut $(x, y)$, dengan $x$ hasil benda pertama dan $y$ hasil benda kedua.</li>
        <li><strong>Diagram Pohon / Pencacahan Sistematis:</strong> Efektif untuk pelambungan 3 koin atau lebih (misal menyusun daftar berurutan mulai dari 3 Angka, 2 Angka, 1 Angka, hingga 0 Angka).</li>
        <li><strong>Waspada Pasangan Simetris:</strong> Pada dua dadu berbeda atau dilempar bersamaan, $(2, 5)$ dan $(5, 2)$ dihitung sebagai <strong>dua titik sampel yang berbeda</strong>, sedangkan pasangan kembar seperti $(3, 3)$ hanya muncul satu kali.</li>
      </ul>
    `,
    rumus: "A \\subseteq S, \\qquad 0 \\le n(A) \\le n(S)",
    contohSoal: `Dua buah dadu bermata enam dilempar undi secara bersamaan satu kali. Misalkan $A$ adalah kejadian munculnya kedua mata dadu yang berjumlah bilangan prima kurang dari 6. Tentukan himpunan anggota kejadian $A$ beserta banyak anggotanya $n(A)$.`,
    pembahasan: `
      <p><strong>Langkah 1: Tentukan Nilai Jumlah Kedua Mata Dadu yang Memenuhi Syarat</strong><br>
      Jumlah minimum dua mata dadu adalah $1 + 1 = 2$.<br>
      Bilangan prima yang bernilai kurang dari $6$ (dari $2$ hingga $5$) adalah $\\{2, 3, 5\\}$.</p>

      <p><strong>Langkah 2: Daftarkan Pasangan Terurut $(d_1, d_2)$ untuk Setiap Jumlah</strong></p>
      <ul>
        <li>Jumlah $= 2$: $\\{(1, 1)\\} \\longrightarrow 1$ anggota</li>
        <li>Jumlah $= 3$: $\\{(1, 2), (2, 1)\\} \\longrightarrow 2$ anggota</li>
        <li>Jumlah $= 5$: $\\{(1, 4), (2, 3), (3, 2), (4, 1)\\} \\longrightarrow 4$ anggota</li>
      </ul>

      <p><strong>Langkah 3: Nyatakan Himpunan Kejadian $A$ dan $n(A)$</strong>
      $$A = \\{(1, 1), (1, 2), (2, 1), (1, 4), (2, 3), (3, 2), (4, 1)\\}$$
      $$n(A) = 1 + 2 + 4 = 7 \\text{ anggota.}$$</p>
    `,
    catatan: "Angka 1 bukan bilangan prima, dan karena bunyi soal 'kurang dari 6', bilangan 6 tidak masuk baik karena bukan prima maupun batas ketat '$<$'. Bilangan prima paling kecil adalah 2."
  },
  {
    id: 10,
    category: "kejadian",
    categoryName: "II. Ruang Sampel & Kejadian",
    title: "Anggota Kejadian Majemuk Saling Lepas dan Tidak Saling Lepas",
    kisi: "menentukan anggota kejadian majemuk saling lepas dan tidak saling lepas",
    materi: `
      <p>Kejadian majemuk berbentuk gabungan dua kejadian <strong>"$A$ atau $B$"</strong> ditulis sebagai $A \\cup B$. Pencacahan banyak anggotanya bergantung pada ada atau tidaknya irisan ($A \\cap B$):</p>
      <ol>
        <li><strong>Kejadian Saling Lepas (<em>Mutually Exclusive</em>):</strong><br>
        Kedua kejadian tidak mungkin terjadi bersamaan pada satu hasil percobaan, yakni $A \\cap B = \\emptyset$ sehingga $n(A \\cap B) = 0$.
        $$n(A \\cup B) = n(A) + n(B)$$</li>
        <li><strong>Kejadian Tidak Saling Lepas (<em>Non-Mutually Exclusive</em>):</strong><br>
        Terdapat sekurang-kurangnya satu titik sampel yang menjadi anggota $A$ sekaligus anggota $B$ ($A \\cap B \\neq \\emptyset$). Menggunakan Prinsip Inklusi-Eksklusi agar anggota irisan tidak terhitung dua kali:
        $$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$$</li>
      </ol>
    `,
    rumus: "\\text{Saling lepas: } n(A \\cup B) = n(A) + n(B); \\qquad \\text{Tidak saling lepas: } n(A \\cup B) = n(A) + n(B) - n(A \\cap B)",
    contohSoal: `Dari seperangkat kartu bridge lengkap ($52$ kartu tanpa joker), diambil satu kartu secara acak. Misalkan:<br>• $A$ = kejadian terambil kartu bergambar huruf (Jack, Queen, King)<br>• $B$ = kejadian terambil kartu bernomor genap ($2, 4, 6, 8, 10$)<br>• $C$ = kejadian terambil kartu berwarna merah (motif Hati atau Wajik)<br>Tentukan banyak anggota kejadian majemuk: (a) $n(A \\cup B)$ dan (b) $n(A \\cup C)$.`,
    pembahasan: `
      <p><strong>Identifikasi Banyak Anggota Masing-Masing Kejadian Tunggal:</strong><br>
      $n(A) = 3 \\text{ nilai (J, Q, K)} \\times 4 \\text{ motif} = 12$ kartu.<br>
      $n(B) = 5 \\text{ nilai (2,4,6,8,10)} \\times 4 \\text{ motif} = 20$ kartu.<br>
      $n(C) = 13 \\text{ (Hati)} + 13 \\text{ (Wajik)} = 26$ kartu.</p>

      <p><strong>Penyelesaian (a) — Kejadian $A$ dan $B$ (Saling Lepas):</strong><br>
      Tidak ada kartu bergambar J, Q, K yang sekaligus bernomor genap, sehingga $A \\cap B = \\emptyset$ dan $n(A \\cap B) = 0$.
      $$n(A \\cup B) = n(A) + n(B) = 12 + 20 = 32 \\text{ kartu.}$$</p>

      <p><strong>Penyelesaian (b) — Kejadian $A$ dan $C$ (Tidak Saling Lepas):</strong><br>
      Terdapat kartu bergambar yang sekaligus berwarna merah ($A \\cap C$), yaitu J, Q, K Hati dan J, Q, K Wajik, sehingga $n(A \\cap C) = 3 \\times 2 = 6$ kartu.
      $$n(A \\cup C) = n(A) + n(C) - n(A \\cap C) = 12 + 26 - 6 = 32 \\text{ kartu.}$$</p>
    `,
    catatan: "Dalam kartu bridge standar: kartu bernomor adalah 2–10 (As bukan angka dan bukan kartu bergambar wajah), kartu bergambar (face cards) adalah Jack, Queen, King (12 kartu), warna merah terdiri atas Hati & Wajik (26 kartu), warna hitam terdiri atas Sekop & Keriting (26 kartu)."
  },
  {
    id: 11,
    category: "kejadian",
    categoryName: "II. Ruang Sampel & Kejadian",
    title: "Menentukan Anggota Kejadian Majemuk Saling Bebas",
    kisi: "menentukan anggota kejadian majemuk saling bebas",
    materi: `
      <p>Dua kejadian $A$ dan $B$ dikatakan <strong>saling bebas</strong> (independen) apabila terjadinya kejadian $A$ pada percobaan pertama tidak memengaruhi ruang sampel atau munculnya kejadian $B$ pada percobaan kedua, demikian pula sebaliknya.</p>
      <p><strong>Anggota Kejadian Majemuk ($A$ dan $B$):</strong></p>
      <ul>
        <li>Kejadian majemuk saling bebas biasa dinyatakan dengan kata hubung <em>"dan"</em> pada dua percobaan yang terpisah (misal: pelemparan dadu merah dan dadu putih, pelemparan koin dan dadu, atau dua pengambilan berurutan <strong>dengan pengembalian</strong>).</li>
        <li>Jika $A_1$ memiliki $n(A_1)$ hasil pada komponen pertama dan $B_2$ memiliki $n(B_2)$ hasil pada komponen kedua, maka himpunan anggota kejadian gabungan $(A \\cap B)$ adalah hasil kali Kartesius $A_1 \\times B_2$, dengan banyak anggota:
        $$n(A \\cap B) = n(A_1) \\times n(B_2)$$</li>
      </ul>
    `,
    rumus: "n(A \\cap B) = n(A_1) \\times n(B_2) \\quad \\text{(pada ruang sampel produk } S_1 \\times S_2\\text{)}",
    contohSoal: `Sebuah dadu berwarna merah dan sebuah dadu berwarna putih dilempar bersamaan satu kali. Misalkan $A$ adalah kejadian muncul mata dadu bilangan prima pada dadu merah, dan $B$ adalah kejadian muncul mata dadu kelipatan $2$ pada dadu putih. Daftarkan seluruh anggota kejadian majemuk munculnya $A$ dan $B$ secara bersamaan, lalu tentukan banyak anggotanya.`,
    pembahasan: `
      <p><strong>Langkah 1: Tentukan Anggota Kejadian Masing-Masing Komponen Bebas</strong><br>
      Pada dadu merah ($A_1$ — bilangan prima): $A_1 = \\{2, 3, 5\\} \\implies n(A_1) = 3$.<br>
      Pada dadu putih ($B_2$ — kelipatan $2$): $B_2 = \\{2, 4, 6\\} \\implies n(B_2) = 3$.</p>

      <p><strong>Langkah 2: Bentuk Pasangan Terurut Kartesius $(d_{\\text{merah}}, d_{\\text{putih}})$</strong><br>
      Pasangkan setiap elemen $A_1$ dengan setiap elemen $B_2$:
      $$A \\cap B = \\{(2, 2), (2, 4), (2, 6), (3, 2), (3, 4), (3, 6), (5, 2), (5, 4), (5, 6)\\}$$</p>

      <p><strong>Langkah 3: Hitung Banyak Anggota Kejadian Majemuk</strong>
      $$n(A \\cap B) = n(A_1) \\times n(B_2) = 3 \\times 3 = 9 \\text{ titik sampel.}$$</p>
    `,
    catatan: "Jangan tertukar dengan kejadian saling lepas! 'Saling lepas' berbicara tentang irisan kosong pada satu himpunan hasil ($A \\cup B$), sedangkan 'saling bebas' berbicara tentang kemandirian dua percobaan dalam kejadian simultan ($A \\cap B$)."
  },
  {
    id: 12,
    category: "peluang",
    categoryName: "III. Teori Peluang",
    title: "Menentukan Nilai Peluang Sederhana (Definisi Klasik Laplace)",
    kisi: "menentukan nilai peluang sederhana",
    materi: `
      <p>Apabila setiap titik sampel di dalam ruang sampel $S$ memiliki kesempatan muncul yang sama besar (percobaan setimbang/adil), maka nilai <strong>peluang suatu kejadian $A$</strong> didefinisikan sebagai perbandingan antara banyak anggota kejadian $A$ dan banyak anggota ruang sampel $S$.</p>
      <p><strong>Sifat Dasar Nilai Peluang:</strong></p>
      <ul>
        <li>Rumus Klasik: $P(A) = \\frac{n(A)}{n(S)}$.</li>
        <li>Kisaran Nilai: $0 \\le P(A) \\le 1$.</li>
        <li>$P(A) = 0$ menyatakan kejadian mustahil terjadi; $P(A) = 1$ menyatakan kejadian pasti terjadi.</li>
        <li>Untuk pengambilan beberapa objek sekaligus dari sejumlah objek homogen/heterogen, baik pembilang $n(A)$ maupun penyebut $n(S)$ dihitung menggunakan rumus kombinasi.</li>
      </ul>
    `,
    rumus: "P(A) = \\frac{n(A)}{n(S)}, \\qquad 0 \\le P(A) \\le 1",
    contohSoal: `Sebuah kantong berisi $5$ bola merah, $4$ bola biru, dan $3$ bola putih. Dari dalam kantong diambil $2$ bola sekaligus secara acak. Tentukan peluang terambilnya kedua bola berwarna merah.`,
    pembahasan: `
      <p><strong>Langkah 1: Hitung Banyak Anggota Ruang Sampel $n(S)$</strong><br>
      Total bola dalam kantong $= 5 + 4 + 3 = 12$ bola.<br>
      Diambil $2$ bola sekaligus dari $12$ bola:
      $$n(S) = C(12, 2) = \\frac{12 \\times 11}{2 \\times 1} = 66$$</p>

      <p><strong>Langkah 2: Hitung Banyak Anggota Kejadian $n(A)$</strong><br>
      $A$ adalah kejadian terambilnya $2$ bola merah dari $5$ bola merah yang tersedia:
      $$n(A) = C(5, 2) = \\frac{5 \\times 4}{2 \\times 1} = 10$$</p>

      <p><strong>Langkah 3: Hitung Nilai Peluang $P(A)$</strong>
      $$P(A) = \\frac{n(A)}{n(S)} = \\frac{10}{66} = \\frac{5}{33}$$</p>
    `,
    catatan: "Selalu sederhanakan pecahan peluang akhir ke bentuk pecahan paling sederhana (membagi pembilang dan penyebut dengan FPB-nya), karena opsi pilihan ganda ujian selalu dalam bentuk paling sederhana."
  },
  {
    id: 13,
    category: "peluang",
    categoryName: "III. Teori Peluang",
    title: "Frekuensi Harapan Suatu Kejadian",
    kisi: "frekuensi harapan",
    materi: `
      <p><strong>Frekuensi harapan</strong> ($F_h$) adalah perkiraan matematis (ekspektasi) mengenai berapa kali suatu kejadian $A$ diharapkan muncul apabila percobaan diulang secara identik dan independen sebanyak $N$ kali.</p>
      <p><strong>Prinsip Perhitungan:</strong></p>
      <ul>
        <li>Tentukan terlebih dahulu peluang teoretis munculnya kejadian $A$ dalam <strong>satu kali percobaan</strong>, yaitu $P(A) = \\frac{n(A)}{n(S)}$.</li>
        <li>Kalikan nilai peluang tersebut dengan banyak pengulangan percobaan $N$.</li>
        <li>Satuan frekuensi harapan adalah banyaknya kemunculan (kali/buah/orang), bukan pecahan antara 0 dan 1.</li>
      </ul>
    `,
    rumus: "F_h(A) = P(A) \\times N = \\frac{n(A)}{n(S)} \\times N",
    contohSoal: `Dua buah dadu bermata enam dilempar undi secara bersamaan sebanyak $180$ kali. Tentukan frekuensi harapan munculnya kedua mata dadu yang berjumlah $9$ atau berjumlah $10$.`,
    pembahasan: `
      <p><strong>Langkah 1: Hitung Peluang dalam Satu Kali Lemparan $P(A)$</strong><br>
      Banyak ruang sampel dua dadu: $n(S) = 6^2 = 36$.<br>
      Daftarkan pasangan mata dadu berjumlah 9 atau 10 (saling lepas):
      <ul>
        <li>Jumlah 9: $(3, 6), (4, 5), (5, 4), (6, 3) \\longrightarrow 4$ anggota.</li>
        <li>Jumlah 10: $(4, 6), (5, 5), (6, 4) \\longrightarrow 3$ anggota.</li>
      </ul>
      Total titik sampel kejadian: $n(A) = 4 + 3 = 7$.<br>
      Peluang kejadian $A$:
      $$P(A) = \\frac{7}{36}$$</p>

      <p><strong>Langkah 2: Hitung Frekuensi Harapan untuk $N = 180$ Kali Percobaan</strong>
      $$F_h(A) = P(A) \\times N = \\frac{7}{36} \\times 180 = 7 \\times 5 = 35 \\text{ kali.}$$</p>
    `,
    catatan: "Apabila frekuensi harapan dalam soal aplikasi populasi menghasilkan angka tidak bulat (pada konteks tertentu), periksa kembali pembulatan soal; pada soal ujian standar sekolah biasanya $N$ dirancang habis dibagi oleh $n(S)$."
  },
  {
    id: 14,
    category: "peluang",
    categoryName: "III. Teori Peluang",
    title: "Konsep Peluang Komplemen Suatu Kejadian",
    kisi: "konsep peluang komplemen.",
    materi: `
      <p>Jika $A$ adalah suatu kejadian dalam ruang sampel $S$, maka <strong>komplemen kejadian $A$</strong> (dilambangkan $A'$ atau $A^c$) adalah kejadian tidak terjadinya $A$ (himpunan seluruh titik sampel dalam $S$ yang bukan anggota $A$).</p>
      <p><strong>Hubungan Komplemen:</strong></p>
      <ul>
        <li>Karena $A \\cup A^c = S$ dan $A \\cap A^c = \\emptyset$, maka jumlah peluang keduanya selalu sama dengan 1:
        $$P(A) + P(A^c) = 1 \\iff P(A^c) = 1 - P(A)$$</li>
        <li><strong>Strategi Efektif Ujian:</strong> Apabila soal menanyakan peluang dengan kata kunci <strong>"paling sedikit satu"</strong>, <strong>"sekurang-kurangnya satu"</strong>, atau <strong>"tidak semua"</strong>, jauh lebih cepat menghitung komplemennya terlebih dahulu (yaitu kejadian "tidak ada sama sekali / semuanya gagal"), lalu mengurangkannya dari $1$:
        $$P(\\text{paling sedikit 1}) = 1 - P(\\text{tidak ada sama sekali})$$</li>
      </ul>
    `,
    rumus: "P(A^c) = 1 - P(A), \\qquad P(\\text{minimal } 1) = 1 - P(\\text{nol})",
    contohSoal: `Dalam sebuah kotak terdapat $8$ lampu pijar yang terdiri dari $5$ lampu dalam kondisi baik dan $3$ lampu rusak. Jika diambil $2$ lampu sekaligus secara acak, tentukan peluang terambilnya paling sedikit $1$ lampu dalam kondisi baik.`,
    pembahasan: `
      <p><strong>Langkah 1: Tetapkan Kejadian $A$ dan Komplemennya $A^c$</strong><br>
      $A$ = terambil paling sedikit $1$ lampu baik (bisa $1$ baik $1$ rusak, atau $2$ baik).<br>
      Komplemennya, $A^c$ = terambil <strong>kedua lampu rusak</strong> (tidak ada lampu baik sama sekali).</p>

      <p><strong>Langkah 2: Hitung Peluang Komplemen $P(A^c)$</strong><br>
      Banyak ruang sampel memilih $2$ dari $8$ lampu:
      $$n(S) = C(8, 2) = \\frac{8 \\times 7}{2} = 28$$
      Banyak cara memilih $2$ lampu rusak dari $3$ lampu rusak:
      $$n(A^c) = C(3, 2) = 3$$
      Sehingga:
      $$P(A^c) = \\frac{3}{28}$$</p>

      <p><strong>Langkah 3: Hitung $P(A) = 1 - P(A^c)$</strong>
      $$P(A) = 1 - \\frac{3}{28} = \\frac{28 - 3}{28} = \\frac{25}{28}.$$</p>
    `,
    catatan: "Menggunakan prinsip komplemen menghindarkan kita dari mencacah banyak kasus penjumlahan satu per satu dan meminimalkan risiko salah hitung."
  },
  {
    id: 15,
    category: "peluang",
    categoryName: "III. Teori Peluang",
    title: "Peluang Kejadian Saling Lepas, Tidak Saling Lepas, Saling Bebas, dan Bersyarat",
    kisi: "menentukan peluang kejadian saling lepas, tidak saling lepas, bebas dan bersyarat",
    materi: `
      <p>Empat kaidah inti dalam perhitungan peluang kejadian majemuk adalah sebagai berikut:</p>
      <ol>
        <li><strong>Kejadian Saling Lepas ($A \\cap B = \\emptyset$):</strong>
        $$P(A \\cup B) = P(A) + P(B)$$</li>
        <li><strong>Kejadian Tidak Saling Lepas ($A \\cap B \\neq \\emptyset$):</strong>
        $$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$</li>
        <li><strong>Kejadian Saling Bebas (Independen):</strong> Kejadian $A$ tidak mengubah peluang $B$ (contoh: pengambilan <strong>dengan pengembalian</strong> atau dua percobaan terpisah):
        $$P(A \\cap B) = P(A) \\cdot P(B)$$</li>
        <li><strong>Kejadian Bersyarat (Dependen):</strong> Peluang terjadinya $B$ <em>dengan syarat kejadian $A$ telah terjadi terlebih dahulu</em> (contoh: pengambilan <strong>tanpa pengembalian</strong>):
        $$P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)} \\iff P(A \\cap B) = P(A) \\cdot P(B \\mid A)$$</li>
      </ol>
    `,
    rumus: "P(A \\cup B) = P(A) + P(B) - P(A \\cap B), \\qquad P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)}",
    contohSoal: `Sebuah kotak berisi $5$ bola merah dan $3$ bola putih. Diambil $2$ bola satu per satu secara acak. Tentukan peluang terambilnya bola pertama merah ($M_1$) dan bola kedua putih ($P_2$) apabila:<br>(a) Pengambilan pertama <strong>dikembalikan</strong> sebelum pengambilan kedua (Saling Bebas).<br>(b) Pengambilan pertama <strong>tidak dikembalikan</strong> (Bersyarat).<br>(c) Pada kasus terpisah: satu kartu diambil acak dari $52$ kartu bridge. Hitung peluang terambil kartu As atau kartu Sekop (Tidak Saling Lepas).`,
    pembahasan: `
      <p><strong>Penyelesaian (a) — Saling Bebas (Dengan Pengembalian):</strong><br>
      Total bola mula-mula $= 5 + 3 = 8$.<br>
      $P(M_1) = \\frac{5}{8}$. Karena bola dikembalikan, kondisi kotak tetap $8$ bola saat pengambilan kedua: $P(P_2) = \\frac{3}{8}$.
      $$P(M_1 \\cap P_2) = P(M_1) \\cdot P(P_2) = \\frac{5}{8} \\times \\frac{3}{8} = \\frac{15}{64}$$</p>

      <p><strong>Penyelesaian (b) — Bersyarat (Tanpa Pengembalian):</strong><br>
      $P(M_1) = \\frac{5}{8}$. Karena bola merah tidak dikembalikan, sisa bola di kotak tinggal $4$ merah dan $3$ putih (total $7$ bola).<br>
      Peluang bersyarat muncul putih kedua setelah merah pertama terambil adalah $P(P_2 \\mid M_1) = \\frac{3}{7}$.
      $$P(M_1 \\cap P_2) = P(M_1) \\cdot P(P_2 \\mid M_1) = \\frac{5}{8} \\times \\frac{3}{7} = \\frac{15}{56}$$</p>

      <p><strong>Penyelesaian (c) — Tidak Saling Lepas:</strong><br>
      Kartu As ada $4$ ($P(\\text{As}) = \\frac{4}{52}$), kartu Sekop ada $13$ ($P(\\text{Sekop}) = \\frac{13}{52}$), dan irisannya adalah kartu As Sekop sebanyak $1$ ($P(\\text{As} \\cap \\text{Sekop}) = \\frac{1}{52}$).
      $$P(\\text{As} \\cup \\text{Sekop}) = \\frac{4}{52} + \\frac{13}{52} - \\frac{1}{52} = \\frac{16}{52} = \\frac{4}{13}.$$</p>
    `,
    catatan: "Cermati kalimat pada soal pengambilan berurutan: frasa 'dengan pengembalian' menunjukkan kejadian saling bebas (penyebut tetap sama), sedangkan frasa 'tanpa pengembalian' menunjukkan kejadian bersyarat (penyebut berkurang 1 setiap tahap)."
  }
];

// ===================================================================
// DATASET 15 SOAL LATIHAN KUIS INTERAKTIF (PILIHAN GANDA A-E)
// ===================================================================
const QUIZ_QUESTIONS = [
  {
    id: 1,
    kisiId: 1,
    category: "pencacahan",
    question: "Dari angka-angka $0, 1, 2, 3, 4, 5$ akan disusun bilangan ribuan (terdiri dari 4 angka) yang bernilai lebih dari $3000$ dan tidak ada angka yang berulang. Banyak bilangan yang dapat dibentuk adalah...",
    options: [
      "90",
      "120",
      "180",
      "240",
      "360"
    ],
    answer: 2, // C: 180
    hint: "Angka ribuan harus lebih dari atau sama dengan 3 agar bilangan lebih dari 3000 (yaitu 3, 4, atau 5). Karena angka tidak boleh berulang, angka terkecil yang dimulai dengan 3 adalah 3012 (> 3000).",
    explanation: "Tersedia 6 angka: {0, 1, 2, 3, 4, 5}. Posisi ribuan (> 3000): hanya boleh {3, 4, 5} → 3 pilihan. Posisi ratusan: sisa $6 - 1 = 5$ pilihan (0 boleh di ratusan). Posisi puluhan: 4 pilihan. Posisi satuan: 3 pilihan. Total = $3 \\times 5 \\times 4 \\times 3 = 180$ bilangan."
  },
  {
    id: 2,
    kisiId: 2,
    category: "pencacahan",
    question: "Untuk melakukan perjalanan dari Kota X ke Kota Z, tersedia 3 rute langsung menggunakan bus, 2 rute langsung menggunakan kereta api, atau rute transit melalui Kota Y dengan 2 pilihan jalur dari X ke Y yang dilanjutkan 3 pilihan jalur dari Y ke Z. Banyak seluruh pilihan perjalanan dari Kota X ke Kota Z adalah...",
    options: [
      "8",
      "11",
      "12",
      "18",
      "36"
    ],
    answer: 1, // B: 11
    hint: "Hitung terlebih dahulu banyak rute transit via Kota Y menggunakan aturan perkalian, lalu jumlahkan dengan seluruh rute langsung menggunakan aturan penjumlahan.",
    explanation: "Jalur bus langsung = 3 cara. Jalur kereta langsung = 2 cara. Jalur transit X → Y → Z = $2 \\times 3 = 6$ cara. Karena ketiga jenis perjalanan saling lepas (memilih salah satu alternatif), total cara = $3 + 2 + 6 = 11$ pilihan."
  },
  {
    id: 3,
    kisiId: 3,
    category: "pencacahan",
    question: "Jika $n$ adalah bilangan asli yang memenuhi persamaan $\\frac{(n + 1)!}{(n - 1)!} = 42$, maka nilai dari $n!$ adalah...",
    options: [
      "24",
      "120",
      "720",
      "5040",
      "40320"
    ],
    answer: 2, // C: 720
    hint: "Sederhanakan $\\frac{(n+1)!}{(n-1)!} = (n+1)n = 42$ untuk menemukan $n$, kemudian jangan lupa soal meminta nilai $n!$, bukan nilai $n$.",
    explanation: "$\\frac{(n+1)n(n-1)!}{(n-1)!} = n(n+1) = 42$. Dua bilangan berurutan yang hasil kalinya 42 adalah $6 \\times 7$, sehingga $n = 6$. Oleh karena itu, $n! = 6! = 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 720$."
  },
  {
    id: 4,
    kisiId: 4,
    category: "pencacahan",
    question: "Nilai bilangan bulat positif $n$ ($n \\ge 2$) yang memenuhi persamaan $P(n, 2) + C(n, 2) = 45$ adalah...",
    options: [
      "4",
      "5",
      "6",
      "7",
      "8"
    ],
    answer: 2, // C: 6
    hint: "Substitusikan $P(n, 2) = n(n-1)$ dan $C(n, 2) = \\frac{n(n-1)}{2}$ ke dalam persamaan.",
    explanation: "$n(n-1) + \\frac{1}{2}n(n-1) = 45 \\implies \\frac{3}{2}n(n-1) = 45 \\implies n(n-1) = 30$. Karena $6 \\times 5 = 30$, maka $n = 6$. (Uji: $P(6,2) + C(6,2) = 30 + 15 = 45$)."
  },
  {
    id: 5,
    kisiId: 5,
    category: "pencacahan",
    question: "Tujuh orang anggota panitia, termasuk Ketua dan Wakil Ketua, akan mengadakan rapat dengan posisi duduk melingkar mengelilingi sebuah meja bundar. Jika Ketua dan Wakil Ketua harus selalu duduk berdampingan, banyak susunan tempat duduk yang mungkin adalah...",
    options: [
      "120",
      "240",
      "480",
      "720",
      "1440"
    ],
    answer: 1, // B: 240
    hint: "Ikat Ketua dan Wakil Ketua menjadi 1 unit, sehingga terdapat $(7 - 2) + 1 = 6$ unit yang duduk melingkar. Terapkan permutasi siklis $(6-1)!$, lalu kalikan $2!$ untuk pertukaran posisi keduanya.",
    explanation: "Ketua dan Wakil Ketua diikat menjadi 1 unit, sehingga tersisa $5 + 1 = 6$ unit melingkar. Susunan melingkar = $(6 - 1)! = 5! = 120$. Pertukaran tempat antara Ketua dan Wakil Ketua = $2! = 2$. Total susunan = $120 \\times 2 = 240$."
  },
  {
    id: 6,
    kisiId: 6,
    category: "pencacahan",
    question: "Pada sebuah bidang datar terdapat $10$ buah titik dengan tidak ada tiga titik pun yang segaris (non-kolinear). Banyak segitiga berbeda yang dapat dibentuk dengan menghubungkan titik-titik tersebut adalah...",
    options: [
      "45",
      "90",
      "120",
      "240",
      "720"
    ],
    answer: 2, // C: 120
    hint: "Sebuah segitiga dibentuk dari 3 titik sudut tanpa memperhatikan urutan pemilihan titiknya.",
    explanation: "Banyak segitiga dari 10 titik non-kolinear adalah $C(10, 3) = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = 10 \\times 3 \\times 4 = 120$ segitiga."
  },
  {
    id: 7,
    kisiId: 7,
    category: "pencacahan",
    question: "Suatu sekolah menyeleksi $5$ siswa putra dan $5$ siswa putri untuk membentuk tim perwakilan debat beranggotakan $4$ orang. Jika tim tersebut disyaratkan harus terdiri atas paling sedikit $3$ siswa putri, maka banyak cara pembentukan tim perwakilan yang mungkin adalah...",
    options: [
      "25",
      "50",
      "55",
      "105",
      "210"
    ],
    answer: 2, // C: 55
    hint: "Paling sedikit 3 putri pada tim beranggotakan 4 orang berarti terdiri atas dua kemungkinan: (3 putri & 1 putra) atau (4 putri & 0 putra).",
    explanation: "Kasus 1 (3 putri, 1 putra) = $C(5, 3) \\times C(5, 1) = 10 \\times 5 = 50$. Kasus 2 (4 putri, 0 putra) = $C(5, 4) \\times C(5, 0) = 5 \\times 1 = 5$. Total cara pembentukan tim = $50 + 5 = 55$."
  },
  {
    id: 8,
    kisiId: 8,
    category: "kejadian",
    question: "Dua buah uang logam (sisi Angka dan Gambar) dan sebuah dadu bermata enam dilambungkan bersama-sama satu kali. Banyak anggota ruang sampel percobaan tersebut adalah...",
    options: [
      "12",
      "18",
      "24",
      "36",
      "48"
    ],
    answer: 2, // C: 24
    hint: "Kalikan banyak anggota ruang sampel 2 uang logam ($2^2$) dengan banyak anggota ruang sampel 1 dadu ($6^1$).",
    explanation: "Banyak titik sampel 2 uang logam = $2^2 = 4$. Banyak titik sampel 1 dadu = $6$. Maka banyak anggota ruang sampel gabungan adalah $n(S) = 4 \\times 6 = 24$."
  },
  {
    id: 9,
    kisiId: 9,
    category: "kejadian",
    question: "Tiga buah uang logam dilempar undi secara bersamaan satu kali (dengan $A$ menyatakan sisi Angka dan $G$ menyatakan sisi Gambar). Banyak anggota kejadian munculnya paling sedikit dua sisi Angka adalah...",
    options: [
      "1",
      "3",
      "4",
      "6",
      "7"
    ],
    answer: 2, // C: 4
    hint: "Paling sedikit dua sisi Angka berarti muncul tepat 2 Angka atau tepat 3 Angka.",
    explanation: "Ruang sampel 3 uang logam terdiri dari 8 anggota. Kejadian muncul minimal 2 Angka adalah himpunan $K = \\{AAA, AAG, AGA, GAA\\}$, sehingga banyak anggotanya $n(K) = 4$."
  },
  {
    id: 10,
    kisiId: 10,
    category: "kejadian",
    question: "Dua buah dadu dilempar bersama satu kali. Misalkan $A$ adalah kejadian munculnya kedua mata dadu berjumlah $8$, dan $B$ adalah kejadian munculnya kedua mata dadu kembar (bernilai sama). Banyak anggota kejadian majemuk $(A \\cup B)$ adalah...",
    options: [
      "9",
      "10",
      "11",
      "12",
      "13"
    ],
    answer: 1, // B: 10
    hint: "Periksa apakah ada anggota irisan antara jumlah 8 dan dadu kembar (yaitu $(4,4)$). Jangan sampai terhitung dua kali!",
    explanation: "Anggota $A$ (jumlah 8) = $\\{(2,6), (3,5), (4,4), (5,3), (6,2)\\} \\implies n(A) = 5$. Anggota $B$ (kembar) = $\\{(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)\\} \\implies n(B) = 6$. Irisan $A \\cap B = \\{(4,4)\\} \\implies n(A \\cap B) = 1$ (tidak saling lepas). Maka $n(A \\cup B) = 5 + 6 - 1 = 10$."
  },
  {
    id: 11,
    kisiId: 11,
    category: "kejadian",
    question: "Sebuah uang logam (sisi Angka dan Gambar) dan sebuah dadu bermata enam dilempar bersama satu kali. Banyak anggota kejadian majemuk saling bebas munculnya sisi Gambar pada uang logam dan mata dadu faktor dari $6$ adalah...",
    options: [
      "2",
      "3",
      "4",
      "5",
      "6"
    ],
    answer: 2, // C: 4
    hint: "Faktor bulat positif dari 6 pada mata dadu adalah 1, 2, 3, dan 6.",
    explanation: "Kejadian sisi Gambar pada koin: $A_1 = \\{G\\} \\implies n(A_1) = 1$. Kejadian faktor dari 6 pada dadu: $B_2 = \\{1, 2, 3, 6\\} \\implies n(B_2) = 4$. Anggota kejadian majemuk saling bebasnya adalah $\\{(G,1), (G,2), (G,3), (G,6)\\}$, sehingga banyak anggotanya $n = 1 \\times 4 = 4$."
  },
  {
    id: 12,
    kisiId: 12,
    category: "peluang",
    question: "Dalam sebuah kotak terdapat $6$ kelereng hijau dan $4$ kelereng kuning. Jika diambil $2$ kelereng sekaligus secara acak, peluang terambilnya $1$ kelereng hijau dan $1$ kelereng kuning adalah...",
    options: [
      "1/3",
      "2/5",
      "7/15",
      "8/15",
      "3/5"
    ],
    answer: 3, // D: 8/15
    hint: "Hitung $n(S) = C(10, 2)$ dan $n(A) = C(6, 1) \\times C(4, 1)$.",
    explanation: "Total kelereng = $6 + 4 = 10$. Banyak ruang sampel $n(S) = C(10, 2) = \\frac{10 \\times 9}{2} = 45$. Banyak kejadian 1 hijau dan 1 kuning $n(A) = C(6, 1) \\times C(4, 1) = 6 \\times 4 = 24$. Jadi $P(A) = \\frac{24}{45} = \\frac{8}{15}$."
  },
  {
    id: 13,
    kisiId: 13,
    category: "peluang",
    question: "Tiga buah uang logam dilempar undi bersama-sama sebanyak $240$ kali. Frekuensi harapan munculnya dua sisi Gambar dan satu sisi Angka adalah...",
    options: [
      "30 kali",
      "60 kali",
      "90 kali",
      "120 kali",
      "150 kali"
    ],
    answer: 2, // C: 90 kali
    hint: "Tentukan peluang muncul 2 Gambar 1 Angka pada 1 kali pelemparan 3 uang logam ($n(S) = 8$), lalu kalikan dengan $240$.",
    explanation: "$n(S) = 2^3 = 8$. Kejadian 2 Gambar 1 Angka adalah $\\{GGA, GAG, AGG\\} \\implies n(A) = 3$. Peluang $P(A) = \\frac{3}{8}$. Frekuensi harapan = $\\frac{3}{8} \\times 240 = 3 \\times 30 = 90$ kali."
  },
  {
    id: 14,
    kisiId: 14,
    category: "peluang",
    question: "Tiga orang pemanah A, B, dan C memiliki peluang tepat mengenai sasaran berturut-turut sebesar $0{,}8$, $0{,}7$, dan $0{,}5$. Jika ketiganya memanah secara bersamaan, peluang paling sedikit satu di antara mereka mengenai sasaran adalah...",
    options: [
      "0,03",
      "0,28",
      "0,72",
      "0,97",
      "0,99"
    ],
    answer: 3, // D: 0,97
    hint: "Gunakan konsep peluang komplemen: $P(\\text{paling sedikit 1 tepat}) = 1 - P(\\text{ketiganya gagal/meleset})$.",
    explanation: "Peluang gagal masing-masing pemanah: $P(A^c) = 1 - 0{,}8 = 0{,}2$; $P(B^c) = 1 - 0{,}7 = 0{,}3$; $P(C^c) = 1 - 0{,}5 = 0{,}5$. Peluang ketiganya gagal bersamaan = $0{,}2 \\times 0{,}3 \\times 0{,}5 = 0{,}03$. Jadi peluang paling sedikit satu tepat mengenai sasaran = $1 - 0{,}03 = 0{,}97$."
  },
  {
    id: 15,
    kisiId: 15,
    category: "peluang",
    question: "Sebuah kotak berisi $6$ bola merah dan $4$ bola biru. Dari dalam kotak diambil dua bola satu per satu <strong>tanpa pengembalian</strong>. Peluang terambilnya bola pertama berwarna merah dan bola kedua berwarna biru adalah...",
    options: [
      "4/25",
      "6/25",
      "4/15",
      "8/15",
      "2/5"
    ],
    answer: 2, // C: 4/15
    hint: "Karena tanpa pengembalian (kejadian bersyarat), saat pengambilan kedua jumlah bola di dalam kotak sudah berkurang 1 menjadi 9 bola.",
    explanation: "Pengambilan pertama (10 bola): $P(M_1) = \\frac{6}{10}$. Setelah 1 bola merah diambil dan tidak dikembalikan, tersisa 5 bola merah dan 4 bola biru (total 9 bola). Peluang bersyarat $P(B_2 \\mid M_1) = \\frac{4}{9}$. Jadi $P(M_1 \\cap B_2) = \\frac{6}{10} \\times \\frac{4}{9} = \\frac{24}{90} = \\frac{4}{15}$."
  }
];
