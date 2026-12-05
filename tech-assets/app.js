/* ==========================================================================
   Keynode Technologies — Interactive Behavior, Live App Links & i18n
   ========================================================================== */

(function () {
  "use strict";

  const KEYNODE_CONFIG = {
    whatsappNumber: "94766602328",
    email: "info@keynode.lk",
    // Optional server endpoint (e.g. "/api/software-enquiry.php" or Formspree URL)
    formEndpoint: "",
    apps: {
      lottery: "https://lms.ezbizerp.com/",
      pos: "https://my.ezbizerp.com/",
      legal: "https://www.ezbizerp.com/",
      valuation: "https://valuerserp.com/"
    }
  };

  // Multilingual Dictionary: English (en), Sinhala (si), Tamil (ta)
  const TRANSLATIONS = {
    en: {
      "top.group": "A technology division of Keynode · Ecogleam Manufacturing (Pvt) Ltd",
      "top.existingSite": "Visit Gate Automation & CCTV (keynode.lk) ↗",
      "nav.software": "Software Solutions",
      "nav.services": "IT Services",
      "nav.gates": "Gate & Security ↗",
      "nav.why": "Why Keynode",
      "nav.contact": "Contact & Demo",
      "nav.requestDemo": "Request a Demo",
      "hero.eyebrow": "Keynode Technologies · Sri Lanka & Global Cloud",
      "hero.title": "Innovative Software. Intelligent Business Solutions.",
      "hero.tagline": "SaaS Platforms · Enterprise Applications · Custom Software · Cloud Automation",
      "hero.lead": "Ready-to-use cloud software platforms you can launch and subscribe to online, alongside custom enterprise software engineering tailored to streamline operations and scale your business.",
      "hero.ctaExplore": "Explore Software Products",
      "hero.ctaDemo": "Request a Demo",
      "hero.panelTitle": "Online Software Platforms — Live Access",
      "hero.panelStatus": "4 Cloud Apps Available",
      "hero.launchBtn": "Open App ↗",
      "hero.detailsBtn": "Details",
      "divisions.eyebrow": "Two Distinct Divisions · One Trusted Group",
      "divisions.title": "Keynode Solutions & Supply + Keynode Technologies",
      "divisions.lead": "Our existing physical automation division continues uninterrupted at keynode.lk, while Keynode Technologies powers our software products and digital platforms.",
      "products.eyebrow": "Online Software Portfolio",
      "products.title": "Four Specialized Software Platforms Ready to Launch Online",
      "products.lead": "Access each live platform directly via its application link, explore full feature modules, or request a guided demonstration for your organization.",
      "products.launchLive": "Launch Live App ↗",
      "products.viewDetails": "Explore Features",
      "services.eyebrow": "IT & Engineering Services",
      "services.title": "Custom Software, SaaS & Enterprise Development",
      "services.lead": "Beyond our ready-made platforms, our engineering team builds bespoke web, mobile, ERP, and cloud integrations designed around your workflow.",
      "why.eyebrow": "Why Choose Keynode Technologies",
      "why.title": "Built for Real Operations, Security & Growth",
      "enquiry.eyebrow": "Start Your Software Journey",
      "enquiry.title": "Request a Product Demo or Custom Quote",
      "enquiry.lead": "Tell us which platform you want to subscribe to or customize. Our team responds via WhatsApp and email with onboarding details.",
      "form.name": "Full Name *",
      "form.company": "Company / Organization *",
      "form.email": "Email Address *",
      "form.phone": "Telephone / WhatsApp *",
      "form.product": "Interested Product / Service *",
      "form.country": "Country *",
      "form.users": "Number of Users",
      "form.desc": "Project Description / Requirements *",
      "form.sendWa": "Send Enquiry via WhatsApp ↗",
      "form.sendMail": "Send via Email",
      "footer.about": "Keynode Technologies delivers cloud SaaS products, enterprise platforms, and custom software engineering alongside Keynode Solutions & Supply in Kadawatha, Sri Lanka."
    },
    si: {
      "top.group": "Keynode හි මෘදුකාංග අංශය · Ecogleam Manufacturing (Pvt) Ltd",
      "top.existingSite": "ගේට්ටු ස්වයංක්‍රීයකරණය සහ CCTV වෙත පිවිසෙන්න (keynode.lk) ↗",
      "nav.software": "මෘදුකාංග විසඳුම්",
      "nav.services": "IT සේවා",
      "nav.gates": "ගේට්ටු සහ ආරක්ෂාව ↗",
      "nav.why": "අපව තෝරාගත යුත්තේ ඇයි",
      "nav.contact": "සම්බන්ධ වන්න",
      "nav.requestDemo": "Demo එකක් ඉල්ලන්න",
      "hero.eyebrow": "Keynode Technologies · ශ්‍රී ලංකාව සහ Cloud සේවා",
      "hero.title": "නවීන මෘදුකාංග. බුද්ධිමත් ව්‍යාපාරික විසඳුම්.",
      "hero.tagline": "SaaS පද්ධති · ව්‍යාපාරික මෘදුකාංග · අභිරුචි සංවර්ධනය · Cloud ස්වයංක්‍රීයකරණය",
      "hero.lead": "ඔබේ ව්‍යාපාර කටයුතු කාර්යක්ෂම කිරීමට ඔන්ලයින් හරහා සෘජුවම පිවිසිය හැකි Cloud මෘදුකාංග පද්ධති සහ ඔබේ අවශ්‍යතාවයට අනුව නිර්මාණය කළ විශේෂිත මෘදුකාංග විසඳුම්.",
      "hero.ctaExplore": "මෘදුකාංග පද්ධති බලන්න",
      "hero.ctaDemo": "Demo එකක් ඉල්ලන්න",
      "hero.panelTitle": "ඔන්ලයින් මෘදුකාංග පද්ධති — සජීවී පිවිසුම",
      "hero.panelStatus": "Cloud පද්ධති 4ක් සූදානම්",
      "hero.launchBtn": "පද්ධතියට පිවිසෙන්න ↗",
      "hero.detailsBtn": "විස්තර",
      "divisions.eyebrow": "ප්‍රධාන ව්‍යාපාර අංශ දෙකක් · විශ්වාසනීය සමූහයක්",
      "divisions.title": "Keynode Solutions & Supply + Keynode Technologies",
      "divisions.lead": "ගේට්ටු ස්වයංක්‍රීයකරණය සහ CCTV සේවාවන් keynode.lk හරහා අඛණ්ඩව ක්‍රියාත්මක වන අතර, Keynode Technologies මගින් නවීන මෘදුකාංග විසඳුම් පිරිනමයි.",
      "products.eyebrow": "ඔන්ලයින් මෘදුකාංග පද්ධති",
      "products.title": "ඔන්ලයින් හරහා භාවිතයට සූදානම් ප්‍රධාන මෘදුකාංග පද්ධති 4",
      "products.lead": "සෑම මෘදුකාංගයකම සජීවී සබැඳිය හරහා පිවිසෙන්න, විශේෂාංග පරීක්ෂා කරන්න, නැතහොත් ඔබේ ආයතනය සඳහා Demo එකක් වෙන්කරවා ගන්න.",
      "products.launchLive": "සජීවී පද්ධතියට පිවිසෙන්න ↗",
      "products.viewDetails": "විස්තර බලන්න",
      "services.eyebrow": "IT සහ මෘදුකාංග සංවර්ධන සේවා",
      "services.title": "අභිරුචි මෘදුකාංග, Web, Mobile සහ ERP විසඳුම්",
      "services.lead": "ඔබේ ව්‍යාපාරික අවශ්‍යතා සඳහාම සැකසූ නවීන Web, Mobile, SaaS සහ API ඒකාබද්ධ මෘදුකාංග විසඳුම්.",
      "why.eyebrow": "Keynode Technologies තෝරාගත යුත්තේ ඇයි",
      "why.title": "විශ්වාසනීය ආරක්ෂාව සහ ව්‍යාපාරික වර්ධනය සඳහා නිර්මාණය කළ විසඳුම්",
      "enquiry.eyebrow": "ඔබේ මෘදුකාංග විමසීම අරඹන්න",
      "enquiry.title": "Demo එකක් හෝ මිල ගණන් ඉල්ලන්න",
      "enquiry.lead": "ඔබට අවශ්‍ය මෘදුකාංග පද්ධතිය හෝ අභිරුචි සේවාව තෝරා අප වෙත යොමු කරන්න. WhatsApp හෝ Email මගින් අපි ඉක්මනින් සම්බන්ධ වෙමු.",
      "form.name": "සම්පූර්ණ නම *",
      "form.company": "ආයතනය / ව්‍යාපාරයේ නම *",
      "form.email": "විද්‍යුත් තැපැල් ලිපිනය *",
      "form.phone": "දුරකථන / WhatsApp අංකය *",
      "form.product": "අවශ්‍ය මෘදුකාංගය / සේවාව *",
      "form.country": "රට *",
      "form.users": "පරිශීලකයින් සංඛ්‍යාව",
      "form.desc": "ව්‍යාපෘති විස්තරය / අවශ්‍යතා *",
      "form.sendWa": "WhatsApp හරහා යවන්න ↗",
      "form.sendMail": "Email හරහා යවන්න",
      "footer.about": "Keynode Technologies මගින් ශ්‍රී ලංකාවේ කඩවත සිට නවීන Cloud SaaS පද්ධති සහ අභිරුචි ව්‍යාපාරික මෘදුකාංග සේවාවන් සපයනු ලබයි."
    },
    ta: {
      "top.group": "Keynode தொழில்நுட்பப் பிரிவு · Ecogleam Manufacturing (Pvt) Ltd",
      "top.existingSite": "கேட் ஆட்டோமேஷன் & CCTV பக்கத்திற்குச் செல்ல (keynode.lk) ↗",
      "nav.software": "மென்பொருள் தீர்வுகள்",
      "nav.services": "IT சேவைகள்",
      "nav.gates": "கேட் & பாதுகாப்பு ↗",
      "nav.why": "ஏன் Keynode",
      "nav.contact": "தொடர்பு & டெமோ",
      "nav.requestDemo": "டெமோ கோரவும்",
      "hero.eyebrow": "Keynode Technologies · இலங்கை & கிளவுட் சேவைகள்",
      "hero.title": "புதுமையான மென்பொருள். புத்திசாலித்தனமான வணிகத் தீர்வுகள்.",
      "hero.tagline": "SaaS தளங்கள் · நிறுவன செயலிகள் · தனிப்பயன் மென்பொருள் · கிளவுட் ஆட்டோமேஷன்",
      "hero.lead": "ஆன்லைனில் உடனடியாகப் பயன்படுத்தக்கூடிய கிளவுட் மென்பொருள் தளங்கள் மற்றும் உங்கள் வணிக செயல்பாடுகளை மேம்படுத்தும் தனிப்பயன் மென்பொருள் தீர்வுகள்.",
      "hero.ctaExplore": "மென்பொருட்களைப் பார்க்க",
      "hero.ctaDemo": "டெமோ கோரவும்",
      "hero.panelTitle": "ஆன்லைன் மென்பொருள் தளங்கள் — நேரடி அணுகல்",
      "hero.panelStatus": "4 கிளவுட் செயலிகள் தயார்",
      "hero.launchBtn": "செயலியைத் திறக்க ↗",
      "hero.detailsBtn": "விவரங்கள்",
      "divisions.eyebrow": "இரு தனித்துவமான பிரிவுகள் · ஒரு நம்பகமான குழுமம்",
      "divisions.title": "Keynode Solutions & Supply + Keynode Technologies",
      "divisions.lead": "எமது கேட் ஆட்டோமேஷன் மற்றும் CCTV சேவைகள் keynode.lk இல் தொடரும் நிலையில், Keynode Technologies மென்பொருள் மற்றும் டிஜிட்டல் தீர்வுகளை வழங்குகிறது.",
      "products.eyebrow": "ஆன்லைன் மென்பொருள் தொகுப்பு",
      "products.title": "ஆன்லைனில் தொடங்கத் தயாராக உள்ள 4 சிறப்பு மென்பொருட்கள்",
      "products.lead": "ஒவ்வொரு மென்பொருளின் நேரடி இணைப்பின் மூலம் உள்நுழையவும், அம்சங்களை ஆராயவும் அல்லது டெமோவை முன்பதிவு செய்யவும்.",
      "products.launchLive": "நேரடி செயலியைத் திறக்க ↗",
      "products.viewDetails": "அம்சங்களைப் பார்க்க",
      "services.eyebrow": "IT & மென்பொருள் பொறியியல் சேவைகள்",
      "services.title": "தனிப்பயன் மென்பொருள், Web, Mobile & ERP தீர்வுகள்",
      "services.lead": "உங்கள் வணிகத் தேவைகளுக்கு ஏற்ப வடிவமைக்கப்பட்ட நவீன Web, Mobile, SaaS மற்றும் API ஒருங்கிணைப்பு சேவைகள்.",
      "why.eyebrow": "ஏன் Keynode Technologies",
      "why.title": "நம்பகமான பாதுகாப்பு மற்றும் வணிக வளர்ச்சிக்கான தீர்வுகள்",
      "enquiry.eyebrow": "உங்கள் மென்பொருள் விசாரணையைத் தொடங்குங்கள்",
      "enquiry.title": "தயாரிப்பு டெமோ அல்லது விலைப்பட்டியல் கோரவும்",
      "enquiry.lead": "நீங்கள் விரும்பும் மென்பொருள் அல்லது தனிப்பயன் சேவையைத் தேர்ந்தெடுத்து அனுப்புங்கள். எங்கள் குழு WhatsApp மற்றும் மின்னஞ்சல் மூலம் தொடர்பு கொள்ளும்.",
      "form.name": "முழுப் பெயர் *",
      "form.company": "நிறுவனத்தின் பெயர் *",
      "form.email": "மின்னஞ்சல் முகவரி *",
      "form.phone": "தொலைபேசி / WhatsApp எண் *",
      "form.product": "விருப்பமான மென்பொருள் / சேவை *",
      "form.country": "நாடு *",
      "form.users": "பயனர்களின் எண்ணிக்கை",
      "form.desc": "திட்ட விவரங்கள் / தேவைகள் *",
      "form.sendWa": "WhatsApp மூலம் அனுப்பவும் ↗",
      "form.sendMail": "மின்னஞ்சல் மூலம் அனுப்பவும்",
      "footer.about": "Keynode Technologies இலங்கையின் கடவத்தையிலிருந்து கிளவுட் SaaS தளங்கள் மற்றும் தனிப்பயன் வணிக மென்பொருள் தீர்வுகளை வழங்குகிறது."
    }
  };

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("keynode_tech_lang", lang);
    } catch (_) {}

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function initLanguageSwitcher() {
    let saved = "en";
    try {
      saved = localStorage.getItem("keynode_tech_lang") || "en";
    } catch (_) {}

    if (!TRANSLATIONS[saved]) saved = "en";
    applyLanguage(saved);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang") || "en";
        applyLanguage(lang);
      });
    });
  }

  function initMobileMenu() {
    const toggle = document.getElementById("mobileToggle");
    const menu = document.getElementById("mobileMenu");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initCopyButtons() {
    document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const val = btn.getAttribute("data-copy");
        if (!val) return;
        const orig = btn.textContent;
        try {
          await navigator.clipboard.writeText(val);
          btn.textContent = "Copied";
          setTimeout(() => {
            btn.textContent = orig;
          }, 1600);
        } catch (_) {
          btn.textContent = val;
        }
      });
    });
  }

  function initModuleTabs() {
    document.querySelectorAll("[data-tab-group]").forEach((group) => {
      const buttons = group.querySelectorAll(".module-tab");
      const panels = group.querySelectorAll(".module-panel");

      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.getAttribute("data-tab");
          buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
          panels.forEach((p) => {
            p.classList.toggle("is-active", p.getAttribute("data-panel") === target);
          });
        });
      });
    });
  }

  function hydrateAppLinks() {
    document.querySelectorAll("[data-app-link]").forEach((el) => {
      const key = el.getAttribute("data-app-link");
      if (key && KEYNODE_CONFIG.apps[key]) {
        el.setAttribute("href", KEYNODE_CONFIG.apps[key]);
      }
    });
  }

  function buildEnquiryText(form) {
    const data = new FormData(form);
    const lines = [
      "KEYNODE TECHNOLOGIES — SOFTWARE ENQUIRY / DEMO REQUEST",
      "----------------------------------------",
      `Name: ${data.get("name") || ""}`,
      `Company: ${data.get("company") || ""}`,
      `Email: ${data.get("email") || ""}`,
      `Telephone: ${data.get("phone") || ""}`,
      `Interested Product: ${data.get("product") || ""}`,
      `Country: ${data.get("country") || ""}`,
      `Number of Users: ${data.get("users") || "Not specified"}`,
      `Project Description: ${data.get("description") || ""}`
    ];
    return lines.join("\n");
  }

  function initEnquiryForm() {
    const form = document.getElementById("softwareEnquiryForm");
    if (!form) return;

    const emailBtn = document.getElementById("sendEmailBtn");
    const feedback = document.getElementById("formFeedback");

    function showFeedback(msg) {
      if (!feedback) return;
      feedback.textContent = msg;
      feedback.classList.add("is-visible");
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const text = buildEnquiryText(form);

      if (KEYNODE_CONFIG.formEndpoint) {
        try {
          await fetch(KEYNODE_CONFIG.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(form).entries()))
          });
        } catch (_) {}
      }

      const waUrl = `https://wa.me/${KEYNODE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      showFeedback("WhatsApp message prepared with your software enquiry details. You can also send via Email below.");
    });

    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        if (!form.reportValidity()) return;
        const data = new FormData(form);
        const subject = `Keynode Technologies Enquiry — ${data.get("product") || "Software"} (${data.get("company") || data.get("name") || ""})`;
        const body = buildEnquiryText(form);
        window.location.href = `mailto:${KEYNODE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        showFeedback("Opening your email client addressed to info@keynode.lk.");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateAppLinks();
    initLanguageSwitcher();
    initMobileMenu();
    initCopyButtons();
    initModuleTabs();
    initEnquiryForm();
  });
})();
