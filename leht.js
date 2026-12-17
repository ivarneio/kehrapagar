(function () {
  var pais = document.querySelector(".pais");
  var menu = document.querySelector(".menu-nupp");
  if (menu) {
    menu.addEventListener("click", function () {
      pais.classList.toggle("lahti");
    });
  }
  document.querySelectorAll("nav a").forEach(function (a) {
    a.addEventListener("click", function () {
      pais.classList.remove("lahti");
    });
  });

  var pealkiri = document.querySelector("#tooted > h2");
  if (pealkiri) pealkiri.remove();

  var ribaVarv = { oranz: "#e25b2a", sinine: "#2f7fd1", valge: "#ffffff" };
  var ribaLapa = 50;
  function varvi() {
    document.documentElement.style.setProperty("--riba-oranz", ribaVarv.oranz);
    document.documentElement.style.setProperty("--riba-sinine", ribaVarv.sinine);
    document.documentElement.style.setProperty("--riba-valge", ribaVarv.valge);
    document.documentElement.style.setProperty("--riba-lapa", String(ribaLapa / 100));
  }
  function teeSorm(jarjekord) {
    var el = document.createElement("div");
    el.className = "sorm";
    el.setAttribute("aria-hidden", "true");
    jarjekord.forEach(function (nimi) {
      var i = document.createElement("i");
      i.className = nimi;
      el.appendChild(i);
    });
    return el;
  }
  var ylemine = ["oranz", "valge", "sinine", "valge"];
  var sild = ["oranz", "valge", "sinine", "valge", "oranz"];
  var alumine = ["valge", "sinine", "valge", "oranz"];
  function muster(i, n) {
    if (n > 2 && i === n - 1) return alumine;
    if (n > 2 && i === n - 2) return sild;
    return ylemine;
  }
  document.querySelectorAll(".grupid .grupp > button").forEach(function (nupp) {
    var nimi = document.createElement("span");
    nimi.className = "sorm-nimi";
    nimi.textContent = nupp.textContent.trim();
    nupp.textContent = "";
    /* ribad vasakul eemaldatud */
    nupp.appendChild(nimi);
  });
  function pikkus(i, n, k) { return 60; }
  function seaVarv(g, i, n) {
    var sorm = g.querySelector(".sorm");
    if (!sorm) return;
    var soov = muster(i, n);
    var ribad = sorm.querySelectorAll("i");
    if (ribad.length !== soov.length) {
      sorm.innerHTML = "";
      soov.forEach(function (nimi) {
        var el = document.createElement("i");
        el.className = nimi;
        sorm.appendChild(el);
      });
      return;
    }
    ribad.forEach(function (bar, k) { bar.className = soov[k]; });
  }
  function seaSormed() {
    varvi();
    var grupid = document.querySelectorAll(".grupid .grupp");
    var n = grupid.length || 1;
    grupid.forEach(function (g, i) {
      seaVarv(g, i, n);
      var koht = g.classList.contains("lahti") ? 0 : i;
      var ribad = g.querySelectorAll(".sorm i");
      ribad.forEach(function (bar, k) {
        bar.style.width = pikkus(koht, n, k) + "%";
        bar.style.marginLeft = "0";
      });
      var oranz = 75;
      ribad.forEach(function (bar) {
        if (bar.className !== "oranz") return;
        var w = parseFloat(bar.style.width);
        if (w < oranz) oranz = w;
      });
      var sinine = oranz - 8;
      ribad.forEach(function (bar) {
        if (bar.className !== "sinine") return;
        var w = parseFloat(bar.style.width);
        if (w >= oranz) w = oranz - 8;
        if (w < sinine) sinine = w;
        bar.style.width = Math.max(22, w) + "%";
      });
      ribad.forEach(function (bar) {
        if (bar.className !== "valge") return;
        var w = parseFloat(bar.style.width);
        if (w >= sinine) w = sinine - 6;
        bar.style.width = Math.max(18, w) + "%";
      });
    });
  }
  seaSormed();
  function seaValged() {
    var jooned = document.querySelectorAll(".grupid .grupp + .grupp");
    var kasutatud = {};
    jooned.forEach(function (g) {
      var nupp = g.querySelector(":scope > button");
      var alus = nupp ? nupp.offsetWidth : 0;
      var p = 50 + Math.floor(Math.random() * 46);
      while (kasutatud[p]) p = Math.min(96, p + 3);
      kasutatud[p] = true;
      g.style.setProperty("--valge", Math.floor(alus * p / 100) + "px");
    });
  }
  seaValged();
  window.addEventListener("resize", seaSormed);

  var tekstid = {};
  var keel = "et";

  function loeKeel() {
    var q = new URLSearchParams(location.search).get("keel");
    if (q === "et" || q === "ru" || q === "en") return q;
    try {
      var m = localStorage.getItem("kehrapagar-keel");
      if (m === "et" || m === "ru" || m === "en") return m;
    } catch (e) {}
    return "et";
  }

  function sona(k) {
    var plokk = tekstid[keel] || {};
    if (plokk[k]) return plokk[k];
    var et = tekstid.et || {};
    return et[k] || "";
  }

  function rakenda() {
    document.documentElement.lang = keel;
    document.querySelectorAll("[data-k]").forEach(function (el) {
      var t = sona(el.getAttribute("data-k"));
      if (!t) return;
      if (el.classList.contains("sulge")) {
        el.setAttribute("aria-label", t);
        return;
      }
      var nimi = el.querySelector(":scope > .sorm-nimi");
      if (nimi) {
        nimi.textContent = t;
        return;
      }
      el.textContent = t;
    });
    if (menu) menu.setAttribute("aria-label", sona("menu") || "Menüü");
    document.querySelectorAll(".keeled button").forEach(function (x) {
      x.classList.toggle("sees", x.getAttribute("data-keel") === keel);
    });
  }

  function vali(uus) {
    keel = uus;
    try { localStorage.setItem("kehrapagar-keel", keel); } catch (e) {}
    var url = new URL(location.href);
    if (keel === "et") url.searchParams.delete("keel");
    else url.searchParams.set("keel", keel);
    history.replaceState(null, "", url);
    rakenda();
  }

  document.querySelectorAll(".keeled button").forEach(function (nupp) {
    nupp.addEventListener("click", function () {
      vali(nupp.getAttribute("data-keel"));
    });
  });

  keel = loeKeel();
  fetch("tekstid.json")
    .then(function (r) { return r.json(); })
    .then(function (andmed) {
      tekstid = andmed || {};
      rakenda();
    })
    .catch(function () {
      rakenda();
    });

  fetch("tooted.json")
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (read) {
      if (!read || !read.length) return;
      var grupid = {};
      read.forEach(function (t) {
        var g = t.grupp || "";
        if (!grupid[g]) grupid[g] = [];
        grupid[g].push(t);
      });
      Object.keys(grupid).forEach(function (nimi) {
        var grupp = null;
        document.querySelectorAll(".grupid .grupp").forEach(function (el) {
          var nupp = el.querySelector(":scope > button");
          if (nupp && nupp.textContent.trim() === nimi) grupp = el;
        });
        if (!grupp) return;
        var riba = grupp.querySelector(".riba");
        if (!riba) return;
        riba.innerHTML = "";
        grupid[nimi].forEach(function (t) {
          var pildid = (t.pildid || []).filter(Boolean);
          if (!pildid.length) return;
          var teed = pildid.map(function (f) { return "pildid/pakett/" + f; });
          var nupp = document.createElement("button");
          nupp.className = "pisi";
          nupp.type = "button";
          nupp.setAttribute("data-pildid", teed.join("|"));
          nupp.setAttribute("data-sildid", t.nimi || "");
          nupp.setAttribute("data-tekst-et", t.tekst || "");
          nupp.setAttribute("data-tekst-ru", t.tekst_ru || "");
          nupp.setAttribute("data-tekst-en", t.tekst_en || "");
          nupp.setAttribute("data-hind", t.hind || "");
          nupp.setAttribute("data-uhik", t.uhik || "");
          nupp.setAttribute("data-hinnad", JSON.stringify(t.hinnad || {}));
          nupp.setAttribute("data-tellitav", /^(jah|ja|1|true)$/.test(String(t.tellitav || "").toLowerCase()) ? "jah" : "");
          var img = document.createElement("img");
          img.src = teed[0];
          img.alt = t.nimi || "";
          img.draggable = false;
          img.addEventListener("contextmenu", function(e) { e.preventDefault(); });
          nupp.appendChild(img);
          var silt = document.createElement("span");
          silt.className = "nimi";
          silt.textContent = t.nimi || "";
          nupp.appendChild(silt);
          // Kringlitel (kg) lisa kaalu dropdown ja hind kohe nime alla
          if (t.uhik === "kg") {
            var kaalRida = document.createElement("span");
            kaalRida.className = "kaal-hind-rida";
            var valik = document.createElement("select");
            valik.className = "kaal-valik";
            ["0,5", "1,0", "1,5", "2,0"].forEach(function (k) {
              var opt = document.createElement("option");
              opt.value = k + " kg";
              opt.textContent = k + " kg";
              if (k === "1,0") opt.selected = true;
              valik.appendChild(opt);
            });
            var hindSilt = document.createElement("span");
            hindSilt.className = "kaal-hind";
            var hinnad = t.hinnad || {};
            function uuendaHind() {
              var k = valik.value.replace(" kg", "").replace(",", ".");
              var h = hinnad[k] || hinnad[k.replace(".", ",")] || t.hind || "";
              hindSilt.textContent = h ? (h + " €") : "";
            }
            valik.addEventListener("mousedown", function (e) { e.stopPropagation(); });
            valik.addEventListener("touchstart", function (e) { e.stopPropagation(); }, { passive: true });
            valik.addEventListener("click", function (e) { e.stopPropagation(); });
            valik.addEventListener("change", function (e) {
              e.preventDefault();
              e.stopPropagation();
              uuendaHind();
            });
            valik.addEventListener("focus", function (e) {
              e.stopPropagation();
            });
            uuendaHind();
            kaalRida.appendChild(valik);
            kaalRida.appendChild(hindSilt);
            nupp.appendChild(kaalRida);
          }
          if (/^(jah|ja|1|true)$/.test(String(t.tellitav || "").toLowerCase())) {
            var link = document.createElement("span");
            link.className = "telli-link";
            link.textContent = "Lisa tellimusse";
            nupp.appendChild(link);
          }
          riba.appendChild(nupp);
        });
        seaVedaja(riba);
      });
    })
    .catch(function () {});

  function sulgeGrupp(grupp) {
    grupp.classList.remove("lahti");
    var riba = grupp.querySelector(".riba");
    if (riba) riba.classList.remove("sisse");
    var info = document.querySelector(".toote-info-link");
    if (info) info.remove();
  }

  var lava = document.querySelector(".grupid");
  var FLIP_MS = 800;
  var flipKinni = false;
  var vahemLiikumine = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function kaardid() {
    return lava ? Array.prototype.slice.call(lava.querySelectorAll(".grupp")) : [];
  }

  function taastaJarjekord() {
    kaardid().sort(function (a, b) {
      return (+a.getAttribute("data-jrk") || 0) - (+b.getAttribute("data-jrk") || 0);
    }).forEach(function (k) { lava.appendChild(k); });
  }

  function allaPaise(el) {
    if (!el) return;
    var telefon = window.matchMedia("(max-width: 799px)").matches;
    if (!telefon) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    var pais = document.querySelector(".pais");
    var all = pais ? pais.getBoundingClientRect().height : 0;
    var y = el.getBoundingClientRect().top + window.scrollY - all;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }

  function lukkaAlla(kast, valmis) {
    if (!kast) { if (valmis) valmis(); return; }
    kast.style.overflow = "hidden";
    kast.style.transition = "none";
    kast.style.height = "auto";
    var h = kast.scrollHeight;
    kast.style.height = "0px";
    void kast.offsetHeight;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        kast.style.transition = "height 1.2s cubic-bezier(.22, 1, .36, 1)";
        kast.style.height = h + "px";
      });
    });
    function puhasta(e) {
      if (e && e.propertyName !== "height") return;
      kast.classList.add("lahti");
      kast.style.height = "";
      kast.style.overflow = "";
      kast.style.transition = "";
      kast.removeEventListener("transitionend", puhasta);
      if (valmis) valmis();
    }
    kast.addEventListener("transitionend", puhasta);
  }

  function sulgeAeglaselt(kast, valmis) {
    if (!kast) { if (valmis) valmis(); return; }
    var h = kast.getBoundingClientRect().height;
    kast.style.overflow = "hidden";
    kast.style.transition = "none";
    kast.style.height = h + "px";
    void kast.offsetHeight;
    kast.style.transition = "height 1.2s cubic-bezier(.22, 1, .36, 1)";
    kast.style.height = "0px";
    function puhasta(e) {
      if (e && e.propertyName !== "height") return;
      kast.classList.remove("lahti");
      kast.style.height = "";
      kast.style.overflow = "";
      kast.style.transition = "";
      kast.removeEventListener("transitionend", puhasta);
      if (kast.classList.contains("tekstileht")) kast.hidden = true;
      if (valmis) valmis();
    }
    kast.addEventListener("transitionend", puhasta);
  }

  function avatudKast() {
    var leht = document.querySelector(".tekstileht:not([hidden])");
    if (leht) return leht;
    if (telli && telli.classList.contains("lahti")) return telli.querySelector(".sisu") || telli;
    return null;
  }

  function paneTelliKinni() {
    if (!telli) return;
    telli.classList.remove("lahti");
    var sisu = telli.querySelector(".sisu");
    if (sisu) {
      sisu.classList.remove("lahti");
      sisu.style.height = "";
      sisu.style.overflow = "";
      sisu.style.transition = "";
      sisu.style.display = "";
      sisu.style.gridTemplateRows = "";
    }
    var tooted = document.getElementById("tooted");
    if (tooted && tooted.nextElementSibling !== telli) tooted.after(telli);
  }

  function sulgeGalerii() {
    var vana = document.querySelector(".galerii-koht");
    if (vana) {
      vana.style.height = "0";
      setTimeout(function () { vana.remove(); }, 600);
    }
  }

  function sulgeTelliAeglaselt(valmis) {
    if (!telli || !telli.classList.contains("lahti")) {
      paneTelliKinni();
      if (valmis) valmis();
      return;
    }
    var sisu = telli.querySelector(".sisu") || telli;
    sulgeAeglaselt(sisu, function () {
      paneTelliKinni();
      if (valmis) valmis();
    });
  }

  function avaLeht(leht) {
    if (!leht || !lava) return;
    function ava() {
      sulgeKoik();
      if (lava) lava.style.display = "none";
      document.querySelectorAll(".tekstileht").forEach(function (x) {
        if (x !== leht) { x.hidden = true; x.classList.remove("lahti"); }
      });
      lava.parentElement.insertBefore(leht, lava);
      leht.hidden = false;
      leht.classList.remove("lahti");
      paneAjalukku();
      allaPaise(leht);
      lukkaAlla(leht);
    }
    var vanaLeht = document.querySelector(".tekstileht:not([hidden])");
    function avaKuiLehtKinni() {
      if (vanaLeht && vanaLeht !== leht) sulgeAeglaselt(vanaLeht, ava);
      else ava();
    }
    if (telli && telli.classList.contains("lahti")) sulgeTelliAeglaselt(avaKuiLehtKinni);
    else avaKuiLehtKinni();
  }

  function sulgeKoik() {
    kaardid().forEach(sulgeGrupp);
    taastaJarjekord();
    if (telli) paneTelliKinni();
    document.querySelectorAll(".tekstileht").forEach(function (x) { x.hidden = true; });
    if (lava) lava.style.display = "";
  }
  var ajaluguSees = false;
  function paneAjalukku() {
    if (ajaluguSees) return;
    ajaluguSees = true;
    history.pushState({ kehra: 1 }, "");
  }
  function tagasiAlgusesse() {
    ajaluguSees = false;
    sulgeKoik();
    var vaade = document.querySelector(".taisekraan");
    if (vaade) vaade.classList.remove("sees");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  window.addEventListener("popstate", tagasiAlgusesse);

  function avaLint(grupp) {
    var riba = grupp.querySelector(".riba");
    if (!riba) return;
    riba.scrollLeft = 0;
    riba.classList.remove("sisse");
    void riba.offsetWidth;
    if (!vahemLiikumine) riba.classList.add("sisse");
  }

  function liiguta(uus, ava) {
    var koik = kaardid();
    var enne = {};
    koik.forEach(function (k) { enne[k.getAttribute("data-jrk")] = k.getBoundingClientRect(); });
    koik.forEach(sulgeGrupp);
    if (ava) lava.insertBefore(uus, lava.firstChild);
    else taastaJarjekord();
    seaSormed();
    requestAnimationFrame(function () {
      kaardid().forEach(function (k) {
        var f = enne[k.getAttribute("data-jrk")];
        if (!f) return;
        var l = k.getBoundingClientRect();
        var dx = f.left - l.left;
        var dy = f.top - l.top;
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
        k.style.transition = "none";
        k.style.transform = "translate(" + dx + "px," + dy + "px)";
        k.style.zIndex = k === uus ? "8" : "1";
      });
      lava.offsetHeight;
      requestAnimationFrame(function () {
        kaardid().forEach(function (k) {
          k.style.transition = "transform " + FLIP_MS + "ms cubic-bezier(.22, 1, .36, 1)";
          k.style.transform = "";
        });
      });
      setTimeout(function () {
        kaardid().forEach(function (k) {
          k.style.transition = "";
          k.style.transform = "";
          k.style.zIndex = "";
        });
        if (ava) {
          uus.classList.add("lahti");
          avaLint(uus);
          paneAjalukku();
          allaPaise(uus);
          var avatudRiba = uus.querySelector(".riba");
          if (avatudRiba) avatudRiba.dispatchEvent(new Event("scroll"));
        }
        seaSormed();
        flipKinni = false;
      }, FLIP_MS + 30);
    });
  }

  document.querySelectorAll(".grupid .grupp > button").forEach(function (nupp) {
    nupp.addEventListener("click", function () {
      function avaGrupp() {
        document.querySelectorAll(".tekstileht").forEach(function (x) { x.hidden = true; });
        var grupp = nupp.parentElement;
        if (!lava) return;
        if (vahemLiikumine) {
          var oliVaikne = grupp.classList.contains("lahti");
          kaardid().forEach(sulgeGrupp);
          if (!oliVaikne) {
            lava.insertBefore(grupp, lava.firstChild);
            grupp.classList.add("lahti");
            avaLint(grupp);
            paneAjalukku();
            allaPaise(grupp);
          } else {
            taastaJarjekord();
          }
          seaSormed();
          return;
        }
        if (flipKinni) return;
        var oli = grupp.classList.contains("lahti");
        flipKinni = true;
        liiguta(grupp, !oli);
      }
      sulgeGalerii();
      if (telli && telli.classList.contains("lahti")) sulgeTelliAeglaselt(avaGrupp);
      else avaGrupp();
    });
  });

  function seaVedaja(riba) {
    if (!riba || riba.dataset.vedaja) return;
    riba.dataset.vedaja = "1";
    var vedaja = document.createElement("div");
    vedaja.className = "vedaja";
    var vasak = document.createElement("button");
    vasak.type = "button";
    vasak.textContent = "‹";
    var tee = document.createElement("div");
    tee.className = "tee";
    var nupp = document.createElement("span");
    tee.appendChild(nupp);
    var parem = document.createElement("button");
    parem.type = "button";
    parem.textContent = "›";
    vedaja.appendChild(vasak);
    vedaja.appendChild(tee);
    vedaja.appendChild(parem);
    riba.after(vedaja);
    function samm() {
      var toode = riba.querySelector(".pisi");
      return toode ? toode.getBoundingClientRect().width + 10 : 140;
    }
    vasak.addEventListener("click", function () { riba.scrollBy({ left: -samm(), behavior: "smooth" }); });
    parem.addEventListener("click", function () { riba.scrollBy({ left: samm(), behavior: "smooth" }); });
    function uuenda() {
      var kokku = riba.scrollWidth;
      var nahtav = riba.clientWidth;
      if (kokku <= nahtav + 4) { vedaja.hidden = true; return; }
      vedaja.hidden = false;
      nupp.style.width = Math.max(12, nahtav / kokku * 100) + "%";
      nupp.style.left = (riba.scrollLeft / kokku * 100) + "%";
    }
    riba.addEventListener("scroll", uuenda);
    var lohistan = false, algusX = 0, algusLeft = 0;
    nupp.addEventListener("pointerdown", function (e) {
      lohistan = true;
      algusX = e.clientX;
      algusLeft = riba.scrollLeft;
      nupp.setPointerCapture(e.pointerId);
    });
    nupp.addEventListener("pointermove", function (e) {
      if (!lohistan) return;
      var dx = e.clientX - algusX;
      riba.scrollLeft = algusLeft + dx * (riba.scrollWidth / tee.clientWidth);
    });
    nupp.addEventListener("pointerup", function () { lohistan = false; });
    window.addEventListener("resize", uuenda);
    uuenda();
  }
  document.querySelectorAll(".riba").forEach(function (riba) {
    seaVedaja(riba);
    riba.addEventListener("wheel", function (e) {
      var samm = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (samm === 0) return;
      e.preventDefault();
      riba.scrollLeft += samm;
    }, { passive: false });
  });

  var telli = document.querySelector("#telli");
  if (telli) {
    var telliNupp = telli.querySelector(":scope > button");
    function viiTelliUles() {
      var sisu = telli.querySelector(".sisu");
      var kast = sisu || telli;
      if (telli.classList.contains("lahti")) return;
      var vana = avatudKast();
      function ava() {
        document.querySelectorAll(".tekstileht").forEach(function (x) {
          x.hidden = true;
          x.classList.remove("lahti");
        });
        if (lava) lava.parentElement.insertBefore(telli, lava);
        if (sisu) {
          sisu.style.display = "block";
          sisu.style.gridTemplateRows = "none";
        }
        allaPaise(telli);
        lukkaAlla(kast, function () { telli.classList.add("lahti"); paneAjalukku(); });
      }
      if (vana) sulgeAeglaselt(vana, ava);
      else ava();
    }
    if (telliNupp) {
      telliNupp.addEventListener("click", function () {
        var oli = telli.classList.contains("lahti");
        if (oli) {
          sulgeTelliAeglaselt();
          return;
        }
        viiTelliUles();
      });
    }
    document.querySelectorAll('nav a[href="#tooted"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        sulgeGalerii();
        sulgeTelliAeglaselt(function () {
          sulgeKoik();
          var tooted = document.getElementById("tooted");
          allaPaise(tooted);
        });
      });
    });
    document.querySelectorAll('nav a[href="#telli"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        viiTelliUles();
      });
    });
    document.querySelectorAll("nav a[href="#firmast"], nav a[href="#kauplus"], nav a[href="#kontakt"], nav a[data-k="nav_kontakt"]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        sulgeGalerii();
        var id = a.getAttribute("href").slice(1);
        var leht = document.getElementById(id);
        if (!leht || !lava) return;
        avaLeht(leht);
      });
    });
  }

  document.querySelectorAll(".logo, .galerii-logo").forEach(function (logo) {
    logo.addEventListener("click", function (e) {
      e.preventDefault();
      sulgeGalerii();
      function algusesse() {
        sulgeKoik();
        if (typeof sulgeVaade === "function") sulgeVaade();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      if (telli && telli.classList.contains("lahti")) sulgeTelliAeglaselt(algusesse);
      else algusesse();
    });
  });

  var vaade = document.querySelector(".taisekraan");
  var kujud = vaade.querySelector(".kujud");
  var suurTelli = vaade.querySelector(".telli-nupp");
  var vorm = document.querySelector("form");
  var kringel = vorm ? vorm.querySelector("[name=kringel]") : null;
  kujud.style.cursor = "pointer";

  var galeriiTaimer = null;

  var galeriiVorm = vaade.querySelector(".galerii-vorm");
  var galeriiToode = null;

  function sulgeVaade() {
    if (galeriiTaimer) { clearTimeout(galeriiTaimer); galeriiTaimer = null; }
    vaade.classList.remove("sees");
    kujud.innerHTML = "";
    suurTelli.hidden = true;
    if (galeriiVorm) galeriiVorm.hidden = true;
    galeriiToode = null;
  }

  function tooteTekst(nupp) {
    if (!nupp) return "";
    var oma = nupp.getAttribute("data-tekst-" + keel) || "";
    if (oma.trim()) return oma.trim();
    return (nupp.getAttribute("data-tekst-et") || "").trim();
  }

  var rongVarvid = ["pildid/ring-oranz.png", "pildid/ring-sinine.png", "pildid/ring-valge.png"];

  function naitaRongadInPlace(pildid, silt, konteiner) {
    konteiner.innerHTML = "";
    konteiner.style.position = "relative";
    konteiner.style.display = "flex";
    konteiner.style.justifyContent = "center";
    konteiner.style.alignItems = "center";
    konteiner.style.minHeight = window.innerWidth < 800 ? "20rem" : "36rem";
    var viivitus = 0;
    pildid.forEach(function (src, idx) {
      var rong = document.createElement("span");
      rong.className = "galerii-rong";
      rong.style.position = "absolute";
      var suurus = window.innerWidth < 800 ? 11 : 22;
      rong.style.width = suurus + "rem";
      rong.style.height = suurus + "rem";
      rong.style.opacity = "0";
      rong.style.transform = "scale(0.2)";
      rong.style.transition = "opacity 0.4s ease, transform 0.3s ease";
      rong.style.zIndex = String(idx);
      var nurk = idx % 3;
      var S = suurus * 0.8;
      var h = S * 0.866; // sqrt(3)/2
      var offsetX = [0, -S / 2, S / 2][nurk];
      var offsetY = [-h * 0.667 + suurus * 0.175, h * 0.333 + suurus * 0.175, h * 0.333 + suurus * 0.175][nurk];
      rong.style.left = "calc(50% - " + (suurus / 2) + "rem + " + offsetX + "rem)";
      rong.style.top = "calc(50% - " + (suurus / 2) + "rem + " + offsetY + "rem)";
      var ring = document.createElement("img");
      ring.className = "rong-pilt";
      ring.src = rongVarvid[idx % rongVarvid.length];
      ring.style.position = "absolute";
      ring.style.inset = "0";
      ring.style.width = "100%";
      ring.style.height = "100%";
      ring.style.objectFit = "contain";
      ring.style.pointerEvents = "none";
      ring.draggable = false;
      var toode = document.createElement("img");
      toode.className = "toode";
      toode.src = src;
      toode.style.position = "absolute";
      toode.style.inset = "18%";
      toode.style.width = "64%";
      toode.style.height = "64%";
      toode.style.objectFit = "cover";
      toode.style.borderRadius = "50%";
      toode.style.pointerEvents = "none";
      toode.draggable = false;
      toode.addEventListener("contextmenu", function(e) { e.preventDefault(); });
      rong.appendChild(ring);
      rong.appendChild(toode);
      // Zoom fullscreen kuni näpp on pildil
      rong.style.cursor = "pointer";
      rong.style.transition = "opacity 0.4s ease, transform 0.4s ease";
      function suurenda() {
        var ringSuurus = parseFloat(rong.style.width) || 11;
        var remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
        var ringPx = ringSuurus * remPx;
        var ekraan = Math.min(window.innerWidth, window.innerHeight);
        var skaala = Math.max(2, ekraan / ringPx * 0.95);
        rong.style.transform = "scale(" + skaala.toFixed(2) + ")";
        rong.style.zIndex = "30";
      }
      function taandu() {
        rong.style.transform = "scale(1)";
        rong.style.zIndex = String(idx);
      }
      rong.addEventListener("touchstart", function(e) {
        e.preventDefault();
        e.stopPropagation();
        suurenda();
      }, { passive: false });
      rong.addEventListener("touchend", function(e) {
        e.preventDefault();
        e.stopPropagation();
        taandu();
      }, { passive: false });
      rong.addEventListener("touchcancel", taandu);
      rong.addEventListener("mouseenter", suurenda);
      rong.addEventListener("mouseleave", taandu);
      rong.addEventListener("mousedown", function(e) {
        e.preventDefault();
        e.stopPropagation();
        suurenda();
      });
      rong.addEventListener("mouseup", taandu);
      rong.addEventListener("mouseleave", taandu);
      konteiner.appendChild(rong);
      setTimeout(function () {
        rong.style.opacity = "1";
        rong.style.transform = "scale(1)";
      }, viivitus);
      viivitus += 120;
    });
  }

  function naitaRongad(pildid, silt) {
    kujud.innerHTML = "";
    kujud.style.position = "relative";
    kujud.style.display = "flex";
    kujud.style.justifyContent = "center";
    kujud.style.alignItems = "center";
    kujud.style.minHeight = "60vh";
    var viivitus = 0;
    pildid.forEach(function (src, idx) {
      var rong = document.createElement("span");
      rong.className = "galerii-rong";
      rong.style.position = "absolute";
      // Sama raam mis avalehel (päis / triibud / ostukorv)
      var suurus = window.innerWidth < 800 ? 10 : 16;
      rong.style.width = suurus + "rem";
      rong.style.height = suurus + "rem";
      rong.style.opacity = "0";
      rong.style.transform = "scale(0.2)";
      rong.style.transition = "opacity 0.4s ease, transform 0.3s ease";
      rong.style.zIndex = String(idx);
      var nurk = idx % 3;
      var S = suurus * 0.8;
      var h = S * 0.866; // sqrt(3)/2
      var offsetX = [0, -S / 2, S / 2][nurk];
      var offsetY = [-h * 0.667 + suurus * 0.175, h * 0.333 + suurus * 0.175, h * 0.333 + suurus * 0.175][nurk];
      rong.style.left = "calc(50% - " + (suurus / 2) + "rem + " + offsetX + "rem)";
      rong.style.top = "calc(50% - " + (suurus / 2) + "rem + " + offsetY + "rem)";
      var ring = document.createElement("img");
      ring.className = "rong-pilt";
      ring.src = rongVarvid[idx % rongVarvid.length];
      ring.style.position = "absolute";
      ring.style.inset = "0";
      ring.style.width = "100%";
      ring.style.height = "100%";
      ring.style.objectFit = "contain";
      ring.style.pointerEvents = "none";
      ring.draggable = false;
      var toode = document.createElement("img");
      toode.className = "toode";
      toode.src = src;
      toode.style.position = "absolute";
      toode.style.inset = "18%";
      toode.style.width = "64%";
      toode.style.height = "64%";
      toode.style.objectFit = "cover";
      toode.style.borderRadius = "50%";
      toode.style.pointerEvents = "none";
      toode.draggable = false;
      toode.addEventListener("contextmenu", function(e) { e.preventDefault(); });
      rong.appendChild(ring);
      rong.appendChild(toode);
      kujud.appendChild(rong);
      setTimeout(function () {
        rong.style.opacity = "1";
        rong.style.transform = "scale(1)";
      }, viivitus);
      rong.style.pointerEvents = "auto";
      rong.style.cursor = "pointer";
      function suurenda() {
        rong.style.zIndex = "100";
        rong.style.transform = "scale(2.4)";
        rong.style.transition = "transform 0.35s ease";
      }
      function kahanda() {
        rong.style.zIndex = String(idx);
        rong.style.transform = "scale(1)";
      }
      rong.addEventListener("mouseenter", suurenda);
      rong.addEventListener("mouseleave", kahanda);
      rong.addEventListener("touchstart", function (e) {
        e.preventDefault();
        suurenda();
      }, { passive: false });
      rong.addEventListener("touchend", kahanda);
      rong.addEventListener("touchcancel", kahanda);
      viivitus += 220;
    });
  }

  function teeKollaaz(teed, valmis) {
    var laaditud = [];
    var jaanud = teed.length;
    teed.forEach(function (src, i) {
      var img = new Image();
      img.onload = function () {
        laaditud[i] = img;
        jaanud--;
        if (!jaanud) joonista();
      };
      img.onerror = function () {
        jaanud--;
        if (!jaanud) joonista();
      };
      img.src = src;
    });
    function joonista() {
      var pildid = laaditud.filter(Boolean);
      if (!pildid.length) { valmis(""); return; }
      var W = 1200, H = 900, vahe = 12;
      var c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      var g = c.getContext("2d");
      g.fillStyle = "#efe6d4";
      g.fillRect(0, 0, W, H);
      var n = pildid.length;
      var lahtrid = [];
      if (n === 2) {
        lahtrid = [[0, 0, W / 2, H], [W / 2, 0, W / 2, H]];
      } else if (n === 3) {
        lahtrid = [[0, 0, W, H * 0.62], [0, H * 0.62, W / 2, H * 0.38], [W / 2, H * 0.62, W / 2, H * 0.38]];
      } else {
        var veerud = Math.ceil(Math.sqrt(n));
        var read = Math.ceil(n / veerud);
        var lw = W / veerud, lh = H / read;
        for (var i = 0; i < n; i++) {
          lahtrid.push([(i % veerud) * lw, Math.floor(i / veerud) * lh, lw, lh]);
        }
      }
      pildid.forEach(function (img, i) {
        var L = lahtrid[i];
        if (!L) return;
        var x = L[0] + vahe / 2, y = L[1] + vahe / 2, w = L[2] - vahe, h = L[3] - vahe;
        var suhe = Math.max(w / img.width, h / img.height);
        var dw = img.width * suhe, dh = img.height * suhe;
        g.save();
        g.beginPath();
        g.rect(x, y, w, h);
        g.clip();
        g.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
        g.restore();
      });
      valmis(c.toDataURL("image/jpeg", 0.85));
    }
  }

  document.addEventListener("click", function (e) {
    var infoLink = e.target.closest ? e.target.closest(".toote-info-link") : null;
    if (infoLink) {
      e.preventDefault();
      e.stopPropagation();
      var tekst = infoLink.getAttribute("data-tekst") || "Kirjeldust ei ole";
      var vana = document.querySelector(".info-overlay");
      if (vana) vana.remove();
      var overlay = document.createElement("div");
      overlay.className = "info-overlay";
      overlay.innerHTML = '<button class="info-sulge" type="button">×</button><div class="info-tekst">' + tekst + '</div>';
      var koht = infoLink.closest(".galerii-koht") || document.querySelector(".galerii-koht");
      if (koht) koht.appendChild(overlay);
      else document.body.appendChild(overlay);
      overlay.querySelector(".info-sulge").addEventListener("click", function () {
        overlay.remove();
      });
      return;
    }
    var nupp = e.target.closest ? e.target.closest(".pisi") : null;
    if (!nupp || (e.target.closest && e.target.closest(".telli-link"))) return;
    var pildid = (nupp.getAttribute("data-pildid") || "").split("|").filter(Boolean);
    var silt = nupp.querySelector(".nimi") ? nupp.querySelector(".nimi").textContent : "";
    var tekst = tooteTekst(nupp);
    if (galeriiTaimer) { clearTimeout(galeriiTaimer); galeriiTaimer = null; }
    if (!pildid.length) return;
    var i = 0;
    // In-place galerii
    var grupp = nupp.closest(".grupp");
    var vana = document.querySelector(".galerii-koht");
    var sisu;
    var onSamaGrupp = vana && grupp && vana.previousElementSibling === grupp;
    if (onSamaGrupp) {
      // Sama grupp, uuenda ainult sisu
      sisu = vana.querySelector(".galerii-sisu");
      if (!sisu) {
        sisu = document.createElement("div");
        sisu.className = "galerii-sisu";
        vana.appendChild(sisu);
      }
    } else {
      // Uus grupp või pole veel galeriid
      if (vana) vana.remove();
      var koht = document.createElement("div");
      koht.className = "galerii-koht";
      sisu = document.createElement("div");
      sisu.className = "galerii-sisu";
      koht.appendChild(sisu);
      if (grupp) grupp.parentNode.insertBefore(koht, grupp.nextSibling);
      else document.body.appendChild(koht);
      // Animeeri avamine
      koht.offsetHeight; // force reflow
      setTimeout(function () {
        koht.style.height = window.innerWidth < 800 ? "22rem" : "38rem";
      }, 10);
    }
    // Näita mulle
    naitaRongadInPlace(pildid, silt, sisu);
    // Lisa toote info link "Lisa tellimusse" alla toote nupus
    var vanaInfo = document.querySelector(".toote-info-link");
    if (vanaInfo) vanaInfo.remove();
    var infoLink = document.createElement("a");
    infoLink.className = "toote-info-link";
    infoLink.href = "#";
    infoLink.textContent = "Toote info";
    infoLink.setAttribute("data-tekst", tekst);
    var telliLink = nupp.querySelector(".telli-link");
    if (telliLink) {
      telliLink.parentNode.insertBefore(infoLink, telliLink.nextSibling);
    } else {
      nupp.appendChild(infoLink);
    }
    // Tsentreeri mullid sujuvalt
    setTimeout(function () {
      var koht = sisu.closest(".galerii-koht");
      if (koht) {
        var rect = koht.getBoundingClientRect();
        var kesk = window.innerHeight / 2;
        var nihe = rect.top + rect.height / 2 - kesk;
        if (Math.abs(nihe) > 20) {
          window.scrollBy({ top: nihe, behavior: "smooth" });
        }
      }
    }, 200);
    if (galeriiVorm && nupp.getAttribute("data-tellitav") === "jah") {
      var hinnad = {};
      try { hinnad = JSON.parse(nupp.getAttribute("data-hinnad") || "{}"); } catch (err) {}
      galeriiToode = {
        nimi: silt,
        uhik: nupp.getAttribute("data-uhik") || "",
        hind: nupp.getAttribute("data-hind") || "",
        hinnad: hinnad,
        kaal: "1,0 kg",
        kogus: 1
      };
      var kaalRida = galeriiVorm.querySelector(".galerii-kaal-rida");
      var kaalValik = galeriiVorm.querySelector(".galerii-kaal");
      if (kaalRida) kaalRida.hidden = galeriiToode.uhik !== "kg";
      if (kaalValik) kaalValik.value = "1,0 kg";
      galeriiVorm.querySelector(".galerii-kogus").textContent = "1";
      uuendaGaleriiHind();
      galeriiVorm.hidden = false;
      suurTelli.hidden = true;
    } else {
      galeriiToode = null;
      if (galeriiVorm) galeriiVorm.hidden = true;
      suurTelli.hidden = true;
    }
    // vaade.classList.add("sees"); // in-place galerii
  });

  function uuendaGaleriiHind() {
    if (!galeriiVorm || !galeriiToode) return;
    var alus = "";
    if (galeriiToode.uhik === "kg") alus = galeriiToode.hinnad[galeriiToode.kaal.replace(" kg", "")] || "";
    else alus = galeriiToode.hind || "";
    var n = parseFloat(String(alus).replace(",", ".").replace(/[^\d.]/g, ""));
    var silt = galeriiVorm.querySelector(".galerii-hind");
    if (!alus || isNaN(n)) { silt.textContent = "hinda ei ole"; return; }
    var kokku = n * galeriiToode.kogus;
    silt.textContent = (Math.round(kokku * 100) / 100).toString().replace(".", ",") + " €";
  }
  if (galeriiVorm) {
    galeriiVorm.addEventListener("click", function (e) {
      if (!galeriiToode) return;
      if (e.target.closest(".galerii-miinus")) galeriiToode.kogus = Math.max(1, galeriiToode.kogus - 1);
      if (e.target.closest(".galerii-pluss")) galeriiToode.kogus += 1;
      galeriiVorm.querySelector(".galerii-kogus").textContent = galeriiToode.kogus;
      uuendaGaleriiHind();
    });
    var gKaal = galeriiVorm.querySelector(".galerii-kaal");
    if (gKaal) gKaal.addEventListener("change", function () {
      if (!galeriiToode) return;
      galeriiToode.kaal = gKaal.value;
      uuendaGaleriiHind();
    });
  }

  var algus = null;

  vaade.querySelector(".sulge").addEventListener("click", sulgeVaade);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") sulgeVaade();
  });

  if (vorm && telli) {
    var taidised = document.querySelector(".taidised");
    if (taidised) taidised.hidden = true;

    function avaVorm() {
      sulgeVaade();
      viiTelliUles();
    }
    var korvMark = document.querySelector(".korv-mark");
    var teadeTaimer = null;
    function naitaTeade(tekst) {
      var vana = document.querySelector(".korv-teade");
      if (vana) vana.remove();
      var t = document.createElement("div");
      t.className = "korv-teade";
      t.textContent = tekst;
      document.body.appendChild(t);
      if (teadeTaimer) clearTimeout(teadeTaimer);
      teadeTaimer = setTimeout(function () { t.remove(); }, 2400);
    }
    function uuendaMark() {
      var n = korv.reduce(function (s, r) { return s + (parseInt(r.kogus, 10) || 1); }, 0);
      if (korvMark) {
        korvMark.hidden = !n;
        korvMark.querySelector("span").textContent = n;
      }
      var rongad = document.querySelectorAll(".korv-rong");
      var arvud = document.querySelectorAll(".jalus-arv");
      if (!n) {
        rongad.forEach(function (rong) { rong.classList.remove("sees", "vilgub"); });
        arvud.forEach(function (el) { el.textContent = ""; });
        return;
      }
      arvud.forEach(function (el) { el.textContent = n; });
      rongad.forEach(function (rong) {
        if (!rong.classList.contains("sees")) {
          rong.classList.add("vilgub");
          setTimeout(function () {
            rong.classList.remove("vilgub");
            rong.classList.add("sees");
          }, 700);
        } else rong.classList.add("sees");
      });
    }
    function lisaKorvi(rida) {
      if (korv.some(function (x) { return x.nimi === rida.nimi; })) {
        naitaTeade("Toode on juba lisatud.");
        uuendaMark();
        return;
      }
      korv.push(rida);
      joonista();
      naitaTeade("Toode on lisatud ostukorvi.");
    }
    suurTelli.addEventListener("click", avaVorm);
    if (korvMark) korvMark.addEventListener("click", function (e) {
      e.preventDefault();
      avaVorm();
    });
    var jalusKorv = document.querySelector(".jalus-korv");
    if (jalusKorv) jalusKorv.addEventListener("click", function (e) {
      e.preventDefault();
      avaVorm();
    });
    document.querySelectorAll(".korv-rida").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        avaVorm();
      });
    });
    var galeriiLisa = document.querySelector(".galerii-lisa");
    if (galeriiLisa) galeriiLisa.addEventListener("click", function () {
      if (!galeriiToode) return;
      lisaKorvi({
        nimi: galeriiToode.nimi,
        pilt: galeriiToode.pilt || "",
        kaal: galeriiToode.uhik === "kg" ? galeriiToode.kaal : "",
        kogus: String(galeriiToode.kogus),
        hind: galeriiToode.hind,
        uhik: galeriiToode.uhik,
        hinnad: galeriiToode.hinnad
      });
      sulgeVaade();
    });
    document.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest(".telli-link") : null;
      if (!a) return;
      e.preventDefault();
      e.stopPropagation();
      var nimi = a.closest(".pisi") ? a.closest(".pisi").querySelector(".nimi").textContent : "";
      var toode = a.closest(".pisi");
      var kaalValik = toode ? toode.querySelector(".kaal-valik") : null;
      var valitudKaal = kaalValik ? kaalValik.value : (uhik === "kg" ? "1,0 kg" : "");
      var hindVaartus = toode ? (toode.getAttribute("data-hind") || "") : "";
      if (kaalValik && toode) {
        var hinnadAttr = {};
        try { hinnadAttr = JSON.parse(toode.getAttribute("data-hinnad") || "{}"); } catch (e) {}
        var k = valitudKaal.replace(" kg", "").replace(",", ".");
        hindVaartus = hinnadAttr[k] || hinnadAttr[k.replace(".", ",")] || hindVaartus;
      }
      var uhik = toode ? (toode.getAttribute("data-uhik") || "") : "";
      var pilt = toode && toode.querySelector("img") ? toode.querySelector("img").src : "";
      var hinnad = {};
      try { hinnad = JSON.parse(toode ? toode.getAttribute("data-hinnad") || "{}" : "{}"); } catch (err) {}
      if (nimi) {
        lisaKorvi({ nimi: nimi, pilt: pilt, kaal: valitudKaal, kogus: "1", hind: hindVaartus, uhik: uhik, hinnad: hinnad });
      }
    });
    fetch("tellitavad.json")
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!kringel || !d || !d.kringlid) return;
        kringel.innerHTML = "";
        d.kringlid.forEach(function (nimi) {
          var o = document.createElement("option");
          o.textContent = nimi;
          kringel.appendChild(o);
        });
        seaFantaasia();
      })
      .catch(function () {});
    var fantaasiaRida = vorm.querySelector(".fantaasia-rida");
    var taidisValikud = ["rosin", "pähkel", "kaneel", "moon", "õun", "martsipan", "pohlamartsipan", "kaneelikreem"];
    function taidaTaidised() {
      if (!fantaasiaRida) return;
      fantaasiaRida.querySelectorAll("select").forEach(function (s) {
        var vana = s.value;
        s.innerHTML = "";
        taidisValikud.forEach(function (nimi) {
          var o = document.createElement("option");
          o.textContent = nimi;
          s.appendChild(o);
        });
        if (vana) s.value = vana;
      });
    }
    function seaFantaasia() {
      if (!fantaasiaRida || !kringel) return;
      var on = /fantaasia/i.test(kringel.value || "");
      fantaasiaRida.hidden = !on;
    }
    if (kringel) kringel.addEventListener("change", seaFantaasia);
    fetch("seaded.json").then(function (r) { return r.json(); }).then(function (s) {
      if (s && s.taidised && s.taidised.length) taidisValikud = s.taidised;
      taidaTaidised();
    }).catch(function () { taidaTaidised(); });

    var korvEl = vorm.querySelector(".korv");
    var kaal = vorm.querySelector("[name=kaal]");
    var kogus = vorm.querySelector("[name=kogus]");
    var lisa = vorm.querySelector(".lisa");
    var korv = [];
    function alusHind(r) {
      if (r.uhik === "kg" && r.hinnad) {
        var v = (r.kaal || "").replace(" kg", "");
        return r.hinnad[v] || "";
      }
      return r.hind || "";
    }
    function reaHind(r) {
      var alus = String(alusHind(r) || "").replace(",", ".").replace(/[^\d.]/g, "");
      var n = parseFloat(alus);
      if (!alus || isNaN(n)) return "hinda ei ole";
      var kokku = n * (parseInt(r.kogus, 10) || 1);
      return (Math.round(kokku * 100) / 100).toString().replace(".", ",") + " €";
    }
    function joonista() {
      if (!korvEl) return;
      if (!korv.length) { korvEl.innerHTML = ""; uuendaMark(); return; }
      var kaalud = ["0,5 kg", "1,0 kg", "1,5 kg", "2,0 kg"];
      var h = "<ul>";
      korv.forEach(function (r, i) {
        var kaalValik = "";
        if (r.uhik === "kg") {
          var opts = kaalud.map(function (k) {
            return "<option" + (k === r.kaal ? " selected" : "") + ">" + k + "</option>";
          }).join("");
          kaalValik = "<select data-i=\"" + i + "\" class=\"kaal-vali\">" + opts + "</select>";
        }
        h += "<li>" + (r.pilt ? "<img class=\"korv-pilt\" src=\"" + r.pilt + "\" alt=\"\">" : "") + "<span class=\"korv-nimi\">" + r.nimi + "</span>" + kaalValik +
          "<span class=\"samm\"><button type=\"button\" class=\"vahenda-rida\" data-i=\"" + i + "\">−</button><span>" + r.kogus + "</span><button type=\"button\" class=\"suurenda-rida\" data-i=\"" + i + "\">+</button></span>" +
          "<span class=\"korv-hind\">" + reaHind(r) + "</span>" +
          "<button type=\"button\" class=\"prügi\" data-i=\"" + i + "\" aria-label=\"eemalda\"><svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\"><path fill=\"currentColor\" d=\"M9 3h6l1 2h4v2H4V5h4l1-2zm1 6h2v9h-2V9zm4 0h2v9h-2V9zM7 9h2v9H7V9z\"/></svg></button></li>";
      });
      h += "</ul><div class=\"korv-summa\"><span>Kokku</span><span>" + korviSumma() + "</span></div>";
      korvEl.innerHTML = h;
      uuendaMakse();
      uuendaMark();
    }
    function korviSumma() {
      var summa = 0;
      var puudu = false;
      korv.forEach(function (r) {
        var tekst = reaHind(r);
        if (tekst === "hinda ei ole") { puudu = true; return; }
        summa += parseFloat(tekst.replace(",", ".").replace(/[^\d.]/g, "")) || 0;
      });
      var s = (Math.round(summa * 100) / 100).toString().replace(".", ",") + " €";
      return puudu ? s + " +" : s;
    }
    var makseLink = vorm.querySelector(".makse-link");
    var makseSumma = vorm.querySelector(".makse-summa");
    function summaPuudu() {
      return korv.some(function (r) { return reaHind(r) === "hinda ei ole"; });
    }
    function uuendaMakse() {
      if (!makseLink) return;
      var kohe = vorm.querySelector("[name=makse][value=kohe]");
      if (kohe && summaPuudu()) {
        kohe.disabled = true;
        if (kohe.checked) vorm.querySelector("[name=makse][value=kohapeal]").checked = true;
      } else if (kohe) kohe.disabled = false;
      var valik = vorm.querySelector("[name=makse]:checked");
      var nahta = valik && valik.value === "kohe";
      makseLink.hidden = !nahta;
      if (makseSumma) makseSumma.textContent = korviSumma();
      makseLink.classList.toggle("kinni", !korv.length || summaPuudu());
    }
    vorm.addEventListener("change", function (e) {
      if (e.target && e.target.name === "makse") uuendaMakse();
    });
    if (makseLink) makseLink.addEventListener("click", function (e) {
      e.preventDefault();
      olek.textContent = "Makselink tuleb, kui lepingupartner on ühendatud. Summa on " + korviSumma() + ".";
    });

    var vahenda = vorm.querySelector(".vahenda");
    var suurenda = vorm.querySelector(".suurenda");
    if (vahenda) vahenda.addEventListener("click", function () {
      var n = Math.max(1, (+kogus.value || 1) - 1);
      kogus.value = n;
    });
    if (suurenda) suurenda.addEventListener("click", function () {
      kogus.value = (+kogus.value || 1) + 1;
    });
    if (lisa) {
      lisa.addEventListener("click", function () {
        if (!kringel || !kringel.value) return;
        var nimi = kringel.value;
        if (/fantaasia/i.test(nimi) && fantaasiaRida) {
          var valitud = [];
          fantaasiaRida.querySelectorAll("select").forEach(function (s) { if (s.value) valitud.push(s.value); });
          if (valitud.length) nimi += " (" + valitud.join(", ") + ")";
        }
        korv.push({ nimi: nimi, kaal: kaal.value, kogus: kogus.value || "1" });
        joonista();
      });
    }
    if (korvEl) {
      korvEl.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest("button") : null;
        if (!b) return;
        var i = +b.getAttribute("data-i");
        if (b.classList.contains("prügi")) {
          korv.splice(i, 1);
        } else if (b.classList.contains("vahenda-rida") && korv[i]) {
          korv[i].kogus = String(Math.max(1, (parseInt(korv[i].kogus, 10) || 1) - 1));
        } else if (b.classList.contains("suurenda-rida") && korv[i]) {
          korv[i].kogus = String((parseInt(korv[i].kogus, 10) || 1) + 1);
        } else return;
        joonista();
      });
      korvEl.addEventListener("change", function (e) {
        var s = e.target.closest ? e.target.closest(".kaal-vali") : null;
        if (!s) return;
        var i = +s.getAttribute("data-i");
        if (korv[i]) korv[i].kaal = s.value;
        joonista();
      });
    }
    var tuvastus = vorm.querySelector(".tuvastus");
    var olek = document.querySelector(".olek");
    var keelatud = {};
    var paev = vorm.querySelector("[name=paev]");
    function kontrolliPaev() {
      if (!paev || !paev.value) return;
      var p = keelatud[paev.value];
      if (p !== undefined) {
        olek.textContent = p ? "See päev ei sobi: " + p : "See päev ei sobi. Vali teine.";
        paev.value = "";
      }
    }
    if (paev) paev.addEventListener("change", kontrolliPaev);
    fetch("seaded.json")
      .then(function (r) { return r.json(); })
      .then(function (s) {
        if (!s || !s.keelatud_paevad) return;
        return fetch(s.keelatud_paevad);
      })
      .then(function (r) { return r ? r.text() : ""; })
      .then(function (csv) {
        if (!csv) return;
        csv.split("\n").slice(1).forEach(function (rida) {
          var osad = rida.split(",");
          var d = (osad[0] || "").trim();
          var p = (osad[1] || "").trim();
          if (d) keelatud[d] = p;
        });
      })
      .catch(function () {});
    vorm.addEventListener("submit", function (e) {
      e.preventDefault();
      var nimi = vorm.querySelector("[name=nimi]");
      var tel = vorm.querySelector("[name=telefon]");
      var ep = vorm.querySelector("[name=epost]");
      if (!nimi.value.trim()) {
        olek.textContent = "Nimi vajab täitmist.";
        nimi.focus();
        return;
      }
      if (!tel.value.trim()) {
        olek.textContent = "Telefon vajab täitmist.";
        tel.focus();
        return;
      }
      if (!/^\+?[0-9]+$/.test(tel.value)) {
        olek.textContent = "Telefonis tohib olla ainult numbreid.";
        tel.focus();
        return;
      }
      if (!ep.value.trim()) {
        olek.textContent = "E-post vajab täitmist.";
        ep.focus();
        return;
      }
      if (ep.value.indexOf("@") < 0) {
        olek.textContent = "E-postis peab olema @.";
        ep.focus();
        return;
      }
      if (!korv.length) {
        olek.textContent = "Lisa vähemalt üks toode.";
        return;
      }
      olek.textContent = "";
      tuvastus.hidden = false;
    });
    var kinnita = vorm.querySelector(".kinnita");
    if (kinnita) {
      kinnita.addEventListener("click", function () {
        var inimene = vorm.querySelector("[name=inimene]");
        if (!inimene.checked) {
          olek.textContent = "Kinnita, et oled inimene.";
          return;
        }
        tuvastus.hidden = true;
        olek.textContent = "Tellimus on saadetud. Kinnituskiri on e-postile saadetud. Kättesaamispäeval saadame SMS-meeldetuletuse.";
        korv = [];
        joonista();
      });
    }
  }

  fetch("seaded.json")
    .then(function (r) { return r.json(); })
    .then(function (s) {
      if (!s) return;
      if (s.riba) {
        if (s.riba.oranz) ribaVarv.oranz = s.riba.oranz;
        if (s.riba.sinine) ribaVarv.sinine = s.riba.sinine;
        if (s.riba.valge) ribaVarv.valge = s.riba.valge;
        if (typeof s.riba.lapa === "number") ribaLapa = Math.max(0, Math.min(100, s.riba.lapa));
        seaSormed();
      }
      document.querySelectorAll(".sots a.fb").forEach(function (a) {
        if (s.facebook) a.href = s.facebook;
      });
      document.querySelectorAll(".sots a.ig").forEach(function (a) {
        if (s.instagram) a.href = s.instagram;
      });
      document.querySelectorAll("a[href^='tel:']").forEach(function (a) {
        if (s.telefon) a.href = "tel:" + s.telefon;
      });
      document.querySelectorAll("[data-seade='aadress']").forEach(function (el) {
        if (s.aadress) el.textContent = s.aadress;
      });
      document.querySelectorAll("[data-seade='telefon']").forEach(function (el) {
        if (s.telefon_kuva) el.textContent = s.telefon_kuva;
        if (s.telefon) el.href = "tel:" + s.telefon;
      });
      viimasedRingid = s.ringid || {};
      seaRingid(viimasedRingid);
      seaFotoRongad(s);
    })
    .catch(function () {});

  var viimasedRingid = {};
  function jargiRingid() {
    var n = 0;
    var t = setInterval(function () {
      seaRingid(viimasedRingid);
      n++;
      if (n > 16) clearInterval(t);
    }, 50);
  }
  document.querySelectorAll(".foto-rong").forEach(function (rong) {
    rong.addEventListener("mouseenter", function () {
      rong.classList.remove("reageerib");
      void rong.offsetWidth;
      rong.classList.add("reageerib");
    });
    rong.addEventListener("animationend", function () {
      rong.classList.remove("reageerib");
    });
    // Long-press zoom telefonis - käitleme nii spanil kui piltidel
    var timer;
    function alusta(e) {
      e.preventDefault();
      e.stopPropagation();
      timer = setTimeout(function () {
        rong.classList.add("suurendatud");
      }, 350);
    }
    function lopeta() {
      clearTimeout(timer);
      rong.classList.remove("suurendatud");
    }
    rong.addEventListener("touchstart", alusta, { passive: false });
    rong.addEventListener("touchend", lopeta);
    rong.addEventListener("touchcancel", lopeta);
    rong.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    // Ka piltidel
    rong.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("contextmenu", function (e) { e.preventDefault(); });
      img.addEventListener("touchstart", alusta, { passive: false });
    });
  });
  function mahutaPildid() {
    var kast = document.querySelector(".foto-rongad");
    var grupid = document.querySelector(".grupid");
    if (!kast || !grupid) return;
    kast.style.transform = "translateX(-50%)";
    var kr = kast.getBoundingClientRect();
    var gr = grupid.getBoundingClientRect();
    var ruum = gr.top - kr.top - 16;
    var k = ruum > 40 ? Math.min(1, ruum / kr.height) : 1;
    kast.style.transform = "translateX(-50%) scale(" + k + ")";
  }
  window.addEventListener("resize", mahutaPildid);
  window.addEventListener("load", mahutaPildid);
  mahutaPildid();
  function seaFotoRongad(s) {
    var kampaania = (s && s.kampaania_rongad) || {};
    document.querySelectorAll(".foto-rong").forEach(function (rong) {
      var id = rong.getAttribute("data-kampaania");
      var pilt = kampaania[id];
      if (!pilt) return;
      var img = rong.querySelector("img");
      if (img) img.src = pilt;
    });
  }
  function seaRingid(suurused) {
    function aseta(kast, kordaja, nurk) {
      if (!kast) return;
      var vmin = Math.min(window.innerWidth, window.innerHeight) / 100;
      var d = {
        valge: (suurused.valge || 28) * vmin * kordaja,
        sinine: (suurused.sinine || 32) * vmin * kordaja,
        oranz: (suurused.oranz || 36) * vmin * kordaja
      };
      var kylg = 2.8 * vmin * kordaja;
      var korgus = kylg * Math.sqrt(3) / 2;
      var w = kylg + Math.max(d.valge, d.sinine, d.oranz);
      var h = korgus + Math.max(d.valge, d.sinine, d.oranz);
      kast.style.width = w + "px";
      kast.style.height = h + "px";
      var kesk = {
        oranz: { x: w * 0.55, y: h * 0.45 },
        sinine: { x: w * 0.35, y: h * 0.55 },
        valge: { x: w * 0.45, y: h * 0.35 }
      };
      var tsenter = {
        x: (kesk.oranz.x + kesk.sinine.x + kesk.valge.x) / 3,
        y: (kesk.oranz.y + kesk.sinine.y + kesk.valge.y) / 3
      };
      ["valge", "sinine", "oranz"].forEach(function (nimi) {
        var el = kast.querySelector(".ring-" + nimi);
        if (!el) return;
        el.style.width = d[nimi] + "px";
        el.style.height = d[nimi] + "px";
        el.style.left = (kesk[nimi].x - d[nimi] / 2) + "px";
        el.style.top = (kesk[nimi].y - d[nimi] / 2) + "px";
      });
      var veerg = document.querySelector("main");
      var r = veerg ? veerg.getBoundingClientRect() : { left: 0, right: window.innerWidth, top: 0, bottom: window.innerHeight };
      if (nurk === "ules") {
        kast.style.left = (r.left - tsenter.x) + "px";
        kast.style.top = (r.top - tsenter.y) + "px";
        kast.style.right = "auto";
        kast.style.bottom = "auto";
      } else {
        var alumine = Math.min(r.bottom, window.innerHeight);
        kast.style.left = (r.right - tsenter.x) + "px";
        kast.style.top = (alumine - tsenter.y) + "px";
        kast.style.right = "auto";
        kast.style.bottom = "auto";
      }
    }
    aseta(document.querySelector(".ringid:not(.ringid-alla)"), 0.5, "ules");
    aseta(document.querySelector(".ringid-alla"), 0.5, "alla");
  }
  window.addEventListener("resize", function () {
    fetch("seaded.json").then(function (r) { return r.json(); }).then(function (s) {
      seaRingid(s.ringid || {});
    }).catch(function () { seaRingid({}); });
  });

})();

// Versioon GitHubist
(function() {
  var el = document.querySelector('.versioon');
  if (!el) return;
  fetch('https://api.github.com/repos/ivarneio/kehrapagar/commits/main')
    .then(function(r) { return r.json(); })
    .then(function(d) {
      var hash = d.sha ? d.sha.substring(0, 7) : '?';
      var date = d.commit && d.commit.author && d.commit.author.date ? d.commit.author.date.substring(8, 10) + '.' + d.commit.author.date.substring(5, 7) : '';
      el.textContent = hash + ' · ' + date;
    })
    .catch(function() {});
})();
