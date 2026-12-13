(function () {
  var piese = [
    ["Acest Blestem", "acest-blestem.mp3"],
    ["Arta-i Nemuritoare", "arta-i-nemuritoare.mp3"],
    ["Costumul lui Eva", "costumul-lui-eva.mp3"],
    ["Floare de nu-mă-uita", "floare-de-nu-ma-uita.mp3"],
    ["Înger în demon", "inger-in-demon.mp3"],
    ["N-am Scapare", "n-am-scapare.mp3"],
    ["No Control", "no-control.mp3"],
    ["Nu M Vând Sufetul", "nu-m-vand-sufetul.mp3"],
    ["Pick Up The Phone", "pick-up-the-phone.mp3"],
    ["Vorbim cu luna", "vorbim-cu-luna.mp3"]
  ];
  var baza = document.currentScript.src;
  var box = document.createElement("section");
  box.id = "muzica";
  box.style.cssText = "max-width:600px;margin:24px auto;padding:16px;background:#121212;color:#fff;border-radius:16px;font-family:system-ui,sans-serif;text-align:left";
  var titlu = document.createElement("h2");
  titlu.textContent = "Melodiile mele";
  titlu.style.cssText = "margin:0 0 12px;font-size:20px;color:#fff";
  var audio = document.createElement("audio");
  audio.controls = true;
  audio.preload = "none";
  audio.style.cssText = "width:100%;margin-bottom:8px";
  box.append(titlu, audio);
  var butoane = [], acum = 0;
  function alege(i, porneste) {
    acum = i;
    audio.src = new URL(piese[i][1], baza).href;
    butoane.forEach(function (b, j) {
      b.style.background = j === i ? "#3a2a6b" : "#222";
    });
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: piese[i][0], artist: "adammmof" });
    }
    if (porneste) audio.play().catch(function () {});
  }
  piese.forEach(function (p, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = "▶  " + p[0];
    b.style.cssText = "display:block;width:100%;margin:6px 0;padding:14px;border:0;border-radius:10px;background:#222;color:#fff;font-size:16px;text-align:left;cursor:pointer";
    b.onclick = function () { alege(i, true); };
    butoane.push(b);
    box.append(b);
  });
  audio.onended = function () { alege((acum + 1) % piese.length, true); };
  if ("mediaSession" in navigator) {
    navigator.mediaSession.setActionHandler("nexttrack", function () { alege((acum + 1) % piese.length, true); });
    navigator.mediaSession.setActionHandler("previoustrack", function () { alege((acum + piese.length - 1) % piese.length, true); });
  }
  function pune() { document.body.append(box); alege(0, false); }
  if (document.body) pune(); else addEventListener("DOMContentLoaded", pune);
})();
