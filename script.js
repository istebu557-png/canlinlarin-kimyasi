// ---------- Basit Etkilesimli Test ----------
const sorular = [
  {
    q: "Karbonun organik moleküllerin temelini oluşturmasının nedeni nedir?",
    s: ["Sudayken H+ vermesi", "4 değerlik bağı kurabilmesi", "Polar bir molekül olması", "Kolayca buharlaşması"],
    c: 1,
    e: "Karbonun 4 bağlı yapabilmesi, uzun zincir ve halkalar oluşturarak devasa organik moleküllerin yapılmasını sağlar."
  },
  {
    q: "Aşağıdaki karbonhidrat çiftlerinden hangisi disakkarit - yapısı doğru eşleştirilmiştir?",
    s: ["Sakkaroz → Glikoz + Fruktoz", "Maltoz → Glikoz + Galaktoz", "Laktoz → Fruktoz + Galaktoz", "Nişasta → Glikoz + Glikojen"],
    c: 0,
    e: "Sakkaroz = glikoz + fruktoz. Maltoz = glikoz + glikoz, laktoz = glikoz + galaktoz."
  },
  {
    q: "Bir besinde nişasta olduğunu nasıl anlarız?",
    s: ["Benedict çözeltisi ekleriz", "İyot damlatırız; mor-mavi renge döner", "Laktoz testi yaparız", "Köpürtürüz"],
    c: 1,
    e: "Nişasta + iyot → mor-mavi renge döner. Bu klasik bir test örneğidir."
  },
  {
    q: "Canlıdaki yedek enerji deposu olarak hangi polisakkaritler gösterilir?",
    s: ["Selüloz ve kitin", "Nişasta ve glikojen", "Sakkaroz ve maltoz", "Riboz ve deoksiriboz"],
    c: 1,
    e: "Nişasta bitkilerde, glikojen hayvanlarda enerji deposu olarak kullanılır. Selüloz ve kitin ise yapısal karbonhidratlardır."
  },
  {
    q: "Canlıda suaminasyon (hidroliz) tepkimesi örneği aşağıdakilerden hangisidir?",
    s: ["Bir maltoz molekülü + su → 2 glikoz",
        "Glikoz + glikoz → maltoz + su",
        "Amino asit + amino asit → dipeptit + su",
        "Gliserol + 3 yağ asidi → trigliserit + 3 su"],
    c: 0,
    e: "Suaminasyon = su eklenerek büyük molekülün küçülmesi. Diğer şıklarda su açığı (kondanzasyon) var."
  },
  {
    q: "Yağların enerji deposu görevi görmesinin temel nedeni nedir?",
    s: ["Suda kolay çözünmeleri", "Karbonhidrattan daha fazla hidrojen, daha az oksijen içirmeleri", "Azot içermeleri", "Enzim olabilmeleri"],
    c: 1,
    e: "Yağlar daha fazla hidrojen içerdiğinden oksijenle yanınca çok daha fazla enerji (9 kcal/g) açığa çıkarır."
  },
  {
    q: "Aşağıdakilerden hangisi bir steroid örneğidir?",
    s: ["Trigliserit", "Fosfolipit", "Kolesterol", "Glikojen"],
    c: 2,
    e: "Kolesterol, C ve D vitaminleri ve cinsiyet hormonları steroid grubundadır."
  },
  {
    q: "Proteinlerin hangi elementleri içerdiği doğru olarak verilmiştir?",
    s: ["Sadece C-H-O", "C-H-O-N", "C-H-O-N-P", "C-H-O-S"],
    c: 1,
    e: "Proteinler azot (N) içerir; bazılarında kükürt (S) da bulunur. P, nükleik asitlerde vardır."
  },
  {
    q: "İki amino asidin birleşmesi sonucunda ne oluşur?",
    s: ["Dipeptit + su", "Trigliserit + gliserol", "Nükleotit", "Monosakkarit"],
    c: 0,
    e: "Kondanzasyon (su açığı) tepkimesiyle peptit bağı kurulur ve bir su molekülü açığa çıkar."
  },
  {
    q: "Enzimlerle ilgili aşağıdakilerden hangisi YANLIŞTIR?",
    s: ["Hep proteindir", "Tepkimeden etkilenmeden tekrar tekrar çalışır", "Her protein bir enzimdir", "Yüksek sıcaklıkta denatüre olabilir"],
    c: 2,
    e: "Tüm enzimler proteindir ama her protein enzim değildir; örneğin hemoglobin bir proteindir, enzim değildir."
  },
  {
    q: "İnsan kanının pH değeri yaklaşık olarak nasıl bir aralıktadır?",
    s: ["6,0 – 6,5 (asidik)", "7,35 – 7,45 (hafif bazik)", "8,5 – 9,0 (bazik)", "5,0 – 5,5 (asidik)"],
    c: 1,
    e: "Kan pH'ı 7,35–7,45 arasında hafif bazik tutulur; bu denge çok önemlidir."
  },
  {
    q: "Midede proteinlerin parçalanmasını sağlayan enzim hangisidir?",
    s: ["Amilaz", "Lipaz", "Pepsin", "Laktaz"],
    c: 2,
    e: "Pepsin mide enzimidir; asidik ortamda proteinleri parçalar. Amilaz nişastayı, lipaz yağı, laktaz laktozu parçalar."
  }
];

const quizDiv = document.getElementById("quiz");

sorular.forEach((s, i) => {
  const card = document.createElement("div");
  card.className = "q-card";
  card.id = "q" + i;
  let html = "<h4>" + (i + 1) + ". " + s.q + "</h4>";
  s.s.forEach((sec, j) => {
    html += "<label><input type='radio' name='q" + i + "' value='" + j + "'>" + sec + "</label>";
  });
  html += "<div class='q-explain' id='e" + i + "'>💡 " + s.e + "</div>";
  card.innerHTML = html;
  quizDiv.appendChild(card);
});

document.getElementById("checkQuiz").addEventListener("click", () => {
  let dogru = 0;
  sorular.forEach((s, i) => {
    const secili = document.querySelector("input[name='q" + i + "']:checked");
    const card = document.getElementById("q" + i);
    card.classList.remove("correct", "wrong");
    if (secili) {
      if (parseInt(secili.value) === s.c) {
        dogru++;
        card.classList.add("correct");
      } else {
        card.classList.add("wrong");
      }
    } else {
      card.classList.add("wrong");
    }
    document.getElementById("e" + i).style.display = "block";
  });
  const sonuc = document.getElementById("quizResult");
  sonuc.textContent = "Skorun: " + dogru + " / " + sorular.length +
    (dogru === sorular.length ? " 🎉 Mükemmel!" : dogru >= sorular.length / 2 ? " 👍 İyi gidiyorsun!" : " 📖 Konuyu tekrar okumayı dene.");
});

document.getElementById("resetQuiz").addEventListener("click", () => {
  document.querySelectorAll("input[type='radio']").forEach(r => r.checked = false);
  document.querySelectorAll(".q-card").forEach(c => c.classList.remove("correct", "wrong"));
  document.querySelectorAll(".q-explain").forEach(e => e.style.display = "none");
  document.getElementById("quizResult").textContent = "";
});