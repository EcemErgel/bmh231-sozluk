let kavramlar = [];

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

async function kavramlariYukle() {
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    kavramlar = await yanit.json();
    kartlariCiz(kavramlar);
    document.getElementById("durum").textContent = kavramlar.length + " kavram gösteriliyor";
  } catch (hata) {
   document.getElementById("durum").textContent = "Kavramlar yüklenemedi. Lütfen sayfayı yenileyin.";
  }
}

kavramlariYukle();