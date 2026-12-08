/* Modul Fisika. Dimuat sebelum skrip utama di index.html. Skor: localStorage 'fs-skor'. */
(function(){
var R=String.raw, main=document.getElementById('main');
var Q=function(s){return document.querySelector(s)};
/* helper SVG */
function svg(label,body){return '<figure class="fig"><svg viewBox="0 0 320 170" role="img" aria-label="'+label+'">'+body+'</svg><figcaption>'+label+'</figcaption></figure>'}
function p(d,c){return '<path class="'+(c||'')+'" d="'+d+'"/>'}
function t(x,y,s){return '<text x="'+x+'" y="'+y+'">'+s+'</text>'}
function o(x,y,r,c){return '<circle class="'+(c||'')+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>'}
function sec(id,title,group,html){var s=document.createElement('section');s.className='chapter';s.id=id;s.dataset.title=title;s.dataset.group=group;s.innerHTML='<h1>'+title+'</h1>'+html;main.appendChild(s)}
function box(k,s){return '<div class="callout"><p><b>'+k+'</b> '+s+'</p></div>'}
function tb(rows){return '<table>'+rows.map(function(r,i){var c=i?'td':'th';return '<tr><'+c+'>'+r.split('|').join('</'+c+'><'+c+'>')+'</'+c+'></tr>'}).join('')+'</table>'}
var kuis=function(k){return '<h2>Kuis</h2><div class="fq" data-k="'+k+'"></div>'};

sec('fs-beranda','Beranda Fisika','Fisika',R`<p class="lead">Mulai dari bayangan sehari-hari, baru rumus. Baca bab, kerjakan kuis, lalu latihan campuran.</p>
<p><a href="#fs-optik">Optik</a>, <a href="#fs-kalor">Kalor</a>, <a href="#fs-termo">Termo dasar</a>, <a href="#fs-lanjut">Gas dan mesin</a>, <a href="#fs-ragu">Yang perlu dikonfirmasi</a>, <a href="#fs-latihan">Latihan</a></p>`+box('Cara hitung aman.','Tulis yang diketahui, samakan satuan, ubah suhu ke Kelvin, pilih rumus, lalu cek apakah hasilnya masuk akal.'));

sec('fs-optik','Optik: lensa dan lup','Fisika',R`<p>Cahaya berbelok saat masuk kaca karena lajunya melambat, seperti troli yang satu rodanya masuk pasir. Permukaan lengkung membuat semua sinar sejajar berbelok menuju satu titik: fokus F.</p>`+
svg('Sinar sejajar berkumpul di fokus F',p('M100 25V145Q160 85 100 25','f')+p('M10 50H125L250 85M10 85H250M10 120H125L250 85','r')+o(250,85,3)+t(255,80,'F')+t(170,160,'jarak fokus f'))+
R`$$\frac1s+\frac{n}{s'}=\frac{n-1}{R}\qquad f=\frac{R}{n-1}$$
$$\frac1f=(n-1)\left(\frac1{R_1}-\frac1{R_2}\right)=\frac1s+\frac1{s'}$$
<p>$s$ jarak benda, $s'$ jarak bayangan, $R$ jari-jari kelengkungan, $f$ jarak fokus (semuanya meter), $n$ indeks bias (tanpa satuan). $f=R/(n-1)$ berlaku untuk lensa plan-konveks ($R_2\to\infty$). Cermin: $f=R/2$.</p>
<p><b>Contoh.</b> $R=10$ cm, $n=1{,}5$: $f=10/0{,}5=20$ cm. Lup: $M=25/20=1{,}25$ kali.</p><h2>Lup</h2>
<p>Letakkan benda tepat di fokus. Sinar keluar sejajar, seolah datang dari sangat jauh, sehingga mata rileks (tidak berakomodasi).</p>`+
svg('Lup: benda di F, mata melihat sinar sejajar',p('M130 20Q150 80 130 140Q110 80 130 20','f')+p('M10 100H310')+p('M60 100V65','r')+p('M60 65H130L290 135M60 65L270 157','r')+o(60,100,3)+t(55,118,'F')+t(35,55,'benda')+t(265,100,'mata'))+
R`$$M=\frac{25\ \text{cm}}{f}=\frac{25(n-1)}{R}$$`+box('Jebakan.','Pada M, f dan R wajib dalam cm. f kecil berarti perbesaran besar.')+kuis('optik'));

sec('fs-kalor','Perpindahan kalor','Fisika',R`<p>Kalor seperti uang yang pindah dari yang kaya (panas) ke yang miskin (dingin). Tanpa kebocoran, yang dilepas sama dengan yang diterima.</p>
$$Q_{lepas}=Q_{terima}\quad Q=mC\Delta T\quad Q=m\lambda$$
<p>$Q$ kalor (J), $m$ massa (kg), $C$ kalor jenis (J/kg·K), $\lambda$ kalor laten (J/kg). Suhu berubah: pakai $mC\Delta T$. Wujud berubah (suhu tetap): pakai $m\lambda$.</p>
<p><b>Contoh.</b> 1 kg air 80 °C dicampur 1 kg air 20 °C: $1\cdot C(80-T)=1\cdot C(T-20)$, jadi $T=50$ °C.</p><h2>Tiga cara kalor pindah</h2>`+
svg('Konduksi, konveksi, radiasi',p('M10 70H90V100H10Z','f')+p('M15 85H85','r')+p('M120 120H200')+p('M135 110q-15-25 0-50M165 110q15-25 0-50M185 110q-12-25 0-50','r')+o(235,85,14,'f')+o(300,85,10)+p('M252 85q6-10 12 0t12 0t12 0','r')+t(15,140,'konduksi')+t(130,140,'konveksi')+t(240,140,'radiasi'))+
tb(['Cara|Bayangkan|Laju H (watt)',R`Konduksi (materi diam)|sendok memanas|$kA\,(T_H-T_C)/L$`,R`Konveksi (fluida bergerak)|kipas, air mendidih|$hA\,(T_s-T_\infty)$`,R`Radiasi (gelombang, bisa di vakum)|panas matahari|$e\sigma A\,(T^4-T_s^4)$`])+
R`<p>$k$ (W/m·K), $h$ (W/m²·K), $\sigma=5{,}67\times10^{-8}$ W/m²·K⁴, $e$ emisivitas 0 sampai 1, $A$ (m²), $L$ (m).</p>`+
box('Fluks atau laju?','Rumus papan tanpa A adalah fluks (W/m²). Kalikan A untuk laju (W). Konduksi ditulis −k ΔT/Δx: minus berarti kalor mengalir ke arah suhu turun. Radiasi wajib Kelvin.')+
'<h2>Pemuaian</h2><p>Partikel yang panas bergetar lebih lebar, jadi butuh tempat lebih.</p>'+
svg('Batang memanjang saat dipanaskan',p('M20 40H220V60H20Z','f')+p('M20 100H260V120H20Z','f')+p('M220 30V130M260 30V130')+t(100,30,'L₀ pada T')+t(80,145,'pada T + ΔT')+t(232,80,'ΔL'))+
R`$$\Delta L=L_0\alpha\Delta T\quad\Delta A=A_0\beta\Delta T\quad\Delta V=V_0\gamma\Delta T$$
<p>$\beta\approx2\alpha$, $\gamma\approx3\alpha$ (bahan isotropik); satuan α, β, γ adalah 1/K. Contoh: baja 10 m, α = 12×10⁻⁶ /K, naik 30 K: ΔL = 0,0036 m = 3,6 mm.</p>`+kuis('kalor'));

sec('fs-termo','Termodinamika dasar','Fisika',tb(['Sistem|Massa|Energi|Contoh','Terbuka|bisa|bisa|panci tanpa tutup','Tertutup|tidak|bisa|botol tersegel','Terisolasi|tidak|tidak|termos ideal'])+
R`<h2>Hukum I</h2><p>Energi dalam $U$ seperti saldo: bertambah oleh kalor masuk $Q$ dan kerja yang dilakukan pada sistem $W$ (semua dalam J).</p>
$$\Delta U=Q+W\qquad W=-\int P\,dV$$
<p>Contoh: terima 100 J, gas memuai melawan 1×10⁵ Pa sebesar 0,0004 m³. $W=-40$ J, $\Delta U=60$ J.</p>`+box('Tanda.','Memuai: W negatif. Dimampatkan: W positif. Buku lain memakai ΔU = Q − W dengan W kerja oleh gas.')+
R`<h2>Adiabatik</h2><p>Tidak ada kalor lewat ($Q=0$), misalnya pompa ban ditekan cepat lalu memanas.</p>$$PV^\gamma=\text{konstan},\quad\gamma=C_p/C_v$$<p>Di sini γ bukan koefisien muai volume.</p>
<h2>Gibbs</h2>$$\Delta G=\Delta H-T\Delta S$$<p>ΔH kalor reaksi (J), ΔS perubahan ketidakteraturan (J/K), T dalam K. ΔG &lt; 0: spontan (pada T, P tetap); 0: setimbang; &gt; 0: tidak spontan.</p>
<h2>Clausius–Clapeyron</h2><p>Makin panas, makin banyak molekul kabur menjadi uap, jadi tekanan uap naik.</p>$$\ln\frac{P_2}{P_1}=-\frac{\Delta H}{R}\left(\frac1{T_2}-\frac1{T_1}\right)$$<p>ΔH (J/mol), R = 8,314 J/mol·K, T dalam K. Contoh air: P₁ = 1 atm di 373 K, ΔH = 40700 J/mol. Di 363 K ruas kanan ≈ −0,36, jadi P₂ ≈ 0,70 atm.</p><h2>Diagram fase</h2>`+
svg('Diagram fase P-T',p('M30 10V145H310')+p('M40 140Q100 125 120 95L135 15M120 95Q190 80 260 35','r')+o(120,95,4)+o(260,35,4)+t(55,60,'Padat')+t(165,55,'Cair')+t(220,115,'Gas')+t(125,110,'titik tripel')+t(235,25,'titik kritis')+t(10,15,'P')+t(300,162,'T'))+
'<p>Garis = dua fase setimbang. Titik tripel = tiga fase bersama. Melewati titik kritis, cair dan gas tak bisa dibedakan.</p>'+kuis('termo'));

sec('fs-lanjut','Gas nyata, mesin, dan AC','Fisika',R`$$PV=nRT\quad P_i=y_iP\quad C_i=\frac{n_i}{V}=\frac{P_i}{RT}\quad Z=\frac{Pv}{RT},\ v=\frac Vn$$
<p>P tekanan (Pa), V (m³), n (mol), T (K), R = 8,314 J/mol·K atau 0,082 L·atm/mol·K, y fraksi mol. Z = 1 berarti ideal; Z &lt; 1 tarikan antarmolekul dominan; Z &gt; 1 ukuran molekul dominan.</p>`+
svg('Z terhadap P',p('M30 10V145H310')+p('M30 70H300')+p('M30 70C90 125 150 130 290 20','r')+t(220,85,'ideal Z = 1')+t(90,135,'gas nyata')+t(12,20,'Z')+t(300,162,'P'))+
R`<h2>van der Waals</h2>$$\left(P+\frac a{v^2}\right)(v-b)=RT$$<p><b>a</b> = lengketnya molekul (tarik-menarik, L²·atm/mol²). <b>b</b> = badan molekul yang memakan tempat (L/mol).</p>`+
svg('Ukuran: air < etanol < benzena (b makin besar)',o(50,85,14,'f')+o(140,85,25,'f')+o(250,85,38,'f')+t(40,145,'air')+t(120,145,'etanol')+t(225,145,'benzena'))+
'<p>Untuk a, ukuran bukan satu-satunya faktor: ikatan hidrogen juga berperan. Nilai tabel (L²·atm/mol²): air ≈ 5,5; etanol ≈ 12; benzena ≈ 18 (dari referensi umum, bukan PDF).</p>'+
tb(['Dicari|Cara',R`P|$P=RT/(v-b)-a/v^2$`,R`T|$T=(P+a/v^2)(v-b)/R$`,'V atau v|persamaan kubik, pakai solver','a dan b|dua data, dua persamaan'])+
R`<p><b>Contoh a, b.</b> $5=\frac{24{,}6}{0{,}7-b}-\frac a{0{,}49}$ dan $10=\frac{28{,}7}{0{,}3-b}-\frac a{0{,}09}$. Dari persamaan 1: $a=0{,}49\left(\frac{24{,}6}{0{,}7-b}-5\right)$. Masukkan ke persamaan 2, solve: $b\approx0{,}181$, $a\approx20{,}8$.</p>
<h2>Mesin kalor dan AC</h2><p>Mesin: kalor mengalir panas ke dingin, sebagian dipetik jadi kerja. AC: memompa kalor dari dingin ke panas, perlu listrik, seperti pompa menaikkan air.</p>
$$\eta=\frac W{Q_h}=1-\frac{Q_c}{Q_h},\quad\eta_{max}=1-\frac{T_c}{T_h}$$
$$COP=\frac{Q_{in}}W,\ \ Q_{out}=Q_{in}+W,\ \ COP_{max}=\frac{T_c}{T_h-T_c}$$`+
svg('Carnot terbalik pada diagram T-S (berlawanan jarum jam)',p('M40 10V145H310')+p('M90 120H250V40H90V120','r')+p('M165 115l10 5-10 5M175 35l-10 5 10 5M245 85l5-10 5 10M85 75l5 10 5-10','r')+t(120,137,'Q masuk di Tc')+t(120,30,'Q keluar di Th')+t(130,85,'W masuk')+t(12,20,'T')+t(300,162,'S'))+
R`<p>Sisi mendatar isotermal, sisi tegak adiabatik. Pompa kalor: $COP=Q_h/W=COP_{AC}+1$.</p>
<p><b>Contoh AC.</b> $Q_{in}=5000$ BTU/jam, 25 °C di dalam, 30 °C di luar. $COP_{max}=298/5=59{,}6$. $W>5000/59{,}6\approx84$ BTU/jam ≈ 24,6 W.</p>`+box('Jebakan.','Pembilang harus Kelvin (298, bukan 25). COP boleh lebih dari 1, efisiensi mesin tidak.')+kuis('lanjut'));

sec('fs-ragu','Yang perlu dikonfirmasi ke dosen','Fisika',tb(['Hal|Status','Isi Termo nomor 3 dan 4|pembagian dibuat penyusun ringkasan; dosen hanya menyebut ada soal mesin','Catatan 1 fase, 2 fase, ∞ fase|arti tidak dijelaskan; tafsiran medium diam, padat-fluida, tanpa medium belum pasti','Tanda W|slide: ΔU = Q + W; pastikan di soal','Contoh AC|papan menulis W > 100, hitungan memberi W > 83 sampai 84 BTU/jam','AC “PK”|nilai PK tidak disebut','Rumus mesin kalor tambahan (bagian 4.9)|tidak tertulis di papan','Angka a ≈ 20,8 dan b ≈ 0,181|hitungan penyusun ringkasan']));

/* soal: [pertanyaan, opsi (pertama = benar), alasan] */
var S={optik:[['R = 20 cm, n = 1,5 (plan-konveks). f = …',['40 cm','10 cm','30 cm'],'f = 20/0,5.'],['Mata rileks memakai lup bila benda berada …',['di titik fokus','di 25 cm','di 2f'],'Sinar keluar sejajar.'],['f = 5 cm. M = …',['5','0,2','125'],'25/5.']],
kalor:[['Es mencair pada 0 °C. Rumusnya …',['Q = mλ','Q = mCΔT','Q = hAΔT'],'Fase berubah, suhu tetap.'],['Kalor matahari sampai ke bumi lewat …',['radiasi','konduksi','konveksi'],'Ruang hampa.'],['Suhu mutlak benda digandakan. Pancaran radiasinya menjadi … kali',['16','2','4'],'Sebanding T⁴.']],
termo:[['Gas memuai. Menurut ΔU = Q + W, nilai W …',['negatif','positif','nol'],'Sistem mengeluarkan energi.'],['Botol tersegel termasuk sistem …',['tertutup','terbuka','terisolasi'],'Energi masih bisa lewat.'],['ΔH = 10 kJ, ΔS = 50 J/K, T = 300 K. ΔG = …',['−5 kJ','+25 kJ','−14990 kJ'],'10 − 300×0,05.']],
lanjut:[['Konstanta b mengoreksi …',['volume molekul','gaya tarik','suhu'],'v − b.'],['Th = 600 K, Tc = 300 K. Efisiensi maksimum …',['50%','100%','200%'],'1 − 300/600.'],['Tc = 300 K, Th = 310 K. COP maksimum AC …',['30','31','0,03'],'300/10.']]};
/* isian: [pertanyaan, jawaban diterima] */
var I=[['27 °C = … K',['300','300,15']],['Satuan fluks kalor',['W/m2','W/m²']],['γ ≈ … α',['3']],['Pada adiabatik, Q = …',['0']],['Z gas ideal',['1']],['Qin = 900 J, W = 300 J. COP =',['3']],['Qin = 900 J, W = 300 J. Qout (J) =',['1200']],['Langkah: f = 10 cm, M =',['2,5']],['Satuan konduktivitas k',['W/mK','W/m.K','W/(m.K)','W/m·K']]];

sec('fs-latihan','Latihan campuran Fisika','Latihan','<p>Semua soal pilihan ganda, urutan diacak.</p><div class="fq" data-k="campur"></div>');
sec('fs-isian','Isian rumus dan satuan','Latihan',I.map(function(x,i){return '<p class="fi"><label>'+x[0]+' <input data-i="'+i+'" autocomplete="off"></label> <span></span></p>'}).join('')+'<button type="button" class="btn" id="fiCek">Periksa</button>');

var load=function(){try{return JSON.parse(localStorage.getItem('fs-skor')||'{}')}catch(e){return{}}};
function save(id,s,tot){var d=load();d[id]={s:s,t:tot};try{localStorage.setItem('fs-skor',JSON.stringify(d))}catch(e){}paint()}
function paint(){var d=load();document.querySelectorAll('[data-id^="fs-"]').forEach(function(a){var r=d[a.dataset.id],e=a.querySelector('.tick,.sc');if(e)e.textContent=r?r.s+'/'+r.t:''})}
function math(el){if(window.renderMathInElement)renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}]})}
var mix=function(a){return a.map(function(x){return[Math.random(),x]}).sort(function(a,b){return a[0]-b[0]}).map(function(x){return x[1]})};
function quiz(h){var k=h.dataset.k,list=k==='campur'?mix([].concat(S.optik,S.kalor,S.termo,S.lanjut)):S[k],done=0,ok=0,id=k==='campur'?'fs-latihan':'fs-'+k;
 h.innerHTML='<div class="qz"></div><p class="q-sum"><span></span><button type="button" class="btn ghost">Ulangi</button></p>';
 h.querySelector('button').onclick=function(){quiz(h);math(h)};
 list.forEach(function(x,n){var q=document.createElement('div');q.className='q';q.innerHTML='<p class="q-t">'+(n+1)+'. '+x[0]+'</p><div class="q-o"></div>';
  mix(x[1]).forEach(function(v){var b=document.createElement('button');b.type='button';b.className='opt';b.textContent=v;b.onclick=function(){var good=v===x[1][0];
   q.querySelectorAll('.opt').forEach(function(z){z.disabled=true;if(z.textContent===x[1][0])z.classList.add('ok')});if(!good)b.classList.add('no');else ok++;done++;
   q.insertAdjacentHTML('beforeend','<p class="q-w '+(good?'good':'bad')+'">'+(good?'Benar. ':'Belum tepat. ')+x[2]+'</p>');
   h.querySelector('.q-sum span').textContent='Skor '+ok+'/'+list.length;if(done===list.length)save(id,ok,list.length)};q.lastChild.appendChild(b)});
  h.firstChild.appendChild(q)})}
function subject(){var f=location.hash.indexOf('#fs-')===0;document.body.dataset.s=f?'f':'p';document.querySelectorAll('.subj a').forEach(function(a,i){if((i===1)===f)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});paint()}
document.addEventListener('DOMContentLoaded',function(){
 document.querySelectorAll('.fq').forEach(quiz);math(main);
 var norm=function(s){return s.replace(/\s/g,'').replace('.',',').toLowerCase()};
 Q('#fiCek').onclick=function(){var n=0;document.querySelectorAll('.fi input').forEach(function(e){var a=I[e.dataset.i][1],g=a.some(function(v){return norm(v)===norm(e.value)});n+=g;e.closest('p').lastChild.textContent=g?'✓ benar':'✗ jawaban: '+a[0]});save('fs-isian',n,I.length)};
 window.addEventListener('hashchange',subject);subject()});
})();
