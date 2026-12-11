/* Modul Fisika. Dimuat sebelum skrip utama di index.html. Skor: localStorage 'fs-skor'. */
(function(){
var R=String.raw, main=document.getElementById('main');
var Q=function(s){return document.querySelector(s)};
function sec(id,title,group,html){var s=document.createElement('section');s.className='chapter';s.id=id;s.dataset.title=title;s.dataset.group=group;s.innerHTML='<h1>'+title+'</h1>'+html;main.appendChild(s)}
function box(k,s){return '<div class="callout"><p><b>'+k+'</b> '+s+'</p></div>'}
function tb(rows){return '<table>'+rows.map(function(r,i){var c=i?'td':'th';return '<tr><'+c+'>'+r.split('|').join('</'+c+'><'+c+'>')+'</'+c+'></tr>'}).join('')+'</table>'}
var kuis=function(k){return '<h2>Kuis</h2><div class="fq" data-k="'+k+'"></div>'};

sec('fs-beranda','Beranda Fisika','Fisika',R`<p class="lead">Mulai dari bayangan sehari-hari, baru rumus. Baca bab, kerjakan kuis, lalu latihan campuran.</p>
<p><a href="#fs-optik">Optik</a>, <a href="#fs-kalor">Kalor</a>, <a href="#fs-termo">Termo dasar</a>, <a href="#fs-lanjut">Gas dan mesin</a>, <a href="#fs-latihan">Latihan</a></p>`+box('Cara hitung aman.','Tulis yang diketahui, samakan satuan, ubah suhu ke Kelvin, pilih rumus, lalu cek apakah hasilnya masuk akal.'));

sec('fs-optik','Optik: lensa dan lup','Fisika',R`<p>Cahaya berbelok saat masuk kaca karena lajunya melambat, seperti troli yang satu rodanya masuk pasir. Permukaan lengkung membuat semua sinar sejajar berbelok menuju satu titik: fokus F.</p>`+
'<div class="viz" data-v="lensa3d"></div>'+
R`$$\frac1s+\frac{n}{s'}=\frac{n-1}{R}\qquad f=\frac{R}{n-1}$$
$$\frac1f=(n-1)\left(\frac1{R_1}-\frac1{R_2}\right)=\frac1s+\frac1{s'}$$
<p>$s$ jarak benda, $s'$ jarak bayangan, $R$ jari-jari kelengkungan, $f$ jarak fokus (semuanya meter), $n$ indeks bias (tanpa satuan). $f=R/(n-1)$ berlaku untuk lensa plan-konveks ($R_2\to\infty$). Cermin: $f=R/2$.</p>
<p><b>Contoh.</b> $R=10$ cm, $n=1{,}5$: $f=10/0{,}5=20$ cm. Lup: $M=25/20=1{,}25$ kali.</p><h2>Lup</h2>
<p>Letakkan benda tepat di fokus. Sinar keluar sejajar, seolah datang dari sangat jauh, sehingga mata rileks (tidak berakomodasi).</p>`+
'<div class="viz" data-v="lup"></div>'+
R`$$M=\frac{25\ \text{cm}}{f}=\frac{25(n-1)}{R}$$`+box('Jebakan.','Pada M, f dan R wajib dalam cm. f kecil berarti perbesaran besar.')+box('Langkah UAS.','Tentukan tanda R (cembung terhadap sinar datang positif), hitung f dari persamaan pembuat lensa, baru M. Cek: n mendekati indeks medium berarti f membesar.')+kuis('optik'));

sec('fs-kalor','Perpindahan kalor','Fisika',R`<p>Kalor seperti uang yang pindah dari yang kaya (panas) ke yang miskin (dingin). Tanpa kebocoran, yang dilepas sama dengan yang diterima.</p>
$$Q_{lepas}=Q_{terima}\quad Q=mC\Delta T\quad Q=m\lambda$$
<p>$Q$ kalor (J), $m$ massa (kg), $C$ kalor jenis (J/kg·K), $\lambda$ kalor laten (J/kg). Suhu berubah: pakai $mC\Delta T$. Wujud berubah (suhu tetap): pakai $m\lambda$.</p>
<p><b>Contoh.</b> 1 kg air 80 °C dicampur 1 kg air 20 °C: $1\cdot C(80-T)=1\cdot C(T-20)$, jadi $T=50$ °C.</p><h2>Tiga cara kalor pindah</h2>`+
'<div class="viz" data-v="kalor"></div>'+
tb(['Cara|Bayangkan|Laju H (watt)',R`Konduksi (materi diam)|sendok memanas|$kA\,(T_H-T_C)/L$`,R`Konveksi (fluida bergerak)|kipas, air mendidih|$hA\,(T_s-T_\infty)$`,R`Radiasi (gelombang, bisa di vakum)|panas matahari|$e\sigma A\,(T^4-T_s^4)$`])+
R`<p>$k$ (W/m·K), $h$ (W/m²·K), $\sigma=5{,}67\times10^{-8}$ W/m²·K⁴, $e$ emisivitas 0 sampai 1, $A$ (m²), $L$ (m).</p>`+
box('Fluks atau laju?','Rumus papan tanpa A adalah fluks (W/m²). Kalikan A untuk laju (W). Konduksi ditulis −k ΔT/Δx: minus berarti kalor mengalir ke arah suhu turun. Radiasi wajib Kelvin.')+
'<h2>Pemuaian</h2><p>Partikel yang panas bergetar lebih lebar, jadi butuh tempat lebih.</p>'+
'<div class="viz" data-v="muai"></div>'+
R`$$\Delta L=L_0\alpha\Delta T\quad\Delta A=A_0\beta\Delta T\quad\Delta V=V_0\gamma\Delta T$$
<p>$\beta\approx2\alpha$, $\gamma\approx3\alpha$ (bahan isotropik); satuan α, β, γ adalah 1/K. Contoh: baja 10 m, α = 12×10⁻⁶ /K, naik 30 K: ΔL = 0,0036 m = 3,6 mm.</p>`+box('Catatan papan.','Tulisan 1 fase, 2 fase, ∞ fase tidak dijelaskan di ringkasan; jangan anggap sebagai definisi baku.')+kuis('kalor'));

sec('fs-termo','Termodinamika dasar','Fisika',tb(['Sistem|Massa|Energi|Contoh','Terbuka|bisa|bisa|panci tanpa tutup','Tertutup|tidak|bisa|botol tersegel','Terisolasi|tidak|tidak|termos ideal'])+
R`<h2>Hukum I</h2><p>Energi dalam $U$ seperti saldo: bertambah oleh kalor masuk $Q$ dan kerja yang dilakukan pada sistem $W$ (semua dalam J).</p>
$$\Delta U=Q+W\qquad W=-\int P\,dV$$
<p>Contoh: terima 100 J, gas memuai melawan 1×10⁵ Pa sebesar 0,0004 m³. $W=-40$ J, $\Delta U=60$ J.</p>`+box('Tanda.','Memuai: W negatif. Dimampatkan: W positif. Buku lain memakai ΔU = Q − W dengan W kerja oleh gas.')+
R`<h2>Adiabatik</h2><p>Tidak ada kalor lewat ($Q=0$), misalnya pompa ban ditekan cepat lalu memanas.</p>$$PV^\gamma=\text{konstan},\quad\gamma=C_p/C_v$$<p>Di sini γ bukan koefisien muai volume.</p>
<h2>Gibbs</h2>$$\Delta G=\Delta H-T\Delta S$$<p>ΔH kalor reaksi (J), ΔS perubahan ketidakteraturan (J/K), T dalam K. ΔG &lt; 0: spontan (pada T, P tetap); 0: setimbang; &gt; 0: tidak spontan.</p>
<h2>Clausius–Clapeyron</h2><p>Makin panas, makin banyak molekul kabur menjadi uap, jadi tekanan uap naik.</p>$$\ln\frac{P_2}{P_1}=-\frac{\Delta H}{R}\left(\frac1{T_2}-\frac1{T_1}\right)$$<p>ΔH (J/mol), R = 8,314 J/mol·K, T dalam K. Contoh air: P₁ = 1 atm di 373 K, ΔH = 40700 J/mol. Di 363 K ruas kanan ≈ −0,36, jadi P₂ ≈ 0,70 atm.</p><h2>Diagram fase</h2>`+
'<div class="viz" data-v="fase"></div>'+
'<p>Garis = dua fase setimbang. Titik tripel = tiga fase bersama. Melewati titik kritis, cair dan gas tak bisa dibedakan.</p>'+box('Langkah UAS.','Pilih sistem, tulis proses (Q = 0, V tetap, atau T tetap), tetapkan tanda Q dan W, samakan J dengan kJ, pakai Kelvin. Adiabatik reversibel juga memenuhi TV^(γ−1) = konstan.')+kuis('termo'));

sec('fs-lanjut','Gas nyata, mesin, dan AC','Fisika',R`$$PV=nRT\quad P_i=y_iP\quad C_i=\frac{n_i}{V}=\frac{P_i}{RT}\quad Z=\frac{Pv}{RT},\ v=\frac Vn$$
<p>P tekanan (Pa), V (m³), n (mol), T (K), R = 8,314 J/mol·K atau 0,082 L·atm/mol·K, y fraksi mol. Z = 1 berarti ideal; Z &lt; 1 tarikan antarmolekul dominan; Z &gt; 1 ukuran molekul dominan.</p>`+
'<div class="viz" data-v="z"></div>'+
R`<h2>van der Waals</h2>$$\left(P+\frac a{v^2}\right)(v-b)=RT$$<p><b>a</b> = lengketnya molekul (tarik-menarik, L²·atm/mol²). <b>b</b> = badan molekul yang memakan tempat (L/mol).</p>`+
'<div class="viz" data-v="mol3d"></div>'+
'<p>Untuk a, ukuran bukan satu-satunya faktor: ikatan hidrogen juga berperan. Nilai tabel (L²·atm/mol²): air ≈ 5,5; etanol ≈ 12; benzena ≈ 18 (dari referensi umum, bukan PDF).</p>'+
tb(['Dicari|Cara',R`P|$P=RT/(v-b)-a/v^2$`,R`T|$T=(P+a/v^2)(v-b)/R$`,'V atau v|persamaan kubik, pakai solver','a dan b|dua data, dua persamaan'])+
R`<p><b>Contoh a, b.</b> $5=\frac{24{,}6}{0{,}7-b}-\frac a{0{,}49}$ dan $10=\frac{28{,}7}{0{,}3-b}-\frac a{0{,}09}$. Dari persamaan 1: $a=0{,}49\left(\frac{24{,}6}{0{,}7-b}-5\right)$. Masukkan ke persamaan 2, solve: $b\approx0{,}181$, $a\approx20{,}8$.</p>
<h2>Mesin kalor dan AC</h2><p>Mesin: kalor mengalir panas ke dingin, sebagian dipetik jadi kerja. AC: memompa kalor dari dingin ke panas, perlu listrik, seperti pompa menaikkan air.</p>
$$\eta=\frac W{Q_h}=1-\frac{Q_c}{Q_h},\quad\eta_{max}=1-\frac{T_c}{T_h}$$
$$COP=\frac{Q_{in}}W,\ \ Q_{out}=Q_{in}+W,\ \ COP_{max}=\frac{T_c}{T_h-T_c}$$`+
'<div class="viz" data-v="carnot"></div>'+
R`<p>Sisi mendatar isotermal, sisi tegak adiabatik. Pompa kalor: $COP=Q_h/W=COP_{AC}+1$.</p>
<p><b>Contoh AC.</b> $Q_{in}=5000$ BTU/jam, 25 °C di dalam, 30 °C di luar. $COP_{max}=298/5=59{,}6$. $W>5000/59{,}6\approx84$ BTU/jam ≈ 24,6 W.</p>`+box('Jebakan.','Pembilang harus Kelvin (298, bukan 25). COP boleh lebih dari 1, efisiensi mesin tidak.')+box('Contoh AC.','Angka W > 100 di papan tidak mengikuti dari COP < 60; hitungan memberi W > 84 BTU/jam. Nilai PK juga tidak disebut.')+box('Langkah UAS.','Samakan satuan R dengan P dan v. Hitung v = V/n dulu. Untuk v dari vdW, mulai tebakan dari RT/P lalu pakai solver kalkulator. Syarat fisik: v > b.')+kuis('lanjut'));

/* soal: [pertanyaan, opsi (pertama = benar), alasan] */
var S={optik:[['Lensa bikonveks n = 1,5, |R₁| = 20 cm, |R₂| = 30 cm. f = …',['24 cm','120 cm','40 cm'],'R₂ negatif: 1/f = 0,5(1/20 + 1/30).'],['Lup plan-konveks n = 1,52, R = 7,8 cm, mata tak berakomodasi. M ≈ …',['1,67','3,2','2,67'],'f = 7,8/0,52 = 15 cm; M = 25/15.'],['Lensa kaca n = 1,50 (f = 10 cm di udara) dicelup ke air n = 1,33. f menjadi sekitar …',['39 cm','10 cm','7,5 cm'],'Ganti (n−1) dengan (n/n_air − 1) = 0,128.']],
kalor:[['0,2 kg es 0 °C + 0,5 kg air 40 °C, terisolasi. L = 334 kJ/kg, c = 4,19 kJ/kg·K. Suhu akhir ≈ …',['5,8 °C','0 °C, es tersisa','28,6 °C'],'Air memberi 83,8 kJ, lebur 66,8 kJ, sisa memanaskan 0,7 kg.'],['Dinding 10 m², tebal 0,2 m, k = 0,8; h = 10 di kedua sisi; beda suhu udara 20 K (SI). H ≈ …',['444 W','800 W','1000 W'],'Hambatan seri: q = 20/(0,1 + 0,25 + 0,1).'],['Kulit 33 °C, ruang 20 °C, e = 0,9, A = 1,5 m². Radiasi netto ≈ …',['107 W','0,08 W','670 W'],'Pakai 306 K dan 293 K, kurangkan pangkat empatnya.']],
termo:[['Gas menyerap 1000 J dan memuai 2 L → 5 L melawan 2 bar. ΔU = …',['+400 J','+1600 J','+994 J'],'W = −(2×10⁵)(3×10⁻³) = −600 J.'],['Udara (γ = 1,4) 300 K dikompresi adiabatik reversibel ke V/8. T akhir ≈ …',['689 K','300 K','2400 K'],'TV^(γ−1) tetap: 300×8^0,4.'],['Air, ΔH = 40,7 kJ/mol. Titik didih pada 2 atm ≈ …',['394 K','746 K','355 K'],'1/T₂ = 1/373 − R ln2/ΔH.'],['Plot ln P terhadap 1/T berupa garis dengan gradien −4895 K. ΔH uap ≈ …',['40,7 kJ/mol','4,9 kJ/mol','−40,7 kJ/mol'],'Gradien = −ΔH/R.'],['ΔH = 178 kJ, ΔS = 161 J/K (anggap tetap). Spontan bila …',['T > 1106 K','T < 1106 K','T > 1,1 K'],'ΔG < 0; samakan kJ dan J.']],
lanjut:[['CO₂: 2 mol, 5 L, 300 K, a = 3,64, b = 0,0427. P vdW ≈ …',['9,4 atm','9,8 atm','4,3 atm'],'v = 2,5 L/mol; 24,6/2,457 − 3,64/6,25.'],['Gas pada P sedang punya Z = 0,85. Artinya …',['v lebih kecil dari ideal, tarikan dominan','tolakan dominan','tekanan parsial nol'],'Z = v/v_ideal pada P, T sama.'],['Campuran 5 bar, 300 K, y = 0,2. Konsentrasi komponen ≈ …',['40 mol/m³','200 mol/m³','0,40 mol/m³'],'C = yP/RT = 10⁵/(8,314×300).'],['Mengapa a benzena > a air walau air berikatan hidrogen?',['elektron benzena banyak dan mudah terpolarisasi','benzena sangat polar','b air lebih besar'],'Gaya dispersi molekul besar bisa kuat secara total.'],['AC 12000 BTU/jam, COP nyata 3,2. Kalor dibuang ke luar ≈ …',['4,6 kW','3,5 kW','2,4 kW'],'3517 W + 3517/3,2 W.'],['Klaim: pendingin COP 13 antara 295 K dan 320 K. Ini …',['mustahil, batasnya 11,8','mungkin, karena COP > 1','mustahil, COP maksimum 1'],'295/25 = 11,8.']]};
/* isian numerik: [pertanyaan, jawaban], toleransi 1% */
var I=[['Titik pada diagram P-T tempat tiga fase setimbang disebut titik … (1 = tripel, 2 = kritis)',1],['12000 BTU/jam = … W (1 BTU/jam = 0,293 W)',3516],['Lup M = 5, n = 1,5, plan-konveks. R (cm) =',2.5],['3 mol dalam 12 L. v (L/mol) =',4],['Udara y_O2 = 0,21, P = 101,3 kPa. P_O2 (kPa) =',21.27],['Sistem melepas kalor 200 J dan dikenai kerja 350 J. ΔU (J) =',150],['COP Carnot AC, dalam 24 °C, luar 36 °C =',24.76],['P = 50 atm, v = 0,40 L/mol, T = 300 K, R = 0,082. Z =',0.813],['Pelat 100 cm², α = 12×10⁻⁶ /K, ΔT = 50 K. ΔA (cm²) =',0.12]];

sec('fs-latihan','Latihan campuran Fisika','Latihan','<p>Semua soal pilihan ganda, urutan diacak.</p><div class="fq" data-k="campur"></div>');
sec('fs-isian','Isian hitungan','Latihan',I.map(function(x,i){return '<p class="fi"><label>'+x[0]+' <input data-i="'+i+'" autocomplete="off"></label> <span></span></p>'}).join('')+'<button type="button" class="btn" id="fiCek">Periksa</button>');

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
function engine(){var secs=[].slice.call(main.querySelectorAll('section.chapter')),nav=Q('#navList'),NUM={'fs-optik':1,'fs-kalor':2,'fs-termo':3,'fs-lanjut':4},g='',h='';
 secs.forEach(function(c,i){var d=c.dataset,pv=secs[i-1],nx=secs[i+1],e=document.createElement('p'),pg=document.createElement('div');
  e.className='eyebrow';e.textContent=NUM[c.id]?d.group+' · Bab '+NUM[c.id]:d.group;c.insertBefore(e,c.firstChild);
  pg.className='pager';pg.innerHTML=(pv?'<a href="#'+pv.id+'"><small>← Sebelumnya</small>'+pv.dataset.title+'</a>':'')+(nx?'<a class="nx" href="#'+nx.id+'"><small>Berikutnya →</small>'+nx.dataset.title+'</a>':'');c.appendChild(pg);
  if(d.group!==g){if(g)h+='</div>';g=d.group;h+='<div class="ng"><p class="nav-g">'+g+'</p>'}
  h+='<a href="#'+c.id+'" data-id="'+c.id+'"><span class="num">'+(NUM[c.id]?'0'+NUM[c.id]:c.id==='fs-beranda'?'⌂':'✎')+'</span><span>'+d.title+'<span class="tick"></span></span></a>'});
 nav.innerHTML=h+'</div>';
 var side=Q('#side'),sc=Q('#scrim'),bt=Q('#menuBtn'),close=function(){side.classList.remove('open');sc.hidden=true;bt.setAttribute('aria-expanded','false')};
 bt.onclick=function(){var o=side.classList.toggle('open');sc.hidden=!o;bt.setAttribute('aria-expanded',o)};sc.onclick=close;
 var first=true;function route(){var el=document.getElementById(decodeURIComponent(location.hash.slice(1))),tg=el&&el.classList.contains('chapter')?el:secs[0];
  secs.forEach(function(c){c.hidden=c!==tg});nav.querySelectorAll('a').forEach(function(a){if(a.dataset.id===tg.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});close();if(!first)scrollTo(0,0);first=false}
 Q('#navSearch').oninput=function(e){var q=e.target.value.toLowerCase();nav.querySelectorAll('.ng').forEach(function(g){var any=false;g.querySelectorAll('a').forEach(function(a){var s=!q||a.textContent.toLowerCase().indexOf(q)>-1;a.hidden=!s;if(s)any=true});g.hidden=!any})};
 var root=document.documentElement;try{var th=localStorage.getItem('pd-tema');if(th)root.setAttribute('data-theme',th)}catch(e){}
 Q('#themeBtn').onclick=function(){var c=root.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),x=c==='dark'?'light':'dark';root.setAttribute('data-theme',x);try{localStorage.setItem('pd-tema',x)}catch(e){}};
 addEventListener('hashchange',route);route();paint()}
document.addEventListener('DOMContentLoaded',function(){
 document.querySelectorAll('.fq').forEach(quiz);math(main);
 Q('#fiCek').onclick=function(){var n=0;document.querySelectorAll('.fi input').forEach(function(e){var k=I[e.dataset.i][1],v=Number(e.value.trim().replace(',','.')),g=e.value.trim()!==''&&Math.abs(v-k)<=Math.abs(k)*0.01;n+=g;e.closest('p').lastChild.textContent=g?'✓ benar':'✗ jawaban: '+String(k).replace('.',',')});save('fs-isian',n,I.length)};
 engine()});
})();