let form = document.getElementById("iletisimForm");
let ad = document.getElementById("ad");
let mesaj = document.getElementById("mesaj");
let mesajSonuc = document.getElementById("mesajSonuc");
let gonderDugmesi = document.getElementById("gonderDugmesi");
function formuGonder() {
  let adDegeri = ad.value.trim();
  let mesajDegeri = mesaj.value.trim();

  if (adDegeri.length < 3) {
    mesajSonuc.textContent = "Lütfen adını en az 3 harfle yaz.";
    mesajSonuc.className = "sonuc hata";
  } else if (mesajDegeri.length < 10) {
    mesajSonuc.textContent = "Mesajın en az 10 karakter olsun.";
    mesajSonuc.className = "sonuc hata";
  } else {
    mesajSonuc.textContent = "";
    mesajSonuc.className = "sonuc";
    form.reset();
  }
}
gonderDugmesi.onclick = formuGonder;
