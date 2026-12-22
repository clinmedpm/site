// TROQUE AQUI: 55 + DDD + número (somente números)
// WhatsApp da ClinMed: (37) 98408-0067 -> 5537984080067
const PHONE = "5537984080067";
const CLINIC = "ClinMed";

function waLink(message) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

function setWhatsLinks() {
  const msg = `Olá! Quero agendar um atendimento na ${CLINIC}.`;
  const link = waLink(msg);

  // ✅ Agora inclui o botão do mapa também
  ["whatsHeader", "whatsHero", "whatsFooter", "whatsSpecs", "whatsMap"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = link;
  });
}

function setupLeadForm() {
  const form = document.getElementById("leadForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("leadName")?.value?.trim() || "";
    const phone = document.getElementById("leadPhone")?.value?.trim() || "";
    const email = document.getElementById("leadEmail")?.value?.trim() || "";
    const agree = document.getElementById("agreeWa")?.checked ?? true;

    const parts = [];
    parts.push(`Olá! Quero informações e agendar atendimento na ${CLINIC}.`);
    if (name) parts.push(`Nome: ${name}`);
    if (phone) parts.push(`Telefone/WhatsApp: ${phone}`);
    if (email) parts.push(`E-mail: ${email}`);
    if (agree) parts.push(`Autorizo contato pelo WhatsApp.`);
    const msg = parts.join("\n");

    window.open(waLink(msg), "_blank", "noreferrer");
  });
}

function setupMenu() {
  const btn = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");
  const backdrop = document.getElementById("menuBackdrop");

  if (!btn || !menu) return;

  const isOpen = () => menu.classList.contains("show");

  const open = () => {
    menu.classList.add("show");
    if (backdrop) backdrop.classList.add("show");
    btn.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("no-scroll");
  };

  const close = () => {
    menu.classList.remove("show");
    if (backdrop) backdrop.classList.remove("show");
    btn.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("no-scroll");
  };

  btn.addEventListener("click", (e) => {
    e.stopPropagation(); // ✅ evita clique no botão contar como “clique fora”
    if (isOpen()) close();
    else open();
  });

  // ✅ Fecha ao clicar em qualquer link do menu
  menu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      if (isOpen()) close();
    });
  });

  // ✅ Fecha ao clicar no backdrop
  if (backdrop) {
    backdrop.addEventListener("click", () => {
      if (isOpen()) close();
    });
  }

  // ✅ Fecha no ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) close();
  });

  // ✅ Fecha ao clicar fora do menu (sem fechar quando clicar no menu ou no botão)
  document.addEventListener("click", (e) => {
    const target = e.target;
    const clickedInside = menu.contains(target) || btn.contains(target);
    if (!clickedInside && isOpen()) close();
  });

  // ✅ Evita scroll “bugado” no mobile quando o menu está aberto
  document.addEventListener(
    "touchmove",
    (e) => {
      if (isOpen()) e.preventDefault();
    },
    { passive: false }
  );
}

function setupYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

function setupReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("is-visible");
      });
    },
    { threshold: 0.14 }
  );

  els.forEach((el) => io.observe(el));
}

function setupToTop() {
  const btn = document.getElementById("toTop");
  if (!btn) return;

  const toggle = () => {
    if (window.scrollY > 500) btn.classList.add("show");
    else btn.classList.remove("show");
  };

  window.addEventListener("scroll", toggle, { passive: true });
  toggle();

  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// Botões com mensagem própria (especialidades, exames, odontologia, equipe)
function setDataWaLinks(root = document) {
  root.querySelectorAll("[data-wa]").forEach((el) => {
    el.href = waLink(el.dataset.wa);
    el.target = "_blank";
    el.rel = "noreferrer";
  });
}

// Equipe: [foto, nome, especialidade]
// Para trocar/adicionar, edite esta lista e coloque a foto em assets/img/ (prefixo equipe_)
const TEAM = [
  ["b14", "Dra. Janaina", "Angiologista"],
  ["p_dd34aa36", "Dr. Wendel", "Cardiologista"],
  ["b9", "Dra. Joice", "Dentista"],
  ["p_6e47ffb4", "Dra. Dayana Gomes de Andrade", "Dermatologista"],
  ["p_a536b985", "Dra. Laila Miyuki Sato", "Dermatologista"],
  ["p_3b0a8ba2", "Dr. Lucas Freitas Pereira de Souza", "Endocrinologista"],
  ["b11", "Dr. Max", "Gastroenterologista"],
  ["b13", "Dra. Yoná", "Geriatra"],
  ["p_b0931e26", "Dra. Alice Hoffmann", "Ginecologista"],
  ["p_73792d15", "Dra. Mayra Martins Palotti", "Nefrologista"],
  ["p_1c50248a", "Gabriela Chaves", "Nutricionista"],
  ["p_7dbcf999", "Dra. Gabriela Moreira", "Oftalmologista"],
  ["b12", "Dr. Matheus", "Ortopedista"],
  ["p_0cb8dc63", "Dr. Marcus Vinícius", "Otorrinolaringologista"],
  ["p_a20d786a", "Dra. Isabelly Dal Santos", "Pediatra"],
  ["b10", "Dra. Marina", "Pediatra"],
  ["p_cc8531a5", "Dra. Bárbara Loureiro Lima", "Pneumologista"],
  ["b15", "Dr. Samuel", "Psiquiatra"],
  ["p_ffec9f43", "Dra. Camila Coelho Bittencourt Quites", "Reumatologista"],
  ["p_33e14e55", "Dr. Gabriel Andrade", "Urologista"],
];

function setupTeam() {
  const grid = document.getElementById("teamGrid");
  if (!grid) return;
  TEAM.forEach(([img, name, spec]) => {
    const a = document.createElement("a");
    a.className = "team-card card reveal";
    a.dataset.wa = `Olá! Quero agendar com ${name} (${spec}) na ${CLINIC}.`;
    const pic = document.createElement("img");
    pic.src = `assets/img/equipe_${img}.jpg`;
    pic.alt = name;
    pic.loading = "lazy";
    const b = document.createElement("b");
    b.textContent = name;
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = spec;
    const go = document.createElement("span");
    go.className = "go";
    go.textContent = "Agendar no WhatsApp";
    a.append(pic, b, tag, go);
    grid.appendChild(a);
  });
}

// ===== MEDIÇÃO (Meta Pixel + Google Analytics) =====
// Google Analytics (G-PW08R66XZ4): a tag já está no <head> do index.html.
// Deixe GA_ID vazio para não carregar duas vezes.
const GA_ID = "";

function setupAnalytics() {
  if (!GA_ID) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
}

// De onde veio o clique (sem nome de especialidade ou médico, para não
// enviar dado de saúde às plataformas de anúncio)
function clickOrigin(el) {
  if (el.closest(".team-card")) return "equipe";
  if (el.closest(".ex-grid")) return "exames";
  if (el.closest(".especialidades-grid")) return "especialidades";
  if (el.closest(".odontologia-grid")) return "odontologia";
  if (el.closest(".wa-float")) return "botao_flutuante";
  if (el.closest(".m-bar")) return "barra_fixa";
  if (el.closest(".hero")) return "topo";
  if (el.closest(".header")) return "menu";
  if (el.closest(".bd-band")) return el.href.includes("5537998687629") ? "bd_saude_conhecer" : "bd_saude";
  if (el.closest(".benefits")) return "atendimento";
  if (el.closest("#localizacao")) return "localizacao";
  if (el.closest(".footer")) return "rodape";
  return "outro";
}

function setupWhatsTracking() {
  document.addEventListener("click", (e) => {
    const t = e.target.closest('a[href^="tel:"]');
    if (t) {
      if (typeof window.fbq === "function") window.fbq("track", "Contact");
      if (typeof window.gtag === "function") window.gtag("event", "clique_telefone", { origem: clickOrigin(t) });
      return;
    }
    const a = e.target.closest('a[href*="wa.me"]');
    if (!a) return;
    const origem = clickOrigin(a);
    if (typeof window.fbq === "function") window.fbq("track", "Contact");
    if (typeof window.gtag === "function") {
      window.gtag("event", "clique_whatsapp", { origem });
    }
  });
}

// ===== AVISO DE COOKIES (LGPD) =====
function setupCookies() {
  const bar = document.getElementById("cookieBar");
  if (!bar) return;
  let saved = null;
  try { saved = localStorage.getItem("cm_cookies"); } catch (e) {}
  const save = (v) => { try { localStorage.setItem("cm_cookies", v); } catch (e) {} };
  const show = () => { bar.hidden = false; };
  const hide = () => { bar.hidden = true; };
  if (!saved) show();

  document.getElementById("cookieYes")?.addEventListener("click", () => {
    save("aceito");
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: "granted", ad_storage: "granted",
        ad_user_data: "granted", ad_personalization: "granted",
      });
    }
    if (typeof window.fbq === "function") {
      window.fbq("consent", "grant");
      window.fbq("track", "PageView");
    }
    hide();
  });
  document.getElementById("cookieNo")?.addEventListener("click", () => {
    save("recusado");
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: "denied", ad_storage: "denied",
        ad_user_data: "denied", ad_personalization: "denied",
      });
    }
    if (typeof window.fbq === "function") window.fbq("consent", "revoke");
    hide();
  });
  document.getElementById("cookiePrefs")?.addEventListener("click", (e) => {
    e.preventDefault();
    show();
  });
}

// INIT
setupCookies();
setupAnalytics();
setupWhatsTracking();
setWhatsLinks();
setDataWaLinks();
setupLeadForm();
setupMenu();
setupYear();
setupReveal();
setupToTop();
