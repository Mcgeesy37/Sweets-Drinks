const STORE = {
  name: "Sweets & Drinks",
  address: "Kurfürstendamm 226, 10719 Berlin",
  addressShort: "Kudamm 226",
  // Google Maps query – du kannst auch einen Place-Link einsetzen
  mapsQuery: "Kurfürstendamm%20226,%2010719%20Berlin",
  // Telefon (bitte ersetzen, falls bekannt)
  phone: "+49XXXXXXXXXXX"
};

// Helpers
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function setText(id, value){
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function setHref(id, value){
  const el = document.getElementById(id);
  if (el) el.href = value;
}

function toast(msg){
  let t = $("#toast");
  if (!t){
    t = document.createElement("div");
    t.id = "toast";
    t.style.position = "fixed";
    t.style.left = "50%";
    t.style.bottom = "96px";
    t.style.transform = "translateX(-50%)";
    t.style.padding = "10px 12px";
    t.style.borderRadius = "14px";
    t.style.border = "1px solid rgba(255,255,255,.12)";
    t.style.background = "rgba(10,6,16,.65)";
    t.style.backdropFilter = "blur(14px)";
    t.style.color = "rgba(255,255,255,.92)";
    t.style.fontWeight = "900";
    t.style.zIndex = "999";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = "1";
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => (t.style.opacity = "0"), 1600);
}

// Init content
(function init(){
  setText("storeName", STORE.name);
  setText("storeName2", STORE.name);
  setText("storeMeta", STORE.address);
  setText("addrShort", STORE.addressShort);
  setText("fullAddress", STORE.address);
  setText("phoneText", STORE.phone);

  const mapsUrl = `https://www.google.com/maps?q=${STORE.mapsQuery}`;
  setHref("routeBtn", mapsUrl);
  setHref("routeBtn2", mapsUrl);
  setHref("routeBtnTop", mapsUrl);
  setHref("routeBar", mapsUrl);

  $("#callBtn")?.addEventListener("click", () => {
    if (!STORE.phone || STORE.phone.includes("X")) return toast("Telefonnummer noch nicht eingetragen.");
    window.location.href = `tel:${STORE.phone.replace(/\s+/g,"")}`;
  });

  $("#callBtnTop")?.addEventListener("click", () => {
    if (!STORE.phone || STORE.phone.includes("X")) return toast("Telefonnummer noch nicht eingetragen.");
    window.location.href = `tel:${STORE.phone.replace(/\s+/g,"")}`;
  });

  $("#callBar")?.addEventListener("click", () => {
    if (!STORE.phone || STORE.phone.includes("X")) return toast("Telefonnummer noch nicht eingetragen.");
    window.location.href = `tel:${STORE.phone.replace(/\s+/g,"")}`;
  });

  $("#copyAddressBtn")?.addEventListener("click", async () => {
    try{
      await navigator.clipboard.writeText(STORE.address);
      toast("Adresse kopiert ✅");
    }catch(e){
      toast("Kopieren nicht möglich.");
    }
  });

  setText("year", String(new Date().getFullYear()));
})();

// Mobile menu
const menuBtn = $("#menuBtn");
const mobileNav = $("#mobileNav");
let menuOpen = false;

menuBtn?.addEventListener("click", () => {
  menuOpen = !menuOpen;
  if (!mobileNav) return;
  mobileNav.style.display = menuOpen ? "block" : "none";
  mobileNav.setAttribute("aria-hidden", menuOpen ? "false" : "true");
});

$$(".mobileNav__link").forEach(a => {
  a.addEventListener("click", () => {
    menuOpen = false;
    if (mobileNav){
      mobileNav.style.display = "none";
      mobileNav.setAttribute("aria-hidden","true");
    }
  });
});

// Tabs
const tabs = $$(".tab");
const panels = $$(".panel");

function activateTab(tabId){
  tabs.forEach(t => {
    const active = t.dataset.tab === tabId;
    t.classList.toggle("is-active", active);
    t.setAttribute("aria-selected", active ? "true" : "false");
  });

  panels.forEach(p => {
    const active = p.id === tabId;
    p.classList.toggle("is-active", active);
    p.hidden = !active;
  });
}

tabs.forEach(t => t.addEventListener("click", () => activateTab(t.dataset.tab)));
