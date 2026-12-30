/* ==========================================================================
   CSC केंद्र की जानकारी यहाँ से आसानी से बदलें (Edit Your Centre Details Here)
   ========================================================================== */
const CSC_CONFIG = {
  centreName: "दीपशिखा सी एस सी कांके कला",
  ownerName: "बीरेंद्र कुमार मेहता",
  phoneDisplay: "09534221323",
  phoneTel: "+919534221323",
  // व्हाट्सएप नंबर बिना '+' या स्पेस के लिखें (देश कोड 91 सहित)
  whatsappNumber: "919534221323",
  addressHtml: "ग्राम+पोस्ट - कांके कला, थाना-पाटन,<br />पलामू, झारखंड, पिन कोड - 822123",
  addressShort: "कांके कला, पाटन, पलामू, झारखंड - 822123",
  hoursFull: "सुबह 6:00 से रात 9:00 बजे तक (6:00 AM – 9:00 PM)",
  hoursShort: "समय: सुबह 6:00 से रात 9:00 बजे तक",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Kanke Kala, Patan, Palamu, Jharkhand 822123"),
  // खुलने और बंद होने का समय (24-घंटे प्रारूप में)
  openHour: 6,
  closeHour: 21
};

/* ==========================================================================
   सभी 9 सेवाओं का विस्तृत विवरण (Modal के लिए)
   ========================================================================== */
const SERVICE_DETAILS = {
  "online-form": {
    category: "ऑनलाइन सेवाएं",
    title: "ऑनलाइन फॉर्म भरना",
    description:
      "सरकारी नौकरी, कॉलेज एडमिशन, बोर्ड/यूनिवर्सिटी परीक्षा, छात्रवृत्ति और सभी प्रकार के ऑनलाइन आवेदन बिना त्रुटि के भरे जाते हैं। आवेदन की रसीद (Print) तुरंत प्रदान की जाती है।",
    time: "15 - 25 मिनट",
    docs: [
      "आधार कार्ड (मूल या साफ फोटो)",
      "शैक्षणिक योग्यता प्रमाण पत्र / मार्कशीट",
      "पासपोर्ट साइज फोटो और हस्ताक्षर (सादे कागज पर)",
      "मोबाइल नंबर व ईमेल आईडी (OTP के लिए)",
      "जाति / आय / निवास प्रमाण पत्र (यदि लागू हो)"
    ]
  },
  "photocopy-printing": {
    category: "प्रिंटिंग सेवाएं",
    title: "फोटोकॉपी एवं प्रिंटिंग",
    description:
      "उच्च गुणवत्ता की ब्लैक एंड व्हाइट व कलर फोटोकॉपी, A4 एवं Legal साइज प्रिंटिंग तथा व्हाट्सएप/ईमेल से भेजी गई PDF या फोटो का तुरंत प्रिंटआउट उपलब्ध है।",
    time: "5 - 10 मिनट",
    docs: [
      "फोटोकॉपी हेतु मूल दस्तावेज़",
      "प्रिंटआउट के लिए PDF / JPG फाइल (व्हाट्सएप या पेन ड्राइव पर)",
      "आवश्यक कॉपी संख्या और पेपर साइज (A4 / Legal) की जानकारी"
    ]
  },
  "passport-photo": {
    category: "फोटो सेवाएं",
    title: "पासपोर्ट साइज फोटो",
    description:
      "कुछ ही मिनटों में चमकदार (Glossy) पेपर पर हाई-क्वालिटी पासपोर्ट साइज फोटो तैयार की जाती है। आवश्यकतानुसार बैकग्राउंड बदलना और ऑनलाइन फॉर्म हेतु सॉफ्ट कॉपी भी उपलब्ध है।",
    time: "5 - 10 मिनट",
    docs: [
      "केंद्र पर सीधे फोटो खिंचवा सकते हैं या साफ फोटो व्हाट्सएप पर भेजें",
      "यदि किसी विशेष परीक्षा या वीज़ा का साइज चाहिए तो उसकी जानकारी बताएं"
    ]
  },
  "pan-card": {
    category: "पैन कार्ड सेवाएं",
    title: "पैन कार्ड सेवाएं",
    description:
      "नया पैन कार्ड बनवाने, नाम/पिता का नाम/जन्मतिथि/फोटो सुधारने, आधार से पैन लिंक करने और खोया हुआ पैन कार्ड दोबारा मंगवाने की पूर्ण सुविधा।",
    time: "20 - 30 मिनट (आवेदन प्रक्रिया)",
    docs: [
      "आधार कार्ड (मोबाइल नंबर लिंक होना बेहतर है)",
      "2 नई पासपोर्ट साइज रंगीन फोटो",
      "पुराने पैन कार्ड की कॉपी (सुधार या रीप्रिंट हेतु)",
      "जन्मतिथि सुधार के लिए 10वीं मार्कशीट या जन्म प्रमाण पत्र"
    ]
  },
  "banking-aeps": {
    category: "बैंकिंग सेवाएं",
    title: "बैंकिंग एवं AEPS सेवाएं",
    description:
      "सभी प्रमुख बैंकों से आधार कार्ड और बायोमेट्रिक (अंगूठे के निशान) द्वारा सुरक्षित नकद निकासी, बैलेंस जांच, मिनी स्टेटमेंट और मनी ट्रांसफर की सुविधा।",
    time: "5 - 10 मिनट",
    docs: [
      "आधार कार्ड नंबर",
      "बैंक का नाम (जिसमें आधार लिंक हो)",
      "खाताधारक की स्वयं उपस्थिति (फिंगरप्रिंट सत्यापन के लिए)",
      "मनी ट्रांसफर हेतु प्राप्तकर्ता का खाता नंबर व IFSC कोड"
    ]
  },
  "govt-schemes": {
    category: "सरकारी योजनाएं",
    title: "सरकारी योजनाएं",
    description:
      "पीएम किसान सम्मान निधि, आयुष्मान भारत कार्ड, ई-श्रम कार्ड, राशन कार्ड, पेंशन योजना और आय/जाति/निवास प्रमाण पत्र के आवेदन व स्टेटस जांच की विश्वसनीय सुविधा।",
    time: "20 - 30 मिनट",
    docs: [
      "आधार कार्ड और परिवार का राशन कार्ड",
      "बैंक पासबुक की फोटो कॉपी",
      "मोबाइल नंबर (OTP सत्यापन के लिए)",
      "पासपोर्ट साइज फोटो और योजना अनुसार अतिरिक्त प्रमाण पत्र"
    ]
  },
  "lamination-scanning": {
    category: "दस्तावेज़ सुरक्षा",
    title: "लेमिनेशन एवं स्कैनिंग",
    description:
      "आपके जरूरी दस्तावेजों को सुरक्षित रखने के लिए मजबूत आईडी कार्ड, A4 व Legal लेमिनेशन तथा ऑनलाइन अपलोड करने के लिए साफ कलर स्कैनिंग व कम KB में PDF निर्माण।",
    time: "5 - 15 मिनट",
    docs: [
      "वे मूल दस्तावेज़ जिन्हें लेमिनेट या स्कैन करवाना है",
      "स्कैन फाइल के लिए व्हाट्सएप नंबर या ईमेल आईडी"
    ]
  },
  "pvc-card": {
    category: "कार्ड प्रिंटिंग",
    title: "पीवीसी कार्ड प्रिंटिंग",
    description:
      "आधार, पैन, वोटर आईडी, आयुष्मान कार्ड, ई-श्रम और ड्राइविंग लाइसेंस की वॉटरप्रूफ, टिकाऊ और एटीएम-जैसे मजबूत प्लास्टिक (PVC) कार्ड पर हाई-क्वालिटी प्रिंटिंग।",
    time: "10 - 15 मिनट",
    docs: [
      "संबंधित कार्ड की PDF फाइल या साफ फोटो",
      "e-Aadhaar डाउनलोड हेतु रजिस्टर्ड मोबाइल नंबर (यदि आवश्यक हो)"
    ]
  },
  "marriage-card": {
    category: "निमंत्रण कार्ड",
    title: "शादी कार्ड प्रिंटिंग",
    description:
      "शादी, सगाई, गृह प्रवेश, मुंडन व अन्य शुभ अवसरों के लिए सुंदर, पारंपरिक और आधुनिक कार्ड प्रिंटिंग। साथ ही व्हाट्सएप डिजिटल वेडिंग इनविटेशन कार्ड भी तैयार किए जाते हैं।",
    time: "ऑर्डर के अनुसार 2 - 5 दिन",
    docs: [
      "शादी/कार्यक्रम का पूरा विवरण (दिनांक, समय, स्थान व परिवार के नाम)",
      "वर-वधू व माता-पिता के नाम की सही वर्तनी (स्पेलिंग)",
      "पसंद किया गया कार्ड सैंपल और आवश्यक कार्ड संख्या"
    ]
  }
};

/* ==========================================================================
   Helper Functions
   ========================================================================== */
function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CSC_CONFIG.whatsappNumber}?text=${encoded}`;
}

function applyCentreConfig() {
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  const setHtml = (id, html) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  };

  setText("header-brand-name", CSC_CONFIG.centreName);
  setText("about-centre-name", CSC_CONFIG.centreName);
  setText("about-owner-name", CSC_CONFIG.ownerName);
  setText("contact-centre-name", CSC_CONFIG.centreName);
  setText("contact-owner", CSC_CONFIG.ownerName);
  setText("footer-brand-name", CSC_CONFIG.centreName);
  setText("footer-copyright-name", CSC_CONFIG.centreName);
  setText("footer-owner", `संचालक: ${CSC_CONFIG.ownerName}`);
  setText("footer-address", CSC_CONFIG.addressShort);

  setText("topbar-phone", CSC_CONFIG.phoneDisplay);
  setText("topbar-hours", CSC_CONFIG.hoursFull);
  setText("about-hours-text", CSC_CONFIG.hoursFull);
  setText("contact-hours", CSC_CONFIG.hoursFull);
  setText("footer-phone", `मोबाइल: ${CSC_CONFIG.phoneDisplay}`);
  setText("footer-hours", CSC_CONFIG.hoursShort);
  setHtml("contact-address", CSC_CONFIG.addressHtml);

  const phoneLinks = [
    document.getElementById("topbar-phone-link"),
    document.getElementById("contact-phone-link")
  ];
  phoneLinks.forEach((link) => {
    if (link) {
      link.href = `tel:${CSC_CONFIG.phoneTel}`;
      if (link.id === "contact-phone-link") {
        link.textContent = CSC_CONFIG.phoneDisplay;
      }
    }
  });

  const mapsLink = document.getElementById("maps-link");
  if (mapsLink) {
    mapsLink.href = CSC_CONFIG.googleMapsUrl;
  }

  // सभी WhatsApp लिंक को कॉन्फ़िगरेशन के अनुसार अपडेट करें
  document.querySelectorAll(".js-whatsapp-link").forEach((anchor) => {
    const msg =
      anchor.getAttribute("data-message") ||
      "नमस्ते! मुझे आपके CSC केंद्र की सेवाओं के बारे में जानकारी चाहिए।";
    anchor.href = buildWhatsAppUrl(msg);
  });

  // कॉपीराइट वर्ष
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // वर्तमान समय के आधार पर खुला/बंद स्टेटस
  updateOpenStatus();
}

function updateOpenStatus() {
  const dot = document.getElementById("open-status-dot");
  const text = document.getElementById("open-status-text");
  if (!dot || !text) return;

  const now = new Date();
  const hour = now.getHours();
  const isOpen = hour >= CSC_CONFIG.openHour && hour < CSC_CONFIG.closeHour;

  if (isOpen) {
    dot.classList.remove("closed");
    text.textContent = "अभी खुला है";
  } else {
    dot.classList.add("closed");
    text.textContent = "अभी बंद है (6:00 AM - 9:00 PM)";
  }
}

/* ==========================================================================
   DOM Ready Initialization
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyCentreConfig();
  initMobileMenu();
  initServiceFilters();
  initServiceModal();
  initInquiryForm();
  initScrollFeatures();
  initScrollReveal();
});

/* Mobile Hamburger Menu */
function initMobileMenu() {
  const toggleBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (!toggleBtn || !mobileNav) return;

  const closeMenu = () => {
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-label", "मेनू खोलें");
    mobileNav.hidden = true;
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    if (isExpanded) {
      closeMenu();
    } else {
      toggleBtn.setAttribute("aria-expanded", "true");
      toggleBtn.setAttribute("aria-label", "मेनू बंद करें");
      mobileNav.hidden = false;
    }
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });
}

/* Service Category Filter Tabs */
function initServiceFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll(".service-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      serviceCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        card.classList.toggle("hidden-card", !shouldShow);
        if (shouldShow) {
          card.classList.add("visible");
        }
      });
    });
  });
}

/* Service Details Modal */
function initServiceModal() {
  const modal = document.getElementById("service-modal");
  const closeBtn = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalDocs = document.getElementById("modal-docs");
  const modalTime = document.getElementById("modal-time");
  const modalWaBtn = document.getElementById("modal-whatsapp-btn");
  const modalSelectBtn = document.getElementById("modal-select-btn");
  const serviceDropdown = document.getElementById("selected-service");

  if (!modal || !closeBtn) return;

  let currentServiceTitle = "";

  const openModal = (serviceId) => {
    const info = SERVICE_DETAILS[serviceId];
    if (!info) return;

    currentServiceTitle = info.title;
    modalCategory.textContent = info.category;
    modalTitle.textContent = info.title;
    modalDesc.textContent = info.description;
    modalTime.textContent = info.time;

    modalDocs.innerHTML = "";
    info.docs.forEach((docText) => {
      const li = document.createElement("li");
      li.textContent = docText;
      modalDocs.appendChild(li);
    });

    modalWaBtn.href = buildWhatsAppUrl(
      `नमस्ते! मुझे '${info.title}' सेवा के आवश्यक दस्तावेजों और शुल्क के बारे में जानकारी चाहिए।`
    );

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".js-open-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-service-id"));
    });
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  if (modalSelectBtn && serviceDropdown) {
    modalSelectBtn.addEventListener("click", () => {
      serviceDropdown.value = currentServiceTitle;
      closeModal();
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      setTimeout(() => {
        const nameInput = document.getElementById("customer-name");
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 500);
    });
  }
}

/* Contact Inquiry Form -> Opens Pre-filled WhatsApp Message */
function initInquiryForm() {
  const form = document.getElementById("inquiry-form");
  if (!form) return;

  const nameInput = document.getElementById("customer-name");
  const phoneInput = document.getElementById("customer-phone");
  const serviceSelect = document.getElementById("selected-service");
  const messageInput = document.getElementById("customer-message");

  const nameError = document.getElementById("name-error");
  const phoneError = document.getElementById("phone-error");
  const serviceError = document.getElementById("service-error");
  const feedback = document.getElementById("form-feedback");

  // मोबाइल नंबर में केवल अंक अनुमति
  phoneInput.addEventListener("input", () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 10);
  });

  const clearErrors = () => {
    nameError.textContent = "";
    phoneError.textContent = "";
    serviceError.textContent = "";
    nameInput.classList.remove("invalid");
    phoneInput.classList.remove("invalid");
    serviceSelect.classList.remove("invalid");
    feedback.hidden = true;
    feedback.classList.remove("error");
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const service = serviceSelect.value;
    const message = messageInput.value.trim();

    let isValid = true;

    if (name.length < 2) {
      nameError.textContent = "कृपया अपना पूरा नाम लिखें।";
      nameInput.classList.add("invalid");
      isValid = false;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      phoneError.textContent = "कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।";
      phoneInput.classList.add("invalid");
      isValid = false;
    }

    if (!service) {
      serviceError.textContent = "कृपया अपनी आवश्यक सेवा चुनें।";
      serviceSelect.classList.add("invalid");
      isValid = false;
    }

    if (!isValid) {
      feedback.textContent = "कृपया ऊपर दी गई आवश्यक जानकारी सही से भरें।";
      feedback.classList.add("error");
      feedback.hidden = false;
      return;
    }

    const lines = [
      `नमस्ते! मैं *${CSC_CONFIG.centreName}* से सेवा के बारे में जानकारी चाहता/चाहती हूँ।`,
      ``,
      `*नाम:* ${name}`,
      `*मोबाइल:* ${phone}`,
      `*आवश्यक सेवा:* ${service}`
    ];

    if (message) {
      lines.push(`*संदेश:* ${message}`);
    }

    const waUrl = buildWhatsAppUrl(lines.join("\n"));

    feedback.textContent =
      "धन्यवाद! आपका संदेश तैयार है। अब व्हाट्सएप खुल रहा है — कृपया वहाँ Send बटन दबाएं।";
    feedback.hidden = false;

    window.open(waUrl, "_blank", "noopener,noreferrer");
    form.reset();
  });
}

/* Sticky Header Shadow, Active Nav Highlight & Back-to-Top */
function initScrollFeatures() {
  const header = document.getElementById("site-header");
  const backToTopBtn = document.getElementById("back-to-top");
  const navLinks = document.querySelectorAll(".nav-desktop .nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const onScroll = () => {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle("scrolled", scrollY > 12);
    }

    if (backToTopBtn) {
      backToTopBtn.hidden = scrollY < 380;
    }

    let currentId = "home";
    sections.forEach((section) => {
      const top = section.offsetTop - 140;
      if (scrollY >= top) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* Subtle Scroll Reveal Animations */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    ".service-card, .highlight-item, .value-item, .about-card-main, .contact-card, .form-card, .cta-banner"
  );

  if (!("IntersectionObserver" in window)) {
    return;
  }

  targets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}
