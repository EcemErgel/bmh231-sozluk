let kavramlar = [];
let seciliHafta = null; // null = Tümü

function kartlariCiz(liste) {
  const kapsayici = document.getElementById("kartlar");
  kapsayici.textContent = ""; // önceki kartları temizle

  for (const k of liste) {
    const kart = document.createElement("article");
    kart.className = "kart";

    const baslik = document.createElement("h2");
    baslik.textContent = k.terim + " ";
    const ing = document.createElement("span");
    ing.className = "ingilizce";
    ing.textContent = k.ingilizce;
    baslik.appendChild(ing);
    kart.appendChild(baslik);

    const etiket = document.createElement("p");
    etiket.className = "etiket";
    etiket.textContent = "Hafta " + k.hafta;
    kart.appendChild(etiket);

    const tanim = document.createElement("p");
    tanim.textContent = k.tanim;
    kart.appendChild(tanim);

    const ornek = document.createElement("p");
    ornek.className = "ornek";
    const guclu = document.createElement("strong");
    guclu.textContent = "Örnek:";
    ornek.append(guclu, " " + k.ornek);
    kart.appendChild(ornek);

    kapsayici.appendChild(kart);
  }
}

function filtreUygula() {
  const metin = document.getElementById("arama").value.toLocaleLowerCase("tr");

  const sonuc = kavramlar.filter(function (k) {
    const terim = k.terim.toLocaleLowerCase("tr");
    const tanim = k.tanim.toLocaleLowerCase("tr");
    const aramaUygun = terim.includes(metin) || tanim.includes(metin);
    const haftaUygun = seciliHafta === null || k.hafta === seciliHafta;
    return aramaUygun && haftaUygun;
  });

  kartlariCiz(sonuc);

  const durum = document.getElementById("durum");
  if (sonuc.length === 0) {
    durum.textContent = "Aramanıza uygun kavram yok.";
  } else {
    durum.textContent = sonuc.length + " kavram gösteriliyor";
  }
}

async function kavramlariYukle() {
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    kavramlar = await yanit.json();
    filtreUygula();
  } catch (hata) {
    document.getElementById("durum").textContent = "Kavramlar yüklenemedi. Lütfen sayfayı yenileyin.";
  }
}

// Hafta düğmeleri
const haftaDugmeleri = Array.from(document.querySelectorAll("button")).filter(function (d) {
  return d.textContent === "Tümü" || d.textContent.startsWith("Hafta");
});

haftaDugmeleri[0].classList.add("secili"); // başta "Tümü" seçili

for (const dugme of haftaDugmeleri) {
  dugme.addEventListener("click", function () {
    for (const d of haftaDugmeleri) {
      d.classList.remove("secili");
    }
    dugme.classList.add("secili");

    if (dugme.textContent === "Tümü") {
      seciliHafta = null;
    } else {
      seciliHafta = Number(dugme.textContent.replace("Hafta ", ""));
    }
    filtreUygula();
  });
}

document.getElementById("arama").addEventListener("input", filtreUygula);
// Tema düğmesi
const temaDugmesi = document.getElementById("temaDugmesi");
temaDugmesi.addEventListener("click", function () {
  document.body.classList.toggle("koyu");
  if (document.body.classList.contains("koyu")) {
    temaDugmesi.textContent = "Açık tema";
  } else {
    temaDugmesi.textContent = "Koyu tema";
  }
});
kavramlariYukle();