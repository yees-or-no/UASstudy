/* Data soal UAS Pemrograman Dasar.
   Untuk menambah atau mengubah soal, edit file ini. Format satu soal pilihan ganda:
   Q(kunci_silang, teks_soal, [pilihan...], indeks_jawaban, pembahasan, { code, uml, fix, flag, note })
   indeks_jawaban dimulai dari 0 (0 = A). Untuk dua jawaban benar pakai larik, misalnya [1, 2].
   Tanda ‹ › di teks dipakai untuk menandai kode di tengah kalimat. */
(function () {
  'use strict';

  /* ---------- kode pada soal ---------- */
  var C = {};
  C.complex = String.raw`#include <iostream>
#include <string>
using namespace std;

class Complex {
    double re, im;
public:
    Complex() : re(1), im(1) {}
    Complex(double r, double i) : re(r), im(i) {}
    Complex operator+(Complex &);
    void out() { cout << "(" << re << "," << im << ")"; }
};

Complex Complex::operator+(Complex &a) {
    Complex c(this->re + a.re, this->im + a.im);
    return c;
}

int main() {
    Complex x(1, 2), y, z;
    z = x + y;
    z.out();
    return 0;
}`;
  C.copy = String.raw`#include <iostream>
#include <string>
using namespace std;

class Uno {
public:
    Uno() {
        cout << "X";
    }
};

Uno foo(Uno d) {
    Uno e = d;
    return e;
}

int main() {
    Uno u;
    foo(u);
    return 0;
}`;
  C.uno03 = String.raw`#include <iostream>
using namespace std;

class Uno {
public:
    void foo() { cout << "0"; }
    void bar() { cout << "1"; }
};

class Due : public Uno {
public:
    void foo() { cout << "2"; }
    void bar() { cout << "3"; }
};

int main() {
    Due d;
    // sisipkan kode di sini
    d.bar();
}`;
  C.x1 = String.raw`#include <iostream>
using namespace std;

class X1 {
public:
    virtual void foo() = 0;
};

class X2 : public X1 {
public:
    virtual void foo() { cout << "X2"; }
};

class X3 : public X1 {
public:
    virtual void foo() { cout << "X3"; }
};

int main() {
    X1 *a = new X2(), *b = new X3();
    b->foo();
    a->foo();
    return 0;
}`;
  C.class12 = String.raw`#include <iostream>
#include <string>
using namespace std;

class Class1 {
    char a;
protected:
    char b;
public:
    char c;
    Class1() { a = 'a'; b = 'b'; c = 'c'; }
};

class Class2 : public Class1 {
    char d;
public:
    void set() {
        c = 'e';
        d = 'd';
    }
};

int main() {
    Class2 a;
    a.set();
    cout << a.c << a.d;
    return 0;
}`;
  C.abc = String.raw`#include <iostream>
using namespace std;

int main() {
    char *abc;
    abc = new char[26];

    for (int i = 0; i < 26; i++)
        abc[i] = 'a' + i;

    cout << *(abc + 2);
    return 0;
}`;
  C.alpha = String.raw`#include <iostream>
using namespace std;

class Alpha {
public:
    char out() { return 'A'; }
};

class Beta : public Alpha {
public:
    virtual char out() { return 'B'; }
};

class Gamma : public Beta {
public:
    char out() { return 'G'; }
};

int main() {
    Alpha *a = new Alpha();
    Alpha *b = new Beta();
    Alpha *c = new Gamma();
    cout << (a->out()) << (b->out()) << (c->out());
    return 0;
}`;
  C.dowhile = String.raw`#include <iostream>
using namespace std;

int main() {
    int i = 8;
    do {
        i--;
        cout << i--;
    } while (i);
    return 0;
}`;
  C.half = String.raw`#include <iostream>
using namespace std;

class A {
    int a;
};

int main(void) {
    A a;
    a.a = 1/2;
    cout << a.a << endl;
    return 0;
}`;
  C.protX = String.raw`class X {
    private:   int x;
    protected: int y;
    public:    int z;
};

class Y : protected X {
};`;
  C.c123 = String.raw`#include <iostream>
using namespace std;

class Class1 {
    public:    int p;
    private:   int q;
    protected: int r;
};

class Class2 : private Class1 {};

class Class3 : public Class2 {};`;
  C.sup = String.raw`#include <iostream>
using namespace std;

class SuperClass {
public:
    virtual void out() { cout << "p"; }
};

class SubClass : public SuperClass {
public:
    virtual void out() { cout << "b"; }
};

int main() {
    SubClass sub;
    SuperClass *sup;
    sup = &sub;
    sup->out();
    sub.out();
    return 0;
}`;
  C.pi = String.raw`#include <iostream>
using namespace std;

int main() {
    const PI = 3.14;
    const PI2 = PI * PI;
    cout << PI2;

    return 0;
}`;
  C.str = String.raw`#include <string>

int main() {
    std::string s = "Here I am!";
    std::cout << s;

    return 0;
}`;
  C.proto = String.raw`int func(int x, double y, char u, string name)
{
    //function body
}`;

  /* ---------- pembahasan yang dipakai berulang ---------- */
  var W = {
    poly: `Polymorphism berarti satu antarmuka dapat berperilaku berbeda, sehingga data atau objek dapat diproses dengan berbagai cara. Pilihan tentang satu kelas memiliki banyak objek atau variabel memiliki banyak tipe bukan polymorphism, dan pilihan tentang kelas turunan menggambarkan inheritance.`,
    cinC: `Header stdio.h memuat printf dan scanf, fungsi input dan output standar bahasa C. Header iostream dipakai pada C++.`,
    cinCpp: `Pada C++, cin dan cout ada di header iostream. Header stdio.h dipakai pada bahasa C.`,
    comment: `Komentar blok dibuka dengan /* dan ditutup dengan */.`,
    x1: `X1 adalah kelas abstrak karena foo() virtual murni. b menunjuk objek X3 dan dipanggil lebih dulu, sehingga tercetak X3, lalu a menunjuk objek X2 sehingga tercetak X2. Hasilnya X3X2.`,
    uno03: `d adalah objek, bukan pointer, jadi memakai titik. d.Uno::foo() memanggil foo() milik Uno dan mencetak 0, lalu d.bar() memanggil bar() milik Due dan mencetak 3. Pilihan dengan -> salah karena d bukan pointer, dan d.Due::foo() akan mencetak 2.`,
    inherit: `Inheritance berarti objek dari satu kelas memperoleh properti objek dari kelas lain (kelas dasar).`,
    hdrfile: `Header file berisi spesifikasi: prototipe fungsi, konstanta, serta definisi variabel dan tipe data. Detail implementasi fungsi ditulis di file .cpp.`,
    funcdiff: `Kemampuan fungsi yang sama untuk melakukan tugas berbeda pada waktu berbeda adalah ciri polymorphism.`,
    dynvar: `Variabel yang dibuat saat program berjalan (misalnya dengan new) disebut variabel dinamik.`,
    c123: `Di Class2 (pewarisan private) semua anggota public dan protected Class1 menjadi private. Class3 tidak dapat mengakses anggota private Class2, jadi r tidak punya visibility apa pun di Class3, yaitu None of these.`,
    ptr0: `Benar. Satu-satunya bilangan yang boleh langsung diberikan ke pointer adalah 0 (null pointer). Pada C++ modern dipakai nullptr.`,
    complex: `y memakai konstruktor default (1,1), jadi z = x + y = (1+1, 2+1) = (2,3).`,
    two: `Encapsulation dan Abstraction saling melengkapi: enkapsulasi membungkus dan melindungi data, abstraksi menyembunyikan detail cara kerja dari pengguna.`,
    includeStr: `std::cout didefinisikan di iostream. Header string hanya menyediakan tipe string.`,
    protY: `Pada pewarisan protected, anggota public dan protected kelas dasar menjadi protected di kelas turunan. Variabel y (protected) tetap protected di Y.`,
    siswa: `Deklarasi class ditulis dengan kurung kurawal (bukan kurung biasa), anggota diberi tipe data dan dipisah titik koma, lalu penutup kurung kurawal diikuti titik koma. Jawaban adalah pilihan yang paling mendekati aturan itu.`,
    umlKecuali: `UML dipakai untuk memodelkan, memvisualisasikan, dan mendokumentasikan program aplikasi. UML tidak membuat program secara otomatis.`,
    ctorChar2: `Satu class boleh punya lebih dari satu constructor (overloading). Constructor tidak punya tipe kembalian, tidak harus diletakkan di akhir deklarasi, dan nama class boleh mengandung angka.`,
    umlSetter: `setName() dan setCity() mengubah data private sehingga disebut mutator (setter). Method yang hanya membaca data, seperti getName(), disebut accessor (getter).`,
    dynbind: `Dynamic binding: fungsi yang dipanggil ditentukan saat runtime berdasarkan objek yang sebenarnya, bukan tipe pointer.`,
    abc2: `abc + 2 menggeser pointer sejauh dua elemen, jadi *(abc + 2) sama dengan abc[2]. Isinya 'a' + 2 = 'c'.`,
    ctorName: `Benar. Nama constructor harus sama dengan nama class.`,
    alpha: `out() di Alpha tidak virtual, jadi virtual di Beta tidak berpengaruh pada pointer bertipe Alpha*. Ketiga pemanggilan memakai Alpha::out() dan mencetak AAA. Jika virtual dipasang di Alpha, hasilnya ABG.`,
    encap: `Encapsulation menggabungkan data dan fungsi dalam satu kesatuan objek.`,
    three: `Tiga konsep penting OOP adalah encapsulation, polymorphism, dan inheritance.`,
    abstr: `Abstraction menangani kompleksitas dengan menyembunyikan detail yang tidak perlu dari pengguna.`,
    copy: `Hanya Uno u; di main yang memanggil konstruktor Uno() dan mencetak X. Parameter d dan variabel e dibuat dengan copy constructor bawaan, yang tidak mencetak apa pun.`,
    dowhile: `Tiap putaran mengurangi i dua kali (i-- lalu cout << i--). Dicetak 7, 5, 3, 1, lalu i = 0 dan perulangan berhenti.`,
    structAge: `Variabel struct diakses dengan operator titik (p.age). Operator panah -> dipakai untuk pointer.`,
    class12: `Anggota class tanpa specifier bersifat private, jadi d private di Class2 dan a.d tidak bisa diakses dari main. Kompilasi gagal. Jika d dipindah ke bagian public, outputnya ed.`,
    opnot: `Operator yang tidak dapat di-overload: sizeof, ::, ., .*, dan ?:. Operator +, * dan == dapat di-overload.`,
    frienduse: `Friend function dapat mengakses anggota private dan protected kelas tanpa menjadi anggota kelas itu.`,
    friendTrue: `Friend function punya akses ke anggota private dan protected. Ia bukan anggota kelas, boleh didefinisikan di luar kelas, dan bisa dipakai untuk operator overloading.`,
    structDef: `Struct adalah tipe data yang mengelompokkan beberapa tipe data menjadi satu unit.`,
    structAccess: `Akses bawaan struct adalah public, sedangkan akses bawaan class adalah private.`,
    opover: `Operator overloading membuat operator dasar dapat dipakai pada tipe buatan sendiri seperti class.`,
    empl: `Tulis nama array, indeks, titik, lalu nama anggota: employees[3].salary. Indeks 3 sebenarnya elemen keempat karena indeks mulai dari 0, tetapi soal memakai [3].`,
    hide: `Fungsi di kelas turunan yang bernama sama menyembunyikan fungsi kelas dasar. Fungsi dasar tetap bisa dipanggil dengan Dasar::fungsi(). C++ tidak punya kata kunci super.`,
    stat: `Anggota static hanya punya satu salinan yang dipakai bersama oleh semua objek kelas itu.`,
    deref: `Operator * pada pointer mengakses nilai di alamat yang ditunjuk. Karena hasilnya bisa ditugaskan (*p = 20), pilihan tentang mengubah nilai juga benar sebagian, tetapi definisi dasarnya adalah mengakses nilai.`,
    sup: `out() virtual, sehingga sup->out() memakai out() milik SubClass (dynamic binding), begitu juga sub.out(). Tercetak bb.`,
    ctorInherit: `Konstruktor kelas dasar dipanggil lebih dulu, baru konstruktor kelas turunan. Destruktor dipanggil dengan urutan sebaliknya.`,
    pi: `const PI = 3.14; tidak menyebut tipe data. C++ tidak mengizinkan deklarasi tanpa tipe, sehingga kompilasi gagal. Perbaikan: const double PI = 3.14;`,
    privSpec: `Anggota private hanya dapat diakses dari dalam kelas itu sendiri (atau friend). Inilah inti enkapsulasi dan information hiding.`,
    structModern: `Di C++ modern, struct biasa dipakai sebagai penampung data sederhana (agregat) dengan anggota public.`,
    refParam: `Benar. Reference parameter adalah nama lain dari variabel aktual, sehingga perubahannya ikut mengubah variabel aktual.`,
    formalActual: `Salah. Yang harus cocok adalah jumlah, urutan, dan tipe parameter, bukan namanya.`,
    retInt: `Salah. Tipe kembalian bisa int, double, char, string, bool, dan lain-lain.`,
    retOne: `Benar. Value-returning function mengembalikan satu nilai lewat return.`,
    parenEmpty: `Benar. Daftar parameter yang kosong tetap ditulis dengan tanda kurung, misalnya int main().`,
    nested: `Salah. Fungsi tidak boleh didefinisikan di dalam fungsi lain.`,
    proto: `Prototipe wajib memuat tipe kembalian dan tipe tiap parameter. Nama parameter boleh dihilangkan.`,
    structOps: `Menurut buku teks yang lazim dipakai, operasi bawaan pada struct hanya assignment dan member selection. Operator lain seperti == harus di-overload.`,
    predef: `Benar. Untuk memakai fungsi bawaan cukup tahu nama fungsi, parameternya, dan cara memakainya, tanpa perlu tahu implementasinya.`,
    structClass: `Struct dipakai untuk tipe data sederhana, sedangkan class lebih sering dipakai untuk program berorientasi objek. Pilihan lain keliru: struct juga boleh punya fungsi anggota, dan struct tidak lebih aman daripada class.`,
    structClass2: `Pilihan pertama adalah yang paling sesuai dengan konteks materi kuliah (struct sebagai penampung data, class dengan fungsi). Secara teknis struct C++ juga boleh punya fungsi anggota, jadi kunci ini perlu dikonfirmasi.`,
    half: `Class A tanpa specifier bersifat private, jadi anggota a tidak bisa diakses dari main dan kompilasi error. Seandainya a public, 1/2 bernilai 0 karena pembagian bilangan bulat.`
  };
  var AMBIGU = `Kunci perlu dikonfirmasi ke dosen.`;
  var TF = ['Benar', 'Salah'];
  var ABCD = ['Inheritance', 'Polymorphism', 'Encapsulation', 'Abstraction'];
  var HALF_NOTE = `Class A tidak memberi specifier, jadi anggota a bersifat private dan a.a = 1/2 di main tidak diizinkan. Bila soal dimaksudkan hanya menguji pembagian bilangan bulat, jawabannya 0. ` + AMBIGU;

  var Q = function (k, q, o, a, w, x) { return Object.assign({ k: k, q: q, o: o, a: a, w: w }, x || {}); };

  /* ---------- paket ---------- */
  var P2021 = {
    id: '2021', short: 'UAS 20/21', year: '2020/2021', type: 'essay', count: '4 soal essay',
    title: 'UAS Ganjil 2020/2021',
    sub: 'Program Studi S1 Teknologi Informasi, Pemrograman Dasar (TKIE161103), 3 SKS. Buku tertutup, 120 menit.',
    notes: [
      `Soal essay dengan total 100 poin. Learning outcome: menggunakan berbagai tipe data dan struktur data dasar (LO3), serta menerapkan pemrograman modular dan memilih strategi pemrograman yang baik, efektif, dan efisien (LO4).`,
      `Jawaban di bawah adalah contoh jawaban, bukan kunci resmi.`
    ],
    items: [
      { pts: 20, q: `Mengapa fungsi rekursif untuk menghitung bilangan faktorial boros dalam penggunaan memori? Jelaskan dengan singkat.`,
        ans: `<p>Setiap pemanggilan rekursif membuat <i>frame</i> baru di stack yang berisi parameter, variabel lokal, dan alamat kembali. Frame itu baru dilepas setelah kasus dasar tercapai dan hasil dikembalikan satu per satu.</p><p>Faktorial n memakai n frame sekaligus, jadi kebutuhan memorinya sebanding dengan n. Versi perulangan hanya butuh satu variabel hasil.</p>`,
        codes: [{ t: 'faktorial.cpp', c: String.raw`#include <iostream>
using namespace std;

long long faktorialRekursif(int n) {
    if (n <= 1) return 1;                 // kasus dasar
    return n * faktorialRekursif(n - 1);  // n frame menumpuk di stack
}

long long faktorialIteratif(int n) {
    long long hasil = 1;                  // satu variabel saja
    for (int i = 2; i <= n; i++) hasil *= i;
    return hasil;
}

int main() {
    cout << faktorialRekursif(5) << " " << faktorialIteratif(5) << endl;
    return 0;
}`, o: `120 120` }] },
      { pts: 40, q: `Buatlah/tuliskan fungsi perkalian dan penjumlahan dua matriks dengan elemen-elemen bilangan integer, lengkap dengan pengecekan syarat kompatibilitas operasi matriks.`,
        ans: `<ul><li>Penjumlahan A + B: ukuran kedua matriks harus sama persis (baris A = baris B dan kolom A = kolom B). Hasilnya berukuran sama.</li><li>Perkalian A × B: jumlah kolom A harus sama dengan jumlah baris B. Hasilnya berukuran baris A × kolom B.</li></ul><p>Kedua fungsi di bawah mengembalikan <code>false</code> bila syarat tidak terpenuhi.</p>`,
        codes: [{ t: 'matriks.cpp', c: String.raw`#include <iostream>
using namespace std;

const int MAKS = 10;

bool tambah(int a[][MAKS], int ba, int ka, int b[][MAKS], int bb, int kb, int c[][MAKS]) {
    if (ba != bb || ka != kb) return false;   // ukuran harus sama
    for (int i = 0; i < ba; i++)
        for (int j = 0; j < ka; j++)
            c[i][j] = a[i][j] + b[i][j];
    return true;
}

bool kali(int a[][MAKS], int ba, int ka, int b[][MAKS], int bb, int kb, int c[][MAKS]) {
    if (ka != bb) return false;               // kolom A harus sama dengan baris B
    for (int i = 0; i < ba; i++)
        for (int j = 0; j < kb; j++) {
            c[i][j] = 0;
            for (int k = 0; k < ka; k++)
                c[i][j] += a[i][k] * b[k][j];
        }
    return true;
}

void cetak(int m[][MAKS], int baris, int kolom) {
    for (int i = 0; i < baris; i++) {
        for (int j = 0; j < kolom; j++) cout << m[i][j] << " ";
        cout << endl;
    }
}

int main() {
    int A[MAKS][MAKS] = {{1, 2, 3}, {4, 5, 6}};        // 2 x 3
    int B[MAKS][MAKS] = {{7, 8}, {9, 10}, {11, 12}};   // 3 x 2
    int C[MAKS][MAKS];

    if (kali(A, 2, 3, B, 3, 2, C)) {
        cout << "A x B =" << endl;
        cetak(C, 2, 2);
    }
    if (tambah(A, 2, 3, A, 2, 3, C)) {
        cout << "A + A =" << endl;
        cetak(C, 2, 3);
    }
    if (!tambah(A, 2, 3, B, 3, 2, C))
        cout << "A + B: ukuran berbeda, tidak bisa dijumlahkan" << endl;
    return 0;
}`, o: `A x B =\n58 64\n139 154\nA + A =\n2 4 6\n8 10 12\nA + B: ukuran berbeda, tidak bisa dijumlahkan` }] },
      { pts: 20, q: `Pilihlah salah satu metode/algoritma sorting, jelaskan dengan singkat kelebihan dan kekurangan metode yang Saudara pilih.`,
        ans: `<p><b>Bubble sort.</b> Bandingkan dua elemen bersebelahan, tukar bila urutannya salah, ulangi sampai tidak ada pertukaran.</p><ul><li><b>Kelebihan:</b> paling sederhana, mudah ditulis dan dipahami, tidak butuh memori tambahan.</li><li><b>Kekurangan:</b> banyak pertukaran dan lambat untuk data besar, kompleksitas O(n²).</li></ul>`,
        codes: [{ t: 'bubble.cpp', c: String.raw`#include <iostream>
using namespace std;

void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) {
                int t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
            }
}

int main() {
    int data[] = {5, 2, 9, 1, 7};
    bubbleSort(data, 5);
    for (int x : data) cout << x << " ";
    cout << endl;
    return 0;
}`, o: `1 2 5 7 9` }] },
      { pts: 20, q: `Jelaskan dengan singkat, apa yang Saudara ketahui tentang Struktur Data Statis dan Struktur Data Dinamis.`,
        ans: `<div class="tw"><table><tr><th></th><th>Statis</th><th>Dinamis</th></tr><tr><td>Ukuran</td><td>Tetap sejak kompilasi</td><td>Bertambah atau berkurang saat program berjalan</td></tr><tr><td>Contoh</td><td>Array biasa <code>int a[10]</code></td><td>Linked list, array hasil <code>new</code>, <code>vector</code></td></tr><tr><td>Kelebihan</td><td>Sederhana, akses elemen cepat</td><td>Hemat dan fleksibel, memori sesuai kebutuhan</td></tr><tr><td>Kekurangan</td><td>Boros bila kebesaran, tidak cukup bila kekecilan</td><td>Perlu pointer dan pengelolaan memori (<code>delete</code>)</td></tr></table></div>` }
    ]
  };

  var P2122 = {
    id: '2122', short: 'UAS 21/22', year: '2021/2022', type: 'mcq', count: '35 soal',
    title: 'UAS Ganjil 2021/2022',
    sub: 'Pemrograman Dasar, pilihan ganda.',
    notes: [
      `Scan paket ini berformat dua kolom dan banyak salah ketik pada kode. Kode di bawah sudah dirapikan mengikuti versi yang sama di paket 2024/2025 dan 2025/2026. Soal yang kodenya dirapikan diberi catatan.`
    ],
    items: [
      Q('siswa', `Dalam bahasa pemrograman C++, deklarasi sebuah class dengan nama "siswa" yang benar sintaksnya adalah: ‹class siswa( String nis; String nama; String alamat String usia; }›`,
        ['class siswa{ nis; nama; alamat; usia; }', 'class siswa{ String nis, String nama, String alamat, String usia; )', 'class siswa(){ String nis; String nama; String alamat; String usia; }'], null,
        `Tidak ada pilihan yang benar sintaksnya: pilihan pertama tanpa tipe data, pilihan kedua memakai koma dan kurung penutup ‹)›, pilihan ketiga memakai ‹()› dan tidak ada titik koma setelah ‹}›. Soal ini mirip nomor 18 yang kuncinya pilihan pertama.`,
        { flag: 'rusak', note: `Soal pada scan rusak dan tidak punya jawaban yang tepat, jadi tidak dihitung dalam skor.` }),
      Q('cinC', `Pada bahasa pemrograman C fungsi standar input dan output dapat diimpor dengan menggunakan header:`, ['stdio.h', 'iostream', 'stdlib.h', 'input.h'], 0, W.cinC),
      Q('poly', `Dalam OOP, istilah polymorphism memiliki pengertian:`, ['Konsep bahwa satu class memiliki banyak objek', 'Konsep bahwa variabel memiliki banyak tipe data', 'Konsep bahwa data dapat diproses dengan berbagai cara', 'Konsep bahwa suatu class dapat diturunkan (inheritance) menjadi banyak kelas turunan'], 2, W.poly),
      Q('comment', `Cara penulisan blok komentar pada kode program yang benar adalah:`, ['*/ komentar */', '** komentar **', '/* komentar */', '{komentar}'], 2, W.comment),
      Q('x1', `Output dari kode program berikut adalah:`, ['menampilkan: X3X3', 'menampilkan: X2X3', 'menampilkan: X3X2', 'menampilkan: X2X2'], 2, W.x1,
        { code: C.x1, fix: true }),
      Q('uno03', `Kode manakah yang harus dimasukkan ke program berikut agar menghasilkan output "03"?`, ['d.Uno::foo();', 'd->Uno::foo();', 'd.Due::foo();', 'd->Due::foo();'], 0, W.uno03,
        { code: C.uno03, fix: true, note: `Pada scan, pilihan ketiga tertulis "d Due::foo();". Di sini dibaca sebagai d.Due::foo(), sesuai paket lain.` }),
      Q('inherit', `Manakah dari konsep OOP berikut yang menunjukkan konsep bahwa suatu objek dari satu kelas memperoleh properti objek dari kelas lain dikenal sebagai`, ABCD, 0, W.inherit),
      Q('hdrfile', `Header file berisi informasi berikut kecuali:`, ['Prototipe fungsi', 'Definisi konstanta', 'Definisi variabel dan tipe data lainnya', 'detail implementasi fungsi'], 3, W.hdrfile),
      Q('funcdiff', `Kemampuan suatu fungsi untuk melakukan tugas yang berbeda pada waktu yang berbeda disebut sebagai`, ABCD, 1, W.funcdiff),
      Q('dynvar', `Variabel yang dibuat pada saat program dijalankan disebut:`, ['variabel dinamik', 'variabel runtime', 'variabel floating', 'variabel execution'], 0, W.dynvar),
      Q('c123', `Variabel r dalam kelas Class3 akan memiliki visibility:`, ['None of these', 'Private', 'Public', 'Protected'], 0, W.c123,
        { code: C.c123, fix: true, note: `Pada scan, deklarasinya ditulis seperti Java ("public int p;"). Di sini dirapikan ke sintaks C++.` }),
      Q('ptr0', `Satu-satunya angka yang dapat digunakan untuk menginisiasi secara langsung suatu variabel pointer adalah 0.`, TF, 0, W.ptr0),
      Q('complex', `Kode program berikut ketika dikompilasi dan dijalankan akan memberikan output:`, ['(2,2)', '(3,3)', '(3,2)', '(2,3)'], 3, W.complex,
        { code: C.complex, fix: true, note: `Pada scan, baris pemanggilan tertulis "z.cout();". Di sini dibaca z.out().` }),
      Q('two', `Dua konsep OOP berikut saling cocok satu dengan lainnya:`, ['Inheritance and Encapsulation', 'Encapsulation and Polymorphism', 'Encapsulation and Abstraction', 'Abstraction and Polymorphism'], 2, W.two),
      Q('poly', `Dalam OOP, istilah polymorphism memiliki pengertian:`, ['Konsep bahwa satu class memiliki banyak objek', 'Konsep bahwa variabel memiliki banyak tipe data', 'Konsep bahwa data dapat diproses dengan berbagai cara', 'Konsep bahwa suatu class dapat diturunkan (inheritance) menjadi banyak kelas turunan'], 2, W.poly),
      Q('includeStr', `Statement include mana yang harus ditambahkan agar kode program berikut tidak menimbulkan error?`, ['#include <stdio.h>', '#include <string.h>', '#include <iostream>', '#include <stdstring.h>'], 2, W.includeStr,
        { code: C.str }),
      Q('protY', `Kode program berikut adalah contoh inheritance antara kelas X dan Y dengan mode protected. Variabel y di dalam class Y akan memiliki visibility:`, ['Public', 'Private', 'Protected', 'Random'], 2, W.protY,
        { code: C.protX, fix: true, note: `Pada scan, anggota public tertulis "int x" untuk kedua kalinya. Di sini dibaca int z.` }),
      Q('siswa', `Dalam bahasa pemrograman C++, deklarasi sebuah class dengan nama "siswa" yang benar sintaksnya adalah:`, ['class siswa{ String nis; String nama; String alamat; String usia;}', 'class siswa{ nis; nama; alamat; usia;}', 'class siswa{ String nis, String nama, String alamat, String usia;}', 'class siswa(){ String nis; String nama; String alamat; String usia;}'], 0, W.siswa,
        { note: `Tidak ada pilihan yang diakhiri ‹};›, tetapi pilihan pertama adalah yang paling mendekati sintaks yang benar.` }),
      Q('umlKecuali', `Fungsi dari bahasa pemodelan UML antara lain sebagai berikut, KECUALI:`, ['Memodelkan program aplikasi', 'Memvisualisasikan program aplikasi', 'Mendokumentasikan program aplikasi', 'Mengotomatisasikan pembuatan program aplikasi sepenuhnya'], 3, W.umlKecuali),
      Q('ctorChar', `Berikut ini merupakan karakteristik dari constructor suatu class [PILIH DUA]:`, ['Nama tidak boleh menggunakan angka', 'Nama harus sama dengan nama class', 'Dalam satu constructor boleh lebih dari satu', 'Constructor bertipe data void'], [1, 2],
        `Nama constructor harus sama dengan nama class, dan satu class boleh punya lebih dari satu constructor (overloading). Constructor tidak punya tipe kembalian, dan nama class boleh mengandung angka.`, { multi: true }),
      Q('ptr0', `Satu-satunya angka yang dapat digunakan untuk menginisiasi secara langsung suatu variabel pointer adalah 0.`, TF, 0, W.ptr0),
      Q('dynbind', `Manakah dari konsep berikut yang berarti penentuan metode (fungsi) apa yang harus dipanggil dilakukan saat runtime?`, ['Dynamic allocation', 'Dynamic runtime', 'Dynamic binding', 'Dynamic compilation'], 2, W.dynbind),
      Q('abc2', `Output dari kode program berikut akan menampilkan …`, ['a', 'b', 'c', 'd'], 2, W.abc2, { code: C.abc }),
      Q('umlKecuali', `Fungsi dari bahasa pemodelan UML antara lain sebagai berikut, KECUALI:`, ['Memodelkan program aplikasi', 'Memvisualisasikan program aplikasi', 'Mendokumentasikan program aplikasi', 'Mengotomatisasikan pembuatan program aplikasi sepenuhnya'], 3, W.umlKecuali),
      Q('umlSetter', `Dalam model UML kelas Person berikut, method (function) setName() dan setCity() merupakan contoh dari: [PILIH DUA]`, ['Mutator function', 'Accessor function', 'Setter function', 'Getter function'], [0, 2], W.umlSetter, { multi: true, uml: true }),
      Q('ctorName', `Pada pemrograman berorientasi objek bahasa C++, nama constructor dalam sebuah class harus sama dengan nama class.`, TF, 0, W.ctorName),
      Q('half', `Output dari kode program berikut adalah …`, ['0', '0.5', '1', 'Kompilasi error'], 3, W.half,
        { code: C.half, flag: 'ambigu', note: HALF_NOTE }),
      Q('ctorName', `Pada pemrograman berorientasi objek bahasa C++, nama constructor dalam sebuah class harus sama dengan nama class.`, TF, 0, W.ctorName),
      Q('hdrfile', `Header file berisi informasi berikut ini kecuali:`, ['Prototipe fungsi', 'Definisi konstanta', 'Definisi variabel dan tipe datanya', 'Detail implementasi fungsi'], 3, W.hdrfile),
      Q('alpha', `Kode program berikut ketika dikompilasi dan dijalankan akan menampilkan:`, ['Menampilkan: AAA', 'Menampilkan: GGG', 'Menampilkan: ABG', 'Menampilkan: BBB'], 0, W.alpha,
        { code: C.alpha, fix: true, flag: 'rusak', note: `Kode pada scan rusak (misalnya "class Beta : public Beta" dan kelas Gamma tidak ada). Di sini dipakai versi dari paket 2024/2025 dan 2025/2026. Karena out() di Alpha tidak virtual, jawabannya AAA.` }),
      Q('encap', `Manakah dari konsep OOP berikut yang berarti menggabungkan data dan fungsi dalam satu kesatuan objek?`, ABCD, 2, W.encap),
      Q('three', `Tiga konsep penting pada pemrograman berorientasi objek adalah:`, ['Collection, polymorphism, inheritance', 'Modularity, encapsulation, inheritance', 'Encapsulation, polymorphism, inheritance', 'Collection, reusability, inheritance'], 2, W.three),
      Q('copy', `Output dari kode program berikut adalah:`, ['Menampilkan: X', 'Menampilkan: XX', 'Menampilkan: XXX', 'Kompilasi error'], 0, W.copy, { code: C.copy }),
      Q('abstr', `Konsep OOP yang tujuan utamanya untuk menangani kompleksitas dengan menyembunyikan detail yang tidak perlu dari klien/pengguna.`, ABCD, 3, W.abstr),
      Q('includeStr', `Statement include mana yang harus ditambahkan agar kode program berikut tidak menimbulkan error?`, ['#include <stdio.h>', '#include <string.h>', '#include <iostream>', '#include <stdstring.h>'], 2, W.includeStr, { code: C.str })
    ]
  };

  var P2425 = {
    id: '2425', short: 'UAS 24/25', year: '2024/2025', type: 'mcq', count: '45 soal',
    title: 'UAS Ganjil 2024/2025',
    sub: 'Pemrograman Dasar, pilihan ganda.',
    notes: [],
    items: [
      Q('complex', `Kode program berikut ketika dikompilasi dan dijalankan akan memberikan output:`, ['(2,2)', '(3,3)', '(3,2)', '(2,3)'], 3, W.complex, { code: C.complex }),
      Q('copy', `Output dari kode program berikut adalah…`, ['Menampilkan: X', 'Menampilkan: XX', 'Menampilkan: XXX', 'Kompilasi error'], 0, W.copy, { code: C.copy }),
      Q('uno03', `Kode manakah yang harus dimasukkan ke program berikut agar menghasilkan output "03"?`, ['d.Uno::foo();', 'd->Uno::foo();', 'd.Due::foo();', 'd->Uno::foo();'], 0, W.uno03,
        { code: C.uno03, note: `Pada soal asli, pilihan keempat sama dengan pilihan kedua (d->Uno::foo();).` }),
      Q('x1', `Output dari kode program berikut adalah…`, ['Menampilkan: X3X3', 'Menampilkan: X2X3', 'Menampilkan: X3X2', 'Menampilkan: X2X2'], 2, W.x1, { code: C.x1 }),
      Q('class12', `Apa yang terjadi jika kita coba mengompilasi dan menjalankan kode berikut:`, ['Menampilkan: cd', 'Menampilkan: bd', 'Kompilasi gagal', 'Menampilkan: ed'], 2, W.class12, { code: C.class12 }),
      Q('comment', `Cara penulisan blok komentar pada kode program yang benar adalah…`, ['*/ komentar */', '** komentar **', '/* komentar */', '{ komentar }'], 2, W.comment),
      Q('x1', `Output dari kode program berikut adalah…`, ['Menampilkan: X3X3', 'Menampilkan: X2X3', 'Menampilkan: X3X2', 'Menampilkan: X2X2'], 2, W.x1,
        { code: C.x1, note: `Pada soal asli, pilihan diberi label e sampai h. Di sini dirapikan menjadi A sampai D.` }),
      Q('protY', `Kode program berikut adalah contoh inheritance antara kelas X dan Y dengan mode protected. Variabel y di dalam kelas Y akan memiliki visibility…`, ['Public', 'Private', 'Protected', 'random'], 2, W.protY, { code: C.protX }),
      Q('poly', `Dalam OOP, istilah polymorphism memiliki pengertian:`, ['Konsep bahwa satu kelas memiliki banyak objek', 'Konsep bahwa variabel memiliki banyak tipe data', 'Konsep bahwa data dapat diproses dengan banyak cara', 'Konsep bahwa suatu kelas dapat diturunkan (inheritance) menjadi banyak kelas turunan'], 2, W.poly),
      Q('abc2', `Output dari kode program berikut akan menampilkan…`, ['d', 'c', 'a', 'b'], 1, W.abc2, { code: C.abc }),
      Q('alpha', `Luaran kode program berikut ketika dikompilasi dan dijalankan adalah…`, ['Menampilkan: AAA', 'Menampilkan: GGG', 'Menampilkan: BBB', 'Menampilkan: ABG'], 0, W.alpha, { code: C.alpha }),
      Q('dowhile', `Apa yang terjadi jika kita mencoba mengompilasi dan menjalankan kode program berikut:`, ['Akan menampilkan: 7531', 'Akan menampilkan: 76543210', 'Akan menampilkan: 6543210', 'Akan menampilkan: 6420'], 0, W.dowhile, { code: C.dowhile }),
      Q('two', `Dua konsep OOP berikut saling cocok satu dengan lainnya:`, ['Inheritance dan Encapsulation', 'Encapsulation dan Polymorphism', 'Encapsulation dan Abstraction', 'Polymorphism dan Abstraction'], 2, W.two),
      Q('ctorInherit', `Manakah pernyataan berikut yang benar tentang konstruktor dalam Inheritance?`, ['Konstruktor kelas turunan tidak perlu memanggil konstruktor kelas dasar', 'Konstruktor kelas turunan dipanggil sebelum konstruktor kelas dasar', 'Kelas turunan tidak dapat memiliki konstruktor sendiri', 'Konstruktor kelas dasar dipanggil sebelum kelas turunan'], 3, W.ctorInherit),
      Q('cinC', `Pada bahasa pemrograman C fungsi standar input dan output dapat diimpor dengan menggunakan header:`, ['stdio.h', 'iostream', 'stdlib.h', 'input.h'], 0, W.cinC),
      Q('funcdiff', `Kemampuan suatu fungsi untuk melakukan tugas yang berbeda pada waktu yang berbeda disebut sebagai…`, ['Inheritance', 'Polymorphism', 'Abstraction', 'Encapsulation'], 1, W.funcdiff),
      Q('structAge', `Manakah cara yang benar untuk mengakses anggota age dari sebuah variabel struct bernama p dengan tipe Person?`, ['p->age', 'p.age', 'p::age', 'p[age]'], 1, W.structAge),
      Q('half', `Output dari kode program berikut adalah…`, ['0', '0.5', '1', 'Kompilasi error'], 3, W.half, { code: C.half, flag: 'ambigu', note: HALF_NOTE }),
      Q('siswa', `Dalam bahasa pemrograman C++, deklarasi sebuah class dengan nama "siswa" yang benar sintaksnya adalah…`, ['class Siswa{ string nis; string nama; string alamat; string usia }', 'class Siswa{ string nama; alamat; string usia }', 'class Siswa{ string nis, string nama, string alamat, string usia }', 'class Siswa(){ string nis; string nama; string alamat; string usia }'], 0, W.siswa,
        { note: `Semua pilihan tidak memakai titik koma setelah ‹}›, tetapi pilihan pertama adalah yang paling mendekati sintaks yang benar.` }),
      Q('umlKecuali', `Fungsi dari bahasa pemodelan UML antara lain sebagai berikut, kecuali:`, ['Memodelkan program aplikasi', 'Memvisualisasikan program aplikasi', 'Mendokumentasikan program aplikasi', 'Mengotomatisasikan pembuatan program aplikasi sepenuhnya'], 3, W.umlKecuali),
      Q('encap', `Manakah dari konsep OOP berikut yang berarti menggabungkan data dan fungsi dalam satu kesatuan objek?`, ['Inheritance', 'Polymorphism', 'Encapsulation', 'Abstraction'], 2, W.encap),
      Q('opover', `Apa tujuan utama dari operator overloading dalam C++?`, ['Mengoptimalkan kecepatan kompilasi program', 'Mencegah terjadinya kesalahan eksekusi kode program saat runtime', 'Membuat operator bekerja dengan tipe data custom seperti kelas', 'Mengubah sintaks bahasa pemrograman C++'], 2, W.opover),
      Q('structDef', `Apakah definisi yang paling tepat dari tipe data struct dalam pemrograman C++?`, ['Tipe data untuk mengelompokkan berbagai tipe data menjadi satu unit', 'Tipe data yang digunakan untuk menyimpan hanya nilai tunggal', 'Sebuah kelas yang tidak memiliki anggota berupa fungsi', 'Struktur data untuk menyimpan daftar seperti tabel dengan variabel integer'], 0, W.structDef),
      Q('friendTrue', `Manakah pernyataan berikut yang benar tentang friend function dalam C++?`, ['Friend function harus didefinisikan di dalam kelas.', 'Friend function memiliki akses ke member private dan protected dari kelas.', 'Friend function hanya bisa dipanggil oleh objek dari kelas tersebut.', 'Friend function tidak bisa digunakan dengan operator overloading'], 1, W.friendTrue),
      Q('structClass', `Manakah pernyataan berikut yang benar mengenai penggunaan struct dan class di C++?`, ['Struct hanya dapat digunakan untuk menyimpan data, sedangkan class dapat memiliki fungsi anggota.', 'Struct hanya mendukung tipe data bawaan, sedangkan class dapat mendukung tipe data kustom.', 'Struct digunakan untuk tipe data sederhana, sedangkan class lebih sering digunakan untuk program berorientasi objek.', 'Struct lebih aman daripada class dalam hal enkapsulasi data.'], 2, W.structClass),
      Q('dynbind', `Manakah dari konsep berikut yang berarti penentuan metode (fungsi) apa yang harus dipanggil dilakukan saat runtime?`, ['dynamic allocation', 'dynamic runtime', 'dynamic binding', 'dynamic compilation'], 2, W.dynbind),
      Q('structAccess', `Apa perbedaan utama dalam hal aksesibilitas anggota secara default antara struct dan class di C++?`, ['Struct memiliki anggota private secara default, sedangkan class memiliki anggota public.', 'Struct memiliki anggota public secara default, sedangkan class memiliki anggota private.', 'Struct dan class memiliki anggota public secara default.', 'Struct dan class memiliki anggota private secara default.'], 1, W.structAccess),
      Q('three', `Tiga konsep penting pada pemrograman berorientasi objek adalah:`, ['Collection, Polymorphism, Inheritance.', 'Modularity, Encapsulation, Inheritance.', 'Encapsulation, Polymorphism, Inheritance.', 'Collection, Reuseability, Inheritance.'], 2, W.three),
      Q('class12', `Apa yang terjadi jika kita mencoba mengompilasi dan menjalankan kode berikut?`, ['Menampilkan: cd', 'Menampilkan: bd', 'Kompilasi gagal', 'Menampilkan: ed'], 2, W.class12, { code: C.class12 }),
      Q('hdrfile', `Header file berisi informasi berikut ini, kecuali:`, ['Prototipe fungsi', 'Definisi konstanta', 'Definisi variabel dan tipe datanya', 'Detil implementasi fungsi'], 3, W.hdrfile),
      Q('abstr', `Konsep OOP yang tujuan utamanya untuk menangani kompleksitas dengan menyembunyikan detail yang tidak perlu dari klien/pengguna.`, ['Inheritance', 'Polymorphism', 'Encapsulation', 'Abstraction'], 3, W.abstr),
      Q('empl', `Bagaimana cara mendeklarasikan sebuah array dari struct Employee dengan ukuran 5 dan mengakses elemen ke-3 untuk mengatur nilai anggota salary menjadi 50000?`, ['Employee employees[5]; employees.salary[3] = 50000;', 'Employee employees[5]; employees[3].salary = 50000;', 'Employee employees(5); employees.salary[3] = 50000;', 'Employee employees[5]; employees->salary[3] = 50000;'], 1, W.empl),
      Q('hide', `Jika sebuah fungsi anggota di kelas turunan memiliki nama yang sama dengan fungsi di kelas dasar, apa yang terjadi jika fungsi tersebut tidak menggunakan kata kunci override?`, ['Fungsi di kelas turunan akan sepenuhnya menggantikan fungsi di kelas dasar.', 'Akan terjadi kesalahan kompilasi.', 'Fungsi di kelas dasar akan tetap dapat diakses menggunakan super.', 'Fungsi di kelas turunan akan menyembunyikan fungsi di kelas dasar.'], 3, W.hide),
      Q('umlSetter', `Dalam model UML kelas Person berikut, method (function) setName() dan setCity() merupakan contoh dari:`, ['Constructor', 'Accessor methods', 'Mutator methods', 'Destructor'], 2, W.umlSetter,
        { uml: true, note: `Pada soal asli, pilihan berlabel a, a, b, c. Di sini dirapikan menjadi A sampai D.` }),
      Q('stat', `Definisi variabel static yang paling tepat adalah…`, ['Variabel yang tidak dapat diubah saat kompilasi maupun eksekusi program', 'Variabel yang tidak dapat diturunkan (inheritance)', 'Variabel yang tidak dapat dijadikan argumen suatu fungsi', 'Variabel yang bernilai sama untuk semua objek dari kelas yang sama'], 3, W.stat),
      Q('deref', `Apa yang dilakukan operator dereferensi (*) pada pointer C++?`, ['Menyalin nilai pointer ke variabel lain', 'Mengubah nilai memori yang ditunjuk oleh pointer', 'Mengakses nilai dari alamat memori yang ditunjuk oleh pointer', 'Menampilkan alamat memori yang ditunjuk oleh pointer'], 2, W.deref),
      Q('c123', `Variabel r dalam kelas Class3 akan memiliki visibility:`, ['None of these', 'Private', 'Public', 'Protected'], 0, W.c123, { code: C.c123 }),
      Q('opnot', `C++ memiliki konsep operator overloading. Manakah dari operator berikut yang tidak dapat di-overload di C++?`, ['sizeof', '+', '*', '=='], 0, W.opnot),
      Q('inherit', `Manakah dari konsep OOP berikut yang menunjukkan konsep bahwa suatu objek dari satu kelas memperoleh properti objek dari kelas lain dikenal sebagai`, ['Inheritance', 'Polymorphism', 'Encapsulation', 'Abstraction'], 0, W.inherit),
      Q('ctorChar', `Berikut ini yang merupakan karakteristik dari constructor suatu class adalah:`, ['Nama tidak boleh menggunakan angka', 'Constructor harus diletakkan di akhir deklarasi fungsi', 'Dalam satu kelas constructor boleh lebih dari satu', 'Constructor bertipe data void'], 2, W.ctorChar2,
        { note: `Pada soal asli, pilihan tidak diberi label huruf.` }),
      Q('includeStr', `Statement include mana yang harus ditambahkan agar kode program berikut tidak menimbulkan error?`, ['#include <stdio.h>', '#include <string.h>', '#include <iostream>', '#include <stdstring.h>'], 2, W.includeStr, { code: C.str }),
      Q('sup', `Output dari kode program berikut adalah:`, ['It prints: bp', 'It prints: bb', 'It prints: pp', 'It prints: pb'], 1, W.sup, { code: C.sup }),
      Q('c123', `Variabel r dalam kelas Class3 akan memiliki visibility:`, ['None of these', 'Private', 'Public', 'Protected'], 0, W.c123, { code: C.c123 }),
      Q('frienduse', `Apa tujuan utama dari friend function dalam C++?`, ['Menginisialisasi objek dari variabel kelas lain', 'Menyembunyikan implementasi fungsi dari kelas', 'Mengakses member private dan protected tanpa menjadi anggota kelas', 'Menambahkan fungsi untuk proses inheritance dari suatu kelas'], 2, W.frienduse),
      Q('dynvar', `Variabel yang dibuat pada saat program dijalankan disebut…`, ['Variabel dinamik', 'Variabel runtime', 'Variabel floating', 'Variabel execution'], 0, W.dynvar)
    ]
  };

  var P2526 = {
    id: '2526', short: 'UAS 25/26', year: '2025/2026', type: 'mcq', count: '52 soal',
    title: 'UAS 2025/2026',
    sub: 'Pemrograman Dasar, pilihan ganda. Paket terbaru.',
    notes: [
      `Pada scan, soal nomor 2 sudah ditandai [X] pada pilihan p.age. Soal lainnya tidak ada kuncinya.`
    ],
    items: [
      Q('poly', `Dalam OOP, istilah polymorphism memiliki pengertian:`, ['Konsep bahwa satu class memiliki banyak objek', 'Konsep bahwa variabel memiliki banyak tipe data', 'Konsep bahwa data dapat diproses dengan berbagai cara', 'Konsep bahwa suatu class dapat diturunkan (inheritance) menjadi banyak kelas turunan'], 2, W.poly),
      Q('structAge', `Manakah cara yang benar untuk mengakses anggota age dari sebuah variabel struct bernama p dengan tipe Person?`, ['p->age', 'p.age', 'p::age', 'p[age]'], 1, W.structAge),
      Q('comment', `Cara penulisan blok komentar pada kode program yang benar adalah:`, ['*/ komentar */', '** komentar **', '/* komentar */', '{ komentar }'], 2, W.comment),
      Q('uno03', `Kode manakah yang harus dimasukkan ke program berikut agar menghasilkan output "03"?`, ['d.Uno::foo();', 'd->Uno::foo();', 'd.Due::foo();', 'd->Due::foo();'], 0, W.uno03, { code: C.uno03 }),
      Q('alpha', `Luaran kode program berikut ketika dikompilasi dan dijalankan adalah:`, ['menampilkan: AAA', 'menampilkan: GGG', 'menampilkan: ABG', 'menampilkan: BBB'], 0, W.alpha, { code: C.alpha }),
      Q('siswa', `Dalam bahasa pemrograman C++, deklarasi sebuah class dengan nama "siswa" yang benar sintaksnya adalah:`, ['class siswa{ string nis; string nama; string alamat; string usia; };', 'class siswa{ string nis; string nama; string alamat; string usia;}', 'class siswa(){ string nis; string nama; string alamat; string usia ;}', 'class siswa()(string nis; string nama; string alamat; string usia;) ;'], 0, W.siswa),
      Q('protY', `Kode program berikut adalah contoh inheritance antara kelas X dan Y dengan mode protected. Variabel y di dalam class Y akan memiliki visibility:`, ['public', 'private', 'protected', 'random'], 2, W.protY, { code: C.protX }),
      Q('encap', `Manakah dari konsep OOP berikut yang berarti menggabungkan data dan fungsi dalam satu kesatuan objek?`, ['inheritance', 'polymorphism', 'encapsulation', 'abstraction'], 2, W.encap),
      Q('stat', `Definisi variabel static dari suatu class yang paling tepat adalah:`, ['Variabel yang tidak dapat diubah saat kompilasi maupun eksekusi program', 'Variabel yang tidak dapat diturunkan (inheritance)', 'Variabel yang tidak dapat dijadikan argumen suatu fungsi.', 'Variabel yang bernilai sama untuk semua objek dari class tersebut.'], 3, W.stat),
      Q('dowhile', `Apa yang terjadi jika kita mencoba mengompilasi dan menjalankan kode program berikut?`, ['Akan menampilkan: 7531', 'Akan menampilkan: 76543210', 'Akan menampilkan: 6543210', 'Akan menampilkan: 6420'], 0, W.dowhile, { code: C.dowhile }),
      Q('half', `Output dari kode program berikut adalah ...`, ['0', '0.5', '1', 'Kompilasi error'], 3, W.half, { code: C.half, flag: 'ambigu', note: HALF_NOTE }),
      Q('refParam', `Setiap kali nilai sebuah reference parameter berubah, maka nilai actual parameter juga akan berubah.`, TF, 0, W.refParam),
      Q('opover', `Apa tujuan utama dari operator overloading dalam C++?`, ['Mengoptimalkan kecepatan kompilasi program', 'Mencegah terjadinya kesalahan eksekusi kode program saat runtime', 'Membuat operator dasar dapat diterapkan pada tipe data kustom seperti class', 'Mengubah sintaks bahasa pemrograman C++ dengan menciptakan fungsi baru'], 2, W.opover),
      Q('formalActual', `Dalam C++, nama parameter formal dan aktual yang bersesuaian dari suatu fungsi harus sama.`, TF, 1, W.formalActual),
      Q('retInt', `Value-returning function hanya mengembalikan nilai integer.`, TF, 1, W.retInt),
      Q('umlSetter', `Dalam model UML kelas Person berikut, method (function) setName() dan setCity() merupakan contoh dari:`, ['Mutator function', 'Accessor function', 'Primary function', 'Secondary function'], 0, W.umlSetter, { uml: true }),
      Q('cinCpp', `Pada bahasa pemrograman C++ fungsi standar input dan output dapat diimpor dengan menggunakan header:`, ['stdio.h', 'iostream', 'stdlib.h', 'input.h'], 1, W.cinCpp),
      Q('empl', `Bagaimana cara mendeklarasikan sebuah array dari struct Employee dengan ukuran 5 dan mengakses elemen ke-3 untuk mengubah nilai salary menjadi 50000?`, ['Employee employees [5]; employees.salary[3] = 50000;', 'Employee employees [5]; employees[3].salary = 50000;', 'Employee employees(5); employees.salary [3] = 50000;', 'Employee employees [5]; employees->salary[3] = 50000;'], 1, W.empl),
      Q('dynbind', `Manakah dari konsep berikut yang berarti penentuan metode (fungsi) apa yang harus dipanggil dilakukan saat runtime?`, ['dynamic allocation', 'dynamic runtime', 'dynamic binding', 'dynamic compilation'], 2, W.dynbind),
      Q('structAccess', `Apa perbedaan utama dalam hal aksesibilitas anggota secara default antara struct dan class di C++?`, ['Struct memiliki anggota private secara default, sedangkan class memiliki anggota public', 'Struct memiliki anggota public secara default, sedangkan class memiliki anggota private.', 'Struct dan class memiliki anggota public secara default', 'Struct dan class memiliki anggota private secara default'], 1, W.structAccess),
      Q('friendTrue', `Manakah pernyataan berikut yang benar tentang friend function dalam C++?`, ['Friend function harus didefinisikan di dalam kelas.', 'Friend function memiliki akses ke member private dan protected dari kelas.', 'Friend function hanya bisa dipanggil oleh objek dari kelas tersebut.', 'Friend function tidak bisa digunakan dengan operator overloading.'], 1, W.friendTrue),
      Q('dynvar', `Variabel yang dibuat pada saat program dijalankan disebut:`, ['variabel dinamik', 'variabel runtime', 'variabel floating', 'variabel excecution'], 0, W.dynvar),
      Q('complex', `Kode program berikut ketika dikompilasi dan dijalankan akan memberikan output:`, ['(2,2)', '(3,3)', '(3,2)', '(2,3)'], 3, W.complex, { code: C.complex }),
      Q('hide', `Jika sebuah fungsi di kelas turunan memiliki nama dan parameter yang sama dengan fungsi di kelas dasar, maka ...`, ['Fungsi di kelas turunan dan kelas dasar akan dapat digunakan semua.', 'Akan terjadi kesalahan kompilasi', 'Fungsi di kelas dasar akan tetap dapat diakses menggunakan super.', 'Fungsi di kelas turunan akan menyembunyikan fungsi di kelas dasar'], 3, W.hide),
      Q('funcdiff', `Kemampuan suatu fungsi untuk melakukan tugas yang berbeda pada waktu yang berbeda disebut sebagai`, ['inheritance', 'polymorphism', 'encapsulation', 'abstraction'], 1, W.funcdiff),
      Q('hdrfile', `Header file berisi informasi berikut ini kecuali`, ['Prototipe fungsi', 'Definisi konstanta', 'Definisi variabel dan tipe datanya', 'Detail implementasi fungsi'], 3, W.hdrfile),
      Q('structOps', `Operasi yang diperbolehkan pada struktur data struct hanya assignment and member selection.`, TF, 0, W.structOps,
        { flag: 'ambigu', note: `Kunci memakai pernyataan buku teks yang lazim dipakai. Secara teknis C++ mengizinkan operasi lain pada struct (misalnya mengambil alamat atau meng-overload operator). ` + AMBIGU }),
      Q('retOne', `Value-returning function dalam C++ hanya dapat mengembalikan satu nilai saja.`, TF, 0, W.retOne),
      Q('parenEmpty', `Jika fungsi C++ tidak memerlukan parameter, tanda kurung pada daftar parameter yang kosong tetap diperlukan.`, TF, 0, W.parenEmpty),
      Q('nested', `Dalam C++, definisi fungsi dapat bertingkat (nested); artinya, definisi satu fungsi dapat diapit dalam badan fungsi lain.`, TF, 1, W.nested),
      Q('ctorChar', `Berikut ini yang merupakan karakteristik dari constructor suatu class adalah:`, ['Nama tidak boleh menggunakan angka', 'Constructor harus diletakkan di akhir deklarasi fungsi', 'Dalam satu kelas constructor boleh lebih dari satu', 'Constructor bertipe data void'], 2, W.ctorChar2),
      Q('deref', `Apa yang dilakukan operator dereferensi (*) pada pointer C++?`, ['Menyalin nilai pointer ke variabel lain', 'Mengubah nilai memori yang ditunjuk oleh pointer', 'Mengakses nilai dari alamat memori yang ditunjuk oleh pointer', 'Menampilkan alamat memori yang ditunjuk oleh pointer'], 2, W.deref),
      Q('proto', `Manakah cara penulisan prototipe fungsi yang benar dari definisi fungsi yang ditampilkan?`, ['int func(x, y, u, name);', 'func(x, y, u, name);', 'int func(int, double, char, string);', 'func(int, double, char, string);'], 2, W.proto, { code: C.proto }),
      Q('umlKecuali', `Fungsi dari bahasa pemodelan UML antara lain sebagai berikut, KECUALI:`, ['Memodelkan program aplikasi', 'Memvisualisasikan program aplikasi', 'Mendokumentasikan program aplikasi', 'Mengotomatisasikan pembuatan program aplikasi'], 3, W.umlKecuali),
      Q('privSpec', `Apa fungsi utama dari private access specifier di dalam class?`, ['Mengizinkan anggota diakses dari mana saja di program.', 'Membuat variabel anggota statis dari suatu class.', 'Memungkinkan anggota diakses hanya oleh kelas turunan.', 'Anggota private hanya dapat diakses dari dalam kelas itu sendiri (atau friend), yang merupakan inti dari enkapsulasi dan information hiding.'], 3, W.privSpec),
      Q('structModern', `Manakah dari pernyataan berikut yang paling akurat menjelaskan penggunaan struct dalam pengembangan perangkat lunak C++ modern?`, ['Struct harus digunakan untuk semua tipe data yang mengandung fungsi anggota (methods) dan membutuhkan polimorfisme.', 'Struct harus digunakan secara eksklusif untuk data lama (C-style) tanpa konstruktor, destruktor, atau fungsi anggota lainnya.', 'Struct biasanya digunakan untuk tipe data agregat atau Simple Data Containers yang anggota datanya dapat diakses secara public.', 'Struct hanya boleh digunakan untuk mendefinisikan tipe yang merupakan turunan dari suatu class.'], 2, W.structModern),
      Q('abstr', `Konsep OOP yang tujuan utamanya untuk menangani kompleksitas dengan menyembunyikan detail yang tidak perlu dari klien/pengguna.`, ['inheritance', 'polymorphism', 'encapsulation', 'abstraction'], 3, W.abstr),
      Q('frienduse', `Apa tujuan utama dari friend function dalam C++?`, ['Menginisialisasi objek dari variabel kelas lain.', 'Menyembunyikan implementasi fungsi dari kelas.', 'Mengakses member private dan protected tanpa menjadi anggota kelas', 'Menambahkan fungsi untuk proses inheritance dari suatu kelas.'], 2, W.frienduse),
      Q('abc2', `Output dari kode program berikut akan menampilkan …`, ['a', 'b', 'c', 'd'], 2, W.abc2, { code: C.abc }),
      Q('two', `Dua konsep OOP berikut saling cocok satu dengan lainnya:`, ['Inheritance and Encapsulation', 'Encapsulation and Polymorphism', 'Encapsulation and Abstraction', 'Abstraction and Polymorphism'], 2, W.two),
      Q('cinC', `Pada bahasa pemrograman C (old-style) fungsi standar input dan output dapat diimpor dengan menggunakan header:`, ['stdio.h', 'iostream', 'stdlib.h', 'input.h'], 0, W.cinC),
      Q('ctorInherit', `Manakah pernyataan berikut yang benar tentang konstruktor dalam inheritance?`, ['Konstruktor kelas turunan tidak perlu memanggil konstruktor kelas dasar', 'Konstruktor kelas turunan dipanggil sebelum konstruktor kelas dasar', 'Kelas turunan tidak dapat memiliki konstruktor sendiri', 'Konstruktor kelas dasar dipanggil sebelum konstruktor kelas turunan'], 3, W.ctorInherit),
      Q('pi', `Apa yang terjadi jika kita mencoba mengompilasi dan menjalankan kode berikut?`, ['Menampilkan 3', 'Menampilkan: 3.14', 'Menampilkan 9.8596', 'Kompilasi gagal.'], 3, W.pi, { code: C.pi }),
      Q('predef', `Untuk menggunakan pre-defined function dalam sebuah program, kita hanya perlu mengetahui nama fungsi dan cara penggunaannya.`, TF, 0, W.predef,
        { flag: 'ambigu', note: AMBIGU }),
      Q('opnot', `C++ memiliki konsep operator overloading. Manakah dari operator berikut yang tidak dapat di-overload di C++?`, ['sizeof', '+', '*', '=='], 0, W.opnot),
      Q('structClass', `Manakah pernyataan berikut yang benar mengenai penggunaan struct dan class di C++?`, ['Struct hanya dapat digunakan untuk menyimpan data, sedangkan class dapat memiliki fungsi.', 'Struct hanya mendukung tipe data bawaan, sedangkan class dapat mendukung tipe data kustom', 'Struct digunakan untuk data private, sedangkan class untuk data private dan public.', 'Struct lebih aman daripada class dalam hal enkapsulasi data.'], 0, W.structClass2,
        { flag: 'ambigu', note: `Tidak ada pilihan yang benar secara teknis (struct C++ juga bisa punya fungsi). Pilihan pertama adalah yang paling sesuai dengan konteks materi. ` + AMBIGU }),
      Q('copy', `Output dari kode program berikut adalah …`, ['menampilkan : X', 'menampilkan: XX', 'menampilkan: XXX', 'kompilasi error'], 0, W.copy, { code: C.copy }),
      Q('class12', `Apa yang terjadi jika kita mencoba mengompilasi dan menjalankan kode berikut?`, ['Menampilkan: cd', 'Kompilasi gagal', 'Menampilkan: ed', 'Menampilkan: bd'], 1, W.class12, { code: C.class12 }),
      Q('inherit', `Pilar OOP yang menunjukkan bahwa suatu objek dari satu kelas memperoleh properti objek dari kelas lain dikenal dengan istilah …`, ['inheritance', 'polymorphism', 'encapsulation', 'abstraction'], 0, W.inherit),
      Q('includeStr', `Statement include mana yang yang harus ditambahkan agar kode program berikut tidak menimbulkan error.`, ['#include <stdio.h>', '#include <string.h>', '#include <iostream>', '#include <stdstring.h>'], 2, W.includeStr, { code: C.str }),
      Q('structDef', `Apakah definisi yang paling tepat dari tipe data struct dalam pemrograman C++?`, ['Tipe data untuk mengelompokkan berbagai tipe data menjadi satu unit', 'Tipe data yang digunakan untuk menyimpan hanya nilai tunggal', 'Sebuah kelas yang tidak memiliki anggota berupa fungsi.', 'Struktur data untuk menyimpan daftar seperti tabel dengan variabel integer'], 0, W.structDef),
      Q('three', `Tiga konsep penting pada pemrograman berorientasi objek adalah:`, ['Collection, Polymorphism, Inheritance', 'Modularity, Encapsulation, Inheritance', 'Encapsulation, Polymorphism, Inheritance', 'Collection, Reuseability, Inheritance'], 2, W.three)
    ]
  };

  var QUIZ = {
    pengantar: [
      { q: 'Syntax error ditemukan pada saat proses …', o: ['menulis kode (editing)', 'compile oleh compiler', 'link oleh linker', 'eksekusi program'], a: 1, w: 'Compiler memeriksa tata bahasa kode sumber dan melaporkan syntax error sebelum object file terbentuk.' },
      { q: 'Apa tugas proses link?', o: ['Menerjemahkan kode sumber ke bahasa mesin', 'Menggabungkan object file dengan pustaka menjadi file executable', 'Mencari kesalahan logika', 'Menjalankan program'], a: 1, w: 'Terjemahan ke object file dikerjakan compiler. Linker menyatukan object file dengan pustaka.' },
      { q: 'Program berhasil dikompilasi dan dijalankan, tetapi luas lingkaran yang tercetak salah. Jenis kesalahannya adalah …', o: ['syntax error', 'logic error', 'link error', 'tidak ada kesalahan'], a: 1, w: 'Program berjalan tanpa gagal tetapi hasilnya tidak sesuai harapan, itulah logic error.' },
      { q: 'Perbedaan utama C dan C++ adalah …', o: ['C++ mendukung pemrograman berorientasi objek, C tidak', 'C hanya bisa dijalankan di Linux', 'C++ tidak memiliki fungsi', 'C++ tidak memakai compiler'], a: 0, w: 'C++ menambahkan class, inheritance, polymorphism, dan fitur lain di atas C.' },
      { q: 'Luaran dari langkah pemecahan masalah berupa …', o: ['algoritma, yang dapat dinyatakan dengan flowchart atau pseudocode', 'file executable', 'object file', 'kode mesin'], a: 0, w: 'Langkah pertama menghasilkan algoritma. Executable adalah hasil langkah implementasi.' }
    ],
    flowchart: [
      { q: 'Pada flowchart, bentuk belah ketupat dipakai untuk …', o: ['awal dan akhir', 'input atau output', 'proses', 'keputusan'], a: 3, w: 'Belah ketupat memuat kondisi ya/tidak.' },
      { q: 'Pada IPO tagihan air, perhitungan ‹pakai = kini − lalu› termasuk bagian …', o: ['Input', 'Process', 'Output', 'bukan bagian IPO'], a: 1, w: 'Perhitungan adalah proses. Meter kini dan lalu adalah input.' },
      { q: 'Pelanggan Low Level Households memakai 25 m³ dengan tarif bertingkat. Biaya pemakaiannya (belum termasuk biaya dasar) adalah …', o: ['Rp83.750', 'Rp108.000', 'Rp118.000', 'Rp137.500'], a: 1, w: '10×3.350 + 10×4.700 + 5×5.500 = 108.000. Dengan biaya dasar Rp10.000 totalnya Rp118.000.' },
      { q: 'Jika tunggakan lebih dari nol, tagihan ditambah …', o: ['Rp10.000', 'Rp20.000', 'Rp5.000', 'tidak ada tambahan'], a: 1, w: 'Biaya keterlambatan sebesar Rp20.000.' }
    ],
    dasar: [
      { q: 'Cara penulisan blok komentar yang benar adalah …', o: ['*/ komentar */', '** komentar **', '/* komentar */', '{ komentar }'], a: 2, w: 'Blok komentar dibuka dengan /* dan ditutup dengan */.' },
      { q: 'Header untuk cin dan cout pada C++ adalah …', o: ['stdio.h', 'iostream', 'stdlib.h', 'input.h'], a: 1, w: '' },
      { q: 'Pada bahasa C (gaya lama), fungsi standar input dan output diimpor dengan header …', o: ['stdio.h', 'iostream', 'stdlib.h', 'input.h'], a: 0, w: 'stdio.h menyediakan printf dan scanf.' },
      { q: 'Nilai dari ekspresi ‹1/2› pada C++ adalah …', o: ['0', '0.5', '1', 'error'], a: 0, w: 'Kedua operand bilangan bulat sehingga hasilnya dibulatkan ke bawah menjadi 0.' },
      { q: 'Apa yang terjadi bila kode berikut dikompilasi?', code: String.raw`#include <iostream>
using namespace std;
int main() {
    const PI = 3.14;
    const PI2 = PI * PI;
    cout << PI2;
    return 0;
}`, o: ['Menampilkan 3', 'Menampilkan 3.14', 'Menampilkan 9.8596', 'Kompilasi gagal'], a: 3, w: 'const PI = 3.14; tidak menyebut tipe data. C++ tidak mengizinkan deklarasi tanpa tipe, jadi kompilasi gagal.' },
      { q: 'Statement include mana yang perlu ditambahkan agar kode berikut tidak error?', code: String.raw`#include <string>
int main() {
    std::string s = "Here I am!";
    std::cout << s;
    return 0;
}`, o: ['#include <stdio.h>', '#include <string.h>', '#include <iostream>', '#include <stdstring.h>'], a: 2, w: 'std::cout didefinisikan di <iostream>.' }
    ],
    kendali: [
      { q: 'Apa yang terjadi bila kode berikut dikompilasi dan dijalankan?', code: String.raw`#include <iostream>
using namespace std;
int main() {
    int i = 8;
    do {
        i--;
        cout << i--;
    } while (i);
    return 0;
}`, o: ['Menampilkan 7531', 'Menampilkan 76543210', 'Menampilkan 6543210', 'Menampilkan 6420'], a: 0, w: 'Tiap putaran mengurangi i dua kali: cetak 7, 5, 3, 1, lalu i = 0 dan berhenti.' },
      { q: 'Akibat tanda titik koma pada ‹if (z > maks);› adalah …', o: ['syntax error', 'pernyataan sesudahnya selalu dijalankan karena if berisi pernyataan kosong', 'pernyataan sesudahnya tidak pernah dijalankan', 'program berhenti'], a: 1, w: 'Titik koma menjadi badan if yang kosong. Baris berikutnya berdiri sendiri dan selalu dieksekusi.' },
      { q: 'Kendali program pada potongan pencari nilai terbesar dan terkecil dari tiga bilangan adalah …', o: ['perulangan saja', 'urutan dan percabangan if-else', 'rekursi', 'tidak ada kendali'], a: 1, w: '' },
      { q: 'Bilangan prima ke-15 adalah …', o: ['43', '47', '53', '49'], a: 1, w: 'Urutannya 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.' },
      { q: 'Pada matriks 5×5 yang berisi 1 di diagonal dan di bawahnya serta 0 di atasnya, ekspresi isi sel baris i, kolom j adalah …', o: ['j <= i ? 1 : 0', 'j >= i ? 1 : 0', 'i == j ? 1 : 0', 'j < i ? 0 : 1'], a: 0, w: 'Nilai 1 muncul bila kolom tidak melewati baris (j <= i).' },
      { q: 'Agar diagonal matriks tersebut menjadi 8, bagian program yang diubah adalah …', o: ['ekspresi pengisi sel di perulangan dalam', 'jumlah baris pada perulangan luar', 'deklarasi main', 'baris #include'], a: 0, w: 'Cukup menambah kasus i == j yang menghasilkan 8.' }
    ],
    fungsi: [
      { q: 'Prototipe yang benar untuk fungsi ‹int func(int x, double y, char u, string name)› adalah …', o: ['int func(x, y, u, name);', 'func(x, y, u, name);', 'int func(int, double, char, string);', 'func(int, double, char, string);'], a: 2, w: 'Prototipe wajib memuat tipe kembalian dan tipe parameter. Nama parameter boleh dihilangkan.' },
      { q: 'Setiap kali nilai sebuah reference parameter berubah, nilai actual parameter juga berubah.', o: TF, a: 0, w: 'Reference adalah nama lain dari variabel aktual.' },
      { q: 'Dalam C++, nama parameter formal dan aktual yang bersesuaian harus sama.', o: TF, a: 1, w: 'Yang harus cocok adalah jumlah, urutan, dan tipe.' },
      { q: 'Value-returning function hanya mengembalikan nilai integer.', o: TF, a: 1, w: 'Tipe kembaliannya bebas: double, char, string, bool, dan seterusnya.' },
      { q: 'Value-returning function dalam C++ hanya dapat mengembalikan satu nilai.', o: TF, a: 0, w: '' },
      { q: 'Jika fungsi C++ tidak memerlukan parameter, tanda kurung pada daftar parameter yang kosong tetap diperlukan.', o: TF, a: 0, w: 'Contoh: ‹int main()›.' },
      { q: 'Dalam C++, definisi fungsi dapat bertingkat (nested).', o: TF, a: 1, w: 'Fungsi harus didefinisikan di luar fungsi lain.' },
      { q: 'Header file berisi informasi berikut ini, kecuali …', o: ['Prototipe fungsi', 'Definisi konstanta', 'Definisi variabel dan tipe datanya', 'Detil implementasi fungsi'], a: 3, w: 'Menurut buku teks yang lazim dipakai, header menyimpan spesifikasi (prototipe, konstanta, tipe data). Implementasi fungsi ada di file .cpp.' },
      { q: 'Mengapa fungsi rekursif untuk faktorial boros memori?', o: ['Karena memakai variabel global', 'Karena setiap pemanggilan menyimpan frame baru di stack sampai kasus dasar tercapai', 'Karena selalu memakai pointer', 'Karena compiler tidak mampu mengoptimalkannya'], a: 1, w: 'Faktorial n membuat n frame yang menumpuk, sedangkan perulangan cukup satu variabel.' }
    ],
    array: [
      { q: 'Matriks A berukuran 2×3 dan B berukuran 3×2. Ukuran hasil A × B adalah …', o: ['2×2', '3×3', '2×3', 'tidak bisa dikalikan'], a: 0, w: 'Kolom A (3) sama dengan baris B (3), hasilnya baris A × kolom B = 2×2.' },
      { q: 'Syarat dua matriks dapat dijumlahkan adalah …', o: ['jumlah kolom A sama dengan jumlah baris B', 'ukuran (baris dan kolom) kedua matriks sama', 'kedua matriks persegi', 'tidak ada syarat'], a: 1, w: '' },
      { q: 'Untuk ‹int nilai[5];› indeks yang valid adalah …', o: ['1 sampai 5', '0 sampai 5', '0 sampai 4', '0 sampai 6'], a: 2, w: 'Indeks dimulai dari 0, sehingga elemen terakhir ada di indeks 4.' },
      { q: 'Apa yang terjadi bila array ‹int a[] = {1, 2, 3};› ditugaskan ke ‹int *b = a;› lalu ‹b[0] = 99;›?', o: ['Menyalin array sehingga a[0] tetap 1', 'Array decay ke pointer sehingga a[0] ikut berubah menjadi 99', 'Error kompilasi', 'Menghapus elemen a[0]'], a: 1, w: 'b menunjuk alamat awal a, bukan membuat salinan baru.' },
      { q: 'Perbedaan ‹size()› dan ‹capacity()› pada ‹std::vector› adalah …', o: ['Keduanya selalu sama', 'size() jumlah elemen aktif, capacity() kapasitas memori yang sudah dialokasikan', 'size() ukuran byte, capacity() jumlah dimensi', 'capacity() hanya untuk array statis'], a: 1, w: 'Saat push_back melebihi kapasitas, vector melakukan realokasi dan menggandakan kapasitas (geometric doubling).' }
    ],
    string: [
      { q: 'Apa hasil ‹s.substr(0, 4)› untuk ‹string s = "Progdas";›?', o: ['Prog', 'Progd', 'rogd', 'Pro'], a: 0, w: 'substr(pos, n) mengambil n karakter mulai posisi pos.' },
      { q: 'Untuk ‹nim = "21/123456/TK/12345"›, ‹nim.substr(3, 6)› menghasilkan …', o: ['123456', '/12345', '21/123', '23456'], a: 0, w: 'Posisi 0 dan 1 berisi 21, posisi 2 adalah garis miring, lalu enam digit mulai posisi 3.' },
      { q: 'Cara membaca satu baris string termasuk spasi adalah …', o: ['cin >> s', 'getline(cin, s)', 'cin.get(s)', 'scanf(s)'], a: 1, w: 'cin >> berhenti pada spasi.' },
      { q: 'Nilai ‹s.length()› untuk ‹s = "Halo"› adalah …', o: ['3', '4', '5', 'Halo'], a: 1, w: '' },
      { q: 'Untuk ‹char cs[] = "EKG";›, berapa nilai ‹strlen(cs)› dan ‹sizeof(cs)›?', o: ['3 dan 3', '4 dan 4', '3 dan 4', '4 dan 3'], a: 2, w: 'strlen menghitung karakter sebelum null terminator (3), sedangkan sizeof menghitung seluruh byte termasuk \'\\0\' (4).' },
      { q: 'Mengapa ‹cin.ignore()› sering dipakai sebelum ‹getline()› setelah memakai ‹cin >>›?', o: ['Untuk mengosongkan layar konsol', 'Untuk membuang sisa karakter newline (\\n) di buffer masukan', 'Untuk mengubah string menjadi integer', 'Untuk menutup stream file'], a: 1, w: 'Operator >> menyisakan newline yang langsung terbaca sebagai baris kosong oleh getline jika tidak dibersihkan.' }
    ],
    struct: [
      { q: 'Cara yang benar untuk mengakses anggota age dari variabel struct bernama p bertipe Person adalah …', o: ['p->age', 'p.age', 'p::age', 'p[age]'], a: 1, w: 'Variabel struct memakai titik. Panah dipakai untuk pointer.' },
      { q: 'Bagaimana mendeklarasikan array struct Employee berukuran 5 lalu mengubah salary pada elemen indeks 3 menjadi 50000?', o: ['Employee employees[5]; employees.salary[3] = 50000;', 'Employee employees[5]; employees[3].salary = 50000;', 'Employee employees(5); employees.salary[3] = 50000;', 'Employee employees[5]; employees->salary[3] = 50000;'], a: 1, w: 'Indeks ditulis pada nama array, baru diikuti titik dan nama anggota.' },
      { q: 'Perbedaan akses anggota bawaan antara struct dan class di C++ adalah …', o: ['struct private, class public', 'struct public, class private', 'keduanya public', 'keduanya private'], a: 1, w: '' },
      { q: 'Definisi yang paling tepat dari struct adalah …', o: ['tipe data untuk mengelompokkan berbagai tipe data menjadi satu unit', 'tipe data untuk menyimpan hanya nilai tunggal', 'class yang tidak memiliki fungsi anggota', 'struktur data tabel dengan variabel integer'], a: 0, w: '' },
      { q: 'Pernyataan yang paling akurat tentang penggunaan struct di C++ modern adalah …', o: ['wajib dipakai untuk semua tipe yang punya method dan polimorfisme', 'dipakai eksklusif untuk data gaya C lama tanpa konstruktor', 'biasa dipakai sebagai tipe agregat atau penampung data sederhana dengan anggota public', 'hanya untuk tipe turunan dari class'], a: 2, w: '' },
      { q: 'Jika p adalah pointer ke struct, anggota age diakses dengan …', o: ['p.age', 'p->age', 'p::age', '*p.age'], a: 1, w: '' }
    ],
    pointer: [
      { q: 'Apa yang ditampilkan kode berikut?', code: String.raw`char *abc = new char[26];
for (int i = 0; i < 26; i++)
    abc[i] = 'a' + i;
cout << *(abc + 2);`, o: ['a', 'b', 'c', 'd'], a: 2, w: 'abc[2] adalah elemen ketiga: a, b, c.' },
      { q: 'Apa yang dilakukan operator dereferensi (*) pada pointer C++?', o: ['Menyalin nilai pointer ke variabel lain', 'Mengubah nilai memori yang ditunjuk oleh pointer', 'Mengakses nilai dari alamat memori yang ditunjuk oleh pointer', 'Menampilkan alamat memori yang ditunjuk oleh pointer'], a: 2, w: 'Dereferensi mengakses nilai di alamat yang ditunjuk. Karena hasilnya bisa ditugasi (‹*p = 20›), nilai itu juga dapat diubah, tetapi pilihan C adalah definisi dasarnya.' },
      { q: 'Variabel yang dibuat pada saat program dijalankan disebut …', o: ['variabel dinamik', 'variabel runtime', 'variabel floating', 'variabel execution'], a: 0, w: 'Dibuat dengan new, hidup sampai di-delete.' },
      { q: 'Satu-satunya angka yang dapat langsung dipakai untuk menginisialisasi variabel pointer adalah 0.', o: TF, a: 0, w: 'Pada C++ modern, nullptr lebih disarankan.' },
      { q: 'Pasangan alokasi dan pembebasan yang benar untuk array dinamis adalah …', o: ['new char[26] dan delete[]', 'new char[26] dan delete', 'malloc dan delete', 'new dan free'], a: 0, w: '' },
      { q: 'Apa bahaya mengembalikan alamat variabel lokal dari fungsi (‹int* f() { int x = 42; return &x; }›)?', o: ['Menghasilkan dangling stack pointer karena x mati saat fungsi keluar', 'Menyebabkan memory leak di heap', 'Membuat x menjadi konstanta global', 'Tidak ada masalah karena alamat selalu hidup'], a: 0, w: 'Variabel lokal berada di stack frame fungsi dan berakhir saat fungsi selesai.' },
      { q: 'Apa inti pola RAII (Resource Acquisition Is Initialization)?', o: ['Membebaskan memori secara manual di akhir main()', 'Memperoleh resource di konstruktor dan melepaskannya otomatis di destruktor saat keluar scope', 'Menghindari penggunaan class dan konstruktor', 'Menyimpan semua data di variabel global'], a: 1, w: 'Contoh RAII di C++: std::vector, std::string, dan std::unique_ptr.' }
    ],
    sorting: [
      { q: 'Bubble sort bekerja dengan …', o: ['membandingkan dan menukar pasangan elemen bersebelahan berulang kali', 'membagi array menjadi dua bagian terus-menerus', 'memilih pivot', 'menghitung frekuensi tiap nilai'], a: 0, w: '' },
      { q: 'Kekurangan utama bubble sort adalah …', o: ['tidak bisa mengurutkan angka', 'lambat untuk data besar (O(n²))', 'butuh memori tambahan sangat besar', 'hanya berlaku untuk string'], a: 1, w: '' },
      { q: 'Array biasa ‹int a[10];› termasuk struktur data …', o: ['dinamis', 'statis', 'rekursif', 'tanpa ukuran'], a: 1, w: 'Ukurannya tetap sejak kompilasi.' },
      { q: 'Ciri struktur data dinamis, misalnya linked list, adalah …', o: ['ukuran tetap sejak kompilasi', 'ukuran dapat bertambah atau berkurang saat program berjalan', 'tidak memakai memori', 'tidak bisa diubah'], a: 1, w: '' }
    ],
    class: [
      { q: 'Deklarasi class dengan nama siswa yang benar sintaksnya adalah …', o: ['class siswa{ string nis; string nama; string alamat; string usia; };', 'class siswa{ string nis; string nama; string alamat; string usia;}', 'class siswa(){ string nis; string nama; string alamat; string usia ;}', 'class siswa()(string nis; string nama; string alamat; string usia;) ;'], a: 0, w: 'Class memakai kurung kurawal dan diakhiri titik koma.' },
      { q: 'Anggota class yang tidak diberi access specifier bersifat …', o: ['public', 'private', 'protected', 'static'], a: 1, w: '' },
      { q: 'Karakteristik constructor suatu class adalah …', o: ['nama tidak boleh menggunakan angka', 'harus diletakkan di akhir deklarasi', 'dalam satu class boleh lebih dari satu', 'bertipe data void'], a: 2, w: 'Constructor tidak punya tipe kembalian, dan boleh di-overload.' },
      { q: 'Pada UML kelas Person, method setName() dan setCity() merupakan contoh …', o: ['mutator function', 'accessor function', 'primary function', 'secondary function'], a: 0, w: 'Method yang mengubah data disebut mutator (setter).' },
      { q: 'Definisi variabel static dari suatu class yang paling tepat adalah …', o: ['variabel yang tidak dapat diubah saat kompilasi maupun eksekusi', 'variabel yang tidak dapat diturunkan', 'variabel yang tidak dapat dijadikan argumen fungsi', 'variabel yang bernilai sama untuk semua objek dari class tersebut'], a: 3, w: '' },
      { q: 'Fungsi utama private access specifier adalah …', o: ['mengizinkan anggota diakses dari mana saja', 'membuat anggota menjadi static', 'mengizinkan anggota diakses hanya oleh kelas turunan', 'anggota hanya dapat diakses dari dalam kelas itu sendiri (atau friend)'], a: 3, w: 'Inilah inti enkapsulasi dan information hiding.' },
      { q: 'Apa kegunaan mengembalikan ‹*this› dengan tipe referensi (misalnya ‹Titik& geser(...)›) pada fungsi anggota non-static?', o: ['Memungkinkan method chaining pada objek yang sama', 'Menghapus objek dari memori', 'Mengubah fungsi menjadi static', 'Menghindari penggunaan konstruktor'], a: 0, w: 'this menunjuk objek pemanggil, sehingga mengembalikan *this bertipe referensi memungkinkan pemanggilan berantai.' }
    ],
    operator: [
      { q: 'Output kode berikut adalah …', code: String.raw`Complex() : re(1), im(1) {}
Complex(double r, double i) : re(r), im(i) {}
...
Complex x(1, 2), y, z;
z = x + y;
z.out();   // mencetak (re,im)`, o: ['(2,2)', '(3,3)', '(3,2)', '(2,3)'], a: 3, w: 'y memakai konstruktor default (1,1), jadi z = (1+1, 2+1) = (2,3).' },
      { q: 'Tujuan utama operator overloading dalam C++ adalah …', o: ['mengoptimalkan kecepatan kompilasi', 'mencegah kesalahan runtime', 'membuat operator dasar dapat diterapkan pada tipe data kustom seperti class', 'mengubah sintaks C++ dengan menciptakan fungsi baru'], a: 2, w: '' },
      { q: 'Operator berikut yang tidak dapat di-overload di C++ adalah …', o: ['sizeof', '+', '*', '=='], a: 0, w: 'Selain sizeof: ::, ., .*, dan ?:.' },
      { q: 'Pernyataan yang benar tentang friend function adalah …', o: ['harus didefinisikan di dalam kelas', 'memiliki akses ke anggota private dan protected kelas', 'hanya bisa dipanggil oleh objek kelas tersebut', 'tidak bisa dipakai dengan operator overloading'], a: 1, w: 'Friend function dapat didefinisikan di luar kelas dan dapat dipakai untuk operator overloading.' },
      { q: 'Tujuan utama friend function adalah …', o: ['menginisialisasi objek dari variabel kelas lain', 'menyembunyikan implementasi fungsi dari kelas', 'mengakses anggota private dan protected tanpa menjadi anggota kelas', 'menambah fungsi untuk proses inheritance'], a: 2, w: '' },
      { q: 'Mengapa ‹operator<<› untuk stream keluaran biasanya dibuat sebagai fungsi non-member dan mengembalikan ‹ostream&›?', o: ['Agar operan kiri adalah ostream dan pencetakan bisa dirantai (‹cout << a << b›)', 'Karena fungsi member tidak bisa mengembalikan nilai', 'Agar tidak perlu menyertakan <iostream>', 'Agar operator << menjadi operator unary'], a: 0, w: 'Operan kiri dari cout << v adalah ostream, bukan objek kelas kita.' },
      { q: 'Apa akibatnya bila fungsi rekursif tidak memiliki base case atau parameter tidak bergerak menuju base case?', o: ['Kompilasi gagal', 'Terjadi rekursi tak hingga / stack overflow', 'Hasil otomatis menjadi 0', 'Fungsi berubah menjadi iteratif'], a: 1, w: 'Setiap panggilan menambah stack frame sampai batas stack terlampaui.' }
    ],
    inheritance: [
      { q: 'Kode berikut adalah inheritance mode protected. Variabel y di dalam class Y memiliki visibility …', code: String.raw`class X {
    private:   int x;
    protected: int y;
    public:    int z;
};
class Y : protected X {
};`, o: ['public', 'private', 'protected', 'random'], a: 2, w: 'Anggota protected tetap protected pada pewarisan protected.' },
      { q: 'Variabel r dalam Class3 akan memiliki visibility …', code: String.raw`class Class1 {
public:    int p;
private:   int q;
protected: int r;
};
class Class2 : private Class1 {};
class Class3 : public Class2 {};`, o: ['None of these', 'Private', 'Public', 'Protected'], a: 0, w: 'Di Class2, r menjadi private. Class3 tidak dapat mengaksesnya sama sekali.' },
      { q: 'Pernyataan yang benar tentang konstruktor dalam inheritance adalah …', o: ['konstruktor kelas turunan tidak perlu memanggil konstruktor kelas dasar', 'konstruktor kelas turunan dipanggil sebelum konstruktor kelas dasar', 'kelas turunan tidak dapat memiliki konstruktor sendiri', 'konstruktor kelas dasar dipanggil sebelum konstruktor kelas turunan'], a: 3, w: '' },
      { q: 'Jika fungsi di kelas turunan bernama dan berparameter sama dengan fungsi di kelas dasar, maka …', o: ['keduanya dapat dipakai langsung dengan nama yang sama', 'terjadi kesalahan kompilasi', 'fungsi kelas dasar tetap diakses dengan super', 'fungsi di kelas turunan akan menyembunyikan fungsi di kelas dasar'], a: 3, w: 'C++ tidak memiliki kata kunci super. Fungsi dasar dipanggil dengan Dasar::fungsi().' },
      { q: 'Kode manakah yang harus dimasukkan agar program mencetak 03?', code: String.raw`class Uno { public:
    void foo() { cout << "0"; }
    void bar() { cout << "1"; } };
class Due : public Uno { public:
    void foo() { cout << "2"; }
    void bar() { cout << "3"; } };
int main() {
    Due d;
    // sisipkan kode di sini
    d.bar();
}`, o: ['d.Uno::foo();', 'd->Uno::foo();', 'd.Due::foo();', 'd->Due::foo();'], a: 0, w: 'd adalah objek, jadi memakai titik. Uno::foo() mencetak 0, lalu bar() milik Due mencetak 3.' },
      { q: 'Apa yang terjadi bila kode berikut dikompilasi dan dijalankan?', code: String.raw`class Class1 {
    char a;
protected:
    char b;
public:
    char c;
    Class1() { a='a'; b='b'; c='c'; }
};
class Class2 : public Class1 {
    char d;
public:
    void set() { c = 'e'; d = 'd'; }
};
int main() {
    Class2 a;
    a.set();
    cout << a.c << a.d;
}`, o: ['Menampilkan: cd', 'Menampilkan: bd', 'Kompilasi gagal', 'Menampilkan: ed'], a: 2, w: 'd adalah anggota private Class2 (bawaan class), sehingga a.d tidak bisa diakses dari main.' }
    ],
    polimorfisme: [
      { q: 'Luaran kode program berikut adalah …', code: String.raw`class Alpha { public: char out() { return 'A'; } };
class Beta : public Alpha { public: virtual char out() { return 'B'; } };
class Gamma : public Beta { public: char out() { return 'G'; } };
int main() {
    Alpha *a = new Alpha();
    Alpha *b = new Beta();
    Alpha *c = new Gamma();
    cout << (a->out()) << (b->out()) << (c->out());
}`, o: ['AAA', 'GGG', 'ABG', 'BBB'], a: 0, w: 'out() di Alpha tidak virtual, sehingga pointer bertipe Alpha* selalu memanggil Alpha::out().' },
      { q: 'Output dari kode program berikut adalah …', code: String.raw`class X1 { public: virtual void foo() = 0; };
class X2 : public X1 { public: virtual void foo() { cout << "X2"; } };
class X3 : public X1 { public: virtual void foo() { cout << "X3"; } };
int main() {
    X1 *a = new X2(), *b = new X3();
    b->foo();
    a->foo();
}`, o: ['X3X3', 'X2X3', 'X3X2', 'X2X2'], a: 2, w: 'b->foo() dipanggil dulu dan menunjuk objek X3, lalu a->foo() pada objek X2.' },
      { q: 'Output kode berikut adalah …', code: String.raw`class SuperClass { public: virtual void out() { cout << "p"; } };
class SubClass : public SuperClass { public: virtual void out() { cout << "b"; } };
int main() {
    SubClass sub;
    SuperClass *sup;
    sup = &sub;
    sup->out();
    sub.out();
}`, o: ['bp', 'bb', 'pp', 'pb'], a: 1, w: 'Fungsi virtual: kedua pemanggilan memakai out() milik SubClass.' },
      { q: 'Penentuan metode (fungsi) yang harus dipanggil dilakukan saat runtime disebut …', o: ['dynamic allocation', 'dynamic runtime', 'dynamic binding', 'dynamic compilation'], a: 2, w: '' },
      { q: 'Output kode berikut adalah …', code: String.raw`class Uno { public: Uno() { cout << "X"; } };
Uno foo(Uno d) {
    Uno e = d;
    return e;
}
int main() {
    Uno u;
    foo(u);
}`, o: ['menampilkan X', 'menampilkan XX', 'menampilkan XXX', 'kompilasi error'], a: 0, w: 'Hanya ‹Uno u;› memanggil konstruktor Uno(). Penyalinan memakai copy constructor bawaan yang tidak mencetak apa pun.' },
      { q: 'Kelas yang memiliki fungsi virtual murni (‹= 0›) …', o: ['dapat langsung dibuat objeknya', 'tidak dapat dibuat objeknya, hanya dipakai sebagai kelas dasar', 'tidak boleh memiliki turunan', 'tidak boleh memiliki konstruktor'], a: 1, w: 'Ini yang disebut kelas abstrak.' }
    ],
    pilar: [
      { q: 'Dalam OOP, istilah polymorphism memiliki pengertian …', o: ['konsep bahwa satu class memiliki banyak objek', 'konsep bahwa variabel memiliki banyak tipe data', 'konsep bahwa data dapat diproses dengan berbagai cara', 'konsep bahwa suatu class dapat diturunkan menjadi banyak kelas turunan'], a: 2, w: 'Satu antarmuka dapat berperilaku berbeda tergantung objeknya. Dari pilihan yang ada, C paling dekat.' },
      { q: 'Konsep OOP yang menggabungkan data dan fungsi dalam satu kesatuan objek adalah …', o: ['inheritance', 'polymorphism', 'encapsulation', 'abstraction'], a: 2, w: '' },
      { q: 'Konsep OOP yang bertujuan menangani kompleksitas dengan menyembunyikan detail yang tidak perlu dari pengguna adalah …', o: ['inheritance', 'polymorphism', 'encapsulation', 'abstraction'], a: 3, w: '' },
      { q: 'Pilar OOP yang menunjukkan objek satu kelas memperoleh properti objek kelas lain adalah …', o: ['inheritance', 'polymorphism', 'encapsulation', 'abstraction'], a: 0, w: '' },
      { q: 'Kemampuan suatu fungsi melakukan tugas berbeda pada waktu berbeda disebut …', o: ['inheritance', 'polymorphism', 'encapsulation', 'abstraction'], a: 1, w: '' },
      { q: 'Tiga konsep penting pada pemrograman berorientasi objek adalah …', o: ['Collection, Polymorphism, Inheritance', 'Modularity, Encapsulation, Inheritance', 'Encapsulation, Polymorphism, Inheritance', 'Collection, Reusability, Inheritance'], a: 2, w: '' },
      { q: 'Dua konsep OOP yang saling cocok satu dengan lainnya adalah …', o: ['Inheritance dan Encapsulation', 'Encapsulation dan Polymorphism', 'Encapsulation dan Abstraction', 'Abstraction dan Polymorphism'], a: 2, w: '' },
      { q: 'Fungsi UML berikut semuanya benar, KECUALI …', o: ['memodelkan program aplikasi', 'memvisualisasikan program aplikasi', 'mendokumentasikan program aplikasi', 'mengotomatisasikan pembuatan program aplikasi'], a: 3, w: 'UML adalah alat pemodelan, bukan pembuat program otomatis.' },
      { q: 'Kapan ‹assert› paling tepat digunakan dibandingkan ‹exception› (‹try/throw/catch›)?', o: ['Untuk memeriksa asumsi/pra-kondisi internal programmer saat debug (hilang dengan -DNDEBUG)', 'Untuk menangani kesalahan input pengguna pada aplikasi produksi', 'Untuk menggantikan seluruh percabangan if-else', 'Saat file eksternal tidak ditemukan di disk'], a: 0, w: 'assert ditujukan untuk mendeteksi cacat logika/asumsi internal saat debug, sedangkan exception dipakai untuk kondisi runtime/lingkungan/input yang perlu ditangani.' }
    ]
  };

  window.UAS_CODE = C;
  window.UAS_DATA = [P2021, P2122, P2425, P2526];
})();