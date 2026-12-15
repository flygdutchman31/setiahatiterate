const ADMIN_WHATSAPP = "6288989620968";
const SHOP_NAME = "LOTUSBOY";
const pageUrl = window.location.href.split(/[?#]/, 1)[0];
const status = document.getElementById("share-status");
const langToggle = document.getElementById("lang-toggle");
const orderForm = document.getElementById("order-form");
const orderNameInput = document.getElementById("order-name");
const orderLocationInput = document.getElementById("order-location");
const whatsappShare = document.getElementById("share-whatsapp");
const facebookShare = document.getElementById("share-facebook");
const metaDescription = document.querySelector('meta[name="description"]');

const translations = {
  id: {
    title: "LOTUSBOY — Kaos Pre-order",
    meta_description: "Pilih ukuran kaos pre-order LOTUSBOY bertema SH Terate dan hubungi admin untuk detail pesanan.",
    skip: "Lewati ke konten",
    brand_label: "LOTUSBOY, beranda",
    nav_main_label: "Navigasi utama",
    menu_label: "Menu",
    menu_open_label: "Buka menu",
    nav_shirts: "Kaos",
    nav_history: "Sejarah",
    nav_steps: "Cara pesan",
    nav_contact: "Kontak",
    share_label: "Bagikan toko",
    lang_button: "EN",
    lang_label: "Switch to English",
    hero_lead: "Kaos pre-order SH Terate. Pilih ukuran, lalu pesan langsung kepada admin.",
    hero_action: "Pilih ukuran",
    hero_caption: "Kaos pre-order",
    catalogue_title: "Pilih kaosmu.",
    catalogue_intro: "Tentukan ukuran, lalu tanyakan detail pesanan kepada admin.",
    product_name: "Kaos SH Terate",
    price_label: "Harga pre-order",
    product_price: "Rp130.000",
    product_price_original: "Rp150.000",
    price_badge: "Hemat Rp20.000",
    shipping_note: "Gratis ongkir untuk pesanan di atas Rp300.000.",
    field_name: "Nama",
    field_name_placeholder: "Nama lengkap",
    field_location: "Lokasi",
    field_location_placeholder: "Kota atau alamat pengiriman",
    sizes_legend: "Pilih ukuran kaos",
    order_button: "Pesan lewat WhatsApp",
    order_note: "Tanyakan periode pre-order dan pengiriman langsung kepada admin.",
    history_title: "Jejak perjalanan PSHT.",
    history_intro: "Dari Madiun, tumbuh melalui latihan dan persaudaraan.",
    event1_date: "1922",
    event1_title: "SH PSC dirintis",
    event1_text: "Ki Hadjar Hardjo Oetomo merintis organisasi Setia Hati Pemuda Sport Club di Madiun.",
    event2_date: "25 Maret 1951",
    event2_title: "Nama Setia Hati Terate",
    event2_text: "Dalam kongres pertama di Madiun, nama Persaudaraan Setia Hati Terate ditetapkan.",
    founder_label: "Pendiri PSHT",
    founder_training: "Ki Hadjar lahir di Winongo, Madiun. Pada 1917, ia bergabung dengan Setia Hati dan berguru kepada Ki Ngabei Soerodiwirjo.",
    founder_legacy: "Ia ingin rakyat biasa juga bisa belajar pencak silat. Pada 1922, ia merintis SH Pemuda Sport Club di Pilangbango, Madiun. Perkumpulan ini kelak menjadi Persaudaraan Setia Hati Terate (PSHT).",
    founder_life: "Di luar gelanggang, Ki Hadjar aktif di Sarekat Islam dan Boedi Oetomo. Ia wafat pada 1952 dan dimakamkan di Pilangbango.",
    founder_photo_alt: "Potret arsip Ki Hadjar Hardjo Oetomo mengenakan kacamata, jas, dan dasi.",
    founder_photo_credit: "Potret arsip · Kredit: ",
    founder_photo_edit: "Ukuran diubah dan dikonversi ke WebP.",
    founder_bio: "Biografi dan foto dari PSHT",
    founder_city: "Sejarah PSHT dari Kota Madiun",
    people_title: "Tokoh yang turut membesarkan PSHT",
    people_text: "Nama-nama ini tercantum dalam catatan sejarah PSHT.",
    history_source: "Baca sumber sejarah PSHT",
    memories_title: "Foto kenangan",
    memories_text: "Potret tokoh dan momen latihan dari arsip sejarah PSHT.",
    photo1_alt: "RM Imam Koesoepangat berlatih bersama muridnya dalam foto arsip.",
    photo1_caption: "RM Imam Koesoepangat berlatih bersama muridnya.",
    photo1_source: "Sumber: Sejarah Singkat PSHT",
    photo2_alt: "Potret hitam putih Santoso Kartoatmodjo, Ketua Umum pertama PSHT.",
    photo2_caption: "Santoso Kartoatmodjo, Ketua Umum pertama PSHT.",
    photo2_source: "Sumber: In Memoriam PSHT",
    steps_title: "Dari ukuran ke pesanan.",
    steps_intro: "Semua detail dikonfirmasi langsung melalui WhatsApp admin.",
    step1_title: "Pilih ukuran",
    step1_text: "Tentukan ukuran kaos di bagian pre-order.",
    step2_title: "Kirim ke admin",
    step2_text: "Pesan WhatsApp sudah memuat ukuran pilihanmu.",
    step3_title: "Konfirmasi detail",
    step3_text: "Pastikan harga, jadwal, dan pengiriman sebelum membayar.",
    contact_title: "Ada yang ingin ditanyakan?",
    contact_text: "Hubungi admin Diaz untuk ukuran dan informasi pre-order.",
    footer_links_label: "Tautan footer",
    footer_share_wa: "Bagikan ke WhatsApp",
    footer_share_fb: "Bagikan ke Facebook",
    logo_pause: "Jeda animasi logo",
    logo_resume: "Lanjutkan animasi logo",
    footer_copy: "Salin tautan",
    status_copied: "Tautan tersalin.",
    status_copy_failed: "Tautan belum bisa disalin.",
    status_share_failed: "Tidak bisa membagikan tautan.",
    buyer: "Nama: {name}\nLokasi: {location}",
    msg_ask: "Halo admin {shop}, saya ingin bertanya tentang {product}.\n{buyer}",
    msg_order: "Halo admin {shop}, saya ingin pre-order {product} ukuran {size}.\n{buyer}\nMohon info harga dan detail pemesanan.",
    msg_contact: "Halo admin {shop}, saya ingin bertanya tentang pre-order kaos.",
    payment_title: "Pembayaran.",
    payment_intro: "Nomor rekening akan diinformasikan oleh admin.",
    payment_pending: "Nomor rekening menyusul",
  },
  en: {
    title: "LOTUSBOY — Pre-order Shirts",
    meta_description: "Choose a size for the LOTUSBOY SH Terate pre-order shirt and contact the admin for order details.",
    skip: "Skip to content",
    brand_label: "LOTUSBOY, home",
    nav_main_label: "Main navigation",
    menu_label: "Menu",
    menu_open_label: "Open menu",
    nav_shirts: "Shirts",
    nav_history: "History",
    nav_steps: "How to order",
    nav_contact: "Contact",
    share_label: "Share shop",
    lang_button: "ID",
    lang_label: "Ganti ke Bahasa Indonesia",
    hero_lead: "SH Terate pre-order shirt. Choose a size, then order straight from the admin.",
    hero_action: "Choose a size",
    hero_caption: "Pre-order shirt",
    catalogue_title: "Choose your shirt.",
    catalogue_intro: "Pick a size, then ask the admin for the order details.",
    product_name: "SH Terate Shirt",
    price_label: "Pre-order price",
    product_price: "Rp130.000",
    product_price_original: "Rp150.000",
    price_badge: "Save Rp20.000",
    shipping_note: "Free shipping for orders above Rp300.000.",
    field_name: "Name",
    field_name_placeholder: "Full name",
    field_location: "Location",
    field_location_placeholder: "City or shipping address",
    sizes_legend: "Choose a shirt size",
    order_button: "Order on WhatsApp",
    order_note: "Ask the admin directly about the pre-order period and shipping.",
    history_title: "The PSHT journey.",
    history_intro: "From Madiun, grown through training and brotherhood.",
    event1_date: "1922",
    event1_title: "SH PSC founded",
    event1_text: "Ki Hadjar Hardjo Oetomo started the Setia Hati Pemuda Sport Club organisation in Madiun.",
    event2_date: "25 March 1951",
    event2_title: "The name Setia Hati Terate",
    event2_text: "At the first congress in Madiun, the name Persaudaraan Setia Hati Terate was adopted.",
    founder_label: "PSHT founder",
    founder_training: "Born in Winongo, Madiun, Ki Hadjar joined Setia Hati in 1917 and studied under Ki Ngabei Soerodiwirjo.",
    founder_legacy: "He wanted ordinary people to have the chance to learn pencak silat. In 1922, he founded SH Pemuda Sport Club in Pilangbango, Madiun. The club later became Persaudaraan Setia Hati Terate (PSHT).",
    founder_life: "Beyond pencak silat, Ki Hadjar was active in Sarekat Islam and Boedi Oetomo. He died in 1952 and was buried in Pilangbango.",
    founder_photo_alt: "Archival portrait of Ki Hadjar Hardjo Oetomo wearing glasses, a suit and a tie.",
    founder_photo_credit: "Archival portrait · Credit: ",
    founder_photo_edit: "Resized and converted to WebP.",
    founder_bio: "Biography and photo by PSHT",
    founder_city: "PSHT history by the City of Madiun",
    people_title: "Figures who helped build PSHT",
    people_text: "These names are recorded in PSHT's historical notes.",
    history_source: "Read PSHT's history source",
    memories_title: "Photo memories",
    memories_text: "Portraits and training moments from PSHT's historical archive.",
    photo1_alt: "RM Imam Koesoepangat training with his students, in an archive photo.",
    photo1_caption: "RM Imam Koesoepangat training with his students.",
    photo1_source: "Source: PSHT Brief History",
    photo2_alt: "Black and white portrait of Santoso Kartoatmodjo, the first Chairman of PSHT.",
    photo2_caption: "Santoso Kartoatmodjo, the first Chairman of PSHT.",
    photo2_source: "Source: PSHT In Memoriam",
    steps_title: "From size to order.",
    steps_intro: "All details are confirmed directly through the admin's WhatsApp.",
    step1_title: "Choose a size",
    step1_text: "Pick your shirt size in the pre-order section.",
    step2_title: "Send to the admin",
    step2_text: "The WhatsApp message already includes your chosen size.",
    step3_title: "Confirm the details",
    step3_text: "Check the price, schedule and shipping before you pay.",
    contact_title: "Any questions?",
    contact_text: "Contact admin Diaz for sizes and pre-order information.",
    footer_links_label: "Footer links",
    footer_share_wa: "Share on WhatsApp",
    footer_share_fb: "Share on Facebook",
    logo_pause: "Pause logo animation",
    logo_resume: "Resume logo animation",
    footer_copy: "Copy link",
    status_copied: "Link copied.",
    status_copy_failed: "The link could not be copied yet.",
    status_share_failed: "This link could not be shared.",
    buyer: "Name: {name}\nLocation: {location}",
    msg_ask: "Hello admin {shop}, I would like to ask about {product}.\n{buyer}",
    msg_order: "Hello admin {shop}, I would like to pre-order {product} in size {size}.\n{buyer}\nPlease send the price and order details.",
    msg_contact: "Hello admin {shop}, I would like to ask about the shirt pre-order.",
    payment_title: "Payment.",
    payment_intro: "The admin will share the account numbers.",
    payment_pending: "Account number to follow",
  },
};

function storedLang() {
  try {
    return localStorage.getItem("lotusboy-lang");
  } catch {
    return null;
  }
}

let currentLang = storedLang() === "en" ? "en" : "id";

function t(key, vars = {}) {
  const text = translations[currentLang][key] ?? translations.id[key] ?? "";
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? vars[name] : match));
}

function adminLink(message) {
  const url = new URL(`https://wa.me/${ADMIN_WHATSAPP}`);
  url.searchParams.set("text", message);
  return url.href;
}

function orderMessage() {
  const selected = document.querySelector('input[name="size"]:checked');
  const buyer = t("buyer", {
    name: orderNameInput.value.trim(),
    location: orderLocationInput.value.trim(),
  });
  const vars = { shop: SHOP_NAME, product: t("product_name"), buyer };

  return selected
    ? t("msg_order", { ...vars, size: selected.value })
    : t("msg_ask", vars);
}

orderForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  window.open(adminLink(orderMessage()), "_blank", "noopener");
});

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.title = t("title");
  metaDescription?.setAttribute("content", t("meta_description"));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    el.alt = t(el.dataset.i18nAlt);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-admin-whatsapp]").forEach((link) => {
    link.href = adminLink(t("msg_contact", { shop: SHOP_NAME }));
  });

  if (langToggle) {
    langToggle.textContent = t("lang_button");
    langToggle.setAttribute("aria-label", t("lang_label"));
    langToggle.title = t("lang_label");
  }
}

langToggle?.addEventListener("click", () => {
  currentLang = currentLang === "id" ? "en" : "id";
  try {
    localStorage.setItem("lotusboy-lang", currentLang);
  } catch {
    // Storage can be unavailable; the language still changes for this visit.
  }
  applyLanguage();
});

const whatsappShareLink = `https://wa.me/?text=${encodeURIComponent(`${SHOP_NAME} ${pageUrl}`)}`;
const facebookShareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`;
if (whatsappShare) {
  whatsappShare.href = whatsappShareLink;
}
if (facebookShare) {
  facebookShare.href = facebookShareLink;
}

let statusTimeout;

function announceStatus(message) {
  if (!status) return;
  status.textContent = message;
  window.clearTimeout(statusTimeout);
  statusTimeout = window.setTimeout(() => {
    status.textContent = "";
  }, 3200);
}

async function copyStoreLink() {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(pageUrl);
    } else {
      const field = document.createElement("textarea");
      field.value = pageUrl;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Clipboard unavailable");
    }
    announceStatus(t("status_copied"));
  } catch {
    announceStatus(t("status_copy_failed"));
  }
}

document.getElementById("copy-link")?.addEventListener("click", copyStoreLink);
document.getElementById("current-year")?.replaceChildren(String(new Date().getFullYear()));

document.getElementById("share-page")?.addEventListener("click", async () => {
  if (!navigator.share) {
    await copyStoreLink();
    return;
  }

  try {
    await navigator.share({ title: SHOP_NAME, text: `${SHOP_NAME} ${pageUrl}`, url: pageUrl });
  } catch (error) {
    if (error.name !== "AbortError") {
      announceStatus(t("status_share_failed"));
    }
  }
});

applyLanguage();

// Keep the collapsed header from covering a section after navigation.
const mobileMenu = document.querySelector(".site-menu");
mobileMenu?.addEventListener("click", (event) => {
  if (event.target.closest('.site-menu__panel a[href^="#"]')) {
    mobileMenu.open = false;
  }
});
mobileMenu?.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.open) {
    mobileMenu.open = false;
    mobileMenu.querySelector("summary").focus();
  }
});

// One pulse per activation, including keyboard clicks and radio arrow keys.
// CSS :active provides immediate feedback while the control is held.
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
function pulse(control) {
  if (!control || !control.animate || reducedMotion.matches) return;
  const effect = control.animate([
    { scale: ".965", boxShadow: "0 0 0 1px #efbb7a" },
    { scale: "1", boxShadow: "0 0 0 8px #efbb7a00" }
  ], { duration: 330, easing: "cubic-bezier(.2,.65,.35,1)" });
  effect.id = "lotus-press";
}

document.addEventListener("click", (event) => {
  const control = event.target.closest("a, button, summary, .size");
  if (control?.matches(".size")) {
    // A label sends a second click to its radio; only animate that second event.
    if (event.target.matches("input")) pulse(control.querySelector("span"));
  } else {
    pulse(control);
  }
});

// Two identical runs: translating by one run gives a continuous loop.
// Only the original caption is exposed to screen readers.
const sponsor = document.querySelector(".powered");
if (sponsor) {
  const group = sponsor.querySelector(".powered__group");
  const toggle = sponsor.querySelector(".powered__toggle");
  for (let i = 1; i < 5; i++) {
    const copy = group.firstElementChild.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    group.append(copy);
  }
  const repeat = group.cloneNode(true);
  repeat.setAttribute("aria-hidden", "true");
  group.after(repeat);
  toggle.addEventListener("click", () => {
    const paused = sponsor.classList.toggle("powered--paused");
    const key = paused ? "logo_resume" : "logo_pause";
    toggle.dataset.i18nAria = toggle.dataset.i18nTitle = key;
    toggle.setAttribute("aria-label", t(key));
    toggle.title = t(key);
  });
  sponsor.classList.add("powered--ready");
}

// Measure the stationary frame, not the rotating artwork. No scroll or sensor input.
const stage = document.querySelector(".lotus");
const emblem = stage?.querySelector(".lotus__float");
if (emblem) {
  let frame = 0;
  let tap;
  const resetPose = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    tap?.cancel();
    emblem.style.removeProperty("--pose");
    emblem.style.removeProperty("--glint");
  };
  reducedMotion.addEventListener?.("change", resetPose);
  stage.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "touch") resetPose();
  });
  stage.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch" || reducedMotion.matches || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const { left, top, width, height } = stage.getBoundingClientRect();
      const x = (event.clientX - left) / width - .5;
      const y = (event.clientY - top) / height - .5;
      emblem.style.setProperty("--glint", `${x * 70 - y * 22}deg`);
      emblem.style.setProperty("--pose", `rotateX(${-18 * y}deg) rotateY(${24 * x}deg)`);
    });
  });
  stage.addEventListener("pointerup", (event) => {
    if (event.pointerType !== "touch" || reducedMotion.matches || !emblem.animate) return;
    const { left, width } = stage.getBoundingClientRect();
    const angle = event.clientX < left + width / 2 ? -14 : 14;
    resetPose();
    emblem.style.setProperty("--glint", `${angle * 3}deg`);
    tap = emblem.animate([
      { transform: "rotateX(3deg) rotateY(-4deg)" },
      { transform: `rotateX(-7deg) rotateY(${angle}deg)`, offset: .38 },
      { transform: "rotateX(3deg) rotateY(-4deg)" }
    ], { duration: 880, easing: "ease-in-out" });
    tap.onfinish = () => emblem.style.removeProperty("--glint");
  });
}
